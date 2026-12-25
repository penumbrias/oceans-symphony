// The new house frame's own look and sizes (owner, 2026-12-21: the red
// lines on the layout drawing are handles, each resizable and movable in
// edit mode, "including appearance customization"; the buttons' outline,
// shadow, corners and spacing all adjustable). Pure: no React, no storage.
//
// Two halves, kept where their kind of setting already lives:
//   look    SystemSettings.ui_pixel.frame: { head, tools, rail, status,
//           buttons }, each a few optional values. It is paint, so it goes
//           with the pixel look's other keys (backups, Share this look).
//   layout  symphony_house_layout_v1 `frame`: { phone, studio }, each the
//           bars' sizes (rem) and sides. It belongs to one device, so it
//           sits beside the docks (src/house/frame/dockPrefs.js writes it).
//
// Everything is optional; unset is the house's own. Values are clamped on
// the way in and on the way out, and Support can't be sized or moved away.

import { cleanLook, withOpacity } from "./elementLook.js";
import { cleanItems, FRAME_ITEM_BARS } from "./frameItems.js";

export const FRAME_BARS = Object.freeze(["head", "tools", "rail", "status"]);
export const FRAME_PARTS = Object.freeze([...FRAME_BARS, "buttons"]);
export const LINE_STYLES = Object.freeze(["solid", "dashed", "dotted", "double"]);
export const ALIGNS = Object.freeze(["left", "center", "right"]);

// Number fields: [min, max, the house's own value].
export const BAR_NUMBERS = Object.freeze({
  line: [0, 6, 1], shadow: [0, 8, 0], corners: [0, 24, 0], pad: [0, 16, 4], margin: [0, 16, 0], textSize: [80, 160, 100],
});
export const BUTTON_NUMBERS = Object.freeze({
  // Size is on-screen px; the rest count the drawing's own pixels
  // (src/lib/pixelButton.js), so any of them stays pixel art.
  size: [24, 72, 32], gap: [0, 12, 0], corners: [0, 11, 4], line: [0, 3, 0], shadow: [0, 4, 2],
});
// "full": the drawn buttons with pixels big enough to see, in steps instead
// of a sliding size (src/lib/pixelButton.js). Unset: fine pixels, any size.
export const BUTTON_STEPS = Object.freeze(["s", "m", "l"]);
export const FULL_SIZE = Object.freeze({ s: 36, m: 48, l: 60 });
const BAR_COLOURS = ["bg", "ink", "lineColour", "shadowColour"];
// The top bar also has the wave's own colours (src/lib/wavePalette.js).
export const WAVE_COLOURS = Object.freeze(["wave", "waveEdge"]);
export const LOGO_COLOURS = Object.freeze(["logoTop", "logoBottom"]);
const HEAD_COLOURS = [...BAR_COLOURS, ...WAVE_COLOURS, ...LOGO_COLOURS];
const BUTTON_COLOURS = ["bg", "ink", "lineColour", "shadowColour"];
export const partNumbers = (part) => (part === "buttons" ? BUTTON_NUMBERS : BAR_NUMBERS);

const HEX = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const clampNum = (v, lo, hi) => {
  if (v === "" || v == null || typeof v === "boolean") return null;
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : null;
};

// The edit menu speaks one set of names (elementLook.js); the bars' first
// settings were stored under these, and still are, so nothing moves.
export const FRAME_NAMES = Object.freeze({
  outlineW: "line", borderStyle: "lineStyle", borderColor: "lineColour", shadowDepth: "shadow", shadowColor: "shadowColour",
  radius: "corners", padding: "pad", margin: "margin", fontScale: "textSize", textColor: "ink", bg: "bg",
});
export const BUTTON_NAMES = Object.freeze({
  outlineW: "line", borderStyle: "lineStyle", borderColor: "lineColour", shadowDepth: "shadow", shadowColor: "shadowColour",
  radius: "corners", gapPx: "gap", bg: "bg", ink: "ink", size: "size", pixels: "pixels", step: "step",
});
// The top bar's own: the wave's and the logo's colours, and how the title lines up.
const HEAD_NAMES = Object.freeze({ ...FRAME_NAMES, wave: "wave", waveEdge: "waveEdge", logoTop: "logoTop", logoBottom: "logoBottom", halign: "align" });
const namesFor = (part) => (part === "buttons" ? BUTTON_NAMES : part === "head" ? HEAD_NAMES : FRAME_NAMES);
const NAMED = new Set(Object.keys(FRAME_NAMES));

/** A stored `ui_pixel.frame`, cleaned. Never throws; junk is left out. */
export function readFrameLook(raw) {
  const out = {};
  if (!isObj(raw)) return out;
  for (const part of FRAME_PARTS) {
    const src = raw[part];
    if (!isObj(src)) continue;
    const p = {};
    for (const [k, [lo, hi]] of Object.entries(partNumbers(part))) {
      const n = clampNum(src[k], lo, hi);
      if (n != null) p[k] = Math.round(n);
    }
    for (const k of part === "buttons" ? BUTTON_COLOURS : part === "head" ? HEAD_COLOURS : BAR_COLOURS) if (typeof src[k] === "string" && HEX.test(src[k])) p[k] = src[k];
    if (LINE_STYLES.includes(src.lineStyle)) p.lineStyle = src.lineStyle;
    if (part === "status" && src.version === false) p.version = false; // the version number, shown unless switched off
    if (part === "buttons" && (src.names === "on" || src.names === "off")) p.names = src.names; // names under the tools: unset follows the bar's size
    // The rest of the one Appearance menu, kept under `more` with its own names.
    if (part !== "buttons") {
      const more = Object.fromEntries(Object.entries(cleanLook(src.more)).filter(([k]) => !NAMED.has(k)));
      if (Object.keys(more).length) p.more = more;
    }
    // What the bar holds and in which order, one list per kind of screen.
    if (FRAME_ITEM_BARS.includes(part) && isObj(src.items)) {
      const items = {};
      for (const kind of FRAME_KINDS) if (Array.isArray(src.items[kind])) items[kind] = cleanItems(src.items[kind]);
      if (Object.keys(items).length) p.items = items;
    }
    if (part === "buttons" && src.pixels === "full") p.pixels = "full";
    if (part === "buttons" && BUTTON_STEPS.includes(src.step) && src.step !== "m") p.step = src.step;
    if (part === "head" && ALIGNS.includes(src.align)) p.align = src.align;
    if (Object.keys(p).length) out[part] = p;
  }
  return out;
}

/** The same change by the edit menu's names: the bars' first settings keep their stored names, the rest go under `more`. */
export function frameGet(p, part, key) {
  const name = namesFor(part)[key];
  return name ? p?.[name] : p?.more?.[key];
}
export function withFrameNames(look, part, patch) {
  const next = { ...(isObj(look) ? look : {}) };
  const p = { ...(isObj(next[part]) ? next[part] : {}) };
  const more = { ...(isObj(p.more) ? p.more : {}) };
  const names = namesFor(part);
  for (const [k, v] of Object.entries(patch)) {
    const at = names[k] ? p : more, key = names[k] || k;
    if (v === null || v === undefined || v === "" || (Array.isArray(v) && !v.length)) delete at[key]; else at[key] = v;
  }
  if (Object.keys(more).length) p.more = more; else delete p.more;
  if (Object.keys(p).length) next[part] = p; else delete next[part];
  return readFrameLook(next);
}

/** What elementCss draws of a bar: everything frameVars can't say. */
export function barLook(p, bar) {
  const l = { ...(p?.more || {}) };
  const bring = (...keys) => { for (const k of keys) if (p?.[FRAME_NAMES[k]] != null) l[k] = p[FRAME_NAMES[k]]; };
  if (l.shadow) bring("shadowDepth", "shadowColor");
  if (["Top", "Right", "Bottom", "Left"].some((s) => l[`border${s}W`] != null)) bring("borderStyle");
  if (bar === "tools" || bar === "rail") bring("fontScale");
  return l;
}

/** One change to the look: `value` null, undefined or "" goes back to the house's own. */
export function withFrameLook(look, parts, key, value) {
  const next = { ...(isObj(look) ? look : {}) };
  for (const part of Array.isArray(parts) ? parts : [parts]) {
    if (!FRAME_PARTS.includes(part)) continue;
    const p = { ...(isObj(next[part]) ? next[part] : {}) };
    if (value === null || value === undefined || value === "") delete p[key];
    else p[key] = value;
    if (Object.keys(p).length) next[part] = p;
    else delete next[part];
  }
  return readFrameLook(next);
}

// ── Sizes and sides (per device) ─────────────────────────────────────
// In rem. The smallest always holds one whole tool, so a bar can never be
// dragged shut with Support on it: 44 px on a phone; on a computer the
// drawn button and its space (the CSS keeps 44 px there under a finger).
// The bottom bar holds no tool, only words and Edit page, so it is slimmer
// than the others and can go down to one line (owner, 2026-12-23).
export const FRAME_KINDS = Object.freeze(["phone", "studio"]);
export const BAR_SIZES = Object.freeze({
  phone: { head: [2.75, 7, 2.75], tools: [2.75, 6, 2.75], rail: [2.75, 6, 2.75], status: [1.5, 5, 2] },
  studio: { head: [2, 8, 2], tools: [2.5, 6, 2.5], rail: [2.5, 9, 2.5], status: [1.5, 5, 2] },
});
export const BAR_SIDES = Object.freeze({ rail: ["left", "right"], tools: ["top", "bottom"] });

export const clampBarSize = (kind, bar, v) => {
  const lim = BAR_SIZES[kind]?.[bar];
  if (!lim) return null;
  const n = clampNum(v, lim[0], lim[1]);
  return n == null ? null : Math.round(n * 16) / 16;
};

/** One kind's stored sizes and sides, cleaned. */
export function readFrameLayout(raw, kind) {
  const out = {};
  if (!isObj(raw)) return out;
  for (const bar of FRAME_BARS) {
    const n = clampBarSize(kind, bar, raw[bar]);
    if (n != null) out[bar] = n;
  }
  for (const [bar, sides] of Object.entries(BAR_SIDES)) {
    const k = `${bar}Side`;
    if (sides.includes(raw[k]) && raw[k] !== sides[0]) out[k] = raw[k];
  }
  return out;
}
export const barSize = (layout, kind, bar) => layout?.[bar] ?? BAR_SIZES[kind][bar][2];
export const barSide = (layout, bar) => layout?.[`${bar}Side`] ?? BAR_SIDES[bar]?.[0];

// ── Ready-made button looks (the top of the edit menu) ───────────────
export const BUTTON_PRESETS = Object.freeze([
  { id: "tiles", label: "Tiles", buttons: null },
  { id: "flat", label: "Flat", buttons: { shadow: 0 } },
  { id: "outlined", label: "Outlined", buttons: { line: 1, shadow: 0 } },
  { id: "round", label: "Round", buttons: { corners: 11 } },
  { id: "square", label: "Square", buttons: { corners: 0, shadow: 2 } },
]);
const SHAPE_KEYS = Object.keys(BUTTON_NUMBERS);
export function buttonPresetOf(look) {
  const b = look?.buttons || {};
  return BUTTON_PRESETS.find((p) => SHAPE_KEYS.every((k) => (b[k] ?? BUTTON_NUMBERS[k][2]) === (p.buttons?.[k] ?? BUTTON_NUMBERS[k][2])))?.id || null;
}
/** A preset changes the buttons' shape and keeps their colours. */
export function applyButtonPreset(look, id) {
  const p = BUTTON_PRESETS.find((x) => x.id === id);
  if (!p) return look;
  const colours = Object.fromEntries(Object.entries(look?.buttons || {}).filter(([k]) => !SHAPE_KEYS.includes(k)));
  return readFrameLook({ ...look, buttons: { ...colours, ...(p.buttons || {}) } });
}

// ── CSS variables ────────────────────────────────────────────────────
function lum(hex) {
  let h = String(hex).slice(1);
  if (h.length < 6) h = [...h].map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** Words that read on a picked background when no text colour was picked. */
export const readableOn = (hex) => (lum(hex) > 0.18 ? "#101418" : "#FFFFFF");

/**
 * The variables the frame's CSS reads: --hb-<bar>-… and --ht-… (tools).
 * Only what was set is written, so unset keeps the stylesheet's own.
 * `colours: false` (high contrast) leaves every colour out.
 */
export function frameVars(look, layout, kind, { colours = true } = {}) {
  const v = {};
  const l = readFrameLook(look);
  const px = (n) => `${n}px`;
  for (const bar of FRAME_BARS) {
    const p = l[bar] || {};
    const n = `--hb-${bar}`;
    if (p.line != null) v[`${n}-line`] = px(p.line);
    if (p.lineStyle) v[`${n}-line-style`] = p.lineStyle;
    if (p.corners != null) v[`${n}-corner`] = px(p.corners);
    if (p.pad != null) v[`${n}-pad`] = px(p.pad);
    if (p.margin != null) v[`${n}-margin`] = px(p.margin);
    if (p.shadow != null) v[`${n}-shadow`] = px(p.shadow);
    if (p.textSize != null) v[`${n}-text`] = String(p.textSize / 100);
    if (p.align) v[`${n}-align`] = p.align;
    if (colours) {
      if (p.bg) v[`${n}-bg`] = withOpacity(p.bg, p.more?.bgOpacity);
      if (p.ink || p.bg) v[`${n}-ink`] = p.ink ? withOpacity(p.ink, p.more?.textOpacity) : readableOn(p.bg);
      if (p.wave) v[`${n}-wave`] = p.wave;
      if (p.lineColour) v[`${n}-line-colour`] = withOpacity(p.lineColour, p.more?.borderOpacity);
      if (p.shadowColour) v[`${n}-shadow-colour`] = p.shadowColour;
    }
    if (layout?.[bar] != null) v[`${n}-size`] = `${clampBarSize(kind, bar, layout[bar])}rem`;
  }
  // The pixel look draws the buttons' shape and colours into their pictures
  // (pixelButtonVars); these are the space between them, and the rounded
  // buttons of the smooth look, which has no pixels.
  const b = l.buttons || {};
  if (b.gap != null) v["--ht-gap"] = String(b.gap);
  if (b.pixels === "full") v["--ht-size"] = px(FULL_SIZE[b.step || "m"]);
  else if (b.size != null) v["--ht-size"] = px(b.size);
  if (b.corners != null) v["--ht-corner"] = px(b.corners * 2);
  if (b.line != null) v["--ht-line"] = px(b.line);
  if (b.lineStyle) v["--ht-line-style"] = b.lineStyle;
  if (b.shadow != null) v["--ht-shadow"] = px(b.shadow * 1.5);
  if (colours) {
    if (b.bg) v["--ht-bg"] = b.bg;
    if (b.ink || b.bg) v["--ht-ink"] = b.ink || readableOn(b.bg);
    if (b.lineColour) v["--ht-line-colour"] = b.lineColour;
    if (b.shadowColour) v["--ht-shadow-colour"] = b.shadowColour;
  }
  return v;
}

// ── The edit's own history (undo, redo), as a pure reducer ───────────
export const sameFrame = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// `more`: what else the draft holds (the panels' looks, Home's list, the icon set).
export function startFrameEdit(look, layout, more = {}) {
  const now = { look: readFrameLook(look), layout: layout || {}, ...more };
  return { start: now, now, past: [], future: [], key: null, at: 0 };
}
/** `key` groups one drag or slider sweep into a single undo step. */
export function stepFrameEdit(s, change, key = null, at = Date.now()) {
  const now = { ...s.now, ...change };
  if (sameFrame(now, s.now)) return s;
  const joins = key && key === s.key && at - s.at < 800;
  return { ...s, now, past: joins ? s.past : [...s.past.slice(-49), s.now], future: [], key, at };
}
export function undoFrameEdit(s) {
  if (!s.past.length) return s;
  return { ...s, now: s.past[s.past.length - 1], past: s.past.slice(0, -1), future: [s.now, ...s.future], key: null };
}
export function redoFrameEdit(s) {
  if (!s.future.length) return s;
  return { ...s, now: s.future[0], past: [...s.past, s.now], future: s.future.slice(1), key: null };
}
export const frameEditChanged = (s) => !!s && !sameFrame(s.now, s.start);
