// What each element of the new house answers when the one Appearance menu
// (AppearanceMenu.jsx) asks: its values, its limits, and which settings do
// nothing for it, with the reason. The menu never changes; only these do.
// Pure but for `edit`, the frame's draft (useFrameEdit.js).

import { BAR_NUMBERS, BAR_SIDES, BAR_SIZES, barSide, BUTTON_NUMBERS, BUTTON_PRESETS, applyButtonPreset, buttonPresetOf, clampBarSize, FRAME_BARS, FRAME_NAMES, BUTTON_NAMES, frameGet, withFrameNames } from "@/lib/frameLook";
import { ALL_LOOK_KEYS, LENGTH_KEYS, LOOK_NUMBERS, isSet, pickParts } from "@/lib/elementLook";
import { EVERY_PANEL, withPanel } from "@/lib/panelLook";
import { isSupportPanel } from "@/house/edit/elements";

const SIDES = ["Top", "Right", "Bottom", "Left"];
const each = (pre, post = "") => SIDES.map((s) => `${pre}${s}${post}`);
const UNITS = (k) => (/Opacity$|Scale$/.test(k) ? "%" : /Angle$|Rotate$/.test(k) ? "°" : k === "bgTime" ? "s" : "px");
const USUAL = {
  fontScale: 100, headerScale: 100, fontPx: 14, headerPx: 13, textOpacity: 100, headerOpacity: 100, bgOpacity: 100, borderOpacity: 100, accentOpacity: 100, gradFromOpacity: 100, gradToOpacity: 100,
  textGradAngle: 90, headerGradAngle: 90, gradAngle: 135, bgScale: 50, bgTime: 8, padding: 12, outlineW: 1, borderW: 1, shadowDepth: 3,
};
/** [min, max, unset, step, unit] of any setting, where an element has nothing special to say. */
export function usualRange(k) {
  const [min, max] = LOOK_NUMBERS[k] || [0, 100];
  return [min, max, USUAL[k] ?? 0, /Angle$/.test(k) ? 5 : 1, UNITS(k)];
}
const refuse = (why, keys) => Object.fromEntries(keys.map((k) => [k, why]));

const HEAD_KEYS = ["headerFont", "headerScale", "headerPx", "headerFontStyles", "headerColor", "headerOpacity", "headerGradFrom", "headerGradTo", "headerGradAngle", "textSplit"];
const BODY_KEYS = ["font", "fontScale", "fontPx", "fontStyles", "textColor", "textOpacity", "textGradFrom", "textGradTo", "textGradAngle"];
const PICTURE_KEYS = ["gradFrom", "gradTo", "gradAngle", "gradFromOpacity", "gradToOpacity", "bgImage", "bgImages", "bgSize", "bgPos", "bgScale", "bgRotate", "bgTime", "blur"];
const ARRANGE = ["layered", "zLayer", "boxRotate", "snap"];
const BUTTON_SIZE = ["size", "step", "pixels"];
const ART = ["waveKind", "wave", "waveEdge", "logoTop", "logoBottom"];

function finish(a, no, colours = {}) {
  return {
    ...a,
    can: (k) => no[k] || true,
    range: a.range || usualRange,
    colour: (k) => colours[k],
    lookFor: (parts) => pickParts(Object.fromEntries(ALL_LOOK_KEYS.map((k) => [k, a.get(k)])), parts),
    owns: ALL_LOOK_KEYS.some((k) => isSet(a.get(k))) || a.ownsMore,
  };
}
const hex = (v) => (typeof v === "string" && /^#[0-9a-f]{3,8}$/i.test(v.trim()) ? v.trim() : undefined);

// ── A bar ────────────────────────────────────────────────────────────
export function barAdapter(edit, bar, { wave = "off", openButtons } = {}) {
  const { kind, layout, look, tokens } = edit;
  const p = look[bar], vars = tokens?.vars || {};
  const lim = BAR_SIZES[kind][bar], sides = BAR_SIDES[bar];
  const head = bar === "head", phone = kind === "phone";
  const art = head && wave === "sprite" ? edit.waveNow.colours : null;
  const named = bar === "tools" || bar === "rail";
  const noNames = named && !(edit.attrs?.[`data-names-${bar}`] !== undefined);
  const no = {
    ...refuse("This bar has no title of its own", head && phone ? [] : HEAD_KEYS),
    ...(noNames ? refuse("No names show on this bar yet. Buttons, Content turns them on", BODY_KEYS) : {}),
    ...refuse("This bar has no title strip", ["headerBg"]),
    ...refuse("A bar has no lines inside", ["borderW"]),
    ...refuse("Bars reach from edge to edge; Size and place sets the rest", LENGTH_KEYS),
    ...refuse("Buttons, in the list at the top, sets this for every bar", [...BUTTON_SIZE, "controlScale", "ink"]),
    ...refuse("Bars stay at the edges, so Support is always in reach", ARRANGE),
    ...refuse("Not for the bars: Support and the way back live on them", ["css"]),
    ...(sides ? {} : refuse("This bar stays where it is", ["side"])),
    ...(head ? refuse("The logo and the wave fill this bar to its edges", ["padding", ...each("pad"), "valign"]) : refuse("Only the top bar has the wave and the logo", ART)),
    ...(head && wave !== "off" ? refuse("The wave covers it. Wave and logo, below, turns it off", PICTURE_KEYS) : {}),
    ...(head && !phone ? refuse("The menus fill this bar", ["halign"]) : {}),
    ...(head && !art ? refuse("Only the drawn wave has its own edge and logo colours", ["waveEdge", "logoTop", "logoBottom"]) : {}),
    ...(head && wave === "off" ? refuse("The wave is off", ["wave"]) : {}),
  };
  const get = (k) => {
    if (k === "thick") return layout[bar] == null ? undefined : Math.round(layout[bar] * 16);
    if (k === "waveKind") return head ? edit.ownWave || undefined : undefined;
    if (k === "side") return sides ? barSide(layout, bar) : undefined;
    return frameGet(p, bar, k);
  };
  const lay = (l, patch) => {
    const next = { ...l };
    if ("thick" in patch) { const n = clampBarSize(kind, bar, patch.thick === "" ? null : patch.thick / 16); if (n == null || n === lim[2]) delete next[bar]; else next[bar] = n; }
    if ("side" in patch && sides) { if (!patch.side || patch.side === sides[0]) delete next[`${bar}Side`]; else next[`${bar}Side`] = patch.side; }
    return next;
  };
  const line = vars["--house-bar-line"] ? 0 : 1; // the drawing's own bars have no outline
  return finish({
    id: bar, get,
    set: (patch, key) => edit.change((now) => {
      const { thick: _thick, side: _side, waveKind, ...rest } = patch;
      return { ...("waveKind" in patch ? { wave: waveKind || null } : {}), look: Object.keys(rest).length ? withFrameNames(now.look, bar, rest) : now.look, layout: lay(now.layout, patch) };
    }, key && `${bar}:${key}`),
    range: (k) => {
      if (k === "thick") return [lim[0] * 16, lim[1] * 16, lim[2] * 16, 2, "px"];
      const own = BAR_NUMBERS[FRAME_NAMES[k]];
      if (!own) return usualRange(k);
      return [own[0], own[1], k === "outlineW" ? line : k === "shadowDepth" ? (p?.more?.shadow ? 3 : 0) : own[2], 1, k === "fontScale" ? "%" : "px"];
    },
    fix: (k) => (openButtons && k === "pixels" ? { label: "Open Buttons", run: openButtons } : null),
    house: { shadow: "hard", waveKind: edit.waveUsual },
    thickLabel: bar === "rail" ? "Width" : "Height",
    sides: sides?.map((s) => ({ value: s, label: s[0].toUpperCase() + s.slice(1) })),
    colourFrom: (k) => (!art || !(ART.includes(k) || k === "bg") ? null : edit.waveNow.themed && !/^logo/.test(k) ? "From your theme" : "As drawn"),
    ownsMore: !!p || (head && !!edit.ownWave) || layout[bar] != null || layout[`${bar}Side`] != null,
  }, no, {
    bg: art?.sky || hex(vars[`--house-bar-${bar}`]) || hex(vars["--house-panel"]), textColor: hex(vars["--house-text"]), borderColor: hex(vars["--house-outline"]),
    shadowColor: hex(vars["--house-outline"]), accent: hex(vars["--house-accent"]), wave: art?.wave, waveEdge: art?.waveEdge, logoTop: art?.logoTop, logoBottom: art?.logoBottom,
  });
}

// ── The buttons on every bar ─────────────────────────────────────────
export function buttonsAdapter(edit, { usePixelLook } = {}) {
  const p = edit.look.buttons, pixel = edit.tokens?.look === "pixel";
  const no = {
    ...refuse("Buttons hold drawings. Their names take each bar's own text", [...HEAD_KEYS, ...BODY_KEYS]),
    ...refuse("A button is one drawn shape in one colour", ["bgOpacity", ...PICTURE_KEYS, "headerBg", "borderOpacity"]),
    ...refuse("The drawing fills its button; each bar has its own spacing", ["padding", ...each("pad"), "margin", ...each("margin"), ...each("item"), "halign", "valign"]),
    ...refuse("Every corner and side of a button is drawn alike", ["radiusTL", "radiusTR", "radiusBR", "radiusBL", ...each("border", "W"), "borderW"]),
    ...refuse("Button size, below, sets both", LENGTH_KEYS),
    ...refuse("Buttons keep the hard shadow you drew", ["shadow"]),
    ...refuse("Buttons use Icon and Background colour", ["accent", "accentOpacity"]),
    ...refuse("Each bar has its own size and place", ["thick", "side"]),
    ...refuse("Button size, above, sets it", ["controlScale"]),
    ...refuse("Each bar's Content tab sets where its buttons go", ARRANGE),
    ...refuse("Only the top bar has the wave and the logo", ART),
    ...refuse("Not for the buttons: Support is one of them", ["css"]),
    ...(pixel ? {} : refuse("Your app is on the Smooth look, which has no drawn pixels. Display options → Look switches back any time", ["pixels", "step"])),
  };
  const on = buttonPresetOf(edit.look);
  return finish({
    id: "buttons", get: (k) => frameGet(p, "buttons", k),
    set: (patch, key) => edit.change((now) => ({ look: withFrameNames(now.look, "buttons", patch) }), key && `buttons:${key}`),
    range: (k) => { const own = BUTTON_NUMBERS[BUTTON_NAMES[k]]; return own ? [own[0], own[1], own[2], 1, k === "size" ? "px" : ""] : usualRange(k); },
    fix: (k) => (!pixel && usePixelLook && k === "pixels" ? { label: "Switch to the Pixel look", run: usePixelLook } : null),
    house: { shadow: "hard" },
    shapes: BUTTON_PRESETS.map((s) => ({ id: s.id, label: s.label, on: on === s.id, apply: () => edit.change((now) => ({ look: applyButtonPreset(now.look, s.id) })) })),
    ownsMore: !!p,
  }, no);
}

// ── A panel of the page, or every one ────────────────────────────────
export function panelAdapter(edit, id) {
  const own = edit.panels[id], every = id === EVERY_PANEL ? null : edit.panels[EVERY_PANEL];
  const vars = edit.tokens?.vars || {};
  const no = {
    ...refuse("Buttons, in the list at the top, sets the bars' buttons", [...BUTTON_SIZE, "controlScale", "ink"]),
    ...refuse("Its page lays the panels out; Shape has its width and height", ["thick", "side"]),
    ...refuse("Panels sit side by side on their page", ARRANGE),
    ...refuse("Only the top bar has the wave and the logo", ART),
    ...(isSupportPanel(id) ? refuse("Not for Support's panels, so help can't be hidden", ["css"]) : {}),
  };
  return finish({
    id: `p:${id}`, get: (k) => own?.[k],
    set: (patch, key) => edit.change((now) => ({ panels: withPanel(now.panels, id, patch) }), key && `p:${id}:${key}`),
    range: (k) => { const r = usualRange(k); return every?.[k] != null && typeof every[k] === "number" ? [r[0], r[1], every[k], r[3], r[4]] : r; },
    house: { shadow: every?.shadow || "none" },
    colourFrom: (k) => (every?.[k] ? "From Every panel" : null),
    ownsMore: !!own,
  }, no, {
    bg: hex(vars["--house-panel"]), headerBg: hex(vars["--house-title"]), textColor: hex(vars["--house-text"]), headerColor: hex(vars["--house-muted"]),
    borderColor: hex(vars["--house-outline"]), shadowColor: hex(vars["--house-outline"]), accent: hex(vars["--house-accent"]),
    ...Object.fromEntries(Object.entries(every || {}).filter(([, v]) => hex(v))),
  });
}

// ── Several at once ──────────────────────────────────────────────────
// A value they don't share reads as not set; setting it sets it on every
// one that can wear it, in one undo step.
export function severalAdapter(list) {
  const same = (vals) => (vals.every((v) => JSON.stringify(v) === JSON.stringify(vals[0])) ? vals[0] : undefined);
  const able = (k) => list.filter((a) => a.can(k) === true);
  const a = {
    id: "several",
    get: (k) => { const on = able(k); return on.length ? same(on.map((x) => x.get(k))) : undefined; },
    set: (patch, key) => list.forEach((x, i) => {
      const mine = Object.fromEntries(Object.entries(patch).filter(([k]) => k === "textSplit" || x.can(k) === true));
      if (Object.keys(mine).length) x.set(mine, key || (i ? "several" : null));
    }),
    can: (k) => (able(k).length ? true : list.length ? list[0].can(k) : "Pick what to change first"),
    range: (k) => (able(k)[0] || list[0])?.range(k) || usualRange(k),
    colour: (k) => able(k)[0]?.colour(k),
    house: same(list.map((x) => x.house)) || { shadow: "none" },
    lookFor: (parts) => pickParts(Object.fromEntries(ALL_LOOK_KEYS.map((k) => [k, a.get(k)])), parts),
    owns: list.some((x) => x.owns),
  };
  // Bars only share a height, never a side.
  const can = a.can;
  a.can = (k) => (k === "side" ? "Each one has its own place" : can(k));
  return a;
}
export { FRAME_BARS };
