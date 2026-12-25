// The one edit menu (v0.407.0): what an element shows and how it looks.
//   node scripts/test-house-elements.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ALL_LOOK_KEYS, cleanLook, elementCss, LOOK_PARTS, pickParts, presetPatch } from "../src/lib/elementLook.js";
import { barItems, HOUSE_ITEMS, shownItems, withItems } from "../src/lib/frameItems.js";
import { homeList, readHome, readPanels, withHomeList, withPanel } from "../src/lib/panelLook.js";
import { readFrameLook, sameFrame } from "../src/lib/frameLook.js";
import { lookToStyle, lookExtraCss, resolveUserStyles, shadowOf, SHADOW_PRESETS } from "../src/lib/widgetLook.js";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("an element nobody touched writes no CSS", () => {
  assert.equal(elementCss({}, { sel: ".x", body: ".x > b" }).css, "");
  assert.deepEqual(cleanLook("junk"), {});
});
test("nothing stored can end its rule and start another", () => {
  const { css } = elementCss({ font: "a;}body{display:none", bg: "red;}", bgImage: 'x");}*{', css: "color:red}*{display:none", maxW: "10px;}" }, { sel: ".x" });
  assert.equal(css, "");
});
test("a preset changes only the chosen parts, and all of those", () => {
  const look = { font: "Georgia", radius: 8, shadow: "soft" };
  const p = presetPatch(look, ["text"]);
  assert.equal(p.font, "Georgia");
  assert.ok(!("radius" in p) && !("shadow" in p));
  assert.equal(p.textColor, "", "the rest of the part goes back to unset");
  assert.deepEqual(pickParts(look, ["shape"]), { radius: 8 });
  assert.equal(new Set(ALL_LOOK_KEYS).size, ALL_LOOK_KEYS.length);
});
test("Support, the way back and the more menu can't be hidden", () => {
  for (const kind of ["phone", "studio"]) {
    const hidden = HOUSE_ITEMS[kind].rail.map((i) => ({ id: i.id, off: true }));
    assert.ok(shownItems({ items: { [kind]: hidden } }, "rail", kind).some((i) => i.id === "page:support"));
    assert.ok(shownItems({ items: { [kind]: [] } }, "rail", kind).some((i) => i.id === "page:support"), "nor left out");
    assert.ok(shownItems({ items: { [kind]: [{ id: "edit", off: true }] } }, "status", kind).some((i) => i.id === "edit"));
  }
  assert.ok(shownItems({ items: { phone: [{ id: "more", off: true }] } }, "head", "phone").some((i) => i.id === "more"));
});
test("a greyed Drawing row offers the step that makes it work", async () => {
  const src = read("src/house/edit/elementAdapters.js");
  assert.match(src, /label: "Open Buttons"/);
  assert.match(src, /!pixel && usePixelLook && k === "pixels"/);
  assert.match(read("src/house/edit/AppearanceMenu.jsx"), /<details className="em-offrow">/, "every other greyed row says why on tap");
});
test("the open pages' tabs can be shown or hidden on both kinds of screen", () => {
  for (const kind of ["phone", "studio"]) {
    assert.ok(shownItems({}, "head", kind).some((i) => i.id === "tabs"));
    assert.ok(!shownItems({ items: { [kind]: [{ id: "tabs", off: true }] } }, "head", kind).some((i) => i.id === "tabs"));
  }
  assert.match(read("src/house/phone/HousePhoneFrame.jsx"), /<PageTabs/);
});
test("a bar's list keeps its order, names and hidden buttons, per kind of screen", () => {
  const list = [{ id: "write", name: "Diary" }, { id: "home" }, { id: "checkin", off: true }, { id: "page:todo" }, { id: "home" }, { id: "<b>" }];
  const look = readFrameLook(withItems({}, "tools", "phone", list));
  const got = barItems(look.tools, "tools", "phone");
  assert.deepEqual(got.slice(0, 4).map((i) => i.id), ["write", "home", "checkin", "page:todo"]);
  assert.equal(got[0].name, "Diary");
  assert.equal(got[2].off, true);
  assert.deepEqual(barItems(look.tools, "tools", "studio"), HOUSE_ITEMS.studio.tools.map((i) => ({ ...i })), "the computer keeps its own");
  assert.ok(sameFrame(withItems(look, "tools", "phone", null), {}));
});
test("the hidden version number (v0.405.0) stays hidden", () => {
  assert.ok(!shownItems({ version: false }, "status", "phone").some((i) => i.id === "version"));
  assert.ok(shownItems({}, "status", "phone").some((i) => i.id === "version"));
});
test("panels and Home lists: cleaned, and unset means the house's own", () => {
  const p = withPanel({}, "home-status", { title: "How we are", latest: false, radius: 6 });
  assert.deepEqual(readPanels(p), p);
  assert.deepEqual(withPanel(p, "home-status", { title: "", latest: "", radius: "" }), {});
  const list = homeList({}, "phone", "today");
  const hid = withHomeList({}, "phone", "today", list.map((i) => (i.id === "guide" ? { ...i, off: true } : i)));
  assert.ok(homeList(readHome(hid), "phone", "today").find((i) => i.id === "guide").off);
  assert.deepEqual(homeList(hid, "studio", "today"), homeList({}, "studio", "today"));
  assert.deepEqual(withHomeList(hid, "phone", "today", null), {});
});
test("widgets: the new keys draw, and an old look draws exactly as before", () => {
  assert.equal(shadowOf({ shadow: "soft" }), SHADOW_PRESETS.soft);
  assert.deepEqual(lookToStyle({ bgImage: "a.png" }).backgroundPosition, "center");
  assert.equal(lookToStyle({ bgImage: "a.png" }).backgroundSize, "cover");
  assert.equal(lookToStyle({ fontPx: 14 }).fontSize, "16px");
  assert.match(lookToStyle({ shadowDepth: 6 })["--v2-shadow"], /^6px 6px 0/);
  assert.equal(lookExtraCss({}, ".w"), "");
  assert.match(lookExtraCss({ textGradFrom: "#ffffff", textGradTo: "#000000" }, ".w"), /linear-gradient/);
});
test("a preset made on a bar keeps what only bars and panels have", () => {
  const [s] = resolveUserStyles([{ id: "a", label: "A", look: { margin: 4, gapPx: 6, radius: 3, junk: 1 } }]);
  assert.deepEqual(s.look, { radius: 3, margin: 4, gapPx: 6 });
});
test("one Appearance menu, for everything", () => {
  const menu = read("src/house/edit/AppearanceMenu.jsx");
  assert.match(read("src/house/frame/FrameEditor.jsx"), /<AppearanceMenu /);
  assert.match(read("src/house/edit/HouseWidgetMenu.jsx"), /<AppearanceMenu /);
  assert.match(menu, /<OffRow /, "a row that does nothing is greyed, not hidden");
  for (const p of LOOK_PARTS.filter((x) => x.id !== "colours")) assert.ok(menu.includes(`title="${p.label}"`), p.label);
});
test("a failed save shows whatever the bottom bar hides", () => {
  assert.match(read("src/house/frame/FrameStatus.jsx"), /health\.ok \? null : \(\s*<StatusButton key="failed"/);
});
