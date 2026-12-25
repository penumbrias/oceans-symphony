// The header wave's colours (owner, 2026-12-23: "i seem unable to modify the
// colors of the wave animation, should be in the top bar section").
//
// The wave is Penumbra's own drawing, two PNGs of 29 frames that hold five
// flat colours in a palette. Recolouring writes new colours into that
// palette and touches nothing else, so every pixel stays where it was drawn
// and the animation is the same. Pure: no canvas (some browsers blur what a
// canvas gives back), no storage.

/** The palette's order in both files, with the colours as drawn. */
export const WAVE_ART = Object.freeze({
  sky: "#092236", waveEdge: "#0E2E48", wave: "#13385A", logoTop: "#EFE9C8", logoBottom: "#F6C358",
});
const ORDER = Object.keys(WAVE_ART);

const rgb = (hex) => {
  let h = /^#[0-9a-f]{3,8}$/i.test(hex || "") ? hex.slice(1) : "";
  if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
  return h.length >= 6 ? [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) : null;
};
const hexOf = (c) => `#${c.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("").toUpperCase()}`;

/**
 * The five colours for a top bar's look ({ bg, wave, waveEdge, logoTop,
 * logoBottom }, all optional). The bar's background is the sky; an edge
 * nobody picked sits between the sky and the wave, as it is drawn. `theme`
 * holds the theme's own for whatever nobody picked (src/house/frame/waveTheme.js).
 */
export function waveColours(head, theme) {
  const h = head || {}, t = theme || {};
  const pick = (v, art) => (rgb(v) ? hexOf(rgb(v)) : art);
  const sky = pick(h.bg, pick(t.sky, WAVE_ART.sky));
  const wave = pick(h.wave, pick(t.wave, WAVE_ART.wave));
  const moved = sky !== WAVE_ART.sky || wave !== WAVE_ART.wave;
  const a = rgb(sky), b = rgb(wave);
  const between = moved ? hexOf(a.map((n, i) => n + (b[i] - n) * 0.55)) : WAVE_ART.waveEdge;
  return { sky, waveEdge: pick(h.waveEdge, between), wave, logoTop: pick(h.logoTop, pick(t.logoTop, WAVE_ART.logoTop)), logoBottom: pick(h.logoBottom, pick(t.logoBottom, WAVE_ART.logoBottom)) };
}

function crc32(bytes, from, to) {
  let c = 0xffffffff;
  for (let i = from; i < to; i++) {
    c ^= bytes[i];
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
}

/** The PNG (a base64 data URL) in these colours. Anything unexpected gives the drawing back as it is. */
export function recolourWave(dataUrl, colours) {
  try {
    if (ORDER.every((k) => colours[k] === WAVE_ART[k])) return dataUrl;
    const comma = dataUrl.indexOf(",");
    const raw = atob(dataUrl.slice(comma + 1));
    const bytes = Uint8Array.from(raw, (ch) => ch.charCodeAt(0));
    const view = new DataView(bytes.buffer);
    for (let at = 8; at + 12 <= bytes.length;) {
      const len = view.getUint32(at);
      if (raw.slice(at + 4, at + 8) === "PLTE") {
        if (len < ORDER.length * 3) return dataUrl;
        ORDER.forEach((k, i) => bytes.set(rgb(colours[k]), at + 8 + i * 3));
        view.setUint32(at + 8 + len, crc32(bytes, at + 4, at + 8 + len));
        let out = "";
        for (const n of bytes) out += String.fromCharCode(n);
        return dataUrl.slice(0, comma + 1) + btoa(out);
      }
      at += 12 + len;
    }
  } catch { /* the drawing as it is */ }
  return dataUrl;
}
