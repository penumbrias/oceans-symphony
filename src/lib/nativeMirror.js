// Native private-file mirror (v0.244.0) — a second, durable home for every
// user's data on the installed apps (Android / iOS).
//
// WHY: until now all data lived ONLY in the web view's storage (IndexedDB),
// which the browser engine manages and can clear without warning. The top
// user report — "I woke up and all my data was gone", no cleaner app — is
// that storage vanishing while the app was closed. The app's own private
// files (Directory.Library: Android `filesDir`, iOS `Library/`) are not
// part of web view storage; only uninstalling or "Clear storage" in the
// OS settings removes them, and neither is visible in a Files app.
//
// WHAT IS MIRRORED:
//   db/<key>.{a,b}.json      every system's database blob, exactly as stored
//                            (encrypted envelope stays encrypted)
//   db/<key>.kept-<ts>.json  a copy kept whenever a blob suddenly shrinks by
//                            half or more — never auto-deleted
//   registry.{a,b}.json      the systems registry
//   img/<id>.json, font/<id>.json   uploaded pictures and fonts
//
// CRASH SAFETY: the plugin's rename isn't guaranteed to overwrite
// atomically, so blobs use two alternating slots. Each file starts with a
// one-line header (seq + body length); a torn write fails the length check
// and the other slot — the previous complete copy — is used instead.
//
// RULES (see CLAUDE.md "Native private-file mirror"):
//   - Everything here is a no-op off native, and never throws into callers.
//   - Only deliberate user wipes ("Delete all local data", deleting a
//     system) delete mirror files. Nothing else ever removes a copy.
//   - A value that isn't a JSON object ("null", empty) is never mirrored.

import { isNative, hasPrivateFileCopy } from "@/lib/platform";

const ROOT = "symphony-safe";
const DEBOUNCE_MS = 2000;
const SHRINK_RATIO = 0.5;      // new blob < half the last one → keep a copy
const SHRINK_MIN_BYTES = 4096; // ...when the last one was worth keeping

// The desktop app's file bridge (electron/preload.cjs `safe`), shaped like
// the Capacitor Filesystem calls this module makes. Paths arrive as
// "symphony-safe/…"; main confines them to <userData>/symphony-safe.
function desktopFs() {
  const safe = globalThis.symphonyDesktop?.safe;
  const must = (r, what) => { if (!r?.ok) throw new Error(r?.error || `${what} failed`); return r; };
  return {
    dir: null,
    utf8: null,
    Filesystem: {
      readFile: async ({ path }) => ({ data: must(await safe.read(path), "read").data }),
      writeFile: async ({ path, data }) => { must(await safe.write(path, data), "write"); return {}; },
      deleteFile: async ({ path }) => { must(await safe.remove(path), "delete"); return {}; },
      readdir: async ({ path }) => ({ files: must(await safe.list(path), "list").files.map((name) => ({ name })) }),
    },
  };
}

let _fsPromise = null;
function fs() {
  if (!hasPrivateFileCopy()) return null;
  if (!isNative()) {
    if (!_fsPromise) _fsPromise = Promise.resolve(desktopFs());
    return _fsPromise;
  }
  if (!_fsPromise) {
    _fsPromise = import("@capacitor/filesystem")
      .then((m) => ({ Filesystem: m.Filesystem, dir: m.Directory.Library, utf8: m.Encoding.UTF8 }))
      .catch(() => { _fsPromise = null; return null; });
  }
  return _fsPromise;
}

// Serialise every file operation so two writes can never interleave on the
// same slot.
let _chain = Promise.resolve();
function queue(fn) {
  const run = _chain.then(fn, fn);
  _chain = run.catch(() => {});
  return run;
}

// Status for the Settings readout: last success / last error.
// `consecutive` drives the app-wide warning: a copy that fails on every
// save used to be a console line only, so the person believed they were
// protected (audit 2026-10-01, durability M4).
const _status = { lastWriteAt: null, lastError: null, failures: 0, consecutive: 0 };
export function getMirrorStatus() { return { ..._status }; }
function emitHealth() {
  try { window.dispatchEvent(new CustomEvent("symphony-mirror-health", { detail: getMirrorStatus() })); } catch { /* no window */ }
}
function noteOk() {
  const wasFailing = _status.consecutive > 0;
  _status.lastWriteAt = new Date().toISOString();
  _status.consecutive = 0;
  if (wasFailing) emitHealth();
}
function noteErr(e) {
  _status.failures += 1;
  _status.consecutive += 1;
  _status.lastError = String(e?.message || e);
  console.warn("[nativeMirror]", _status.lastError);
  emitHealth();
}

// Kept copies are written only on a sudden shrink or a reset; keep the
// newest few per slot so repeated events can't fill the device (L6).
const KEPT_PER_BASE = 10;
async function pruneKept(F, base) {
  try {
    const dir = base.includes("/") ? base.slice(0, base.lastIndexOf("/")) : "";
    const name = base.slice(base.lastIndexOf("/") + 1);
    const kept = (await listDir(F, dir))
      .map((f) => { const m = f.match(/\.kept-(\d+)\.json$/); return f.startsWith(`${name}.kept-`) && m ? { f, t: Number(m[1]) } : null; })
      .filter(Boolean)
      .sort((x, y) => y.t - x.t);
    for (const { f } of kept.slice(KEPT_PER_BASE)) await removeFile(F, `${dir}/${f}`);
  } catch { /* pruning is best-effort */ }
}

// Reversible, collision-free file name for any key / id.
export function encodeName(s) {
  return String(s).replace(/[^A-Za-z0-9_-]/g, (c) => `~${c.charCodeAt(0).toString(16).padStart(4, "0")}`);
}
export function decodeName(s) {
  return String(s).replace(/~([0-9a-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

// ── Slot format ──
export function packSlot(meta, body) {
  return `${JSON.stringify({ v: 1, ...meta, len: body.length })}\n${body}`;
}
export function unpackSlot(text) {
  if (typeof text !== "string") return null;
  const nl = text.indexOf("\n");
  if (nl < 0) return null;
  let head;
  try { head = JSON.parse(text.slice(0, nl)); } catch { return null; }
  const body = text.slice(nl + 1);
  if (!head || typeof head.seq !== "number" || head.len !== body.length) return null; // torn write
  return { ...head, body };
}
// A blob worth mirroring: a JSON object, never "null" / empty / garbage.
export function isMirrorableBlob(value) {
  return typeof value === "string" && value.length > 1 && value[0] === "{";
}

async function readText(F, path) {
  try {
    const r = await F.Filesystem.readFile({ path: `${ROOT}/${path}`, directory: F.dir, encoding: F.utf8 });
    return typeof r.data === "string" ? r.data : null;
  } catch { return null; }
}
// Big blobs cross the native bridge in pieces (v0.371.8). One call with
// the whole database froze the screen for a second or more on a phone
// with a lot of data (the string is copied through the bridge in one go,
// and the next frame waits for it) — and a big enough one can run the
// Java side out of memory, as the sync read once did. Between pieces the
// page gets a frame. A write cut short leaves a slot whose length doesn't
// match its header, which readBestSlot already treats as torn and skips.
export const WRITE_CHUNK = 512 * 1024;
const nextFrame = () => new Promise((r) => {
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => setTimeout(r, 0));
  else setTimeout(r, 0);
});
async function writeText(F, path, data) {
  const target = { path: `${ROOT}/${path}`, directory: F.dir, encoding: F.utf8 };
  if (data.length <= WRITE_CHUNK || typeof F.Filesystem.appendFile !== "function") {
    await F.Filesystem.writeFile({ ...target, data, recursive: true });
    return;
  }
  const pieces = chunkText(data, WRITE_CHUNK);
  await F.Filesystem.writeFile({ ...target, data: pieces[0], recursive: true });
  for (let i = 1; i < pieces.length; i++) {
    await nextFrame();
    await F.Filesystem.appendFile({ ...target, data: pieces[i] });
  }
}
// Pieces of at most `size` code units that never split an emoji (a
// surrogate pair) — half of one would be written as a broken character.
export function chunkText(text, size) {
  const out = [];
  let at = 0;
  while (at < text.length) {
    let end = Math.min(text.length, at + size);
    const c = text.charCodeAt(end - 1);
    if (end < text.length && end - 1 > at && c >= 0xd800 && c <= 0xdbff) end -= 1;
    out.push(text.slice(at, end));
    at = end;
  }
  return out.length ? out : [""];
}
async function removeFile(F, path) {
  try { await F.Filesystem.deleteFile({ path: `${ROOT}/${path}`, directory: F.dir }); } catch { /* already gone */ }
}
async function listDir(F, path) {
  try {
    const r = await F.Filesystem.readdir({ path: `${ROOT}/${path}`, directory: F.dir });
    return (r.files || []).map((f) => (typeof f === "string" ? f : f.name)).filter(Boolean);
  } catch { return []; }
}

// Best complete slot of an A/B pair: { slot, seq, at, body } or null.
async function readBestSlot(F, base) {
  const [a, b] = await Promise.all([readText(F, `${base}.a.json`), readText(F, `${base}.b.json`)]);
  const pa = unpackSlot(a);
  const pb = unpackSlot(b);
  if (pa && (!pb || pa.seq >= pb.seq)) return { slot: "a", ...pa };
  if (pb) return { slot: "b", ...pb };
  return null;
}

// Per-base cache of the last written slot/seq/length (saves re-reading).
const _slotCache = new Map();

async function writeSlotted(F, base, body, meta = {}) {
  let cur = _slotCache.get(base);
  if (!cur) {
    const best = await readBestSlot(F, base);
    cur = best ? { slot: best.slot, seq: best.seq, len: best.body.length } : { slot: "b", seq: 0, len: 0 };
  }
  // Sudden shrink (a wipe, a reset, a bad write): keep the bigger copy
  // before the two slots can both be overwritten by the smaller one.
  if (cur.len > SHRINK_MIN_BYTES && body.length < cur.len * SHRINK_RATIO) {
    const best = await readBestSlot(F, base);
    if (best && best.body.length > body.length) {
      await writeText(F, `${base}.kept-${Date.now()}.json`, packSlot({ seq: best.seq, at: best.at, kept: true }, best.body));
      await pruneKept(F, base);
    }
  }
  const slot = cur.slot === "a" ? "b" : "a";
  const seq = cur.seq + 1;
  await writeText(F, `${base}.${slot}.json`, packSlot({ ...meta, seq, at: new Date().toISOString() }, body));
  _slotCache.set(base, { slot, seq, len: body.length });
}

// ── Database blobs ──
const _pending = new Map(); // key → latest value
let _timer = null;

// Not in the middle of a gesture (v0.371.8): a copy that lands while a
// finger is down (dragging a widget, scrolling) stalls that gesture, so a
// due copy waits for the finger to lift — at most MAX_WAIT_MS, and the
// app going to the background still flushes at once.
const MAX_WAIT_MS = 15000;
let _pointersDown = 0;
let _firstPendingAt = 0;
let _gestureWatch = false;
function watchGestures() {
  if (_gestureWatch || typeof window === "undefined") return;
  _gestureWatch = true;
  const down = () => { _pointersDown += 1; };
  const up = () => { _pointersDown = Math.max(0, _pointersDown - 1); };
  try {
    window.addEventListener("pointerdown", down, { capture: true, passive: true });
    window.addEventListener("pointerup", up, { capture: true, passive: true });
    window.addEventListener("pointercancel", up, { capture: true, passive: true });
    // A lost pointerup must never hold copies back for good.
    window.addEventListener("blur", () => { _pointersDown = 0; });
  } catch { /* no window */ }
}
function dueFlush() {
  _timer = null;
  if (_pointersDown > 0 && Date.now() - _firstPendingAt < MAX_WAIT_MS) {
    _timer = setTimeout(dueFlush, 400);
    return;
  }
  flushMirror();
}

export function mirrorDbBlob(key, value) {
  if (!hasPrivateFileCopy() || !key) return;
  if (!isMirrorableBlob(value)) return;
  watchGestures();
  if (!_pending.size) _firstPendingAt = Date.now();
  _pending.set(key, value);
  if (_timer) clearTimeout(_timer);
  _timer = setTimeout(dueFlush, DEBOUNCE_MS);
}

// Write every pending blob now (also called when the app is backgrounded).
export function flushMirror() {
  if (_timer) { clearTimeout(_timer); _timer = null; }
  if (!_pending.size) return _chain;
  const batch = [..._pending.entries()];
  _pending.clear();
  return queue(async () => {
    const F = await fs();
    if (!F) return;
    for (const [key, value] of batch) {
      try { await writeSlotted(F, `db/${encodeName(key)}`, value, { key }); noteOk(); }
      catch (e) { noteErr(e); }
    }
  });
}

export function deleteDbMirror(key) {
  if (!hasPrivateFileCopy() || !key) return Promise.resolve();
  _pending.delete(key);
  return queue(async () => {
    const F = await fs();
    if (!F) return;
    const base = encodeName(key);
    for (const name of await listDir(F, "db")) {
      if (name === `${base}.a.json` || name === `${base}.b.json` || name.startsWith(`${base}.kept-`)) {
        await removeFile(F, `db/${name}`);
      }
    }
    _slotCache.delete(`db/${base}`);
  });
}

// Recovery-screen reset: the live copy stops being "current" (so boot won't
// restore it straight back into the screen the user is escaping) but is
// KEPT as a kept-copy, listed by every recovery screen. Never deletes data.
export function retireDbMirror(key) {
  if (!hasPrivateFileCopy() || !key) return Promise.resolve();
  _pending.delete(key);
  return queue(async () => {
    const F = await fs();
    if (!F) return;
    const base = `db/${encodeName(key)}`;
    const best = await readBestSlot(F, base);
    if (best) {
      await writeText(F, `${base}.kept-${Date.now()}.json`, packSlot({ seq: best.seq, at: best.at, kept: true }, best.body));
      await pruneKept(F, base);
    }
    await removeFile(F, `${base}.a.json`);
    await removeFile(F, `${base}.b.json`);
    _slotCache.delete(base);
  });
}

// "Delete all local data" — the one flow where every copy must go.
export function wipeMirror() {
  if (!hasPrivateFileCopy()) return Promise.resolve();
  _pending.clear();
  if (_timer) { clearTimeout(_timer); _timer = null; }
  return queue(async () => {
    const F = await fs();
    if (!F) return;
    try { await F.Filesystem.rmdir({ path: ROOT, directory: F.dir, recursive: true }); } catch { /* nothing there */ }
    _slotCache.clear();
  });
}

// Keys with a mirrored current copy.
export async function listMirroredDbKeys() {
  const F = await fs();
  if (!F) return [];
  const keys = new Set();
  for (const name of await listDir(F, "db")) {
    const m = name.match(/^(.*)\.(a|b)\.json$/);
    if (m) keys.add(decodeName(m[1]));
  }
  return [...keys];
}

export async function readBestDbMirror(key) {
  const F = await fs();
  if (!F) return null;
  const best = await readBestSlot(F, `db/${encodeName(key)}`);
  return best ? { raw: best.body, at: best.at || null, seq: best.seq } : null;
}

// Every recoverable copy: current + kept, for the recovery screens.
// [{ key, raw, at, kind: "current" | "kept" }]
export async function listAllDbMirrorCopies() {
  const F = await fs();
  if (!F) return [];
  const out = [];
  const names = await listDir(F, "db");
  for (const key of await listMirroredDbKeys()) {
    const best = await readBestSlot(F, `db/${encodeName(key)}`);
    if (best) out.push({ key, raw: best.body, at: best.at || null, kind: "current" });
  }
  for (const name of names) {
    const m = name.match(/^(.*)\.kept-(\d+)\.json$/);
    if (!m) continue;
    const slot = unpackSlot(await readText(F, `db/${name}`));
    if (slot) out.push({ key: decodeName(m[1]), raw: slot.body, at: new Date(Number(m[2])).toISOString(), kind: "kept" });
  }
  return out;
}

// ── Registry ──
export function mirrorRegistry(reg) {
  if (!hasPrivateFileCopy() || !reg) return Promise.resolve();
  let body;
  try { body = JSON.stringify(reg); } catch { return Promise.resolve(); }
  return queue(async () => {
    const F = await fs();
    if (!F) return;
    try { await writeSlotted(F, "registry", body); noteOk(); } catch (e) { noteErr(e); }
  });
}
export async function readRegistryMirror() {
  const F = await fs();
  if (!F) return null;
  const best = await readBestSlot(F, "registry");
  if (!best) return null;
  try { return JSON.parse(best.body); } catch { return null; }
}

// ── Pictures & fonts ("img" | "font") ──
//
// v0.376.6: one file at a time, made only when its turn comes. Before, a
// picture was turned into one big base64 string the moment it was saved,
// and the copy then waited in line. An import of a few hundred pictures
// (or one long video) made every one of those strings at once, the iPhone
// app ran out of memory, the system killed the page and it reloaded,
// mid-import ("none of our pictures came across", then "it keeps
// refreshing"). Now `source` can be the Blob itself (or a function that
// reads it): it's read only when the copy runs, and a Blob is streamed to
// the file in pieces, so the biggest string ever held is one piece. The
// copy is written beside the real one and moved into place last, so a copy
// cut short is never taken for a whole one.
const MEDIA_SLICE_BYTES = 3 * 128 * 1024; // a multiple of 3 → 512 KB of base64
async function blobSliceBase64(slice) {
  const { bytesToBase64 } = await import("@/lib/base64");
  return bytesToBase64(new Uint8Array(await slice.arrayBuffer()));
}
async function writeMediaFile(F, path, id, value) {
  const fs = F.Filesystem;
  const canStream = typeof fs.appendFile === "function" && typeof fs.rename === "function";
  if (!canStream) {
    // Desktop bridge: one write (its file copy has no append), same file.
    let dataUrl = value;
    if (value instanceof Blob) {
      const { blobToBase64 } = await import("@/lib/base64");
      dataUrl = `data:${value.type || "application/octet-stream"};base64,${await blobToBase64(value)}`;
    }
    await writeText(F, path, JSON.stringify({ id, data: dataUrl }));
    return;
  }
  const part = `${path}.part`;
  const target = { path: `${ROOT}/${part}`, directory: F.dir, encoding: F.utf8 };
  if (typeof value === "string") {
    await writeText(F, part, JSON.stringify({ id, data: value }));
  } else {
    const head = JSON.stringify(`data:${value.type || "application/octet-stream"};base64,`).slice(0, -1);
    await fs.writeFile({ ...target, data: `{"id":${JSON.stringify(id)},"data":${head}`, recursive: true });
    for (let off = 0; off < value.size; off += MEDIA_SLICE_BYTES) {
      const piece = await blobSliceBase64(value.slice(off, Math.min(off + MEDIA_SLICE_BYTES, value.size)));
      await nextFrame();
      await fs.appendFile({ ...target, data: piece });
    }
    await fs.appendFile({ ...target, data: '"}' });
  }
  await removeFile(F, path);
  await fs.rename({ from: `${ROOT}/${part}`, to: `${ROOT}/${path}`, directory: F.dir, toDirectory: F.dir });
}

// `source`: a data URL string, a Blob, or a function returning either
// (called when the copy's turn comes). Resolves once the copy is written
// (or skipped); never rejects.
export function mirrorMedia(kind, id, source) {
  if (!hasPrivateFileCopy() || !id || !source) return Promise.resolve();
  if (typeof source === "string" && !source.startsWith("data:")) return Promise.resolve();
  return queue(async () => {
    const F = await fs();
    if (!F) return;
    try {
      const value = typeof source === "function" ? await source() : source;
      const ok = value instanceof Blob ? value.size > 0 : typeof value === "string" && value.startsWith("data:");
      if (!ok) return;
      await writeMediaFile(F, `${kind}/${encodeName(id)}.json`, id, value);
      noteOk();
    } catch (e) { noteErr(e); }
  });
}
export function deleteMediaMirror(kind, id) {
  if (!hasPrivateFileCopy() || !id) return Promise.resolve();
  return queue(async () => {
    const F = await fs();
    if (F) await removeFile(F, `${kind}/${encodeName(id)}.json`);
  });
}
export async function listMediaMirror(kind) {
  const F = await fs();
  if (!F) return [];
  return (await listDir(F, kind))
    .map((n) => n.match(/^(.*)\.json$/))
    .filter(Boolean)
    .map((m) => decodeName(m[1]));
}
export async function readMediaMirror(kind, id) {
  const F = await fs();
  if (!F) return null;
  const text = await readText(F, `${kind}/${encodeName(id)}.json`);
  if (!text) return null;
  try { const o = JSON.parse(text); return typeof o.data === "string" ? o.data : null; } catch { return null; }
}

// Flush pending blobs whenever the app goes to the background — the
// moment Android may kill the process.
let _lifecycleHooked = false;
export async function hookMirrorLifecycle() {
  if (!hasPrivateFileCopy() || _lifecycleHooked) return;
  _lifecycleHooked = true;
  if (isNative()) {
    try {
      const { App } = await import("@capacitor/app");
      await App.addListener("pause", () => { flushMirror(); });
    } catch { /* flush still happens on the debounce */ }
  } else {
    // Desktop: the window closing is the "pause".
    try { window.addEventListener("pagehide", () => { flushMirror(); }); } catch { /* SSR */ }
  }
  try {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flushMirror();
    });
  } catch { /* SSR */ }
}
