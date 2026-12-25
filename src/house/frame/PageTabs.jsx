// The open pages as tabs under the bars, on the computer and the phone
// (owner, 2026-12-25: "the phone version should also have tabs available").
// One list per device (openTabs.js). Edit page → Top bar → Content hides it.

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import OpenTabs from "@/house/kit/frame/OpenTabs";
import { resolvePageTitle } from "@/house/frame/pageTitle";
import { closeTab, followTo, HOUSE_TABS_KEY, openTab, readTabs, selectTab } from "@/house/frame/openTabs";

function useOpenTabState(here) {
  const [state, setState] = useState(() => {
    let raw = null;
    try { raw = localStorage.getItem(HOUSE_TABS_KEY); } catch { /* blocked */ }
    return readTabs(raw, here);
  });
  const write = (next) => { try { localStorage.setItem(HOUSE_TABS_KEY, JSON.stringify(next)); } catch { /* runtime state only */ } return next; };
  useEffect(() => { setState((s) => write(followTo(s, here))); }, [here]);
  return [state, (fn) => setState((s) => write(fn(s)))];
}

/** The tabs' state for a frame: pass it whole to <PageTabs>. */
export function usePageTabs(here, title, { terms, formatAlter }) {
  const navigate = useNavigate();
  const [tabs, setTabs] = useOpenTabState(here);
  const names = useTabNames(tabs.tabs, { terms, formatAlter });
  const openInTab = (path) => { setTabs((s) => openTab(s, path)); navigate(path); };
  const list = tabs.tabs.map((t) => ({ id: t.id, path: t.path, title: (t.path === here && title) || names[t.id] || "Page" }));
  const select = (t) => { setTabs((s) => selectTab(s, t.id)); if (t.path !== here) navigate(t.path); };
  const close = (t) => {
    const { goTo } = closeTab(tabs, t.id);
    setTabs((s) => closeTab(s, t.id).state);
    if (goTo && goTo !== here) navigate(goTo);
  };
  return { tabs, list, openInTab, select, close };
}

const tabRoom = (width) => Math.min(8, Math.max(1, Math.floor(width / (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 7.4)));

/** `fit` shows as many tabs as have room for a readable name (the phone, at
 *  any text size); the rest are under "N more". */
export default function PageTabs({ tabs, list, openInTab, select, close, max, fit = false }) {
  const box = useRef(null);
  const [room, setRoom] = useState(() => (fit ? tabRoom(window.innerWidth) : undefined));
  useEffect(() => {
    if (!fit || !box.current || typeof ResizeObserver === "undefined") return undefined;
    // The row's height is in rem, so this hears a new text size too.
    const seen = new ResizeObserver(() => { if (box.current) setRoom(tabRoom(box.current.clientWidth)); });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, [fit]);
  const row = <OpenTabs tabs={list} current={tabs.active} onSelect={select} onClose={close} onNew={() => openInTab("/")} max={fit ? room : max} />;
  return fit ? <div ref={box}>{row}</div> : row;
}

// Names for the tabs that aren't on screen, from the same resolver as the
// page title. Profiles are named from the shared caches when they're loaded;
// otherwise by their kind (tabs are bookmarks, not live pages).
function useTabNames(tabs, { terms, formatAlter }) {
  const qc = useQueryClient();
  return useMemo(() => {
    const records = {
      alters: qc.getQueryData(["alters"]) || [],
      groups: qc.getQueryData(["groups"]) || [],
      contacts: qc.getQueryData(["contacts"]) || [],
      innerWorldLocations: qc.getQueryData(["innerWorldLocations"]) || [],
    };
    const out = {};
    for (const t of tabs) {
      const at = String(t.path).indexOf("?");
      const p = at < 0 ? t.path : t.path.slice(0, at);
      const q = at < 0 ? "" : t.path.slice(at);
      out[t.id] = resolvePageTitle(p, { search: q, terms, formatAlter, records }).title;
    }
    return out;
  }, [tabs, terms, formatAlter, qc]);
}
