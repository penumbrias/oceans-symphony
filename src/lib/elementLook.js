// How ONE element of the new house looks (owner, 2026-12-25: "the exact same
// format for the edit menu can be used for every element"). Bars, buttons,
// page panels and widgets are all described with the same keys, so the edit
// menu's Appearance tab (src/house/edit/AppearanceMenu.jsx) is one menu and
// a saved preset fits any of them. The keys are the widget look's own
// (widgetLook.js LOOK_KEYS), with the ones the owner's outline added.
//
//   cleanLook(raw)              a stored look, made safe. Never throws.
//   elementCss(look, at)        its CSS rules for one element
//   pickParts(look, parts)      only the chosen parts of a look (presets)
//
// Pure: no React, no storage. A key that isn't set writes nothing, so an
// element nobody touched is drawn exactly as the house draws it.

const SIDES = ["Top", "Right", "Bottom", "Left"];
const CORNERS = ["TL", "TR", "BR", "BL"];

// Numbers: [min, max]. The unit is px unless the comment says otherwise.
export const LOOK_NUMBERS = Object.freeze({
  fontScale: [50, 250], headerScale: [50, 250], // %
  fontPx: [8, 48], headerPx: [8, 72],
  textOpacity: [0, 100], headerOpacity: [0, 100], bgOpacity: [0, 100], borderOpacity: [0, 100], accentOpacity: [0, 100], gradFromOpacity: [0, 100], gradToOpacity: [0, 100], // %
  textGradAngle: [0, 360], headerGradAngle: [0, 360], gradAngle: [0, 360], // degrees
  bgScale: [5, 400], bgRotate: [0, 270], bgTime: [2, 120], blur: [0, 24], // %, degrees, seconds, px
  padding: [0, 48], margin: [0, 32], gapPx: [0, 48], // a widget keeps its own itemGap, in % (widgetLook.js)
  ...Object.fromEntries(SIDES.flatMap((s) => [[`pad${s}`, [0, 48]], [`margin${s}`, [0, 32]], [`item${s}`, [0, 32]], [`border${s}W`, [0, 12]]])),
  radius: [0, 40], ...Object.fromEntries(CORNERS.map((c) => [`radius${c}`, [0, 40]])),
  outlineW: [0, 12], borderW: [0, 8], shadowDepth: [0, 24],
});
export const LOOK_COLOURS = Object.freeze(["textColor", "textGradFrom", "textGradTo", "headerColor", "headerGradFrom", "headerGradTo", "headerBg", "bg", "gradFrom", "gradTo", "borderColor", "shadowColor", "accent"]);
export const LINE_KINDS = Object.freeze(["solid", "dashed", "dotted", "double"]);
export const SHADOW_KINDS = Object.freeze(["none", "hard", "soft", "glow", "inset"]);
export const PICTURE_FITS = Object.freeze(["cover", "contain", "stretch", "repeat", "custom"]);
export const PICTURE_SPOTS = Object.freeze(["left top", "center top", "right top", "left center", "center", "right center", "left bottom", "center bottom", "right bottom"]);
const FONT_STYLES = ["bold", "light", "italic", "underline", "strikethrough", "smallcaps", "uppercase"];
const LENGTH = /^\d{1,4}(?:\.\d{1,2})?(?:px|%|rem|vw|vh)$/;
export const LENGTH_KEYS = Object.freeze(["minW", "maxW", "minH", "maxH"]);
const HEX = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
export const MAX_PICTURES = 12;

const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
export const isSet = (v) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && !v.length);
const num = (v, lo, hi) => {
  if (!isSet(v) || typeof v === "boolean") return null;
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n * 10) / 10)) : null;
};
// A font stack or a picture address goes into a rule, so nothing in it may
// end the declaration.
const cssSafe = (s) => typeof s === "string" && s.length > 0 && s.length < 400 && !/[;{}<>\\\n]/.test(s);

/** A stored look, cleaned: known keys only, numbers clamped, junk left out. */
export function cleanLook(raw) {
  const out = {};
  if (!isObj(raw)) return out;
  for (const [k, [lo, hi]] of Object.entries(LOOK_NUMBERS)) { const n = num(raw[k], lo, hi); if (n != null) out[k] = n; }
  for (const k of LOOK_COLOURS) if (typeof raw[k] === "string" && HEX.test(raw[k])) out[k] = raw[k];
  for (const k of ["font", "headerFont"]) if (cssSafe(raw[k])) out[k] = raw[k];
  for (const k of ["fontStyles", "headerFontStyles"]) {
    const list = Array.isArray(raw[k]) ? raw[k].filter((s) => FONT_STYLES.includes(s)) : [];
    if (list.length) out[k] = [...new Set(list)];
  }
  if (raw.textSplit === true || raw.textSplit === "true") out.textSplit = true;
  for (const k of LENGTH_KEYS) if (typeof raw[k] === "string" && LENGTH.test(raw[k])) out[k] = raw[k];
  if (LINE_KINDS.includes(raw.borderStyle)) out.borderStyle = raw.borderStyle;
  if (SHADOW_KINDS.includes(raw.shadow)) out.shadow = raw.shadow;
  if (["left", "center", "right"].includes(raw.halign)) out.halign = raw.halign;
  if (["top", "center", "bottom"].includes(raw.valign)) out.valign = raw.valign;
  if (cssSafe(raw.bgImage)) out.bgImage = raw.bgImage;
  const more = Array.isArray(raw.bgImages) ? raw.bgImages.filter(cssSafe).slice(0, MAX_PICTURES) : [];
  if (more.length) out.bgImages = more;
  if (PICTURE_FITS.includes(raw.bgSize)) out.bgSize = raw.bgSize;
  if (PICTURE_SPOTS.includes(raw.bgPos)) out.bgPos = raw.bgPos;
  if (typeof raw.css === "string" && raw.css.trim() && raw.css !== "none" && !/[{}<]/.test(raw.css)) out.css = raw.css.slice(0, 4000);
  return out;
}

// ── The parts of a look ──────────────────────────────────────────────
// One list behind the menu's sections, their Reset, and what a preset can
// carry or be asked to apply ("a user can apply only the font settings").
export const LOOK_PARTS = Object.freeze([
  { id: "text", label: "Text", keys: ["font", "fontScale", "fontPx", "fontStyles", "textColor", "textOpacity", "textGradFrom", "textGradTo", "textGradAngle",
    "headerFont", "headerScale", "headerPx", "headerFontStyles", "headerColor", "headerOpacity", "headerGradFrom", "headerGradTo", "headerGradAngle", "textSplit"] },
  { id: "background", label: "Background", keys: ["bg", "bgOpacity", "gradFrom", "gradTo", "gradAngle", "gradFromOpacity", "gradToOpacity", "headerBg", "bgImage", "bgImages", "bgSize", "bgPos", "bgScale", "bgRotate", "bgTime", "blur"] },
  { id: "spacing", label: "Spacing", keys: ["padding", ...SIDES.map((s) => `pad${s}`), "margin", ...SIDES.map((s) => `margin${s}`), "gapPx", ...SIDES.map((s) => `item${s}`), "halign", "valign"] },
  { id: "shape", label: "Shape", keys: ["radius", ...CORNERS.map((c) => `radius${c}`), ...LENGTH_KEYS] },
  { id: "outline", label: "Outline", keys: ["outlineW", ...SIDES.map((s) => `border${s}W`), "borderStyle", "borderColor", "borderOpacity", "borderW"] },
  { id: "shadow", label: "Shadow", keys: ["shadow", "shadowDepth", "shadowColor"] },
  { id: "colours", label: "Highlight", keys: ["accent", "accentOpacity"] },
  { id: "css", label: "Your own CSS", keys: ["css"] },
]);
export const partKeys = (id) => LOOK_PARTS.find((p) => p.id === id)?.keys || [];
export const ALL_LOOK_KEYS = Object.freeze(LOOK_PARTS.flatMap((p) => p.keys));

/** Only the chosen parts of a look; a part the look doesn't touch is left out. */
export function pickParts(look = {}, parts = LOOK_PARTS.map((p) => p.id)) {
  const out = {};
  for (const id of parts) for (const k of partKeys(id)) if (isSet(look[k])) out[k] = look[k];
  return out;
}
/** The parts a look has something to say about. */
export const partsIn = (look = {}) => LOOK_PARTS.filter((p) => p.keys.some((k) => k !== "textSplit" && isSet(look[k]))).map((p) => p.id);
/** The patch that lays a preset's chosen parts over an element: those parts become the preset's, the rest stay. */
export function presetPatch(look, parts) {
  const patch = {};
  for (const id of parts || partsIn(look)) {
    if (!partsIn(look).includes(id)) continue;
    for (const k of partKeys(id)) patch[k] = isSet(look[k]) ? look[k] : "";
  }
  return patch;
}

// ── CSS ──────────────────────────────────────────────────────────────
export function withOpacity(colour, pct) {
  if (!isSet(pct) || Number(pct) >= 100) return colour;
  return `color-mix(in srgb, ${colour} ${Math.max(0, Number(pct))}%, transparent)`;
}
export function shadowCss(kind, depth, colour, house = "var(--house-outline, rgb(0 0 0 / 0.5))") {
  const d = isSet(depth) ? Number(depth) : 3;
  const c = colour || house;
  if (kind === "none" || !d) return "none";
  if (kind === "soft") return `0 ${d}px ${d * 3}px ${c}`;
  if (kind === "glow") return `0 0 ${d * 3}px ${c}`;
  if (kind === "inset") return `inset 0 1px ${d * 2}px ${c}`;
  return `${d}px ${d}px 0 ${c}`;
}
export function pictureSize(look) {
  if (look.bgSize === "stretch") return "100% 100%";
  if (look.bgSize === "custom") return `${look.bgScale ?? 50}% auto`;
  if (look.bgSize === "repeat") return look.bgScale ? `${look.bgScale}% auto` : "auto";
  return look.bgSize === "contain" ? "contain" : "cover";
}
export const picturesOf = (look) => [look?.bgImage, ...(Array.isArray(look?.bgImages) ? look.bgImages : [])].filter(isSet);

function fontDecls(styles, { font, colour, opacity } = {}) {
  const d = [];
  const has = (s) => Array.isArray(styles) && styles.includes(s);
  if (font) d.push(`font-family:${font}`);
  if (has("bold")) d.push("font-weight:700"); else if (has("light")) d.push("font-weight:300");
  if (has("italic")) d.push("font-style:italic");
  if (has("smallcaps")) d.push("font-variant:small-caps");
  if (has("uppercase")) d.push("text-transform:uppercase");
  const line = [has("underline") && "underline", has("strikethrough") && "line-through"].filter(Boolean).join(" ");
  if (line) d.push(`text-decoration-line:${line}`);
  if (colour) d.push(`color:${withOpacity(colour, opacity)}`);
  return d;
}
/** Letters filled with a gradient. Only for elements that hold words and nothing else. */
export const gradientText = (from, to, angle) => `background-image:linear-gradient(${angle ?? 90}deg, ${from}, ${to});background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-shadow:none`;
// The words inside a box: leaves only, never a control, a badge or an avatar.
export const LEAF_TEXT = ":is(p,span,small,strong,em,dt,dd,td,label):not(:empty,:has(*),[style*=\"background\"],[class*=\"badge\"],[class*=\"avatar\"],button *,a *,[aria-hidden=\"true\"])";

const TEXT_SIZES = { xs: 0.75, sm: 0.875, md: 1, lg: 1.125, xl: 1.375, "2xl": 1.75 };

/**
 * One element's rules.
 *   sel      its selector            body    where its contents sit
 *   heads    its titles              items   the row or list its items are in (flex)
 *   strip    the strip behind them   texts   a bar's own words, sized and drawn directly
 *   item     one item                resolve picture address → something CSS can load, or null
 *   colours  false in high contrast: every colour and picture is left out
 *   skip     keys drawn some other way (the bars' own variables)
 */
export function elementCss(raw, { sel, body = sel, heads, strip, texts, textBase, items, item, column = false, resolve = (u) => u, colours = true, skip = [], name = "x" }) {
  const l = cleanLook(raw);
  for (const k of skip) delete l[k];
  const rules = [];
  const box = [], inner = [];
  const add = (s, d) => { if (d.length && s) rules.push(`${s}{${d.join(";")}}`); };
  const px = (k) => `${l[k]}px`;
  // One value for every side, then each side that has its own.
  const sides = (list, all, sideKey, rule) => {
    if (l[all] != null) list.push(`${rule("")}:${px(all)}`);
    for (const s of SIDES) if (l[sideKey(s)] != null) list.push(`${rule(`-${s.toLowerCase()}`)}:${px(sideKey(s))}`);
  };

  // Shape
  if (l.radius != null) box.push(`border-radius:${px("radius")}`);
  CORNERS.forEach((c, i) => { if (l[`radius${c}`] != null) box.push(`border-${["top-left", "top-right", "bottom-right", "bottom-left"][i]}-radius:${px(`radius${c}`)}`); });
  if (l.minW) box.push(`min-width:${l.minW}`);
  if (l.maxW) box.push(`max-width:${l.maxW}`, "width:100%", "justify-self:center", "align-self:center");
  if (l.minH) box.push(`min-height:${l.minH}`);
  if (l.maxH) { box.push(`max-height:${l.maxH}`); inner.push("overflow-y:auto"); }
  // The title strip's top corners follow the box's.
  if (strip && (l.radius != null || l.radiusTL != null || l.radiusTR != null)) add(strip, ["border-top-left-radius:inherit", "border-top-right-radius:inherit"]);
  // Outline
  sides(box, "outlineW", (s) => `border${s}W`, (at) => `border${at}-width`);
  const lined = l.outlineW != null || SIDES.some((s) => l[`border${s}W`] != null);
  if (l.borderStyle || lined) box.push(`border-style:${l.borderStyle || "solid"}`);
  if (colours && l.borderColor) box.push(`border-color:${withOpacity(l.borderColor, l.borderOpacity)}`);
  if (l.borderW != null) box.push(`--house-border-w:${px("borderW")}`);
  // Shadow
  if (l.shadow || l.shadowDepth != null || (l.shadowColor && colours)) box.push(`box-shadow:${shadowCss(l.shadow || "hard", l.shadowDepth, colours ? l.shadowColor : null)}`);
  // Spacing
  sides(inner, "padding", (s) => `pad${s}`, (at) => `padding${at}`);
  sides(box, "margin", (s) => `margin${s}`, (at) => `margin${at}`);
  if (l.halign && !items) inner.push(`text-align:${l.halign}`);
  if (l.valign && !items) inner.push(`align-content:${l.valign === "top" ? "start" : l.valign === "bottom" ? "end" : "center"}`);
  const flex = { left: "flex-start", top: "flex-start", center: "center", right: "flex-end", bottom: "flex-end" };
  if (items) {
    const main = column ? l.valign : l.halign, cross = column ? l.halign : l.valign;
    add(items, [
      ...(l.gapPx != null ? [`gap:${px("gapPx")}`] : []),
      ...(main ? [`justify-content:safe ${flex[main]}`] : []), ...(cross ? [`align-items:${flex[cross]}`] : []),
    ]);
    // Lined up together, the stretch between two ends gives way.
    if (main) add(`${items} > :is(.hk-tool-push,.hk-status-spacer)`, ["flex:0 0 0px"]);
  } else if (l.gapPx != null) {
    add(`${body} > * + *`, [`margin-top:${px("gapPx")}`]);
    add(`${body} :is(ul,ol) > li + li`, [`margin-top:${px("gapPx")}`]);
  }
  const one = item || `${body} :is(ul,ol) > li`;
  add(one, SIDES.filter((s) => l[`item${s}`] != null).map((s) => `margin-${s.toLowerCase()}:${px(`item${s}`)}`));
  // Background
  if (colours) {
    if (l.bg) box.push(`background-color:${withOpacity(l.bg, l.bgOpacity)}`);
    const grad = l.gradFrom && l.gradTo ? `linear-gradient(${l.gradAngle ?? 135}deg, ${withOpacity(l.gradFrom, l.gradFromOpacity)}, ${withOpacity(l.gradTo, l.gradToOpacity)})` : null;
    const pics = picturesOf(l).map((u) => resolve(u, l.bgRotate || 0)).filter(Boolean).map((u) => `url("${String(u).replace(/["\\\n]/g, "")}")`);
    if (pics.length || grad) {
      const layer = (p) => [p, grad].filter(Boolean).join(", ");
      const each = (v, g) => [pics.length ? v : null, grad ? g : null].filter(Boolean).join(", ");
      box.push(`background-image:${layer(pics[0])}`, `background-size:${each(pictureSize(l), "100% 100%")}`, `background-position:${each(l.bgPos || "center", "center")}`, `background-repeat:${each(l.bgSize === "repeat" ? "repeat" : "no-repeat", "no-repeat")}`);
      if (pics.length > 1) {
        // Several pictures take turns. Someone who asked for less motion
        // keeps the first one.
        const n = pics.length, id = `el-pics-${name.replace(/[^a-z0-9]/gi, "-")}`;
        const frames = pics.map((p, i) => `${Math.round((i / n) * 1e4) / 100}%, ${Math.round(((i + 0.92) / n) * 1e4) / 100}%{background-image:${layer(p)}}`).join("");
        rules.push(`@keyframes ${id}{${frames}100%{background-image:${layer(pics[0])}}}`);
        rules.push(`@media (prefers-reduced-motion:no-preference){${sel}{animation:${id} ${(l.bgTime || 8) * n}s infinite}}`);
      }
    }
    if (strip && l.headerBg) add(strip, [`background-color:${l.headerBg}`]);
    if (l.blur) box.push(`backdrop-filter:blur(${px("blur")})`, `-webkit-backdrop-filter:blur(${px("blur")})`);
    if (l.accent) box.push(`--house-accent:${withOpacity(l.accent, l.accentOpacity)}`, `--house-accent-text:${l.accent}`);
  }
  // Text. Until headings are split off they wear the body's font, style and colour.
  const headStyles = l.textSplit ? l.headerFontStyles : [...new Set([...(l.fontStyles || []), ...(l.headerFontStyles || [])])];
  const headFont = l.headerFont || (l.textSplit ? null : l.font);
  if (l.font) box.push(`--house-font-body:${l.font}`, `--house-font-value:${l.font}`);
  if (headFont) box.push(`--house-font-label:${headFont}`);
  const words = fontDecls(l.fontStyles, { font: l.font, colour: colours ? l.textColor : null, opacity: l.textOpacity });
  if (!texts) inner.push(...words);
  if (colours && l.textColor) box.push(`--house-text:${withOpacity(l.textColor, l.textOpacity)}`, `--house-muted:${withOpacity(l.textColor, Math.round((l.textOpacity ?? 100) * 0.8))}`);
  const scale = l.fontPx != null ? l.fontPx / 14 : l.fontScale != null ? l.fontScale / 100 : null;
  if (texts) {
    if (l.fontPx != null) words.push(`font-size:${l.fontPx}px`);
    else if (l.fontScale != null && textBase) words.push(`font-size:calc(${textBase} * ${l.fontScale / 100})`);
    if (colours && l.textGradFrom && l.textGradTo) words.push(gradientText(l.textGradFrom, l.textGradTo, l.textGradAngle));
    add(texts, words);
  } else if (scale != null) {
    const r = (n) => Math.round(n * 1000) / 1000;
    for (const [k, v] of Object.entries(TEXT_SIZES)) inner.push(`--house-text-${k}:${r(v * scale)}rem`);
    inner.push(`--house-px-label:${r(0.8125 * scale)}rem`, `font-size:${r(0.875 * scale)}rem`);
  }
  if (heads) {
    const own = l.textSplit || l.headerColor;
    const head = fontDecls(headStyles, { font: headFont, colour: colours ? l.headerColor || (own ? null : l.textColor) : null, opacity: l.headerColor ? l.headerOpacity : l.textOpacity });
    if (l.headerPx != null) head.push(`font-size:${l.headerPx}px`);
    else if (l.headerScale != null) head.push(`font-size:${Math.round(0.8125 * l.headerScale * 10) / 1000}rem`);
    else if (!l.textSplit && l.fontPx != null) head.push(`font-size:${l.fontPx}px`);
    else if (!l.textSplit && l.fontScale != null && !texts) head.push(`font-size:${Math.round(0.8125 * l.fontScale * 10) / 1000}rem`);
    if (colours && l.headerGradFrom && l.headerGradTo) head.push(gradientText(l.headerGradFrom, l.headerGradTo, l.headerGradAngle));
    else if (colours && !own && l.textGradFrom && l.textGradTo) head.push(gradientText(l.textGradFrom, l.textGradTo, l.textGradAngle));
    add(heads, head);
  }
  if (!texts && colours && l.textGradFrom && l.textGradTo) add(`${body} ${LEAF_TEXT}`, [gradientText(l.textGradFrom, l.textGradTo, l.textGradAngle)]);
  if (l.css) box.push(l.css.replace(/;\s*$/, ""));
  if (body === sel) add(sel, [...box, ...inner]);
  else { add(sel, box); add(body, inner); }
  return { css: rules.join("\n"), look: l };
}
