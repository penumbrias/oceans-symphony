// A widget's answers to the one Appearance menu (see elementAdapters.js).
// The values stay where they always were, in the widget's own settings under
// the same keys, so the old house's options sheet and this menu edit the
// same look and nothing placed before changes.

import { ALL_LOOK_KEYS, isSet, pickParts } from "@/lib/elementLook";
import { inheritedHeaderStyles } from "@/lib/widgetLook";
import { usualRange } from "@/house/edit/elementAdapters";

const SIDES = ["Top", "Right", "Bottom", "Left"];
const refuse = (why, keys) => Object.fromEntries(keys.map((k) => [k, why]));
const HEAD = /^header(?!Bg)/;
const PLACE = "Drag the widget's edges in Move to size and place it";
const NO = {
  ...refuse(`${PLACE}. Page options set the space between widgets`, ["margin", ...SIDES.map((s) => `margin${s}`)]),
  ...refuse("A widget lays out its own items; Between items spaces them", SIDES.map((s) => `item${s}`)),
  ...refuse(PLACE, ["thick", "side"]),
  ...refuse("Only the bars have drawn buttons to size", ["size", "step", "pixels", "ink"]),
  ...refuse("Only the top bar has the wave and the logo", ["waveKind", "wave", "waveEdge", "logoTop", "logoBottom"]),
};
const colour = (v) => (typeof v === "string" && v.startsWith("#") ? v : undefined);

/**
 *   settings   the widget's own            effective  with the styles under it
 *   live       what is measured on screen  set        writes a patch
 *   onLayer    null where widgets can't overlap
 */
export function widgetAdapter({ settings, effective, live, set, layer, onLayer }) {
  const no = { ...NO, ...(onLayer ? {} : refuse("Widgets can't overlap on this page", ["layered", "zLayer", "boxRotate", "snap"])) };
  const get = (k) => {
    const v = settings[k === "gapPx" ? "itemGap" : k];
    if ((k === "halign" && v === "stretch") || !isSet(v) || v === "none" && /^grad|^css$/.test(k)) return undefined;
    return k === "textSplit" ? v === true || v === "true" : v;
  };
  const n = (v, or) => (isSet(v) && Number.isFinite(Number(v)) ? Number(v) : or);
  const under = { ...effective };
  return {
    id: "widget", get, layer, onLayer,
    set: (patch) => {
      const out = { ...patch };
      if ("gapPx" in out) { out.itemGap = out.gapPx; delete out.gapPx; }
      // Headings leave the body the moment they get something of their own,
      // keeping the styles they were showing.
      const heads = Object.keys(out).some((k) => HEAD.test(k) && isSet(out[k]));
      if ((heads && !("textSplit" in out)) || out.textSplit === true) {
        if (!(effective.textSplit === true || effective.textSplit === "true")) { out.textSplit = true; out.headerFontStyles = out.headerFontStyles ?? inheritedHeaderStyles(effective); }
      }
      set(out);
    },
    can: (k) => no[k] || true,
    range: (k) => {
      if (k === "gapPx") return [0, 300, 100, 10, "%"];
      if (k === "controlScale") return [60, 200, 100, 5, "%"];
      if (k === "boxRotate") return [-180, 180, 0, 1, "°"];
      const [min, max, usual, step, unit] = usualRange(k);
      return [min, max, n(effective[k], n(live[k], usual)), step, unit];
    },
    colour: (k) => colour(under[k]) || colour(live[k]) || (k === "headerColor" ? colour(effective.textColor) || colour(live.textColor) : undefined),
    colourFrom: (k) => (colour(under[k]) ? "From its style" : null),
    house: { shadow: isSet(effective.shadow) ? effective.shadow : "none" },
    lines: ["none"],
    // A saved look carries what the widget shows, its style included.
    lookFor: (parts) => pickParts({ ...Object.fromEntries(ALL_LOOK_KEYS.map((k) => [k, k === "gapPx" ? undefined : effective[k]])), halign: get("halign"), valign: get("valign") }, parts),
    lays: (k) => k !== "gapPx", // its spacing is a share of its own, not px
  };
}
