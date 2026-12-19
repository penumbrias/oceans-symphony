// Local image storage — stores images as Blobs in IndexedDB.
// Referenced via /local-image/[id] (relative HTTP path the SW can intercept).
// Legacy local-image:// URLs are also recognised for backwards compat.
//
// v0.86.5 STORAGE MIGRATION: values used to be base64 data URI strings.
// base64 inflates image bytes by ~33% AND forces large-string manipulation
// during backup/import (the exact pattern that caused the OOM crash fixed
// in v0.86.3). We now store native Blobs — IndexedDB handles them binary,
// they carry their own MIME type, and the backup export path converts them
// back to data URIs at the JSON boundary so the wire format is unchanged.
//
// Back-compat: getLocalImage() returns whatever's in the store (Blob for
// migrated entries, string for legacy). saveLocalImage() accepts either
// (data URI strings are converted to Blob before write). A one-shot
// migrateLegacyStringsToBlobs() walks the store and converts every
// remaining string. Callers don't need to change shape.

import { hasPrivateFileCopy } from './platform';
import { mirrorMedia, deleteMediaMirror } from './nativeMirror';
import { base64ToBytes } from './base64';

const DB_NAME = 'symphony_images';
const STORE_NAME = 'images';

// LocalStorage flag set once the blob migration completes successfully.
// Per-device (not per-system) — the image store itself is device-shared
// via the SW, so migration state is too. Once set, boot skips the probe.
export const BLOB_MIGRATION_KEY = 'symphony_local_images_blob_migration_v1';

let _db = null;

// Convert a data URI string to a Blob. Returns null on malformed input so
// callers can fall through gracefully (never throw during a save).
export function dataUrlToBlob(dataUrl) {
  try {
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) return null;
    const comma = dataUrl.indexOf(',');
    if (comma === -1) return null;
    const header = dataUrl.slice(0, comma);
    const mimeMatch = header.match(/data:([^;]+)/);
    const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
    const isBase64 = /;base64/i.test(header);
    const payload = dataUrl.slice(comma + 1);
    if (isBase64) {
      // Chunked base64 decode — same peak-memory-safe pattern used for
      // backup export (v0.86.3). Avoids String.fromCharCode.apply overflow
      // on very large images.
      return new Blob([base64ToBytes(payload)], { type: mime });
    }
    return new Blob([decodeURIComponent(payload)], { type: mime });
  } catch {
    return null;
  }
}

// Convert a Blob to a data URI string. Only used at the backup/export
// boundary so the JSON payload keeps its historical shape.
export function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read blob'));
    reader.readAsDataURL(blob);
  });
}

// Normalise any incoming image value to a Blob (or return null if nothing
// usable). Accepts: Blob (returned as-is), data URI string (converted),
// ArrayBuffer / Uint8Array (wrapped), or anything else (null).
function toBlob(value, mimeHint) {
  if (!value) return null;
  if (value instanceof Blob) return value;
  if (typeof value === 'string') return dataUrlToBlob(value);
  if (value instanceof ArrayBuffer || value instanceof Uint8Array) {
    return new Blob([value], { type: mimeHint || 'application/octet-stream' });
  }
  return null;
}

async function getIdb() {
  if (_db) return _db;
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onerror = () => reject(new Error('Failed to open IndexedDB'));
    req.onsuccess = () => {
      const db = req.result;
      // The browser can close this connection under us (Android closes it
      // while the app sits in the background). Forget it so the next call
      // opens a fresh one instead of failing on a dead handle for the rest
      // of the session — the "no profile pictures until the app restarts"
      // bug (v0.251.2).
      db.onclose = () => { if (_db === db) _db = null; };
      db.onversionchange = () => { try { db.close(); } catch { /* already closed */ } if (_db === db) _db = null; };
      _db = db;
      resolve(db);
    };
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
  });
}

function putImage(idb, id, toWrite) {
  return new Promise((resolve, reject) => {
    const tx = idb.transaction([STORE_NAME], 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(toWrite, id);
    req.onerror = () => reject(req.error || new Error('Failed to save image'));
    req.onsuccess = () => resolve();
    // IDB can ABORT the transaction without a per-request error (quota
    // exhausted mid-transaction, storage pressure, renderer restart). With
    // only req handlers this promise never settled — an import awaiting it
    // hung forever with no message ("select file and nothing happens").
    tx.onabort = () => reject(tx.error || new Error('Image save aborted (storage full?)'));
    tx.onerror = () => reject(tx.error || new Error('Image save failed'));
  });
}

// Native private-file copy of a stored picture (nativeMirror.js). Off the
// save's critical path; never throws. The Blob goes to the mirror as it is
// — turning it into text there, when its turn comes, keeps an import of
// many pictures from holding every one of them as a big string at once
// (v0.376.6: the iPhone app ran out of memory and reloaded mid-import).
// Copies still waiting: past a couple, the next save waits for its own
// copy too, so a loop that saves many pictures (any import) can't run
// ahead of the copies and stack them all up in memory.
let _mirrorsWaiting = 0;
const MAX_MIRRORS_WAITING = 2;
function mirrorImage(id, value) {
  if (!hasPrivateFileCopy()) return null;
  if (!(value instanceof Blob) && typeof value !== 'string') return null;
  _mirrorsWaiting += 1;
  return mirrorMedia('img', id, value)
    .catch(() => { /* best-effort; the IDB copy is saved */ })
    .finally(() => { _mirrorsWaiting -= 1; });
}

export async function saveLocalImage(id, imageData, mimeHint, { mirror = true } = {}) {
  // Normalise: Blob preferred, everything else converted. If the caller
  // passed a data URI (common — every legacy caller does), we transparently
  // convert to a Blob so the on-disk shape stays canonical.
  const toWrite = toBlob(imageData, mimeHint) || imageData;
  const busy = _mirrorsWaiting >= MAX_MIRRORS_WAITING;
  const mirrored = mirror ? mirrorImage(id, toWrite instanceof Blob ? toWrite : imageData) : null;
  await putImageWithRetry(id, toWrite);
  if (busy && mirrored) await mirrored;
}

async function putImageWithRetry(id, toWrite) {
  try {
    const idb = await getIdb();
    await putImage(idb, id, toWrite);
    announceSaved(id);
    return;
  } catch {
    // The cached connection can die mid-session (versionchange, storage
    // pressure, WebView renderer restarts) — transaction() then throws
    // synchronously. Pre-v0.95.2 this path RESOLVED as if the image saved,
    // silently dropping every image for the rest of the page lifetime
    // (the top cause of "had to import my backup several times").
    // Reopen once and retry; if it still fails, REJECT so callers can
    // count and report the failure honestly.
    _db = null;
    const idb = await getIdb();
    await putImage(idb, id, toWrite);
    announceSaved(id);
  }
}

function readImage(idb, id) {
  return new Promise((resolve, reject) => {
    const tx = idb.transaction([STORE_NAME], 'readonly');
    const req = tx.objectStore(STORE_NAME).get(id);
    req.onerror = () => reject(req.error || new Error('Failed to get image'));
    req.onsuccess = () => resolve(req.result || null);
    tx.onabort = () => reject(tx.error || new Error('Image read aborted'));
  });
}

// Reads one picture; null when it isn't stored, THROWS when the store
// can't be read (so callers can tell "missing" from "couldn't look"). A
// dead cached connection (see getIdb) is reopened and the read retried
// once — pre-v0.251.2 the rejection escaped getLocalImage's try/catch (it
// was returned, not awaited) and every picture read failed until the app
// was restarted.
export async function readLocalImage(id) {
  try {
    return await readImage(await getIdb(), id);
  } catch {
    _db = null;
    return await readImage(await getIdb(), id);
  }
}

// Same, but null on any failure (callers that only want "a picture or not").
export async function getLocalImage(id) {
  try {
    return await readLocalImage(id);
  } catch (e) {
    console.warn('getLocalImage: IDB unavailable:', e);
    return null;
  }
}

// Tell anything showing a picture that it now exists on this device (an
// import, a restore from the app's own saved copy, a new upload), so a
// spot that drew a blank earlier can try again.
function announceSaved(id) {
  try { window.dispatchEvent(new CustomEvent('symphony-local-image-saved', { detail: { id } })); } catch { /* no window (worker) */ }
}

export async function deleteLocalImage(id) {
  deleteMediaMirror('img', id);
  try {
    const idb = await getIdb();
    return new Promise((resolve, reject) => {
      const tx = idb.transaction([STORE_NAME], 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onerror = () => reject(new Error('Failed to delete image'));
      req.onsuccess = () => resolve();
    });
  } catch (e) {
    console.warn('deleteLocalImage: IDB unavailable:', e);
    return Promise.resolve();
  }
}

// Every stored picture id. THROWS when the store can't be read — the
// native mirror upkeep must not mistake "unreadable" for "empty".
export async function listLocalImageIds() {
  const idb = await getIdb();
  return new Promise((resolve, reject) => {
    const req = idb.transaction([STORE_NAME], 'readonly').objectStore(STORE_NAME).getAllKeys();
    req.onerror = () => reject(new Error('Failed to list images'));
    req.onsuccess = () => resolve(req.result || []);
  });
}

// One stored picture as a data URL (Blob entries converted), or null.
export async function getLocalImageAsDataUrl(id) {
  const v = await getLocalImage(id);
  if (typeof v === 'string') return v;
  if (v instanceof Blob) { try { return await blobToDataUrl(v); } catch { return null; } }
  return null;
}

// Accepts both /local-image/[id] (current) and local-image://[id] (legacy)
export function isLocalImageUrl(url) {
  return url && (url.startsWith('/local-image/') || url.startsWith('local-image://'));
}

export function getLocalImageId(url) {
  if (!url) return null;
  if (url.startsWith('/local-image/')) return decodeURIComponent(url.slice('/local-image/'.length));
  if (url.startsWith('local-image://')) return url.slice('local-image://'.length);
  return null;
}

// Always produce the SW-interceptable path
export function createLocalImageUrl(id) {
  return `/local-image/${encodeURIComponent(id)}`;
}

// Backup export shape: keyed map of { [id]: dataUrl }. Blobs are converted
// to data URIs at this boundary so the JSON payload stays JSON-serialisable
// (the wire format is unchanged from pre-v0.86.5). Strings pass through.
// `exclude` (optional Set of ids) leaves those files out without converting
// them — used for the files marked "skip in backups" in Assets.
export async function getAllLocalImages({ exclude = null } = {}) {
  try {
    const idb = await getIdb();
    const rows = await new Promise((resolve, reject) => {
      const tx = idb.transaction([STORE_NAME], 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const keyReq = store.getAllKeys();
      keyReq.onerror = () => reject(new Error('Failed to get keys'));
      keyReq.onsuccess = () => {
        const keys = keyReq.result;
        const valReq = store.getAll();
        valReq.onerror = () => reject(new Error('Failed to get values'));
        valReq.onsuccess = () => resolve({ keys, values: valReq.result });
      };
    });
    const out = {};
    for (let i = 0; i < rows.keys.length; i++) {
      const key = rows.keys[i];
      if (exclude && exclude.has(String(key))) continue;
      const v = rows.values[i];
      if (v instanceof Blob) {
        try { out[key] = await blobToDataUrl(v); }
        catch { /* skip unreadable */ }
      } else if (typeof v === 'string') {
        out[key] = v;
      }
    }
    return out;
  } catch (e) {
    console.warn('getAllLocalImages: IDB unavailable:', e);
    return {};
  }
}


// Restore images from a backup. Each image is isolated — one failure
// (quota, dead handle, corrupt entry) never aborts the rest (pre-v0.95.2
// one failure silently skipped every remaining image, which is why
// re-importing the same file used to "find" more images each pass).
// Returns { total, restored, failed: [id...] } so callers can tell the
// user the truth instead of a blanket success.
// How many images this device actually holds. Unlike getAllLocalImages
// (which returns {} on any failure so callers can degrade), this THROWS
// when the store can't be read — the export needs to tell "you have no
// pictures" apart from "I couldn't reach your pictures", because the two
// produced identical, silently image-less backups.
export async function countLocalImages() {
  const idb = await getIdb();
  return new Promise((resolve, reject) => {
    const tx = idb.transaction([STORE_NAME], 'readonly');
    const req = tx.objectStore(STORE_NAME).count();
    req.onerror = () => reject(new Error('Failed to count images'));
    req.onsuccess = () => resolve(req.result || 0);
  });
}

// Size of the whole store WITHOUT loading it: walks a cursor one entry at a
// time, reading only Blob.size (a Blob from IndexedDB is a handle — its
// bytes stay on disk) or a legacy string's length. Returns
// { count, bytes, base64Bytes } where base64Bytes estimates what the store
// would weigh as data URLs inside a JSON backup. THROWS when the store
// can't be read, so a caller can't mistake "unreadable" for "empty".
//
// Why it exists: the automatic backup used to call getAllLocalImages() —
// every picture, song and video converted to a data URL and held in
// memory at once — BEFORE checking whether that was too big to send. On a
// phone with a large media library that killed the app a few seconds
// after opening (auto-backup runs at boot).
// `exclude` (optional Set of ids): those files still count in `count` but not
// in the sizes, and are tallied in `excluded` — so a backup that leaves them
// out measures only what it will carry.
export async function measureLocalImages({ exclude = null } = {}) {
  const idb = await getIdb();
  return new Promise((resolve, reject) => {
    const tx = idb.transaction([STORE_NAME], 'readonly');
    const req = tx.objectStore(STORE_NAME).openCursor();
    let count = 0;
    let bytes = 0;
    let base64Bytes = 0;
    let excluded = 0;
    req.onerror = () => reject(req.error || new Error('Failed to measure images'));
    tx.onabort = () => reject(tx.error || new Error('Image measure aborted'));
    req.onsuccess = () => {
      const cursor = req.result;
      if (!cursor) { resolve({ count, bytes, base64Bytes, excluded }); return; }
      const v = cursor.value;
      count += 1;
      if (exclude && exclude.has(String(cursor.key))) { excluded += 1; cursor.continue(); return; }
      if (v instanceof Blob) {
        bytes += v.size;
        base64Bytes += Math.ceil(v.size / 3) * 4 + 40;
      } else if (typeof v === 'string') {
        bytes += Math.floor(v.length * 0.75);
        base64Bytes += v.length;
      } else if (v && typeof v.byteLength === 'number') {
        bytes += v.byteLength;
        base64Bytes += Math.ceil(v.byteLength / 3) * 4 + 40;
      }
      cursor.continue();
    };
  });
}

// One stored file as a Blob (legacy data-URL strings decoded), or null when
// it isn't stored. THROWS when the store can't be read. Used by the zip
// exports so they read ONE file at a time.
export async function readLocalImageBlob(id) {
  const v = await readLocalImage(id);
  if (!v) return null;
  if (v instanceof Blob) return v;
  if (typeof v === 'string') return dataUrlToBlob(v);
  if (v instanceof ArrayBuffer || v instanceof Uint8Array) return new Blob([v]);
  return null;
}

export async function restoreLocalImages(imagesMap) {
  const entries = Object.entries(imagesMap || {});
  const result = { total: entries.length, restored: 0, failed: [] };
  for (const [id, imageData] of entries) {
    try {
      // saveLocalImage auto-converts data URIs → Blobs.
      await saveLocalImage(id, imageData);
      result.restored += 1;
    } catch (e) {
      console.warn(`restoreLocalImages: failed for ${id}:`, e);
      result.failed.push(id);
    }
  }
  return result;
}

// Probe the store for legacy string entries. Returns { total, legacy }.
// Cheap — reads keys only for count and only the first N values for the
// legacy detection so we don't force the entire store into memory just to
// decide whether to prompt.
export async function probeBlobMigrationStatus() {
  try {
    const idb = await getIdb();
    return new Promise((resolve) => {
      const tx = idb.transaction([STORE_NAME], 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const keyReq = store.getAllKeys();
      keyReq.onerror = () => resolve({ total: 0, legacy: 0 });
      keyReq.onsuccess = () => {
        const keys = keyReq.result || [];
        if (keys.length === 0) { resolve({ total: 0, legacy: 0 }); return; }
        // Walk keys one-by-one via get() so we never hold the whole store
        // in memory during the probe (a 50-avatar system with data URIs
        // could otherwise materialise tens of MB just to answer "any
        // legacy?").
        let idx = 0;
        let legacy = 0;
        const next = () => {
          if (idx >= keys.length) { resolve({ total: keys.length, legacy }); return; }
          const req = store.get(keys[idx]);
          req.onsuccess = () => {
            const v = req.result;
            if (typeof v === 'string' && v.startsWith('data:')) legacy++;
            idx++;
            next();
          };
          req.onerror = () => { idx++; next(); };
        };
        next();
      };
    });
  } catch {
    return { total: 0, legacy: 0 };
  }
}

// One-shot walker: convert every legacy string entry to a Blob in place.
// Streams key-by-key so peak memory is one image, not the whole store.
// onProgress({ processed, total, converted }) after each entry. Sets the
// migration flag on success so subsequent boots skip the probe entirely.
export async function migrateLegacyStringsToBlobs(onProgress) {
  const idb = await getIdb();
  const keys = await new Promise((resolve, reject) => {
    const tx = idb.transaction([STORE_NAME], 'readonly');
    const req = tx.objectStore(STORE_NAME).getAllKeys();
    req.onerror = reject;
    req.onsuccess = () => resolve(req.result || []);
  });

  let processed = 0;
  let converted = 0;

  for (const key of keys) {
    try {
      const current = await getLocalImage(key);
      // Only touch strings — Blobs are already in the target shape,
      // ArrayBuffers are harmless.
      if (typeof current === 'string' && current.startsWith('data:')) {
        const blob = dataUrlToBlob(current);
        if (blob) {
          await saveLocalImage(key, blob);
          converted++;
        }
      }
    } catch (e) {
      console.warn('migrateLegacyStringsToBlobs: entry failed:', key, e);
    }
    processed++;
    onProgress?.({ processed, total: keys.length, converted });
  }

  try { localStorage.setItem(BLOB_MIGRATION_KEY, new Date().toISOString()); }
  catch { /* storage off */ }

  return { processed, converted, total: keys.length };
}

export function isBlobMigrationDone() {
  try { return !!localStorage.getItem(BLOB_MIGRATION_KEY); } catch { return false; }
}

// Download a remote image URL and return it as a data URL, or null if it
// can't be fetched / isn't an image. On the NATIVE build this first tries
// Capacitor's native HTTP, which is NOT subject to WebView CORS — critical
// for CDNs (e.g. Simply Plural's) that don't send permissive CORS headers,
// where a plain browser fetch would be blocked. Used by
// migrateHttpImagesToLocal ("Cache Images for Offline") so it actually works
// against those CDNs on the app.
// Image type from a file's first bytes. Some CDNs (Octocon's among them)
// serve avatars as application/octet-stream or with no type at all; a
// strict "Content-Type must be image/*" check skipped every one of them,
// so imported avatars stayed remote links that fail offline (v0.251.2).
export function sniffImageMime(bytes) {
  if (!bytes || bytes.length < 12) return null;
  const b = bytes;
  const ascii = (i, n) => String.fromCharCode(...b.slice(i, i + n));
  if (b[0] === 0x89 && ascii(1, 3) === 'PNG') return 'image/png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (ascii(0, 4) === 'GIF8') return 'image/gif';
  if (ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') return 'image/webp';
  if (ascii(4, 4) === 'ftyp' && /^avi[fs]$/.test(ascii(8, 4))) return 'image/avif';
  if (b[0] === 0x42 && b[1] === 0x4d) return 'image/bmp';
  return null;
}

function _isGenericType(contentType) {
  return !contentType || /^(application\/octet-stream|binary\/octet-stream|application\/binary)$/i.test(contentType);
}

function _base64Head(b64, n = 16) {
  try {
    const bin = atob(b64.slice(0, Math.ceil(n / 3) * 4));
    return Uint8Array.from(bin, (c) => c.charCodeAt(0));
  } catch { return null; }
}

async function _fetchViaCapacitor(url) {
  try {
    const { isNative } = await import('./platform');
    if (!isNative()) return null;
    const { CapacitorHttp } = await import('@capacitor/core');
    const res = await CapacitorHttp.get({ url, responseType: 'blob' });
    if (!res || typeof res.status !== 'number' || res.status < 200 || res.status >= 300) return null;
    const data = res.data; // base64 string for responseType:"blob"
    if (!data || typeof data !== 'string') return null;
    let contentType = '';
    const headers = res.headers || {};
    for (const k of Object.keys(headers)) {
      if (k.toLowerCase() === 'content-type' && headers[k]) { contentType = String(headers[k]).split(';')[0].trim(); break; }
    }
    if (!/^image\//i.test(contentType)) {
      const sniffed = _isGenericType(contentType) ? sniffImageMime(_base64Head(data)) : null;
      if (!sniffed) return null;
      contentType = sniffed;
    }
    return `data:${contentType};base64,${data}`;
  } catch {
    return null;
  }
}

async function _fetchViaBrowser(url) {
  try {
    const res = await fetch(url, { mode: 'cors', credentials: 'omit' });
    if (!res.ok) return null;
    const contentType = (res.headers.get('content-type') || '').split(';')[0].trim();
    let blob = await res.blob();
    if (!blob || blob.size === 0) return null;
    if (!/^image\//i.test(contentType)) {
      const sniffed = _isGenericType(contentType) ? sniffImageMime(new Uint8Array(await blob.slice(0, 16).arrayBuffer())) : null;
      if (sniffed) blob = new Blob([blob], { type: sniffed });
      else if (contentType) return null; // no type at all was always accepted
    }
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function fetchRemoteImageAsDataUrl(url) {
  if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) return null;
  const viaNative = await _fetchViaCapacitor(url);
  if (viaNative) return viaNative;
  return await _fetchViaBrowser(url);
}

// True for image formats we must never push through the canvas: vector
// (SVG — rasterising it loses scalability) and any format that can carry
// animation and/or an alpha channel that a JPEG re-encode would destroy.
// drawImage only captures a single frame and toDataURL('image/jpeg') has no
// transparency, so re-encoding GIF / WebP / AVIF / APNG silently flattens the
// animation and/or paints transparent pixels black. Keeping them raw is what
// lets the app support these types end-to-end (callers cap size separately).
export function isUncompressibleImage(dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string') return false;
  const head = dataUrl.slice(0, 40).toLowerCase();
  return (
    head.startsWith('data:image/svg') ||
    head.startsWith('data:image/gif') ||
    head.startsWith('data:image/webp') ||
    head.startsWith('data:image/avif') ||
    head.startsWith('data:image/apng')
  );
}

// Resize + re-encode a data URL. Returns the original untouched for the
// formats isUncompressibleImage() flags (SVG/GIF/WebP/AVIF/APNG), if it's
// already small enough, or if canvas fails. maxDim caps the longer edge.
// Preserves transparency when the input is a PNG by re-encoding as PNG;
// remaining formats (JPEG/BMP/etc.) get encoded as JPEG (smaller).
export async function compressImageDataUrl(dataUrl, maxDim = 512, quality = 0.82) {
  if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) return dataUrl;
  if (isUncompressibleImage(dataUrl)) return dataUrl;
  const inputIsPng = dataUrl.startsWith('data:image/png');
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      const longest = Math.max(width, height);
      // Already within the size limit: keep the file exactly as it was.
      // Re-encoding a small image only changes its bytes (a 100KB PNG
      // came back ~105KB) and strips its metadata — no storage saved.
      if (longest > 0 && longest <= maxDim) { resolve(dataUrl); return; }
      if (longest > maxDim) {
        const scale = maxDim / longest;
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      try {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        resolve(inputIsPng ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', quality));
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

// Read a File/Blob to a data-URL string.
export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

// Process an uploaded image File for storage. Animated GIFs are kept RAW
// (canvas re-encoding flattens them to a single still frame — see
// compressImageDataUrl); every other format is resized/compressed to keep
// IndexedDB and backups lean, unless it's already within maxDim or the
// person turned on "Keep original images". Returns { dataUrl, isGif, sizeKB } so the
// caller can warn about large GIFs (which we can't shrink without a
// gif-aware encoder). This is the single entry point the avatar / header /
// background upload paths share so GIF handling stays consistent.
// "Keep original images" (Settings → Data & privacy → Storage & encryption):
// when on, uploads are stored byte-for-byte at any size. Per device, kept
// in BACKUP_LS_KEYS so it survives a storage wipe.
export const KEEP_ORIGINAL_IMAGES_KEY = 'symphony_keep_original_images_v1';
export function keepOriginalImages() {
  try { return localStorage.getItem(KEEP_ORIGINAL_IMAGES_KEY) === '1'; } catch { return false; }
}
export function setKeepOriginalImages(on) {
  try {
    if (on) localStorage.setItem(KEEP_ORIGINAL_IMAGES_KEY, '1');
    else localStorage.removeItem(KEEP_ORIGINAL_IMAGES_KEY);
  } catch { /* storage blocked — stays off */ }
}

// Resize an upload for storage unless the person chose to keep originals.
// Shared by processUploadedImage and the inline bio/rich-text image path.
export async function compressUploadDataUrl(dataUrl, maxDim = 512, quality = 0.82) {
  if (keepOriginalImages()) return dataUrl;
  return compressImageDataUrl(dataUrl, maxDim, quality);
}

export async function processUploadedImage(file, maxDim = 512, quality = 0.82) {
  const raw = await fileToDataUrl(file);
  // Detect GIF robustly. Some file pickers (notably Android's) don't set
  // file.type to "image/gif", so we also check the filename extension and
  // sniff the data-URL: a base64 GIF always begins "R0lGOD" ("GIF8"), and
  // the mime may be present as data:image/gif. Without this, a GIF whose
  // mime came through blank fell into the canvas path and was flattened —
  // which is why GIF backgrounds sometimes wouldn't animate.
  const isGif =
    file.type === 'image/gif' ||
    /\.gif$/i.test(file.name || '') ||
    /^data:image\/gif/i.test(raw) ||
    (typeof raw === 'string' && raw.startsWith('data:') && raw.includes('base64,R0lGOD'));
  const dataUrl = isGif ? raw : await compressUploadDataUrl(raw, maxDim, quality);
  return { dataUrl, isGif, sizeKB: Math.round((dataUrl?.length || 0) / 1024) };
}

// Picks the right canvas output mime for a file or canvas based on the
// original file's mime type. PNG in → PNG out (preserves alpha). Anything
// else → JPEG with quality (smaller). Used by avatar / header / banner
// upload paths so users who pick a transparent PNG don't end up with a
// black background after compression.
export function encodeCanvasForMime(canvas, mime, quality = 0.82) {
  if (mime === 'image/png') return canvas.toDataURL('image/png');
  return canvas.toDataURL('image/jpeg', quality);
}

// Re-encode every image already in IDB. Skips SVGs and anything that doesn't
// shrink. onProgress({ processed, total, savedKB }) called after each entry.
export async function recompressAllStoredImages(maxDim = 512, quality = 0.82, onProgress) {
  const idb = await getIdb();
  const keys = await new Promise((resolve, reject) => {
    const tx = idb.transaction([STORE_NAME], 'readonly');
    const req = tx.objectStore(STORE_NAME).getAllKeys();
    req.onerror = reject;
    req.onsuccess = () => resolve(req.result);
  });

  let processed = 0;
  let savedKB = 0;

  for (const key of keys) {
    const current = await getLocalImage(key);
    // Normalise to a data URI for the canvas path (Blobs post-migration,
    // strings for legacy entries). Skip canvas-damaging formats.
    let asDataUrl = null;
    let originalSize = 0;
    if (current instanceof Blob) {
      originalSize = current.size;
      try { asDataUrl = await blobToDataUrl(current); } catch { asDataUrl = null; }
    } else if (typeof current === 'string' && current.startsWith('data:')) {
      asDataUrl = current;
      originalSize = current.length;
    }
    if (asDataUrl && !isUncompressibleImage(asDataUrl)) {
      try {
        const compressed = await compressImageDataUrl(asDataUrl, maxDim, quality);
        // Compare compressed size against the original binary size where
        // possible (Blob path) — data-URI length is a fine proxy otherwise.
        const compressedBlob = dataUrlToBlob(compressed);
        const compressedSize = compressedBlob ? compressedBlob.size : compressed.length;
        if (compressedSize < originalSize) {
          savedKB += Math.round((originalSize - compressedSize) / 1024);
          // Store as Blob — saveLocalImage auto-converts the data URI.
          await saveLocalImage(key, compressed);
        }
      } catch {}
    }
    processed++;
    onProgress?.({ processed, total: keys.length, savedKB });
  }

  return { processed, savedKB };
}

// What each stored entry IS, without loading it: { [id]: { mime, size,
// head } } where `head` is the first 16 bytes (for sniffing entries saved
// with no / a generic type). The store holds songs, videos and files as
// well as pictures (it's the app's one local file store), and the Assets
// page needs to tell them apart without turning every video into a data
// URL like getAllLocalImages does. Returns {} when the store can't be read.
export async function listLocalImageMeta() {
  try {
    const idb = await getIdb();
    const { keys, values } = await new Promise((resolve, reject) => {
      const tx = idb.transaction([STORE_NAME], 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const kReq = store.getAllKeys();
      kReq.onerror = () => reject(new Error('Failed to list images'));
      kReq.onsuccess = () => {
        const vReq = store.getAll();
        vReq.onerror = () => reject(new Error('Failed to read images'));
        vReq.onsuccess = () => resolve({ keys: kReq.result || [], values: vReq.result || [] });
      };
    });
    const out = {};
    for (let i = 0; i < keys.length; i++) {
      const v = values[i];
      if (v instanceof Blob) {
        let head = null;
        try { head = new Uint8Array(await v.slice(0, 16).arrayBuffer()); } catch { /* unreadable */ }
        out[keys[i]] = { mime: v.type || '', size: v.size, head };
      } else if (typeof v === 'string') {
        const m = v.match(/^data:([^;,]+)/);
        const comma = v.indexOf(',');
        const head = comma > 0 && /;base64/i.test(v.slice(0, comma)) ? _base64Head(v.slice(comma + 1)) : null;
        out[keys[i]] = { mime: m ? m[1] : '', size: Math.round(v.length * 0.75), head };
      }
    }
    return out;
  } catch (e) {
    console.warn('listLocalImageMeta: IDB unavailable:', e);
    return {};
  }
}

// One stored entry as a Blob (legacy data-URI strings converted), or null.
export async function getLocalImageBlob(id) {
  const v = await getLocalImage(id);
  if (v instanceof Blob) return v;
  if (typeof v === 'string') return dataUrlToBlob(v);
  return null;
}
