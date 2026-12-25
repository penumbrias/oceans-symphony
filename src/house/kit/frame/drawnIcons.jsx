// Which of the owner's drawings stands in for which line icon, so a button
// anywhere in the house shows their pixels (button sheet, 2026-12-21). The
// sheet has two sizes: a tile's glyph and the small round button's own.
// An icon with no drawing keeps its line icon until one is drawn.
// Only used with the Tiles icon set; "Classic" and "Pixel" are untouched.

import React from "react";
import {
  AlertTriangle, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BarChart3, Bell, BookOpen, Calendar, CalendarDays, CalendarPlus, Check, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Clock, Copy, Download, Eye, FileText, FolderTree, GraduationCap, Heart, HeartHandshake,
  Image, Images, Info, Layers, LifeBuoy, ListChecks, MapPin, Maximize, Maximize2, Menu, MessageSquare, Minus, MoreHorizontal, NotebookPen,
  Pause, PenLine, Pencil, PencilLine, Play, PlayCircle, Plus, Redo2, RefreshCw, RotateCcw, Save, Search, Settings, Settings2, ShieldCheck,
  Shuffle, Undo2, Upload, UserPlus, Users, X,
} from "lucide-react";
import { TILES } from "./TileIcons";
import { SMALL_ICONS } from "./sprites/smallIcons";

function small(name) {
  const [light, shade] = SMALL_ICONS[name];
  const G = ({ className = "" }) => (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 11 11" shapeRendering="crispEdges" className={`hk-glyph ${className}`}>
      <path className="hk-tile-shade" d={shade} />
      <path d={light} />
    </svg>
  );
  G.displayName = `Small_${name}`;
  return G;
}
export const SMALLS = Object.freeze(Object.fromEntries(Object.keys(SMALL_ICONS).map((n) => [n, small(n)])));

const DRAWN = new Map([
  // line icon, tile, small round
  [ChevronLeft, "left", "left"], [ArrowLeft, "left", "left"], [ChevronRight, "right", "right"], [ArrowRight, "right", "right"],
  [ChevronDown, "down", "down"], [ArrowDown, "down", "down"], [ChevronUp, "up", "up"], [ArrowUp, "up", "up"],
  [Plus, "plus", "plus"], [Minus, "minus", "minus"], [X, "close", "close"], [Play, "play", "play"], [PlayCircle, "play", "play"],
  [Menu, null, "menu"], [MoreHorizontal, null, "more"], [Undo2, null, "undo"], [Redo2, null, "redo"],
  [RefreshCw, null, "cycle"], [RotateCcw, null, "cycle"], [Maximize, null, "expand"], [Maximize2, null, "expand"],
  [Pause, "pause"], [Check, "check"], [CheckCircle2, "check"], [Search, "search"], [Pencil, "pencil"], [PencilLine, "pencil"], [PenLine, "pencil"],
  [Settings, "gear"], [Settings2, "gear"], [Info, "info"], [Eye, "eye", "ring"], [Layers, "layers"], [Heart, "heart"], [Calendar, "calendar"],
  [CalendarDays, "calendar"], [CalendarPlus, "calendar"], [Clock, "clock"], [Users, "people"], [UserPlus, "personAdd"], [ListChecks, "tickbox"],
  [BarChart3, "chart"], [ShieldCheck, "shield"], [Download, "import"], [Upload, "export"], [Save, "save"], [MessageSquare, "chat"], [MapPin, "pin"],
  [FileText, "document"], [NotebookPen, "notebook"], [GraduationCap, "learn"], [Shuffle, "swap"], [AlertTriangle, "alert"], [Bell, "bell"],
  [BookOpen, "book"], [Image, "pictures"], [Images, "pictures"], [Copy, "pages"], [LifeBuoy, "hands"], [HeartHandshake, "hands"], [FolderTree, "branches"],
].map(([icon, t, s]) => [icon, { tile: t ? TILES[t] : null, small: s ? SMALLS[s] : null }]));

// A drawing asked for by name is itself.
for (const t of Object.values(TILES)) DRAWN.set(t, { tile: t, small: null });
/** Is this one of the owner's own tiles (picked by name), whatever the icon set? */
export const isTile = (icon) => DRAWN.get(icon)?.tile === icon;

/** { tile, small } for a line icon (either may be null), or null. */
export const drawnFor = (icon) => DRAWN.get(icon) || null;
