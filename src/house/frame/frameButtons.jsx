// The buttons a bar can hold, in one place for both frames and the edit
// menu: the same id, drawing and words wherever it sits. Which ones a bar
// shows, in which order, under which name and drawing is the person's
// (src/lib/frameItems.js); what a button DOES comes from the frame (`act`).

import React from "react";
import { LayoutGrid, PanelLeft, PanelRight, PlayCircle } from "lucide-react";
import { ALL_PAGES, pageLabel } from "@/utils/navigationConfig";
import { shortLabel, placeIsCurrent } from "@/house/phone/phonePlaces";
import { frameGlyph, tileForPage, TILES } from "@/house/kit/frame/TileIcons";
import { ToolButton, ToolCorner, ToolPush, ToolSep } from "@/house/kit/frame/RespriteChrome";
import {
  PixelHeart, PixelSwitch, PixelCalendar, PixelPerson, PixelPen, PixelBubble, PixelPlus, PixelGear, PixelBack, PixelHome, PixelAlters, PixelTimeline, PixelSupport,
} from "@/house/tokens/PixelGlyphs";
import { isGapItem } from "@/lib/frameItems";

// key: the icon sets' name for it; name: under the button; label: in full.
const BUTTONS = {
  home: { key: "home", icon: PixelHome, name: () => "Home", path: "/" },
  back: { key: "back", icon: PixelBack, name: () => "Back" },
  checkin: { key: "heart", icon: PixelHeart, name: () => "Check in" },
  switch: { key: "swap", icon: PixelSwitch, name: (t) => t.Switch, label: (t) => `Set ${t.front}` },
  plan: { key: "calendar", icon: PixelCalendar, name: () => "Plan", label: () => "Plan or to-do" },
  start: { key: "play", icon: PixelPerson, name: () => "Start", label: () => "Start an activity" },
  write: { key: "pencil", icon: PixelPen, name: () => "Write" },
  status: { key: "list", icon: PixelBubble, name: () => "Status", label: () => "Status or note" },
  pages: { key: "panel", icon: PanelLeft, name: () => "Pages", label: () => "Pages panel" },
  side: { key: "side", icon: PanelRight, name: () => "Side", label: () => "Side panel" },
  look: { key: "gear", icon: PixelGear, name: () => "Look", label: () => "Display options" },
  help: { key: "around", icon: PlayCircle, name: () => "Help", label: () => "Show me around this page" },
  do: { key: "plus", icon: PixelPlus, name: () => "Do", label: () => "Do: quick tools" },
  every: { key: "menu", icon: LayoutGrid, name: () => "Pages", label: () => "Every page" },
};
const PLACES = {
  alters: { key: "person", icon: PixelAlters }, timeline: { key: "chart", icon: PixelTimeline },
  journals: { key: "write", icon: PixelPen, name: "Write" }, support: { key: "support", icon: PixelSupport, name: "Support", path: "/grounding" },
};
const pageOf = (id) => (id.startsWith("page:") ? ALL_PAGES.find((p) => p.id === id.slice(5)) : null);

/** A button's own words and drawing, before the person changes them; null for one this version doesn't know. */
export function buttonInfo(id, terms, glyph) {
  const b = BUTTONS[id];
  if (b) return { name: b.name(terms), label: b.label?.(terms) || b.name(terms), icon: glyph(b.key, b.icon), path: b.path };
  const page = pageOf(id);
  const place = page && PLACES[page.id];
  if (!page && id !== "page:support") return null;
  const label = page ? pageLabel(page, terms) : "Support";
  const at = place || PLACES[id.slice(5)];
  return {
    name: shortLabel(at?.name || label), label, path: at?.path || page.path,
    icon: at ? glyph(at.key, at.icon) : glyph(`page:${page.id}`, page.icon, page.id),
  };
}
/** frameGlyph for the chosen icon set, pages included. */
export const glyphFor = (icons) => (key, fallback, page) => (page ? (icons ? fallback : tileForPage(page) || fallback) : frameGlyph(icons, key, fallback));

// `act[id]`: { onClick, label?, pressed?, expanded? }, or null when the
// button has nothing to do on this page (then it isn't drawn).
export function BarButton({ it, act, terms, glyph, pathname, supportClass, quiet = false }) {
  const info = buttonInfo(it.id, terms, glyph);
  if (!info) return null;
  const a = act[it.id];
  if (!info.path && !a) return null;
  const label = a?.label || info.label;
  const popup = it.id === "do" || it.id === "every" ? { haspopup: "dialog" } : {};
  return (
    <ToolButton icon={(it.icon && TILES[it.icon]) || info.icon} name={it.name || info.name}
      label={it.name && it.name !== label ? `${it.name}: ${label}` : label}
      className={it.id === "page:support" ? supportClass : it.id === "switch" ? "hf-tool-front" : ""}
      {...(info.path
        ? { to: info.path, current: !quiet && placeIsCurrent({ id: it.id === "page:support" ? "support" : it.id, path: info.path }, pathname) }
        : { onClick: a.onClick, pressed: a.pressed, expanded: a.expanded, ...popup })} />
  );
}

/** A bar's buttons, in the person's order. Home first on the tool row sits in the drawing's corner. */
export function BarButtons({ items, corner = false, ...rest }) {
  return items.map((it, i) => {
    if (isGapItem(it.id)) return it.id.startsWith("push") ? <ToolPush key={it.id} /> : <ToolSep key={it.id} />;
    const b = <BarButton key={it.id} it={it} {...rest} />;
    if (corner && i === 0 && it.id === "home") return <ToolCorner key={it.id}>{b}</ToolCorner>;
    // Back comes and goes with the page, so it brings its own line.
    if (it.id === "back" && rest.act.back) return <React.Fragment key={it.id}>{b}<ToolSep /></React.Fragment>;
    return b;
  });
}
