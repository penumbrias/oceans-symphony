// The new house's colour roles and fonts, from the person's paint (step 1.1).
// PURE: paint in (translatePaint's result), roles out. Writes nothing.
//
//   houseTokens(paint, { look, highContrast }) →
//     { look, variant, roles, fonts, shape, vars, failures, adjusted }
//
// - roles: page, panel, raised, sunken, well, text, muted, accent, accentText,
//   onAccent, danger, dangerText, onDanger, focus, border, divider,
//   bevelLight, bevelDark, outline, wave, good, info, note.
// - vars: the CSS custom properties to set on the [data-house] root.
// - failures: promised pairs still under their minimum (should be empty).
// - adjusted: roles the house drew in a readable shade instead of the
//   person's exact colour, for the sample page to say so.

import { mix } from "@/house/paint/translate";
import { readableOnAll, onFill, roleFailures, worstRatio as worst } from "@/house/tokens/contrast";
import { CONTRAST } from "@/house/tokens/scales";
import { pixelButtonVars } from "@/lib/pixelButton";
import { SMALL_ICONS } from "@/house/kit/frame/sprites/smallIcons";

// The pixel look's two fonts (owner, 2026-11-28: "distinct header and body
// fonts, but both a pixel style"; 2026-12-03: VT323 and Pixelify, then
// "swap the heading/body fonts"): VT323 for labels and headings, Pixelify
// Sans for body text. The one place Pixelify is named (building code §7,
// §9). Onboarding will let people pick their own app fonts.
export const PIXEL_LABEL_FONT = "'VT323', 'Atkinson Hyperlegible', monospace";
export const PIXEL_BODY_FONT = "'Pixelify Sans', 'Atkinson Hyperlegible', sans-serif";
// The house's body font when the person hasn't chosen one (decision 3). The
// approved mockups (board 01-Main, 08-Phone) set body text in Atkinson
// Hyperlegible under Pixelify labels, so that pair is the house default.
export const HOUSE_BODY_FONT = "'Atkinson Hyperlegible', 'Inter', system-ui, sans-serif";

// Legacy short keys the old font picker stored (useAccessibility.js).
const LEGACY_FONTS = {
  inter: "'Inter', sans-serif",
  system: "system-ui, -apple-system, sans-serif",
  atkinson: "'Atkinson Hyperlegible', sans-serif",
  opendyslexic: "OpenDyslexic, 'Atkinson Hyperlegible', sans-serif",
  nunito: "'Nunito', sans-serif",
};
const fontCss = (v) => (v ? LEGACY_FONTS[v] || v : null);
// Body fonts chosen for reading ease: with one of these, labels use it too,
// so a person who picked OpenDyslexic sees no pixel letters (board 33, R2).
// Atkinson Hyperlegible is NOT on this list any more: the mockups pair it
// with the pixel labels, and it is the house's own default body font.
// Easy-read mode (fonts.easyRead) still takes the pixel letters out.
const EASY_READ = /opendyslexic|lexend|comic/i;

// High contrast (Accessibility → High contrast) replaces the paint with
// fixed colours, as the old house does (index.css html.a11y-high-contrast).
const HIGH_CONTRAST = {
  dark: { page: "#000000", panel: "#000000", raised: "#1A1A1A", sunken: "#000000", text: "#FFFFFF", muted: "#E0E0E0", accent: "#7DB3FF", danger: "#FF8A80", border: "#FFFFFF", outline: "#FFFFFF" },
  light: { page: "#FFFFFF", panel: "#FFFFFF", raised: "#F0F0F0", sunken: "#FFFFFF", text: "#000000", muted: "#2A2A2A", accent: "#1D4ED8", danger: "#B00020", border: "#000000", outline: "#000000" },
};

// Shape per look. `corners` px from the person's paint win over these.
export const LOOK_SHAPE = Object.freeze({
  smooth: { corner: 12, cornerSmall: 8, border: 1, bevel: 0, iconStroke: 2, iconCap: "round" },
  pixel: { corner: 0, cornerSmall: 0, border: 2, bevel: 2, iconStroke: 2, iconCap: "square" },
});

export function houseLook(look) {
  return look === "pixel" ? "pixel" : "smooth";
}

// The house's look from the settings row. The mockups ARE the house, so the
// house draws the pixel look unless the person explicitly chose the smooth
// one (SystemSettings.ui_look === "smooth"). The old house keeps its own
// default (smooth) through readUiLook; nothing is written.
export function houseLookFromRow(row) {
  return row && row.ui_look === "smooth" ? "smooth" : "pixel";
}

function buildRoles(sw, variant, highContrast) {
  const dark = variant === "dark";
  if (highContrast) {
    const hc = HIGH_CONTRAST[dark ? "dark" : "light"];
    return { ...hc, divider: hc.border, bevelLight: hc.border, bevelDark: hc.border, wave: hc.accent, good: dark ? "#9BE07A" : "#1E5E14", info: hc.accent, note: hc.text, title: hc.raised, bevelRaised: hc.border };
  }
  const page = sw.deep;
  const panel = sw.panel;
  const raised = sw.raised || mix(panel, sw.text, 0.08);
  // Fields sit a step below the panel, toward the floor; when the floor and
  // the panel are the same colour, a step toward black (dark) or grey (light).
  const sunken = sw.sunken ? sw.sunken : page && page.toUpperCase() !== String(panel).toUpperCase()
    ? mix(panel, page, 0.6)
    : mix(panel, "#000000", dark ? 0.25 : 0.05);
  return {
    page, panel, raised, sunken,
    // Wells: fields and other sunken boxes the mockups drew in the floor
    // colour. The same as the page unless the theme has its own (the
    // Resprite cream's floor is sky, its wells a paler cream).
    well: sw.well || page,
    text: sw.text,
    muted: sw.text2,
    accent: sw.accent,
    danger: sw.warning,
    border: mix(panel, sw.text, 0.45),
    divider: sw.line || mix(panel, sw.text, 0.18),
    bevelLight: sw.bevelLight,
    bevelDark: sw.outline,
    outline: sw.outline,
    wave: sw.wave,
    good: sw.good,
    info: sw.info,
    note: sw.note,
    // Title bars (the mockups' panel heads, menus, the header and the
    // status bar): the pixel title-bar override when set, else the raised
    // colour. The raised bevel: a lighter step of it, for buttons.
    title: sw.titleBar || raised,
    bevelRaised: sw.bevelOwn ? sw.bevel : sw.line || mix(sw.titleBar || raised, sw.text, 0.2),
  };
}

// The owner's drawing (button sheet and layout, 2026-12-21), as sampled.
const DRAWN_BUTTON = Object.freeze({ face: "#112A3E", cast: "#2C567C", glyph: "#4A7CB2", shade: "#315E8B", hover: "#183852", down: "#14354F" });
const DRAWN_BAR = Object.freeze({ face: "#092236", cast: "#244E74", glyph: "#4A7CB2", shade: "#315E8B", hover: "#112F49", down: "#14354F" });
const DRAWN_BARS = Object.freeze({ head: "#13385A", tools: "#0E2E48", rail: "#295683", status: "#13385A" });

// The pixel buttons' colours: the drawing's own in its own theme, else the
// same steps worked out from the theme's (a face, a shadow lighter than it,
// a glyph in the accent and its shade).
function buttonColours(r, drawn, highContrast) {
  const shadeOf = (ink, face) => mix(ink, face, 0.42);
  const lift = (c) => mix(c, r.text, 0.1);
  const base = drawn ? DRAWN_BUTTON : (() => {
    const glyph = readableOnAll(r.accent, [r.raised], CONTRAST.part);
    return { face: r.raised, cast: highContrast ? r.border : mix(r.raised, r.accent, 0.5), glyph, shade: shadeOf(glyph, r.raised), hover: lift(r.raised), down: lift(r.raised) };
  })();
  const on = drawn ? "#295683" : r.accent;
  return {
    ...base, frame: drawn ? DRAWN_BAR : base,
    text: readableOnAll(r.text, [base.face, base.hover], CONTRAST.text), bright: readableOnAll(r.text, [base.face], CONTRAST.text),
    on, onCast: drawn ? "#4A7CB2" : mix(r.accent, r.text, 0.35), onText: drawn ? r.text : r.onAccent,
    danger: r.danger, dangerCast: mix(r.danger, r.page, 0.45), onDanger: r.onDanger,
    outline: highContrast ? r.border : r.outline, edge: highContrast,
    lift, shadeOf, readable: (bg) => onFill(bg, CONTRAST.text),
  };
}

// Make every promised pair readable, keeping the person's colours wherever
// they already read.
function enforce(r) {
  const out = { ...r };
  const adjusted = [];
  const fix = (key, from, bgs, min) => {
    const next = readableOnAll(from, bgs, min);
    if (next !== r[key] && key in r) adjusted.push(key);
    out[key] = next;
  };
  fix("text", r.text, [r.page, r.panel, r.raised, r.sunken, r.well, r.title].filter(Boolean), CONTRAST.text);
  fix("muted", r.muted, [r.page, r.panel, r.sunken, r.well].filter(Boolean), CONTRAST.text);
  fix("accent", r.accent, [r.page, r.panel], CONTRAST.part);
  out.accentText = readableOnAll(out.accent, [r.page, r.panel], CONTRAST.text);
  out.dangerText = readableOnAll(r.danger, [r.page, r.panel], CONTRAST.text);
  fix("danger", r.danger, [r.page, r.panel], CONTRAST.part);
  out.onAccent = onFill(out.accent, CONTRAST.text);
  out.onDanger = onFill(out.danger, CONTRAST.text);
  fix("border", r.border, [r.page, r.panel, r.sunken], CONTRAST.part);
  // The focus ring: the accent when it reads at 3:1 on both page and panel,
  // else the text colour (which always does).
  out.focus = readableOnAll(out.accent, [r.page, r.panel], CONTRAST.focus);
  if (worst(out.focus, [r.page, r.panel]) < CONTRAST.focus) out.focus = out.text;
  // A filled button whose text can't reach 4.5:1 on the accent (a rare
  // mid-tone) gets a deeper or lighter fill instead.
  if (worst(out.onAccent, [out.accent]) < CONTRAST.text) {
    out.accent = readableOnAll(out.accent, [out.onAccent], CONTRAST.text);
    adjusted.push("accent");
  }
  return { roles: out, adjusted: [...new Set(adjusted)] };
}
function buildFonts(fonts, look, lookType) {
  const own = fontCss(fonts?.body);
  const heading = fontCss(fonts?.heading);
  const bodyIsEasyRead = !!fonts?.easyRead || EASY_READ.test(fonts?.body || "");
  // Both pixel (owner, 2026-11-28): in the pixel look with no font of the
  // person's own, body text is the pixel body font under the pixel labels.
  // A font they chose, easy-read mode or the plain type keeps its own.
  const allPixel = !own && !bodyIsEasyRead && look === "pixel" && lookType !== "plain";
  const body = allPixel ? PIXEL_BODY_FONT : own || HOUSE_BODY_FONT;
  let label;
  if (heading) label = heading; // the person's own heading font wins
  else if (bodyIsEasyRead) label = body; // no pixel letters for an easy-read pick
  else if (look === "pixel" && lookType !== "plain") label = PIXEL_LABEL_FONT;
  else label = body;
  return {
    body,
    label,
    // Times, dates, numbers and codes: the body font (board E4).
    value: body,
    labelIsPixel: label === PIXEL_LABEL_FONT,
  };
}

export function houseTokens(paint, { look, highContrast = false, screen = {} } = {}) {
  const l = houseLook(look);
  const variant = paint?.tokens?.variant === "light" ? "light" : "dark";
  const sw = paint?.tokens?.swatches || {};
  const { roles, adjusted } = enforce(buildRoles(sw, variant, !!highContrast));
  const base = LOOK_SHAPE[l];
  const shape = { ...base };
  if (Number.isFinite(paint?.tokens?.corners)) {
    shape.corner = paint.tokens.corners;
    shape.cornerSmall = Math.min(base.cornerSmall || paint.tokens.corners, paint.tokens.corners);
  }
  if (l === "pixel" && Number.isFinite(paint?.tokens?.bevel)) shape.bevel = paint.tokens.bevel;
  const fonts = buildFonts(paint?.fonts, l, paint?.tokens?.type);

  const vars = {};
  for (const [k, v] of Object.entries(roles)) if (v) vars[`--house-${kebab(k)}`] = v;
  vars["--house-corner"] = `${shape.corner}px`;
  vars["--house-corner-sm"] = `${shape.cornerSmall}px`;
  vars["--house-border-w"] = `${shape.border}px`;
  vars["--house-bevel"] = `${shape.bevel}px`;
  vars["--house-icon-stroke"] = String(shape.iconStroke);
  vars["--house-font-body"] = fonts.body;
  vars["--house-font-label"] = fonts.label;
  vars["--house-font-value"] = fonts.value;
  // The pixel look's own edges (pixel.css), only when the person set them:
  // the outline width, the bevel depth and the corners of panels, buttons
  // and fields. Unset, pixel.css draws the house's 1 px and square corners.
  const t = paint?.tokens || {};
  if (l === "pixel" && Number.isFinite(t.line)) vars["--house-px-line"] = `${t.line}px`;
  if (l === "pixel" && Number.isFinite(t.bevel)) vars["--house-px-bevel"] = `${t.bevel}px`;
  if (l === "pixel" && Number.isFinite(t.pxCorners)) vars["--house-px-corner"] = `${t.pxCorners}px`;
  // The bars, in the drawing's colours; another theme's are its panel's.
  const drawn = !!sw.drawn && !highContrast;
  if (l === "pixel" && drawn) for (const [bar, c] of Object.entries(DRAWN_BARS)) vars[`--house-bar-${bar}`] = c;
  if (l === "pixel" && drawn) vars["--house-bar-line"] = "0px"; // drawn with no outlines: the colours part the bars
  // Every button, tab, field and round arrow is the owner's pixel art, in
  // these colours and the person's own corners, shadow and outline.
  const buttonVars = l === "pixel"
    ? (b) => pixelButtonVars(buttonColours(roles, drawn, !!highContrast), highContrast ? shapeOnly(b) : b, { ...screen, round: { off: SMALL_ICONS.toggleOn, on: SMALL_ICONS.dot } })
    : null;
  if (buttonVars) Object.assign(vars, buttonVars(t.frame?.buttons));
  // Icons: "classic" gives the line icons round ends in the pixel look too.
  if (t.icons === "classic") { vars["--house-icon-cap"] = "round"; vars["--house-icon-join"] = "round"; }

  return { look: l, variant, highContrast: !!highContrast, roles, fonts, shape, vars, buttonVars, failures: roleFailures(roles), adjusted };
}

// High contrast keeps the person's shapes and leaves their colours out.
const shapeOnly = (b) => Object.fromEntries(Object.entries(b || {}).filter(([k]) => typeof b[k] === "number" || k === "lineStyle"));

function kebab(s) {
  return s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

// The old rooms inside the frame are outside any house root, so they read
// the app's own font variables. When the house draws everything in the
// pixel fonts, the frame hands them the same pair (owner, 2026-11-28:
// both pixel). A font the person chose is already theirs.
export function oldRoomFontStyle(fonts) {
  if (!fonts || fonts.body !== PIXEL_BODY_FONT) return undefined;
  const style = { "--font-sans": fonts.body, fontFamily: fonts.body };
  if (fonts.label === PIXEL_LABEL_FONT) style["--font-display"] = fonts.label;
  return Object.keys(style).length ? style : undefined;
}
