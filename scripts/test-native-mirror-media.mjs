#!/usr/bin/env node
// Picture copies in the app's private files (src/lib/nativeMirror.js):
// a Blob is streamed to the file in pieces and comes out as exactly the
// file a one-shot write makes; a copy cut short is never listed as a copy;
// a function source is only read when the copy's turn comes.
//
//   node scripts/test-native-mirror-media.mjs

import assert from "node:assert/strict";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

const src = pathToFileURL(new URL("../src/", import.meta.url).pathname).href;
const STUBS = {
  "@/lib/platform": "export const isNative = () => true; export const hasPrivateFileCopy = () => true;",
  "@capacitor/filesystem": `
    const files = globalThis.__files;
    const fail = () => globalThis.__failAppendAt != null && globalThis.__appends++ >= globalThis.__failAppendAt;
    export const Directory = { Library: "LIB" };
    export const Encoding = { UTF8: "utf8" };
    export const Filesystem = {
      async writeFile({ path, data }) { files.set(path, data); globalThis.__biggest = Math.max(globalThis.__biggest, data.length); },
      async appendFile({ path, data }) { if (fail()) throw new Error("killed"); files.set(path, (files.get(path) || "") + data); globalThis.__biggest = Math.max(globalThis.__biggest, data.length); },
      async readFile({ path }) { if (!files.has(path)) throw new Error("missing"); return { data: files.get(path) }; },
      async deleteFile({ path }) { files.delete(path); },
      async rename({ from, to }) { files.set(to, files.get(from)); files.delete(from); },
      async readdir({ path }) { const pre = path + "/"; return { files: [...files.keys()].filter((k) => k.startsWith(pre) && !k.slice(pre.length).includes("/")).map((k) => ({ name: k.slice(pre.length) })) }; },
    };`,
};
register(`data:text/javascript,${encodeURIComponent(`
  const STUBS = ${JSON.stringify(STUBS)};
  export async function resolve(spec, ctx, next) {
    if (STUBS[spec]) return { url: "data:text/javascript," + encodeURIComponent(STUBS[spec]), shortCircuit: true };
    if (spec.startsWith("@/")) {
      let url = ${JSON.stringify(src)} + spec.slice(2);
      if (!/\\.[a-z]+$/.test(url)) url += ".js";
      return next(url, ctx);
    }
    return next(spec, ctx);
  }
`)}`);
globalThis.__files = new Map();
globalThis.__biggest = 0;
globalThis.__appends = 0;
globalThis.window = { dispatchEvent() {}, addEventListener() {} };
globalThis.requestAnimationFrame = (f) => setTimeout(f, 0);

const { mirrorMedia, readMediaMirror, listMediaMirror } = await import("../src/lib/nativeMirror.js");

// 2 MB of bytes that aren't a multiple of 3 long.
const bytes = new Uint8Array(2 * 1024 * 1024 + 1);
for (let i = 0; i < bytes.length; i++) bytes[i] = (i * 31 + 7) & 255;
const blob = new Blob([bytes], { type: "image/png" });
const expected = `data:image/png;base64,${Buffer.from(bytes).toString("base64")}`;

await mirrorMedia("img", "pic one", blob);
assert.equal(await readMediaMirror("img", "pic one"), expected, "streamed copy reads back as the same data URL");
assert.deepEqual(await listMediaMirror("img"), ["pic one"]);
assert.ok(globalThis.__biggest <= 600 * 1024, `no write bigger than one piece (was ${globalThis.__biggest})`);
const one = [...globalThis.__files.entries()].find(([k]) => k.endsWith(".json"))[1];
assert.equal(one, JSON.stringify({ id: "pic one", data: expected }), "same file a one-shot write makes");

// A string data URL still works.
await mirrorMedia("img", "small", "data:image/gif;base64,R0lGOD");
assert.equal(await readMediaMirror("img", "small"), "data:image/gif;base64,R0lGOD");

// A function source is read only when its turn comes.
let read = false;
const p = mirrorMedia("img", "lazy", async () => { read = true; return blob; });
assert.equal(read, false, "not read up front");
await p;
assert.equal(read, true);
assert.equal(await readMediaMirror("img", "lazy"), expected);

// Killed half way: no copy is listed, and the older complete copy stays.
globalThis.__appends = 0;
globalThis.__failAppendAt = 1;
await mirrorMedia("img", "pic one", new Blob([new Uint8Array(900 * 1024)], { type: "image/jpeg" }));
globalThis.__failAppendAt = null;
assert.equal(await readMediaMirror("img", "pic one"), expected, "previous copy untouched");
await mirrorMedia("img", "torn", (() => { globalThis.__appends = 0; globalThis.__failAppendAt = 1; return blob; })());
globalThis.__failAppendAt = null;
assert.ok(!(await listMediaMirror("img")).includes("torn"), "a copy cut short is never listed");

// Non-data strings and empty blobs are ignored.
await mirrorMedia("img", "x", "https://example.com/a.png");
await mirrorMedia("img", "y", new Blob([]));
assert.ok(!(await listMediaMirror("img")).some((n) => n === "x" || n === "y"));

console.log("native mirror media: ok");
