// The one icon resolver of the new house (building code §8, step 1.1).
// Every icon is a Lucide glyph drawn through here, so the person's own
// icons ("My icon pack", ui_v2.icons) override it by page or key, and the
// size comes from the scale: inline 1 em, control 1.25 rem, bar 1.5 rem.
//
//   <HouseIcon icon={CalendarDays} page="planner" size="bar" />
//   <HouseIcon icon={Trash2} label="Delete Walk" />   (a meaningful icon)
//
// With the Tiles set (the pixel look's own) an icon the owner has drawn is
// drawn in their pixels: the tile's glyph, or beside words the small round
// button's. size="button" (IconButton) carries both; pixelButtons.css shows
// the one that fits the button. A tile is made for a button; anywhere else it
// is drawn finer (`fit`), at the size of the words it sits beside.
//
// Decorative by default (aria-hidden). Pass `label` only when the icon IS
// the content; an icon-only button names itself on the button instead.

import React from "react";
import { IconSlot } from "@/components/shared/LucideByName";
import { useHouse } from "@/house/tokens/HouseRoot";
import { drawnFor, isTile } from "@/house/kit/frame/drawnIcons";

const SIZE_VAR = { inline: "var(--house-icon-inline)", control: "var(--house-icon-control)", bar: "var(--house-icon-bar)", frame: "var(--house-frame-icon)", tool: "var(--ht-s)" };

export default function HouseIcon({ icon, page, iconKey, size = "control", label, className, style }) {
  const house = useHouse();
  const icons = house?.paint?.overrides?.icons || null;
  const override = (page && icons?.pages?.[page]) || (iconKey && icons?.keys?.[iconKey]) || null;
  const drawn = !override && (isTile(icon) || (house?.look === "pixel" && !house?.paint?.tokens?.icons)) ? drawnFor(icon) : null;
  const Small = drawn?.small, Tile = drawn?.tile;
  const line = <IconSlot override={override} Default={icon} style={{ width: "100%", height: "100%", strokeWidth: "var(--house-icon-stroke)" }} />;
  let glyph = line;
  if (size === "button") glyph = Tile && Small ? <><Tile className="hk-only-tile" /><Small className="hk-only-round" /></> : Tile ? <Tile /> : Small ? <Small /> : line;
  else if (size === "inline") glyph = Small ? <Small /> : Tile && isTile(icon) ? <Tile fit /> : line;
  else if (drawn) glyph = Tile ? <Tile fit={size !== "tool"} /> : <Small />;
  const dim = SIZE_VAR[size] || SIZE_VAR.control;
  return (
    <span
      className={`hk-ic${className ? ` ${className}` : ""}`}
      data-only={size === "button" && drawn && !(Tile && Small) ? (Tile ? "tile" : "round") : undefined}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      style={{ display: "inline-flex", width: dim, height: dim, flexShrink: 0, ...(style || {}) }}
    >
      {glyph}
    </span>
  );
}
