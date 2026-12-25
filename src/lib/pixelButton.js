// The owner's pixel buttons (button sheet, 2026-12-21), drawn pixel for
// pixel. PURE: no React, no DOM.
//
// Every button on the sheet, from the 11 px round one to the wide pills and
// the tabs, is the same shape: corners stepped 4, 2, 1, 1 and a hard shadow
// swept one and two pixels down and to the right. So one small picture, cut
// in nine, draws them all at any size, with whole art pixels everywhere
// (scripts/test-pixel-button.mjs compares it with the sheet's own pixels).
//
// The corners, shadow, outline and colours are the person's (edit mode →
// Buttons), counted in the drawing's pixels, so a change stays pixel art.

export const DRAWN = Object.freeze({ tile: 24, small: 11, cell: 32, corners: 4, shadow: 2, line: 0 });

// Corner steps, row by row from the edge: how far each row is set in.
const STEPS = { 0: [], 1: [1], 2: [2, 1], 3: [3, 1, 1], 4: [4, 2, 1, 1], 5: [5, 3, 2, 1, 1], 6: [6, 4, 3, 2, 1, 1] };
export function cornerSteps(r) {
  const n = Math.max(0, Math.round(r || 0));
  if (STEPS[n]) return STEPS[n];
  return Array.from({ length: n }, (_, y) => Math.max(1, Math.round(n + 0.5 - Math.sqrt((n + 0.5) ** 2 - (n - y) ** 2))));
}

/**
 * The shape as rows of characters: "." face, "s" shadow, "o" outline, " "
 * nothing. `tab`: the bottom is open. `down`: pressed, as the sheet's second
 * frame has it: moved onto its shadow. `lineStyle`: dashes and dots run
 * along the edges in the drawing's pixels; double needs a line of 3.
 */
export function boxPixels(w, h, { corners = DRAWN.corners, shadow = DRAWN.shadow, line = DRAWN.line, lineStyle = "solid", tab = false, down = false } = {}) {
  const steps = cornerSteps(Math.min(corners, Math.floor((Math.min(w, tab ? h * 2 : h) - 1) / 2)));
  const inset = (y) => Math.max(steps[y] || 0, tab ? 0 : steps[h - 1 - y] || 0);
  const face = (x, y) => y >= 0 && y < h && x >= inset(y) && x < w - inset(y);
  // How many pixels in from the edge (1: the edge itself; 0: past the line).
  const depth = (x, y) => {
    for (let n = 1; n <= line; n += 1) {
      for (let i = -n; i <= n; i += 1) {
        const j = n - Math.abs(i);
        for (const dy of [j, -j]) if (!(tab && y + dy >= h) && !face(x + i, y + dy)) return n;
      }
    }
    return 0;
  };
  const inked = (x, y) => {
    const n = depth(x, y);
    if (!n) return false;
    if (lineStyle === "double") return line < 3 || n === 1 || n === line;
    const mid = x >= w / 2 - 2 && x < w / 2 + 2 ? x : y >= h / 2 - 2 && y < h / 2 + 2 ? y : null;
    if (mid == null || lineStyle === "solid") return true;
    return lineStyle === "dashed" ? Math.floor(mid) % 4 < 2 : Math.floor(mid) % 2 === 0;
  };
  const off = down ? shadow : 0;
  const rows = [];
  for (let y = 0; y < h + (tab ? 0 : shadow); y += 1) {
    let row = "";
    for (let x = 0; x < w + shadow; x += 1) {
      let c = " ";
      if (face(x - off, y - (tab ? 0 : off))) c = line && inked(x - off, y - (tab ? 0 : off)) ? "o" : ".";
      else if (!down) for (let d = 1; d <= shadow; d += 1) if (face(x - d, y - d)) { c = "s"; break; }
      row += c;
    }
    rows.push(row);
  }
  return rows;
}

// One colour of the rows as an SVG path; the same run on rows below it
// joins into one box, so the picture stays small.
export const pathOf = (rows, ch, k = 1) => {
  const boxes = [];
  let open = new Map();
  rows.forEach((row, y) => {
    const next = new Map();
    for (let x = 0; x < row.length; x += 1) {
      if (row[x] !== ch) continue;
      const from = x;
      while (row[x + 1] === ch) x += 1;
      const key = `${from}-${x}`;
      const box = open.get(key) || { x: from, y, w: x - from + 1, h: 0 };
      if (!box.h) boxes.push(box);
      box.h += 1;
      next.set(key, box);
    }
    open = next;
  });
  return boxes.map((b) => `M${b.x * k} ${b.y * k}h${b.w * k}v${b.h * k}h-${b.w * k}z`).join("");
};

const dataUri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/%20/g, " ").replace(/%3D/g, "=").replace(/%3A/g, ":").replace(/%2F/g, "/").replace(/'/g, "%27")}")`;
const svgOf = (w, h, body) => `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${body}</svg>`;

// The picture is drawn eight times up, so a browser that turns it into a
// bitmap first still has clean edges.
const K = 8;
/** One nine-slice button picture: { image: css url(), slice: its pixels per edge }. */
export function boxImage({ face, cast, outline }, shape = {}) {
  const { corners = DRAWN.corners, shadow = DRAWN.shadow, line = DRAWN.line, lineStyle = "solid" } = shape;
  const mid = lineStyle === "dashed" || lineStyle === "dotted" ? 4 : 1;
  const slice = Math.max(1, corners, line + 1) + shadow;
  const w = 2 * slice + mid - shadow;
  const rows = boxPixels(w, shape.tab ? slice + mid : w, { ...shape, corners, shadow, line, lineStyle });
  const parts = [[".", face], ["s", cast], ["o", outline]].filter(([, c]) => c)
    .map(([ch, c]) => { const d = pathOf(rows, ch, K); return d ? `<path fill='${c}' d='${d}'/>` : ""; }).join("");
  return { image: dataUri(svgOf(rows[0].length * K, rows.length * K, parts)), slice: slice * K };
}

/** A drawn glyph (two paths, light and shade) as a CSS picture, `under` it anything already drawn. */
export const glyphImage = ([light, shade], size, ink, shadeInk, under = "") =>
  dataUri(`<svg xmlns='http://www.w3.org/2000/svg' width='${size * K}' height='${size * K}' viewBox='0 0 ${size} ${size}' shape-rendering='crispEdges'>${under}<path fill='${shadeInk}' d='${shade}'/><path fill='${ink}' d='${light}'/></svg>`);

/**
 * How big one of the drawing's pixels is on screen, in CSS px. Always a
 * whole number of the screen's own pixels, or the drawing would smear:
 * the smallest that is at least `size` / 24 (a 24 px tile drawn at `size`).
 */
export function artPixel(size = 32, dpr = 1, textScale = 1) {
  const d = dpr > 0 ? dpr : 1;
  const want = (size / DRAWN.tile) * Math.max(1, textScale || 1) * 0.975;
  return Math.round((Math.max(1, Math.ceil(want * d - 1e-6)) / d) * 10000) / 10000;
}

/**
 * "Full pixel": the same drawing with pixels big enough to see, so it only
 * comes in steps (owner, 2026-12-23: small, medium, large). In CSS px, a
 * whole number of screen pixels, and each step a different size on any screen.
 */
export const FULL_STEPS = Object.freeze({ s: 1.5, m: 2, l: 2.5 });
export function fullPixel(step = "m", dpr = 1, textScale = 1) {
  const d = (dpr > 0 ? dpr : 1);
  const at = (k) => Math.round(FULL_STEPS[k] * d * Math.max(1, textScale || 1));
  const m = Math.max(2, at("m"));
  const n = step === "s" ? Math.max(1, Math.min(m - 1, at("s"))) : step === "l" ? Math.max(m + 1, at("l")) : m;
  return Math.round((n / d) * 10000) / 10000;
}

/**
 * The CSS variables pixelButtons.css draws every button from.
 *   c      the colours: { face, cast, glyph, shade, text, hover, down, on,
 *          onCast, onText, danger, dangerCast, onDanger, outline,
 *          frame: { face, cast, glyph, shade, hover, down } }
 *   b      the person's Buttons settings (frameLook.js), all optional
 *   round  the sheet's ring and dot (smallIcons.js), for on and off
 * Three cuts of the one shape: --pt a tile, --pb a pill (a tile's corner can
 * grow rounder than a pill is high), --pd the 11 px round button. --pf is
 * the pill in the bars' colours.
 */
export function pixelButtonVars(c, b = {}, { dpr = 1, textScale = 1, round = null } = {}) {
  const shape = { corners: b.corners ?? DRAWN.corners, shadow: b.shadow ?? DRAWN.shadow, line: b.line ?? (c.edge ? 1 : DRAWN.line), lineStyle: b.lineStyle || "solid" };
  const own = b.bg ? { face: b.bg, hover: c.lift(b.bg), down: c.lift(b.bg) } : {};
  const ink = b.ink || (b.bg ? c.readable(b.bg) : null);
  const inks = (x) => (ink ? { glyph: ink, shade: c.shadeOf(ink, b.bg || x.face) } : {});
  const base = { ...c, ...own, ...inks(c), ...(b.shadowColour ? { cast: b.shadowColour } : {}) };
  const bar = { ...c.frame, ...own, ...inks(c.frame), ...(b.shadowColour ? { cast: b.shadowColour } : {}) };
  const outline = b.lineColour || c.outline;
  // The pages' own buttons stop at medium: a page is not a bar, its words
  // need the room. The bottom bar's button is always the small one.
  const full = b.pixels === "full" ? b.step || "m" : null;
  const v = {
    "--pb-ap": `${full ? fullPixel(full === "l" ? "m" : full, dpr, textScale) : artPixel(32, dpr, textScale)}px`,
    "--ht-ap": `${full ? fullPixel(full, dpr, textScale) : artPixel(b.size ?? 32, dpr, textScale)}px`,
    "--pb-low": `${full ? fullPixel("s", dpr, textScale) : artPixel(32, dpr, textScale)}px`,
    "--pb-ic": `${Math.round((Math.max(1, Math.floor(dpr * Math.max(1, textScale || 1) + 1e-6)) / (dpr > 0 ? dpr : 1)) * 10000) / 10000}px`, // icons beside words
    ...(full ? { "--pb-full": full } : {}),
    "--pb-d": String(shape.shadow),
    "--pb-rep": shape.lineStyle === "dashed" || shape.lineStyle === "dotted" ? "round" : "stretch",
    "--pb-face": base.face, "--pb-glyph": base.glyph, "--pb-shade": base.shade,
    "--pb-text": ink || c.text, "--pb-on-text": c.onText, "--pb-danger-text": c.onDanger,
    "--pt-face": bar.face, "--pt-glyph": bar.glyph, "--pt-shade": bar.shade, "--pt-text": ink || c.text,
  };
  const draw = (name, cap, states) => {
    const corners = Math.min(shape.corners, cap);
    for (const [k, face, cast, extra] of states) {
      const { image, slice } = boxImage({ face, cast, outline }, { ...shape, corners, line: Math.min(shape.line, cap - 1), ...extra });
      v[k ? `${name}-${k}` : name] = image;
      v[`${name}-n`] = String(slice);
    }
    v[`${name}-s`] = String(Number(v[`${name}-n`]) / K);
  };
  const down = { down: true };
  draw("--pt", 11, [["", bar.face, bar.cast], ["hover", bar.hover, bar.cast], ["down", bar.down, null, down]]);
  draw("--pf", 5, [["", bar.face, bar.cast], ["down", bar.down, null, down]]);
  draw("--pb", 7, [
    ["", base.face, base.cast], ["hover", base.hover, base.cast], ["down", base.down, null, down],
    ["on", c.on, c.onCast], ["on-down", c.on, null, down], ["danger", c.danger, c.dangerCast],
    ["tab", bar.face, bar.cast, { tab: true }],
  ]);
  draw("--pd", 4, [["", base.face, base.cast], ["hover", base.hover, base.cast], ["down", base.down, null, down], ["on", c.on, c.onCast]]);
  if (round) {
    v["--pg-off"] = glyphImage(round.off, DRAWN.small, base.glyph, base.shade);
    v["--pg-on"] = glyphImage(round.on, DRAWN.small, base.bright || c.text, base.glyph);
    // A slider's thumb is one element, so its button and dot are one picture.
    const rows = boxPixels(DRAWN.small, DRAWN.small, { ...shape, corners: Math.min(shape.corners, 4), line: Math.min(shape.line, 1) });
    v["--pg-thumb"] = glyphImage(round.on, DRAWN.small + shape.shadow, c.onText, base.glyph,
      [[".", c.on], ["s", c.onCast], ["o", outline]].map(([ch, col]) => { const d = pathOf(rows, ch); return d ? `<path fill='${col}' d='${d}'/>` : ""; }).join(""));
  }
  return v;
}
