// The parts of the app the house hasn't rebuilt yet (older pages, dialogs,
// the reminder card) sit outside any house root, so the frame hands the
// whole document the pixel buttons' variables once, and oldButtons.css
// draws the shared <Button> with the same pixels. Drawn only by the frames
// and only in the pixel look, so the old house never sees a rule of it.

import React from "react";
import "./oldButtons.css";

const KEEP = /^--p[bdgtf]\b|^--ht-ap$/;

export default function HousePixelStyle({ tokens }) {
  if (tokens?.look !== "pixel") return null;
  const vars = Object.entries(tokens.vars).filter(([k]) => KEEP.test(k)).map(([k, v]) => `${k}:${v}`).join(";");
  // Full pixel buttons need more room: pixelButtons.css asks for this mark.
  return <style data-house-pixel="" data-full={tokens.vars["--pb-full"]}>{`:root{${vars}}`}</style>;
}
