// The page panels' own settings (ui_pixel.panels) and which panels Home
// shows on each of its pages (ui_pixel.home). Pure.
//
//   panels  { "<panel id>": { …look keys (elementLook.js), title, hideTitle,
//             hideTools, folded, …that panel's own fields } }
//           "*" is every panel; a panel's own values sit on top of it.
//   home    { phone | studio: { today | me | plans: [{ id, off? }] } }
//
// A panel's id is its place in the house ("home-status"), never its words,
// so renaming a panel or changing a term keeps its look.

import { cleanLook } from "./elementLook.js";

const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
export const EVERY_PANEL = "*";
const ID = /^(?:\*|[a-z][a-z0-9-]{1,60})$/;

// What each panel can show, besides its name and its header buttons.
// `on`/`def`: how the house ships it.
export const PANEL_FIELDS = Object.freeze({
  "home-front": [{ k: "times", label: "Since when", on: true }, { k: "long", label: "How long it has been", on: true }, { k: "faces", label: "Pictures", on: true }, { k: "most", label: "Most to show", def: 30, min: 1, max: 60 }, { k: "actions", label: "Buttons under the list", on: true }],
  "home-status": [{ k: "latest", label: "Your latest status", on: true }, { k: "write", label: "The box to write one", on: true }, { k: "earlier", label: "Earlier ones to show", def: 2, min: 0, max: 20 }, { k: "hint", label: "The command hint", on: true }],
  "home-planner": [{ k: "events", label: "Dates and events", on: true }, { k: "times", label: "Times", on: true }, { k: "actions", label: "Start and Resolve", on: true }, { k: "most", label: "Most to show", def: 8, min: 1, max: 30 }],
  "home-routines": [{ k: "done", label: "Ones already done", on: true }, { k: "level", label: "Level and points", on: true }, { k: "how", label: "How each one is ticked", on: true }, { k: "most", label: "Most to show", def: 8, min: 1, max: 30 }],
  "home-guide": [{ k: "blob", label: "Penumblob", on: true }, { k: "hint", label: "The note underneath", on: true }],
});

export function cleanPanel(raw, id) {
  const out = cleanLook(raw);
  if (!isObj(raw)) return out;
  if (id !== EVERY_PANEL && typeof raw.title === "string" && raw.title.trim()) out.title = raw.title.slice(0, 80);
  for (const k of ["hideTitle", "hideTools", "folded"]) if (raw[k] === true) out[k] = true;
  for (const f of PANEL_FIELDS[id] || []) {
    if (f.on !== undefined) { if (raw[f.k] === false) out[f.k] = false; continue; }
    const n = Number(raw[f.k]);
    if (raw[f.k] !== undefined && raw[f.k] !== "" && Number.isFinite(n)) out[f.k] = Math.round(Math.min(f.max, Math.max(f.min, n)));
  }
  return out;
}
export function readPanels(raw) {
  const out = {};
  if (!isObj(raw)) return out;
  for (const [id, v] of Object.entries(raw)) {
    if (!ID.test(id)) continue;
    const p = cleanPanel(v, id);
    if (Object.keys(p).length) out[id] = p;
  }
  return out;
}
export function withPanel(panels, id, patch) {
  const p = { ...(panels?.[id] || {}) };
  for (const [k, v] of Object.entries(patch)) {
    if (v === null || v === undefined || v === "" || (Array.isArray(v) && !v.length)) delete p[k]; else p[k] = v;
  }
  const next = { ...panels };
  const clean = cleanPanel(p, id);
  if (Object.keys(clean).length) next[id] = clean; else delete next[id];
  return next;
}
/** One of a panel's own fields: what was chosen, else how it ships. */
export function panelField(own, id, k) {
  const f = (PANEL_FIELDS[id] || []).find((x) => x.k === k);
  return own?.[k] ?? (f?.on !== undefined ? f.on : f?.def);
}

// ── Home: which panels, in which order ───────────────────────────────
export const HOME_PAGES = Object.freeze(["today", "me", "plans"]);
export const HOME_PANELS = Object.freeze(["front", "status", "planner", "routines", "guide", "next", "timeline"]);
const HOUSE_HOME = Object.freeze({
  phone: { today: ["guide", "front", "status", "next", "planner"], me: ["guide", "front", "status"], plans: ["planner", "routines"] },
  studio: { today: ["front", "planner", "guide", "status", "routines", "timeline"], me: ["front", "status", "guide", "timeline"], plans: ["planner", "routines", "timeline"] },
});
// "Next 6 hours" is the phone's timeline; the computer has the whole one.
export const homePanelsFor = (kind) => HOME_PANELS.filter((id) => id !== (kind === "phone" ? "timeline" : "next"));

export function readHome(raw) {
  const out = {};
  if (!isObj(raw)) return out;
  for (const kind of ["phone", "studio"]) {
    if (!isObj(raw[kind])) continue;
    const pages = {};
    for (const page of HOME_PAGES) {
      if (!Array.isArray(raw[kind][page])) continue;
      const seen = new Set();
      pages[page] = raw[kind][page].filter((i) => isObj(i) && HOME_PANELS.includes(i.id) && !seen.has(i.id) && seen.add(i.id)).map((i) => (i.off === true ? { id: i.id, off: true } : { id: i.id }));
    }
    if (Object.keys(pages).length) out[kind] = pages;
  }
  return out;
}
/** Every panel a page of Home could show, in order, the hidden ones marked. */
export function homeList(home, kind, page) {
  const house = HOUSE_HOME[kind][page] || [];
  const can = homePanelsFor(kind);
  const stored = home?.[kind]?.[page];
  const list = (stored || house.map((id) => ({ id }))).filter((i) => can.includes(i.id)).map((i) => ({ ...i }));
  const have = new Set(list.map((i) => i.id));
  for (const id of can) if (!have.has(id)) list.push({ id, off: true });
  return list;
}
export function withHomeList(home, kind, page, list) {
  const next = { ...home, [kind]: { ...(home?.[kind] || {}) } };
  if (list) next[kind][page] = list; else delete next[kind][page];
  if (!Object.keys(next[kind]).length) delete next[kind];
  return readHome(next);
}
