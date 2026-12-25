// What the bars hold (owner, 2026-12-25: the Content tab is "for the side
// bars, which buttons are displayed, in which order"). Pure rules; the
// frames give each id its action.
//
// A bar's list is stored per kind of screen, `ui_pixel.frame.<bar>.items`:
//   [{ id, off?, name?, icon? }]   in order, top or left first
// The two button bars share one set of buttons, so any button can sit on
// either, and any page of the app can be added ("page:<id>"). Unset, a bar
// holds the house's own list. A button the app gains later isn't in an older
// stored list: it joins at the end the way it ships, and nothing a person
// hid comes back, because hidden buttons stay in the list as `off`.
//
// Support can't be hidden or taken off the side bar, and Edit page can't be
// hidden from the bottom bar: the way to help and the way back both stay.

export const FRAME_ITEM_BARS = Object.freeze(["head", "tools", "rail", "status"]);
const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const on = (...ids) => ids.map((id) => ({ id }));
const off = (...ids) => ids.map((id) => ({ id, off: true }));

export const HOUSE_ITEMS = Object.freeze({
  phone: {
    head: on("title", "area", "search", "more", "tabs"),
    tools: [...on("home", "back", "checkin", "switch", "plan"), ...off("start"), ...on("write", "status", "push"), ...off("look", "help"), ...on("do")],
    rail: on("page:alters", "page:timeline", "page:journals", "page:support", "push", "sep", "every"),
    status: [...on("edit", "saved"), ...off("synced", "next"), ...on("push", "version", "example"), ...off("look")],
  },
  studio: {
    head: on("areas", "search", "tabs"),
    tools: on("home", "checkin", "switch", "plan", "start", "write", "status", "sep", "pages", "side", "look", "help", "push", "do"),
    rail: on("page:alters", "page:timeline", "page:journals", "page:support", "push", "sep", "every"),
    status: on("edit", "saved", "synced", "next", "push", "example", "look", "version"),
  },
});
// Always there, with the reason the menu gives.
export const LOCKED_ITEMS = Object.freeze({
  rail: { "page:support": "Support always stays here" },
  head: { more: "Settings and the way back live here" },
  status: { edit: "This is the way back to editing", example: "Shows only with example data" },
});
export const isLocked = (bar, id) => LOCKED_ITEMS[bar]?.[id] || null;
// Buttons that can be added to either button bar, besides every page.
export const ADDABLE = Object.freeze(["home", "checkin", "switch", "plan", "start", "write", "status", "look", "help", "do", "every"]);
export const isGapItem = (id) => /^(push|sep)(:\w+)?$/.test(id);
const ID = /^(?:[a-z]{2,12}|(?:page|sep|push):[\w-]{1,48})$/;

/** A stored list, cleaned: each id once, junk left out. */
export function cleanItems(raw) {
  const seen = new Set();
  const out = [];
  for (const it of Array.isArray(raw) ? raw.slice(0, 80) : []) {
    const id = isObj(it) ? it.id : null;
    if (typeof id !== "string" || !ID.test(id) || seen.has(id)) continue;
    seen.add(id);
    const clean = { id };
    if (it.off === true) clean.off = true;
    if (typeof it.name === "string" && it.name.trim()) clean.name = it.name.slice(0, 40);
    if (typeof it.icon === "string" && /^[\w-]{1,32}$/.test(it.icon)) clean.icon = it.icon;
    out.push(clean);
  }
  return out;
}

/** What a bar holds, in order, hidden ones included. */
export function barItems(part, bar, kind) {
  const house = HOUSE_ITEMS[kind]?.[bar] || [];
  const stored = part?.items?.[kind];
  // The version's own switch came first (v0.405.0) and is still honoured.
  const quiet = (list) => (bar === "status" && part?.version === false && !stored ? list.map((i) => (i.id === "version" ? { ...i, off: true } : i)) : list);
  if (!Array.isArray(stored)) return quiet(house.map((i) => ({ ...i })));
  const list = cleanItems(stored);
  const have = new Set(list.map((i) => i.id));
  for (const it of house) if (!have.has(it.id) && !isGapItem(it.id)) list.push({ ...it });
  return list.map((it) => (it.off && isLocked(bar, it.id) ? { ...it, off: undefined } : it));
}
export const shownItems = (part, bar, kind) => barItems(part, bar, kind).filter((i) => !i.off);

/** A look with one bar's list set (null: the house's own again). */
export function withItems(look, bar, kind, list) {
  const p = { ...(look?.[bar] || {}) };
  const items = { ...(p.items || {}) };
  if (list) items[kind] = cleanItems(list); else delete items[kind];
  if (Object.keys(items).length) p.items = items; else delete p.items;
  if (bar === "status") delete p.version; // the list says it now
  const next = { ...look, [bar]: p };
  if (!Object.keys(p).length) delete next[bar];
  return next;
}
