#!/usr/bin/env node
// The new house frame's edit mode (v0.402.0): what may be saved, that
// saving bars never touches the docks or anything unknown in the same
// field, undo/redo, and the icon sets. Pure; nothing real is written.
//
//   node scripts/test-house-frame-edit.mjs

import assert from "node:assert/strict";
import fs from "node:fs";
import zlib from "node:zlib";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

const src = pathToFileURL(new URL("../src/", import.meta.url).pathname).href;
register(`data:text/javascript,${encodeURIComponent(`
  export async function resolve(spec, ctx, next) {
    if (spec.startsWith("@/")) {
      let url = ${JSON.stringify(src)} + spec.slice(2);
      if (!/\\.[a-z]+$/.test(url)) url += ".js";
      return next(url, ctx);
    }
    return next(spec, ctx);
  }
`)}`);

const F = await import("../src/lib/frameLook.js");
const W = await import("../src/lib/wavePalette.js");
const D = await import("../src/house/frame/dockPrefs.js");
const { readPixelLook } = await import("../src/lib/pixelLook.js");
const { TILE_ICONS } = await import("../src/house/kit/frame/sprites/tileIcons.js");
const { BACKUP_LS_KEYS } = await import("../src/lib/backupKeys.js");
const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

function memStore(init = {}) {
  const m = new Map(Object.entries(init));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
}
let ran = 0;
const test = (name, fn) => { fn(); ran++; console.log(`ok   ${name}`); };

test("a stored look is cleaned: numbers clamped, colours checked, junk left out", () => {
  for (const junk of [null, undefined, "x", 3, [], { head: "x", nope: { line: 1 } }]) assert.deepEqual(F.readFrameLook(junk), {});
  const l = F.readFrameLook({ rail: { line: 99, corners: "4", bg: "red", ink: "#abc", lineStyle: "wavy", align: "left" }, buttons: { size: 1, shadow: 2 } });
  assert.deepEqual(l, { rail: { line: 6, corners: 4, ink: "#abc" }, buttons: { size: 24, shadow: 2 } });
});

test("full pixel buttons and the hidden version are kept, and only when they differ", () => {
  assert.deepEqual(F.readFrameLook({ buttons: { pixels: "full", step: "l" }, status: { version: false } }), { buttons: { pixels: "full", step: "l" }, status: { version: false } });
  assert.deepEqual(F.readFrameLook({ buttons: { pixels: "yes", step: "m" }, status: { version: true } }), {});
  assert.deepEqual(F.withFrameLook({}, ["status"], "version", false), { status: { version: false } });
  assert.deepEqual(F.applyButtonPreset({ buttons: { pixels: "full", step: "s" } }, "flat").buttons, { pixels: "full", step: "s", shadow: 0 });
});

test("the old dialogs keep their upward half on a phone, or their foot leaves the screen", () => {
  const css = fs.readFileSync(new URL("../src/house/phone/phone.css", import.meta.url), "utf8");
  const rule = css.slice(css.indexOf('[data-os-dialog][data-state="open"] {')).split("}")[0];
  assert.ok(!/transform:\s*none|translate:\s*none/.test(rule));
});

test("the wave and logo colours belong to the top bar only", () => {
  const c = { wave: "#ff0000", waveEdge: "#00ff00", logoTop: "#0000ff", logoBottom: "#123456" };
  assert.deepEqual(F.readFrameLook({ head: { ...c, wave2: "#fff" }, tools: c }), { head: c });
  assert.deepEqual(F.readFrameLook({ head: { wave: "red" } }), {});
  assert.equal(F.frameVars({ head: c }, {}, "phone")["--hb-head-wave"], "#ff0000");
  assert.equal(F.frameVars({ head: c }, {}, "phone", { colours: false })["--hb-head-wave"], undefined);
});

test("recolouring the wave changes its palette and not one pixel", () => {
  for (const f of ["logo", "tile"]) {
    const file = fs.readFileSync(new URL(`../src/house/kit/frame/sprites/wave-${f}.png`, import.meta.url));
    const url = `data:image/png;base64,${file.toString("base64")}`;
    assert.equal(W.recolourWave(url, W.waveColours(null)), url); // as drawn
    const c = W.waveColours({ bg: "#102030", wave: "#f0a", waveEdge: "#405060", logoTop: "#708090", logoBottom: "#a0b0c0" });
    const out = Buffer.from(W.recolourWave(url, c).split(",")[1], "base64");
    const at = file.indexOf("PLTE") + 4;
    assert.equal(out.length, file.length);
    assert.equal(out.subarray(at, at + 15).toString("hex"), "102030405060ff00aa708090a0b0c0");
    assert.ok(out.subarray(0, at).equals(file.subarray(0, at)));
    const len = file.readUInt32BE(at - 8);
    assert.ok(out.subarray(at + len + 4).equals(file.subarray(at + len + 4)));
    assert.equal(out.readUInt32BE(at + len), zlib.crc32(out.subarray(at - 4, at + len)));
  }
  assert.equal(W.recolourWave("junk", W.waveColours({ wave: "#fff" })), "junk");
  assert.equal(W.waveColours({ wave: "#FFFFFF", bg: "#000000" }).waveEdge, "#8C8C8C"); // between the two
});

test("clearing the last value of a part removes the part", () => {
  const l = F.withFrameLook({}, ["head", "rail"], "bg", "#112233");
  assert.deepEqual(l, { head: { bg: "#112233" }, rail: { bg: "#112233" } });
  assert.deepEqual(F.withFrameLook(l, "head", "bg", null), { rail: { bg: "#112233" } });
});

test("no bar can shrink under one whole tool", () => {
  for (const bar of F.FRAME_BARS) assert.equal(F.clampBarSize("phone", bar, 0), bar === "status" ? 1.5 : 2.75);
  assert.ok(F.BAR_SIZES.phone.status[2] < F.BAR_SIZES.phone.tools[2], "the bottom bar is slimmer than the others");
  for (const bar of ["tools", "rail"]) assert.equal(F.clampBarSize("studio", bar, 0), 2.5);
  for (const kind of F.FRAME_KINDS) {
    for (const bar of F.FRAME_BARS) assert.ok(F.BAR_SIZES[kind][bar][2] >= F.BAR_SIZES[kind][bar][0]);
  }
});

test("unset writes no variables; high contrast leaves colours out", () => {
  assert.deepEqual(F.frameVars({}, {}, "phone"), {});
  const v = F.frameVars({ rail: { bg: "#ffffff", line: 2 } }, { rail: 4 }, "phone", { colours: false });
  assert.deepEqual(v, { "--hb-rail-line": "2px", "--hb-rail-size": "4rem" });
  assert.equal(F.frameVars({ rail: { bg: "#ffffff" } }, {}, "phone")["--hb-rail-ink"], F.readableOn("#ffffff"));
});

test("a ready-made look keeps the picked colours", () => {
  const l = F.applyButtonPreset({ buttons: { bg: "#112233", gap: 9 } }, "outlined");
  assert.deepEqual(l.buttons, { bg: "#112233", line: 1, shadow: 0 });
  assert.equal(F.buttonPresetOf(l), "outlined");
  assert.equal(F.buttonPresetOf({}), "tiles");
});

test("undo and redo; one drag is one step", () => {
  let s = F.startFrameEdit({}, {});
  s = F.stepFrameEdit(s, { layout: { rail: 3 } }, "size:rail", 1000);
  s = F.stepFrameEdit(s, { layout: { rail: 4 } }, "size:rail", 1100);
  s = F.stepFrameEdit(s, { layout: { rail: 5 } }, "size:rail", 9000);
  assert.equal(s.past.length, 2);
  s = F.undoFrameEdit(s);
  assert.equal(s.now.layout.rail, 4);
  s = F.undoFrameEdit(s);
  assert.equal(F.frameEditChanged(s), false);
  s = F.redoFrameEdit(F.redoFrameEdit(s));
  assert.equal(s.now.layout.rail, 5);
});

test("saving the bars keeps the docks, the other frame and anything unknown", () => {
  const before = { v: 1, later: { a: 1 }, pages: { "/": { left: { shown: true } } }, frame: { studio: { rail: 5 }, tv: { rail: 1 } } };
  const store = memStore({ [D.HOUSE_LAYOUT_KEY]: JSON.stringify(before) });
  D.saveFrameLayout("phone", { rail: 4, railSide: "right" }, { storage: store, now: 7 });
  const after = JSON.parse(store.getItem(D.HOUSE_LAYOUT_KEY));
  assert.deepEqual(after, { ...before, frame: { ...before.frame, phone: { rail: 4, railSide: "right", _ut: 7 } } });
  D.saveDock("/", "right", { shown: false }, { storage: store });
  assert.deepEqual(D.frameLayoutFor(D.loadLayout(store), "phone"), { rail: 4, railSide: "right" });
});

test("an unreadable field is kept aside before it is written over", () => {
  const store = memStore({ [D.HOUSE_LAYOUT_KEY]: "{oops" });
  assert.ok(D.saveFrameLayout("phone", { rail: 4 }, { storage: store }));
  assert.equal(store.getItem(D.HOUSE_LAYOUT_KEPT_KEY), "{oops");
  const full = { getItem: () => null, setItem: () => { throw new Error("full"); } };
  assert.equal(D.saveFrameLayout("phone", { rail: 4 }, { storage: full }), null, "a refused write says so");
});

test("sizes are in backups; the look and the icon set are read from the settings", () => {
  assert.ok(BACKUP_LS_KEYS.includes(D.HOUSE_LAYOUT_KEY));
  const p = readPixelLook({ ui_pixel: { icons: "pixel", frame: { rail: { line: 3 } } } });
  assert.equal(p.icons, "pixel");
  assert.deepEqual(p.frame, { rail: { line: 3 } });
  assert.equal(readPixelLook({ ui_pixel: { icons: "nope" } }).icons, undefined);
});

test("every tile a tool or page asks for is on the sheet", () => {
  const code = read("src/house/kit/frame/TileIcons.jsx");
  for (const map of ["TILE_FOR_KEY", "TILE_FOR_PAGE"]) {
    const body = code.slice(code.indexOf(`${map} =`)).split("};")[0].split("})")[0];
    const names = [...body.matchAll(/:\s*"([\w-]+)"/g)].map((m) => m[1]);
    assert.ok(names.length > 5, `${map} was read`);
    for (const n of names) assert.ok(TILE_ICONS[n], `${map}: ${n} is drawn`);
  }
});

const { themeWave, headerWave } = await import("../src/house/frame/waveTheme.js");
test("the wave follows the theme unless a colour was chosen", () => {
  const t = (o) => ({ roles: { page: "#0A1F14", wave: "#22C55E", text: "#EFFFF4" }, paint: { tokens: { swatches: { drawn: false }, ...o } } });
  assert.equal(themeWave(t({ swatches: { drawn: true } })), null); // Night: as drawn
  assert.equal(themeWave({ ...t({}), highContrast: true }), null);
  assert.equal(themeWave(t({})).sky, "#0A1F14");
  assert.equal(themeWave(t({ waveOwn: "#22C55E" })).wave, "#22C55E"); // their own, exactly
  const bar = headerWave(t({}), { wave: "#FF00AA", bg: "#101010" }).colours; // the top bar's own win
  assert.deepEqual([bar.wave.toUpperCase(), bar.sky.toUpperCase()], ["#FF00AA", "#101010"]);
});

test("Support is never caught by the edit mode", () => {
  assert.match(read("src/house/frame/useFrameEdit.js"), /closest\?\.\('a\[href="\/grounding"\]'\)/);
});

console.log(`\n${ran} passed`);
