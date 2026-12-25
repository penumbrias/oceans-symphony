// Penumbra's own sprites (2026-11-28) for the Resprite frame: the 12 px
// icon strip and the animated wave header. The art is hers; the strip's
// order is the README's (/mnt/project-files/pixel-ui/sprites/README.md).
//
// Each icon is a component with a Lucide icon's shape (className + style),
// so it goes through HouseIcon like every other icon: the size comes from
// the house scale and the person's own icon pack still overrides it. The
// strip's second row is the pressed frame; it shows while the control is
// pressed, current or on (sprites.css).
//
//   <HouseIcon icon={SPRITES.home} />
//   <SpriteWave />   (decorative, behind the header)

import React, { useMemo } from "react";
import { recolourWave, waveColours } from "@/lib/wavePalette";
import iconsUrl from "./sprites/icons-12.png";
import logoUrl from "./sprites/wave-logo.png?inline";
import tileUrl from "./sprites/wave-tile.png?inline";
import "./sprites.css";

export const SPRITE_NAMES = Object.freeze([
  "check", "ring", "close", "blank", "pause", "hand", "home", "more", "play", "heart",
  "list", "up", "swap", "flower", "head", "minus", "next", "puzzle", "calendar", "plusSmall",
  "chart", "plus", "menu", "down", "person", "contact", "eye", "stop", "pencil", "refresh",
]);

function spriteGlyph(name) {
  const i = SPRITE_NAMES.indexOf(name);
  // Percent positions keep the frame on the pixel grid at any size.
  const x = `${(i / (SPRITE_NAMES.length - 1)) * 100}%`;
  const G = ({ className, style }) => (
    <span aria-hidden="true" className={`hk-sprite${className ? ` ${className}` : ""}`}
      style={{ ...(style || {}), strokeWidth: undefined, backgroundImage: `url(${iconsUrl})`, "--hk-sprite-x": x }} />
  );
  G.displayName = `Sprite_${name}`;
  return G;
}

export const SPRITES = Object.freeze(Object.fromEntries(SPRITE_NAMES.map((n) => [n, spriteGlyph(n)])));

// The animated wave across the whole header: the logo piece on the left,
// then the seamless 29 px tile repeated to the right edge. 29 frames of
// 18 px, stepped; still (frame one) under reduced motion.
// `colours`: the top bar's look (Edit page → Top bar), or nothing for the
// drawing's own.
export function SpriteWave({ colours }) {
  const key = JSON.stringify(colours || waveColours(null));
  const [logo, tile] = useMemo(() => [logoUrl, tileUrl].map((url) => recolourWave(url, JSON.parse(key))), [key]);
  return (
    <span className="hk-swave" aria-hidden="true">
      <span className="hk-swave-logo" style={{ backgroundImage: `url(${logo})` }} />
      <span className="hk-swave-tile" style={{ backgroundImage: `url(${tile})` }} />
    </span>
  );
}
