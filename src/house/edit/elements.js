// What can be edited on screen: the frame hands this down, and every kit
// Panel reads its own look and contents from it and says that it is here.
// Outside a frame (the old house, the samples) there is no provider and a
// panel is drawn plainly.

import { createContext, useContext, useEffect } from "react";
import { EVERY_PANEL } from "@/lib/panelLook";

export const HouseElementsContext = createContext(null);

const NONE = Object.freeze({});

/** A panel's own settings, with "every panel" under them for the shared ones. */
export function usePanelElement(id, name, folds) {
  const ctx = useContext(HouseElementsContext);
  const register = ctx?.register;
  useEffect(() => (register && id ? register(id, name, folds) : undefined), [register, id, name, folds]);
  const every = ctx?.panels?.[EVERY_PANEL];
  const own = (id && ctx?.panels?.[id]) || NONE;
  return { own, hideTitle: own.hideTitle ?? every?.hideTitle, hideTools: own.hideTools ?? every?.hideTools, editing: !!ctx?.editing };
}
/** One panel's own fields, for a room that draws the panel's insides. */
export function usePanelOwn(id) {
  return useContext(HouseElementsContext)?.panels?.[id] || NONE;
}
export const useHouseElements = () => useContext(HouseElementsContext);

/** A panel's id: given, or its room's class for it ("hh-panel hh-front" → "hh-front"), or the room and its title. */
export function panelIdOf(el, className, title) {
  if (el) return el;
  const all = String(className || "").split(/\s+/).filter((c) => /^h[a-z]{1,3}-[a-z]/.test(c));
  const own = all.filter((c) => !/-(?:panel|pn|grow|wide|old|view|span\d)$|--/.test(c));
  if (own.length) return own[own.length - 1];
  const slug = typeof title === "string" ? title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) : "";
  const room = all[0]?.split("-")[0];
  return room && slug ? `${room}-${slug}` : null;
}
/** Support's own panels: no CSS, never hidden, and their buttons stay. */
export const isSupportPanel = (id) => /^hs-/.test(id || "");

/** Which panels are on screen, for the edit menu's list. */
export function makePanelList() {
  const on = new Map();
  let snap = [];
  const subs = new Set();
  const tell = () => { snap = [...on].map(([id, v]) => ({ id, ...v })); subs.forEach((f) => f()); };
  return {
    register(id, name, folds) {
      const was = on.get(id);
      on.set(id, { name, folds: !!folds, n: (was?.n || 0) + 1 });
      tell();
      return () => { const v = on.get(id); if (!v) return; if (v.n > 1) on.set(id, { ...v, n: v.n - 1 }); else on.delete(id); tell(); };
    },
    subscribe(f) { subs.add(f); return () => subs.delete(f); },
    get: () => snap,
  };
}
