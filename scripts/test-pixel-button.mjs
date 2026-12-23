#!/usr/bin/env node
// The drawn buttons (src/lib/pixelButton.js) against the owner's button
// sheet, 2026-12-21: these rows are copied from the drawing.
//
//   node scripts/test-pixel-button.mjs

import assert from "node:assert/strict";
import { artPixel, fullPixel, boxImage, boxPixels, cornerSteps, pixelButtonVars } from "../src/lib/pixelButton.js";

let ran = 0;
const test = (name, fn) => { fn(); ran++; console.log(`ok   ${name}`); };
const trim = (rows) => rows.map((r) => r.trimEnd());

const ROUND = `
    ...
  .......
 .........
 .........s
...........s
...........s
...........ss
 .........sss
 .........sss
  .......sss
   s...sssss
    sssssss
      sss`.slice(1).split("\n");
const TILE = `
    ................
  ....................
 ......................
 ......................s
........................s
........................s
${Array(14).fill("........................ss").join("\n")}
 ......................sss
 ......................sss
  ....................sss
   s................sssss
    ssssssssssssssssssss
      ssssssssssssssss`.slice(1).split("\n");
const TAB = `
    ...................
  .......................
 .........................
 .........................s
...........................s
...........................s
${Array(7).fill("...........................ss").join("\n")}`.slice(1).split("\n");

test("the round button, the tile and the tab are the sheet's, pixel for pixel", () => {
  assert.deepEqual(trim(boxPixels(11, 11)), ROUND);
  assert.deepEqual(trim(boxPixels(24, 24)), TILE);
  assert.deepEqual(trim(boxPixels(27, 13, { tab: true })), TAB);
});

test("pressed goes down onto its shadow, as in the sheet's second frame", () => {
  const up = boxPixels(24, 24), dn = boxPixels(24, 24, { down: true });
  assert.equal(up.length, dn.length);
  assert.ok(!dn.join("").includes("s"));
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) assert.equal(dn[y + 2][x + 2] === ".", up[y][x] === ".");
});

test("an outline goes round inside the shape, solid, dashed, dotted or double", () => {
  const n = (o) => boxPixels(24, 24, { line: 1, ...o }).join("").split("o").length - 1;
  assert.ok(n({}) > 70 && n({ lineStyle: "dashed" }) < n({}));
  const dbl = boxPixels(24, 24, { line: 3, lineStyle: "double" })[12];
  assert.ok(dbl.startsWith("o.o."));
});

test("one art pixel is always whole screen pixels", () => {
  for (const dpr of [1, 1.25, 1.5, 2, 2.625, 3, 3.5]) {
    for (const size of [24, 32, 48, 72]) {
      for (const t of [1, 1.5, 2]) {
        const n = artPixel(size, dpr, t) * dpr;
        assert.ok(Math.abs(n - Math.round(n)) < 0.001, `${size} at ${dpr}`);
        assert.ok(artPixel(size, dpr, t) * 24 >= size * t * 0.97);
      }
    }
  }
  assert.equal(artPixel(32, 1), 2);
  assert.equal(artPixel(32, 3), 1.3333);
});

test("full pixel: three sizes, each its own, always whole screen pixels", () => {
  for (const dpr of [1, 1.25, 1.5, 2, 2.625, 3, 3.5]) for (const t of [1, 1.3]) {
    const [s, m, l] = ["s", "m", "l"].map((k) => fullPixel(k, dpr, t));
    assert.ok(s < m && m < l, `${dpr}`);
    for (const n of [s, m, l]) assert.ok(Math.abs(n * dpr - Math.round(n * dpr)) < 0.001);
  }
  assert.equal(fullPixel("m", 3), 2);
});

test("any corner keeps to whole pixels, and nothing breaks at the ends", () => {
  for (let r = 0; r <= 11; r++) {
    const s = cornerSteps(r);
    assert.equal(s.length, r);
    s.forEach((n, i) => assert.ok(Number.isInteger(n) && (!i || n <= s[i - 1])));
    for (const lineStyle of ["solid", "dashed"]) for (const shadow of [0, 4]) for (const line of [0, 2]) {
      const { image, slice } = boxImage({ face: "#111111", cast: "#222222", outline: "#333333" }, { corners: r, shadow, line, lineStyle });
      assert.match(image, /^url\("data:image\/svg\+xml,[^"#<>']+"\)$/);
      assert.ok(slice >= 1);
    }
  }
});

test("the person's own button settings win", () => {
  const bar = { face: "#112A3E", cast: "#2C567C", glyph: "#4A7CB2", shade: "#315E8B", hover: "#1", down: "#3" };
  const c = { ...bar, frame: bar, text: "#fff", on: "#2", onCast: "#7", danger: "#4", dangerCast: "#5", outline: "#6", lift: (x) => x, readable: () => "#fff", shadeOf: () => "#888888" };
  const v = pixelButtonVars(c, { bg: "#ABCDEF", ink: "#123456", shadow: 0 }, { dpr: 2 });
  assert.ok(v["--pb"].includes("%23ABCDEF") && !v["--pb"].includes("%232C567C"));
  assert.equal(v["--pb-glyph"], "#123456");
  assert.equal(pixelButtonVars(c)["--pb-glyph"], "#4A7CB2");
});

console.log(`\n${ran} passed`);
