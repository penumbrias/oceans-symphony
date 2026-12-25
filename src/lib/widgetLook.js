import { onColorVars } from "./contrast.js";
import { gradientText, LEAF_TEXT, pictureSize, shadowCss } from "./elementLook.js";
// A widget's "look" — the whole visual layer, in one plain object.
//
// The same shape does double duty: it's what a single widget stores in its
// own settings, AND it's what a saved style stores. So "make this widget
// look like that" and "save this look as a style I can reuse" are the same
// data moving between two places, not two parallel systems.
//
// Everything here is emitted as CSS custom properties on the widget's own
// wrapper, so the app-wide settings apply by default and a widget departs
// from them only where the user said so — inheritance does the work.
//
// `css` is raw CSS the user wrote. It's scoped to the widget (or to every
// widget using the style) by an attribute selector, so it can't leak into
// the rest of the app. Style elements can't execute script, and this is
// the user's own device and their own text — the same trust boundary as
// their journal entries.

export const LOOK_KEYS = [
  "font", "fontScale", "radius", "borderW", "outlineW", "borderColor", "borderStyle",
  "accent", "bg", "bgOpacity", "bgImage", "bgSize", "textColor", "padding", "shadow", "css",
  "padTop", "padRight", "padBottom", "padLeft",
  // Heading type, separate from body type: a widget's titles/headings can
  // carry their own font and styling (owner ask — the header widget's name
  // wasn't reachable through the body font at all).
  "headerFont", "fontStyles", "headerFontStyles",
  // Per-side border widths (Advanced) — each overrides the uniform
  // borderW on its side only, like the per-side spacing.
  "borderTopW", "borderRightW", "borderBottomW", "borderLeftW",
  // Per-corner rounding — each overrides the uniform radius on its corner.
  "radiusTL", "radiusTR", "radiusBR", "radiusBL",
  // Space between the things INSIDE the widget (rows, buttons, chips), as a
  // percentage of the widget's own spacing — Inner spacing is round the edge.
  "itemGap",
  // Effects the user can build themselves — the same ones the built-in
  // styles use, so nothing is reserved for presets.
  "gradFrom", "gradTo", "gradAngle", "blur",
  // Translucency belongs to each COLOUR, not to the widget as a whole:
  // a gradient that fades to transparent, a solid box with ghosted text,
  // a border you can see through. Kept as separate keys so the colour
  // picker stays a plain hex field (the native picker has no alpha).
  "accentOpacity", "textOpacity", "borderOpacity", "gradFromOpacity", "gradToOpacity",
  // Headings get their own size and colour (v0.283.0), like body text.
  "headerScale", "headerColor", "headerOpacity",
  // true = body styles stop at the headings (v0.283.0). Absent on every
  // look made before, which keeps the old "body styles reach headings"
  // rendering, so nothing changes until the person edits Text.
  "textSplit",
  // The new house's one edit menu (v0.407.0): text in real pixels and with
  // gradients, a colour behind the title, several pictures placed, sized and
  // turned, a shadow of any depth and colour, and the smallest and largest
  // size of the contents. Unset, nothing is written.
  "fontPx", "headerPx", "textGradFrom", "textGradTo", "textGradAngle", "headerGradFrom", "headerGradTo", "headerGradAngle",
  "headerBg", "bgImages", "bgPos", "bgScale", "bgRotate", "bgTime", "shadowDepth", "shadowColor", "minW", "maxW", "minH", "maxH",
];
// What a saved look can carry for a bar or a panel. A widget has these as
// its placement, or not at all, so they are kept in the preset and only
// used where they mean something.
const ELEMENT_ONLY = ["margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "gapPx", "itemTop", "itemRight", "itemBottom", "itemLeft", "halign", "valign"];

// An explicit "this style turns the effect OFF" value, as distinct from
// "this style doesn't say" (unset = inherit). Without it a preset can add
// a gradient but never take one away.
export const OFF = "none";

export const SHADOW_PRESETS = {
  none: "none",
  soft: "0 2px 10px rgb(0 0 0 / 0.18)",
  hard: "4px 4px 0 var(--v2-accent)",
  glow: "0 0 14px color-mix(in srgb, var(--v2-accent) 55%, transparent)",
  inset: "inset 0 1px 6px rgb(0 0 0 / 0.25)",
};

export const hasShadow = (look = {}) => isSet(look.shadow) || isSet(look.shadowDepth) || isSet(look.shadowColor);
/** A widget's shadow: the named one, or its own depth and colour. */
export function shadowOf(look = {}) {
  if (!isSet(look.shadowDepth) && !isSet(look.shadowColor)) return SHADOW_PRESETS[look.shadow] ?? look.shadow;
  return shadowCss(look.shadow || "hard", isSet(look.shadowDepth) ? look.shadowDepth : 4, look.shadowColor, "var(--v2-accent)");
}

export const BORDER_STYLES = ["solid", "dashed", "dotted", "double", "none"];

const isSet = (v) => v !== undefined && v !== null && v !== "";

// Fold a colour and its own opacity into one CSS colour. color-mix keeps
// the stored value a plain hex, so the picker and the hex field still work.
function withAlpha(color, pct) {
  if (!isSet(color) || color === OFF) return color;
  const n = Number(pct);
  if (!isSet(pct) || !Number.isFinite(n) || n >= 100) return color;
  return `color-mix(in srgb, ${color} ${Math.max(0, n)}%, transparent)`;
}

// Pull just the look out of a widget's settings (settings also carry
// non-visual things like `label`, `journal`, `appIds`).
export function pickLook(settings = {}) {
  const out = {};
  for (const k of LOOK_KEYS) if (isSet(settings[k])) out[k] = settings[k];
  return out;
}

// A saved style underneath, the widget's own overrides on top.
export function mergeLook(base = {}, override = {}) {
  const out = { ...base };
  for (const k of LOOK_KEYS) if (isSet(override[k])) out[k] = override[k];
  if (isSet(base.css) && isSet(override.css)) out.css = `${base.css}\n${override.css}`;
  return out;
}

// The look is emitted as CSS VARIABLES on the widget wrapper; the widget's
// visible box (a v2 Section, an app tile) consumes them. Setting border /
// shadow / background as direct properties on the wrapper was the earlier
// mistake — the wrapper has no border of its own and sits behind the box,
// so those settings computed fine and rendered as nothing.
// A widget box's corners: each corner's own value, else the uniform radius.
const corner = (c) => `var(--v2-radius-${c}, var(--v2-radius, 8px))`;
export const BOX_RADIUS = ["tl", "tr", "br", "bl"].map(corner).join(" ");

export function lookToStyle(look = {}, resolveImage = (u) => u) {
  const s = {};
  if (isSet(look.radius)) {
    s["--v2-radius"] = `${look.radius}px`; s["--radius"] = `${look.radius}px`;
    // The widget's OWN radius, so a look that draws its own default corners
    // (the pixel look's square boxes) can still yield to what the person set.
    s["--v2-own-radius"] = `${look.radius}px`;
  }
  if (isSet(look.radiusTL)) s["--v2-radius-tl"] = `${look.radiusTL}px`;
  if (isSet(look.radiusTR)) s["--v2-radius-tr"] = `${look.radiusTR}px`;
  if (isSet(look.radiusBR)) s["--v2-radius-br"] = `${look.radiusBR}px`;
  if (isSet(look.radiusBL)) s["--v2-radius-bl"] = `${look.radiusBL}px`;
  // The split (owner ask, v0.239.0): "Border width" (borderW) scales the
  // borders INSIDE the widget — buttons, cards, dividers — via the
  // [data-own-bw] remaps in index.css; "Element outline" (outlineW) is
  // the widget's own box shell (what borderW used to mean; the built-in
  // styles were migrated to outlineW).
  if (isSet(look.borderW)) s["--v2-own-border-w"] = `${look.borderW}px`;
  if (isSet(look.outlineW)) s["--v2-own-outline-w"] = `${look.outlineW}px`;
  // Re-declaring the APP token (--color-primary) at widget scope is what
  // makes accent reach everything inside that already follows the theme
  // (bg-primary, the breathing circle, buttons) — same trick as --radius.
  if (isSet(look.accent)) {
    const a = withAlpha(look.accent, look.accentOpacity);
    s["--v2-accent"] = a; s["--color-primary"] = a;
    Object.assign(s, onColorVars(a));
  }
  if (isSet(look.font)) s.fontFamily = look.font;
  // 14 px is the size of a widget's ordinary text at 100%.
  if (isSet(look.fontPx)) s.fontSize = `${Math.round((Number(look.fontPx) / 14) * 1600) / 100}px`;
  else if (isSet(look.fontScale)) s.fontSize = `${look.fontScale}%`;
  // Font STYLES (bold/italic/…) all live in lookExtraCss — inheritance
  // alone can't reach buttons and inputs (the UA stylesheet resets their
  // font-style/variant), which is why wrapper-level styling looked dead
  // on button-heavy widgets.
  if (isSet(look.textColor)) {
    // Plain inheritance only reaches unclassed text — nearly everything in a
    // widget carries text-foreground / text-muted-foreground, which win over
    // `color`. These two vars feed the [data-widget-content] remaps in
    // index.css so classed text follows too (muted = same hue, softened).
    const tc = withAlpha(look.textColor, look.textOpacity);
    s.color = tc;
    s["--v2-text"] = tc;
    // Muted text keeps its own softening on top of whatever the user chose.
    const mutedPct = isSet(look.textOpacity) ? Math.round(Number(look.textOpacity) * 0.72) : 72;
    s["--v2-text-muted"] = `color-mix(in srgb, ${look.textColor} ${mutedPct}%, transparent)`;
  }
  if (isSet(look.padding)) s["--v2-pad"] = `${look.padding}px`;
  if (isSet(look.itemGap)) s["--v2-own-gap"] = String(Math.max(0, Number(look.itemGap)) / 100);
  // Per-side spacing (Advanced) — each overrides the uniform padding on
  // its side only; unset sides keep following --v2-pad.
  if (isSet(look.padTop)) s["--v2-pad-t"] = `${look.padTop}px`;
  if (isSet(look.padRight)) s["--v2-pad-r"] = `${look.padRight}px`;
  if (isSet(look.padBottom)) s["--v2-pad-b"] = `${look.padBottom}px`;
  if (isSet(look.padLeft)) s["--v2-pad-l"] = `${look.padLeft}px`;
  if (isSet(look.bg)) s["--v2-widget-bg"] = withAlpha(look.bg, look.bgOpacity);
  // The pixel look's title band follows a widget's OWN fill or text colour
  // (it is drawn from the app's title-bar colour otherwise).
  if (isSet(look.bg) || isSet(look.textColor)) {
    s["--px-band"] = `color-mix(in srgb, ${isSet(look.bg) ? withAlpha(look.bg, look.bgOpacity) : "var(--px-bar)"} 91%, ${isSet(look.textColor) ? look.textColor : "var(--px-text)"})`;
  }
  if (isSet(look.bgImage)) {
    // The image sits on the wrapper and shows through the box, so it can
    // sit behind an icon AND its name (the encapsulating-frame ask).
    s.backgroundImage = `url("${resolveImage(look.bgImage)}")`;
    s.backgroundSize = pictureSize(look);
    s.backgroundPosition = look.bgPos || "center";
    s.backgroundRepeat = look.bgSize === "repeat" ? "repeat" : "no-repeat";
    s.borderRadius = BOX_RADIUS;
  }
  if (isSet(look.borderColor)) s["--v2-border-color"] = withAlpha(look.borderColor, look.borderOpacity);
  if (isSet(look.borderStyle)) s["--v2-border-style"] = look.borderStyle;
  if (isSet(look.borderTopW)) s["--v2-border-w-t"] = `${look.borderTopW}px`;
  if (isSet(look.borderRightW)) s["--v2-border-w-r"] = `${look.borderRightW}px`;
  if (isSet(look.borderBottomW)) s["--v2-border-w-b"] = `${look.borderBottomW}px`;
  if (isSet(look.borderLeftW)) s["--v2-border-w-l"] = `${look.borderLeftW}px`;
  if (hasShadow(look)) s["--v2-shadow"] = shadowOf(look);
  // A gradient layers OVER the flat background colour, so the two combine
  // rather than one silently winning. Each stop carries its own opacity, so
  // a gradient can fade out to nothing instead of only between two solids.
  if (look.gradFrom === OFF || look.gradTo === OFF) {
    s["--v2-widget-gradient"] = "none";
  } else if (isSet(look.gradFrom) && isSet(look.gradTo)) {
    const angle = isSet(look.gradAngle) ? Number(look.gradAngle) : 135;
    const from = withAlpha(look.gradFrom, look.gradFromOpacity);
    const to = withAlpha(look.gradTo, look.gradToOpacity);
    s["--v2-widget-gradient"] = `linear-gradient(${angle}deg, ${from}, ${to})`;
  }
  if (isSet(look.blur) && Number(look.blur) > 0) s["--v2-widget-blur"] = `blur(${Number(look.blur)}px)`;
  // Widget-OWN mirrors of the box channels. The shared vars above are also
  // set app-wide by the Display-options tokens, so a wrapper that paints
  // the box for classic widgets (def.paintBox) must not read them — doing
  // so gave every home-screen card the app's default border and padding
  // (owner report). These own-vars exist ONLY when this widget's look sets
  // them, so the paintBox defaults stay genuinely zero.
  if (isSet(look.padding)) s["--v2-own-pad"] = `${look.padding}px`;
  if (s["--v2-widget-bg"]) s["--v2-own-bg"] = s["--v2-widget-bg"];
  if (s["--v2-widget-gradient"]) s["--v2-own-gradient"] = s["--v2-widget-gradient"];
  if (s["--v2-widget-blur"]) s["--v2-own-blur"] = s["--v2-widget-blur"];
  if (hasShadow(look)) s["--v2-own-shadow"] = shadowOf(look);
  if (isSet(look.minW)) s.minWidth = `min(100%, ${look.minW})`;
  if (isSet(look.maxW)) { s.maxWidth = look.maxW; s.marginInline = "auto"; }
  if (isSet(look.minH)) s.minHeight = look.minH;
  if (isSet(look.maxH)) { s.maxHeight = look.maxH; s.overflowY = "auto"; }
  return s;
}

// The font-style chips a widget's fonts can carry — the full set, for
// both the body and the header row (owner ask: "all possible font
// styles"). `bold` and `light` are mutually exclusive (the sheet
// enforces it).
export const FONT_STYLE_OPTIONS = [
  { id: "bold", label: "Bold" },
  { id: "light", label: "Light" },
  { id: "italic", label: "Italic" },
  { id: "underline", label: "Underline" },
  { id: "strikethrough", label: "Strikethrough" },
  { id: "smallcaps", label: "Small caps" },
  { id: "uppercase", label: "All caps" },
];

// Rules that can't ride CSS variables — they target elements INSIDE the
// widget, so they're emitted as a scoped <style> next to the user's own
// custom CSS. `sel` is the widget's attribute selector.
// Headings = h1–h4 and .font-display (the classic display face), which is
// what every widget's titles actually are.
//
// Every body style also names form controls explicitly: the UA stylesheet
// gives button/input their own font shorthand, which resets font-style,
// font-variant and decoration — so plain inheritance from the wrapper
// never reached them (the "styling buttons don't work" report: the
// quick-action widget is ALL buttons). Weights go through class lifts
// because Tailwind's font-* classes beat inheritance.
const HEADING_SEL = ":is(h1,h2,h3,h4,.font-display)";
const HEADING_LIST = "h1,h2,h3,h4,.font-display";
const CONTROL_SEL = ":is(button,input,select,textarea)";
export function lookExtraCss(look = {}, sel) {
  const rules = [];
  const heads = Array.isArray(look.headerFontStyles) ? look.headerFontStyles : [];
  const body = Array.isArray(look.fontStyles) ? look.fontStyles : [];
  const split = look.textSplit === true || look.textSplit === "true";

  const headDecls = [];
  if (isSet(look.headerFont)) headDecls.push(`font-family:${look.headerFont}`);
  // Heading size scales whatever size each heading already has (zoom, the
  // same mechanism as Content size), so a widget's heading hierarchy holds.
  const hScale = Number(look.headerScale);
  if (isSet(look.headerPx)) headDecls.push(`font-size:${Number(look.headerPx)}px !important`);
  else if (isSet(look.headerScale) && Number.isFinite(hScale) && hScale > 0 && hScale !== 100) {
    headDecls.push(`zoom:${Math.min(300, Math.max(40, hScale)) / 100}`);
  }
  // !important: headings carry their own text-muted-foreground class, which
  // the [data-widget-content] remaps colour ahead of a plain rule.
  if (isSet(look.headerColor)) headDecls.push(`color:${withAlpha(look.headerColor, look.headerOpacity)} !important`);
  if (isSet(look.headerBg)) headDecls.push(`background-color:${look.headerBg}`, "padding:0.15em 0.4em");
  if (heads.includes("bold")) headDecls.push("font-weight:800");
  else if (heads.includes("light")) headDecls.push("font-weight:300");
  if (heads.includes("italic")) headDecls.push("font-style:italic");
  if (heads.includes("smallcaps")) headDecls.push("font-variant:small-caps");
  if (heads.includes("uppercase")) headDecls.push("text-transform:uppercase");
  const headDeco = [heads.includes("underline") && "underline", heads.includes("strikethrough") && "line-through"]
    .filter(Boolean).join(" ");
  if (headDeco) headDecls.push(`text-decoration-line:${headDeco}`);
  if (headDecls.length) rules.push(`${sel} ${HEADING_SEL}{${headDecls.join(";")}}`);

  // Split text: body styles stop at the headings. Each style the body sets
  // and the headings don't is put back to normal on the headings, at zero
  // specificity (:where) so a heading's own classes (uppercase labels, a
  // semibold title) still win; it only stops inheritance from the body.
  if (split) {
    const resets = [];
    if (body.includes("italic") && !heads.includes("italic")) resets.push("font-style:normal");
    if (body.includes("smallcaps") && !heads.includes("smallcaps")) resets.push("font-variant:normal");
    if (body.includes("uppercase") && !heads.includes("uppercase")) resets.push("text-transform:none");
    if ((body.includes("underline") || body.includes("strikethrough")) && !headDeco) resets.push("text-decoration-line:none");
    if ((body.includes("bold") || body.includes("light")) && !heads.includes("bold") && !heads.includes("light")) resets.push("font-weight:600");
    if (resets.length) rules.push(`:where(${sel}) :where(${HEADING_LIST}){${resets.join(";")}}`);
  }

  const bodyDecls = [];
  if (body.includes("italic")) bodyDecls.push("font-style:italic");
  if (body.includes("smallcaps")) bodyDecls.push("font-variant:small-caps");
  if (body.includes("uppercase")) bodyDecls.push("text-transform:uppercase");
  const bodyDeco = [body.includes("underline") && "underline", body.includes("strikethrough") && "line-through"]
    .filter(Boolean).join(" ");
  if (bodyDeco) bodyDecls.push(`text-decoration-line:${bodyDeco}`);
  if (bodyDecls.length) rules.push(`${sel}, ${sel} ${CONTROL_SEL}{${bodyDecls.join(";")}}`);
  // Weight lifts everything a step so hierarchy survives: bold makes
  // normal/medium text bold and semibold text bolder; light mirrors it
  // downward.
  // Split text leaves the headings out of the lift.
  const notHead = split ? `:not(${HEADING_LIST})` : "";
  if (body.includes("bold")) {
    rules.push(`${sel}, ${sel} :is(.font-normal,.font-medium)${notHead}{font-weight:700}`);
    rules.push(split
      ? `${sel} :is(.font-semibold,.font-bold,b,strong)${notHead}{font-weight:800}`
      : `${sel} :is(.font-semibold,.font-bold,b,strong,h1,h2,h3,h4){font-weight:800}`);
  } else if (body.includes("light")) {
    rules.push(`${sel}, ${sel} :is(.font-normal,.font-medium,.font-semibold)${notHead}{font-weight:300}`);
    rules.push(split
      ? `${sel} :is(.font-bold,b,strong)${notHead}{font-weight:500}`
      : `${sel} :is(.font-bold,b,strong,h1,h2,h3,h4){font-weight:500}`);
  }
  // Words filled with a gradient: headings, and the plain words of the body.
  const headFrom = look.headerGradFrom || (split ? null : look.textGradFrom), headTo = look.headerGradTo || (split ? null : look.textGradTo);
  if (isSet(headFrom) && isSet(headTo) && !(isSet(look.headerColor) && !look.headerGradFrom)) rules.push(`${sel} ${HEADING_SEL}{${gradientText(headFrom, headTo, look.headerGradFrom ? look.headerGradAngle : look.textGradAngle)}}`);
  if (isSet(look.textGradFrom) && isSet(look.textGradTo)) rules.push(`${sel} ${LEAF_TEXT}{${gradientText(look.textGradFrom, look.textGradTo, look.textGradAngle)}}`);
  return rules.join("\n");
}

// What the headings LOOK like before text is split: their own styles plus
// everything the body styles pushed onto them. Copied into the heading
// styles the moment a person edits Text, so splitting changes nothing
// visible (owner decision, 2026-10-26).
export function inheritedHeaderStyles(look = {}) {
  const heads = Array.isArray(look.headerFontStyles) ? look.headerFontStyles : [];
  const body = Array.isArray(look.fontStyles) ? look.fontStyles : [];
  const out = [...heads];
  const headWeight = heads.includes("bold") || heads.includes("light");
  for (const id of body) {
    if ((id === "bold" || id === "light") && headWeight) continue;
    if (!out.includes(id)) out.push(id);
  }
  return out;
}

// The patch that turns a look's text split on, once. Already split = {}.
export function textSplitPatch(look = {}) {
  if (look.textSplit === true || look.textSplit === "true") return {};
  return { textSplit: true, headerFontStyles: inheritedHeaderStyles(look) };
}

// ── The look's sections ────────────────────────────────────────────
// ONE list behind the options sheet: its chips, the "has its own setting"
// dots, each section's Reset, the parts a saved style or a copied look can
// carry, and the star on partial styles. Add a look setting here and it
// shows up in all of them.
//
// `keys` = everything the section owns in a widget's settings (resets and
// dots). `lookKeys` = the subset that travels in a style / copied look
// (alignment and content size are the widget's placement, not its look —
// layout exports keep them separate). `required` = what a style must set
// to genuinely cover the section.
export const LOOK_SECTIONS = [
  {
    id: "text", label: "Text",
    keys: ["font", "fontScale", "fontStyles", "textColor", "textOpacity",
      "headerFont", "headerScale", "headerFontStyles", "headerColor", "headerOpacity", "textSplit",
      "fontPx", "headerPx", "textGradFrom", "textGradTo", "textGradAngle", "headerGradFrom", "headerGradTo", "headerGradAngle"],
    required: ["font", "fontScale"],
  },
  {
    id: "layout", label: "Layout",
    keys: ["controlScale", "halign", "valign", "padding", "padTop", "padRight", "padBottom", "padLeft", "itemGap",
      // Arrange (v0.314.0): placement, so never part of a style.
      "layered", "zLayer", "boxRotate",
      // Snap to grid (v0.322.x): placement too.
      "snap", "minW", "maxW", "minH", "maxH"],
    lookKeys: ["padding", "padTop", "padRight", "padBottom", "padLeft", "itemGap", "minW", "maxW", "minH", "maxH"],
    required: ["padding"],
  },
  {
    id: "box", label: "Box",
    keys: ["radius", "radiusTL", "radiusTR", "radiusBR", "radiusBL", "outlineW", "borderTopW", "borderRightW", "borderBottomW", "borderLeftW",
      "borderStyle", "borderColor", "borderOpacity", "borderW", "shadow", "shadowDepth", "shadowColor"],
    required: ["radius", "outlineW", "shadow"],
  },
  {
    id: "fill", label: "Colours & fill",
    keys: ["accent", "accentOpacity", "bg", "bgOpacity", "gradFrom", "gradTo", "gradAngle",
      "gradFromOpacity", "gradToOpacity", "blur", "bgImage", "bgSize",
      "bgImages", "bgPos", "bgScale", "bgRotate", "bgTime", "headerBg"],
    required: ["accent", "bg", "gradFrom", "gradTo", "blur"],
  },
  {
    id: "css", label: "Your own CSS",
    keys: ["css"],
    required: ["css"],
  },
];
export const sectionLookKeys = (sec) => sec.lookKeys || sec.keys;
// The "back to normal" patch for a section: every key it owns, emptied.
export function sectionResetPatch(sectionId, extraKeys = []) {
  const sec = LOOK_SECTIONS.find((x) => x.id === sectionId);
  const out = {};
  for (const k of [...(sec ? sec.keys : []), ...extraKeys]) out[k] = "";
  return out;
}
export function sectionHasOwn(settings = {}, sectionId, extraKeys = []) {
  const sec = LOOK_SECTIONS.find((x) => x.id === sectionId);
  return [...(sec ? sec.keys : []), ...extraKeys].some((k) => {
    const v = settings[k];
    if (k === "textSplit") return false; // bookkeeping, not a setting
    return v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0);
  });
}



// ── What a style covers ────────────────────────────────────────────
// A saved style doesn't have to be a whole look. You can save just the
// shape, or just the colours, and apply it over anything without
// disturbing the rest. So every style needs to say what it touches.
//
// `required` is what a group must set to genuinely COVER that dimension.
// Anything outside `required` is a modifier (an opacity, an angle) that
// only means something alongside its colour, so it doesn't gate coverage.
// The parts a saved style can carry = the sheet's sections (one list, see
// LOOK_SECTIONS), each with only its look keys.
export const LOOK_GROUPS = LOOK_SECTIONS.map((sec) => ({
  id: sec.id, label: sec.label, keys: sectionLookKeys(sec), required: sec.required,
}));

// The inspector's tabs (v0.287.0): what the widget options sheet shows,
// one tab on screen at a time. Each look tab lists the LOOK_SECTIONS it
// holds, so "has its own setting" dots, per-tab reset, saved styles and
// Apply look all read the same table. Layout + Box fold into Shape; the
// custom CSS lives under Styles as its advanced item.
export const INSPECTOR_TABS = [
  { id: "content", label: "Content", sections: [] },
  { id: "text", label: "Text", sections: ["text"] },
  { id: "shape", label: "Shape", sections: ["layout", "box"] },
  { id: "colour", label: "Colour", sections: ["fill"] },
  { id: "styles", label: "Styles", sections: ["css"] },
];

export function tabResetPatch(tabId, extraKeysBySection = {}) {
  const tab = INSPECTOR_TABS.find((t) => t.id === tabId);
  const patch = {};
  for (const sec of tab?.sections || []) Object.assign(patch, sectionResetPatch(sec, extraKeysBySection[sec] || []));
  return patch;
}

export function tabHasOwn(settings = {}, tabId, extraKeysBySection = {}) {
  const tab = INSPECTOR_TABS.find((t) => t.id === tabId);
  return (tab?.sections || []).some((sec) => sectionHasOwn(settings, sec, extraKeysBySection[sec] || []));
}

export function groupCovered(look = {}, group) {
  return group.required.every((k) => isSet(look[k]));
}

// Which dimensions this style decides, and which it leaves to whatever
// the widget already had. A style covering everything needs no caveat;
// anything less gets a marker and this list behind it.
export function lookCoverage(look = {}) {
  const covers = LOOK_GROUPS.filter((g) => groupCovered(look, g));
  const leaves = LOOK_GROUPS.filter((g) => !groupCovered(look, g));
  return { covers, leaves, complete: leaves.length === 0 };
}

// Build the look to SAVE: the chosen groups, filled from what the widget
// actually looks like right now rather than only the keys it happens to
// store. Saving "colours" off a widget that inherits its background from
// the page style should still capture that background — otherwise the
// preset silently covers less than the name says.
export function lookForGroups(resolved = {}, own = {}, groupIds = [], live = {}) {
  const out = {};
  for (const g of LOOK_GROUPS) {
    if (!groupIds.includes(g.id)) continue;
    for (const k of g.keys) {
      // What the widget stores, then what its style resolves to, then what
      // it actually renders as. Without the last one a style saved off a
      // widget that inherits everything would set nothing at all.
      const v = isSet(own[k]) ? own[k] : isSet(resolved[k]) ? resolved[k] : live[k];
      if (isSet(v)) out[k] = v;
    }
    // "No gradient" / "no custom CSS" are complete answers, not silence —
    // record them explicitly so the style genuinely decides that dimension
    // (and so a style the user marked as covering everything reads as
    // covering everything, rather than wearing a star for a blank field).
    if (g.id === "fill") {
      if (!isSet(out.gradFrom) || !isSet(out.gradTo)) { out.gradFrom = OFF; out.gradTo = OFF; }
      if (!isSet(out.blur)) out.blur = 0;
    }
    if (g.id === "css" && !isSet(out.css)) out.css = OFF;
  }
  return out;
}

// ── Saved styles (SystemSettings.ui_v2_styles) ─────────────────────
export function resolveUserStyles(stored) {
  if (!Array.isArray(stored)) return [];
  return stored
    .filter((s) => s && typeof s === "object" && typeof s.id === "string" && s.id)
    .map((s) => ({
      id: s.id,
      label: typeof s.label === "string" ? s.label.slice(0, 40) : "Style",
      look: { ...pickLook(s.look || {}), ...Object.fromEntries(ELEMENT_ONLY.filter((k) => isSet(s.look?.[k])).map((k) => [k, s.look[k]])) },
    }));
}

export const USER_STYLE_PREFIX = "user:";
export const isUserStyle = (id) => typeof id === "string" && id.startsWith(USER_STYLE_PREFIX);
export const userStyleId = (id) => (isUserStyle(id) ? id.slice(USER_STYLE_PREFIX.length) : null);

export function newStyleId() {
  return `s_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

// ── Classic themes → widget looks ──────────────────────────────────
// The classic Appearance page's themes (built-in presets AND the user's
// saved ones) translate into the widget look shape, so a look you already
// designed for the whole app can be applied to a single widget (owner
// request: "custom theme presets from the classic UI need to be migrated
// and translated into this section of the style preset").
//
// Mapping: the widget's box sits ON the page, so `surface` is its
// background, `primary` its accent + border tint, and text-primary its
// text. Fonts ride along when the preset carries one.
export function themeToLook(preset, isDark = true) {
  if (!preset) return null;
  const c = (isDark ? preset.dark : preset.light) || preset.light || preset.dark;
  if (!c) return null;
  const look = {};
  if (c.surface) look.bg = c.surface;
  if (c["text-primary"]) look.textColor = c["text-primary"];
  if (c.primary) {
    look.accent = c.primary;
    look.borderColor = c.primary;
  }
  if (preset.font) look.font = preset.font;
  return look;
}


// ── Bar looks ──────────────────────────────────────────────────────
// The same look object, applied to a CHROME BAR (top bar, tab strip,
// quick-action row, sidebar rail, active bubble, pinned bar). Bars paint
// their own background/border directly (they aren't widget boxes), so on
// top of the CSS variables this also sets the paint properties, with the
// bar's default veil when the user hasn't chosen a background.
export function barLookStyle(uiV2, barId, { veil = true } = {}) {
  const look = (uiV2 && uiV2.barLooks && uiV2.barLooks[barId]) || {};
  const s = lookToStyle(look);
  const bg = s["--v2-widget-bg"];
  if (bg) s.backgroundColor = bg;
  else if (veil) s.background = "var(--color-bg)";
  const grad = s["--v2-widget-gradient"];
  if (grad && grad !== "none" && !s.backgroundImage) s.backgroundImage = grad;
  if (s["--v2-shadow"]) s.boxShadow = s["--v2-shadow"];
  return s;
}
