// Penumbra's button-sheet icons (2026-12-21) as an icon set: "Tiles" in
// Display options → Look → Icons. The glyphs are the sheet's own pixels
// (sprites/tileIcons.js, generated); the tile, its corner, shadow, outline
// and spacing are the button's look (resprite.css), so every one of them
// can be changed, and the same glyph works with or without a tile.
//
//   <HouseIcon icon={TILES.heart} />
//
// Two tones, as drawn: the glyph in the button's icon colour and its shade
// in a darker mix of the same colour.

import React from "react";
import { SPRITES } from "./Sprites";
import { TILE_ICONS } from "./sprites/tileIcons";
import "./sprites.css";

function tile(name) {
  const [light, shade] = TILE_ICONS[name];
  // `fit`: beside words, without the empty edge a button needs (sprites.css).
  const G = ({ className, style, fit }) => (
    <svg aria-hidden="true" focusable="false" viewBox={fit ? "2 2 20 20" : "0 0 24 24"} data-fit={fit ? "" : undefined} shapeRendering="crispEdges"
      className={`hk-tile${className ? ` ${className}` : ""}`} style={{ ...(style || {}), width: undefined, height: undefined, strokeWidth: undefined }}>
      <path className="hk-tile-shade" d={shade} />
      <path d={light} />
    </svg>
  );
  G.displayName = `Tile_${name}`;
  return G;
}

export const TILES = Object.freeze(Object.fromEntries(Object.keys(TILE_ICONS).map((n) => [n, tile(n)])));

// The frame's icon keys (Sprites.jsx names) → the sheet's drawing.
export const TILE_FOR_KEY = Object.freeze({
  home: "home", heart: "heart", swap: "swap", calendar: "calendar", pencil: "pencil", list: "chat", plus: "plus",
  menu: "pages", more: "gear", play: "play", person: "people", chart: "timeline", support: "hands", back: "left",
  search: "search", write: "notebook", gear: "gear", around: "question", side: "info", panel: "layers",
});

// Pages whose drawing is plain from the sheet. A page with none keeps its
// usual icon until one is drawn.
export const TILE_FOR_PAGE = Object.freeze({
  home: "home", alters: "people", chat: "chat", journals: "book", timeline: "timeline", planner: "calendar", todo: "tickbox",
  analytics: "chart", goals: "notebook", sleep: "bed", medications: "capsule", reminders: "bell", groups: "group",
  "system-map": "branches", settings: "gear", bulletins: "bubbles", "safety-plan": "shield", "location-history": "pin",
  "therapy-report": "document", support: "hands", emergency: "alerts", assets: "pictures", presences: "sparkle",
  "checkin-log": "heart", "history-archive": "clock",
});
export const tileForPage = (id) => (TILE_FOR_PAGE[id] ? TILES[TILE_FOR_PAGE[id]] : null);

/** The frame's icons in the chosen set: `icons` is paint.tokens.icons (null: tiles). */
export function frameGlyph(icons, key, fallback) {
  if (icons === "classic") return fallback;
  if (icons === "pixel") return SPRITES[SPRITE_FOR_KEY[key] || key] || fallback;
  return TILES[TILE_FOR_KEY[key]] || SPRITES[key] || fallback;
}
// The keys only the sheet has a drawing for, in the 12 px strip's words.
const SPRITE_FOR_KEY = { write: "pencil", support: "flower" };
