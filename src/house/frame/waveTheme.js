// The header wave in the theme's colours (owner, 2026-12-25: "the colors of
// the wave should align with the app theme unless otherwise specified").
//
// The drawing is painted for Night, so in Night it stays exactly as drawn.
// Any other theme, or the person's own colours, gives its page colour as the
// sky and its wave colour, softened toward the sky as in the drawing. A wave
// colour they chose themselves (Display options → Look → wave) is used as it
// is, and the top bar's own colours (Edit page) win over everything here.
// The logo and the words over the wave keep the drawing's cream and gold
// wherever those can be read. Pure.

import { mix } from "@/house/paint/translate";
import { readableOnAll, worstRatio } from "@/house/tokens/contrast";
import { waveColours, WAVE_ART } from "@/lib/wavePalette";

/** What the theme says for the wave; null keeps the drawing's own colours. */
export function themeWave(tokens) {
  const roles = tokens?.roles, t = tokens?.paint?.tokens;
  if (!roles || tokens.highContrast) return null;
  const drawn = !!t?.swatches?.drawn, own = t?.waveOwn;
  if (drawn && !own) return null;
  const sky = drawn ? WAVE_ART.sky : roles.page;
  let wave = own ? roles.wave : mix(sky, roles.wave, 0.45);
  // A theme whose wave is its page colour still shows a wave.
  if (!own && worstRatio(wave, sky) < 1.2) wave = mix(sky, roles.text, 0.22);
  return { sky, wave };
}

/** The five colours to draw, and the words' colour over them. */
export function headerWave(tokens, head) {
  const h = tokens?.highContrast ? null : head;
  const theme = themeWave(tokens);
  const base = waveColours(h, theme);
  const on = [base.sky, base.wave];
  const plain = !theme && !h?.bg && !h?.wave;
  const read = (c, min) => (plain ? c : readableOnAll(c, on, min));
  const colours = waveColours(h, { ...theme, logoTop: read(WAVE_ART.logoTop, 3), logoBottom: read(WAVE_ART.logoBottom, 3) });
  return { colours, ink: read(WAVE_ART.logoTop, 4.5), themed: !!theme };
}
