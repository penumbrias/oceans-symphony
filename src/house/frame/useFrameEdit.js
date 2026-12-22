// The frame's own edit mode (owner, 2026-12-21): the borders between the
// top bar, the tools, the side bar, the page and the bottom bar are handles
// that resize and move them, and each bar and the tool buttons have their
// own look. This is the state both frames share; FrameEditor.jsx draws the
// handles and the folding edit menu, and loads only when editing starts.
//
// Building code §6: nothing saves while dragging. The frame shows a draft;
// Done writes it once, through the two writers these settings already have
// (saveFrameLayout for sizes and sides, on this device; the settings writer
// for the look). Cancel drops the draft. Support stays a live link the
// whole time (`capture` never takes its taps), and a failed save's Try again
// does too.

import { useCallback, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { frameLayoutFor, HOUSE_LAYOUT_EVENT, loadLayout, saveFrameLayout } from "@/house/frame/dockPrefs";
import { writeFrameLook } from "@/lib/houseLookWrites";
import { showToast } from "@/house/kit/Toast";
import {
  barSide, barSize, frameEditChanged, frameVars, redoFrameEdit, sameFrame, startFrameEdit, stepFrameEdit, undoFrameEdit,
} from "@/lib/frameLook";

// Fired by Display options → Look's "Bars and buttons" row.
export const FRAME_EDIT_EVENT = "house-edit-frame";
// A bar at least this big (rem) has room for its tools' names.
const NAMES_AT = { rail: 4.25, tools: 3.75 };
const NO_LOOK = Object.freeze({});

function useSavedLayout(kind) {
  const [layout, setLayout] = useState(() => frameLayoutFor(loadLayout(), kind));
  useEffect(() => {
    const on = () => setLayout((prev) => { const next = frameLayoutFor(loadLayout(), kind); return sameFrame(prev, next) ? prev : next; });
    on();
    const onStorage = (e) => { if (!e.key || e.key.startsWith("symphony_house_layout")) on(); };
    window.addEventListener(HOUSE_LAYOUT_EVENT, on);
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener(HOUSE_LAYOUT_EVENT, on); window.removeEventListener("storage", onStorage); };
  }, [kind]);
  return layout;
}

/** `base`: useHouseTokens(). `kind`: "phone" | "studio". */
export default function useFrameEdit(base, kind) {
  const qc = useQueryClient();
  const savedLayout = useSavedLayout(kind);
  const savedLook = base?.paint?.tokens?.frame || NO_LOOK;
  const [draft, setDraft] = useState(null);
  const [picked, setPicked] = useState(null); // { part, at } the bar last tapped
  const [saving, setSaving] = useState(false);
  const editing = !!draft;
  const look = draft ? draft.now.look : savedLook;
  const layout = draft ? draft.now.layout : savedLayout;

  const start = useCallback((part) => {
    setDraft((d) => d || startFrameEdit(savedLook, savedLayout));
    setPicked(typeof part === "string" ? { part, at: Date.now() } : null);
  }, [savedLook, savedLayout]);
  useEffect(() => {
    const on = () => start();
    window.addEventListener(FRAME_EDIT_EVENT, on);
    return () => window.removeEventListener(FRAME_EDIT_EVENT, on);
  }, [start]);

  const change = useCallback((patch, key) => setDraft((d) => (d ? stepFrameEdit(d, typeof patch === "function" ? patch(d.now) : patch, key) : d)), []);
  const cancel = useCallback(() => { setDraft(null); setPicked(null); }, []);
  const done = async () => {
    if (!draft || saving) return false;
    const { now, start: was } = draft;
    setSaving(true);
    try {
      if (!sameFrame(now.look, was.look)) {
        const r = await writeFrameLook(now.look, { queryClient: qc });
        if (!r) throw new Error("the settings couldn't be reached");
        // Show the saved look at once, before the settings are read again.
        await qc.refetchQueries({ queryKey: ["systemSettings"] });
      }
      if (!sameFrame(now.layout, was.layout) && !saveFrameLayout(kind, now.layout)) throw new Error("this device's storage refused it");
      setDraft(null);
      setPicked(null);
      return true;
    } catch (e) {
      // Stay in the edit with everything as it is, so nothing is lost.
      showToast({ tone: "failed", message: "The layout isn't saved yet.", detail: `${e?.message || "Something went wrong"}. Your changes are still here; try Done again.` });
      return false;
    } finally {
      setSaving(false);
    }
  };

  const tokens = useMemo(() => {
    const vars = frameVars(look, layout, kind, { colours: !base?.highContrast });
    // The buttons' own look is drawn into the button pictures (roles.js);
    // while editing they are drawn again from the draft.
    const buttons = draft && base?.buttonVars ? base.buttonVars(look.buttons) : null;
    return Object.keys(vars).length || buttons ? { ...base, vars: { ...base.vars, ...buttons, ...vars } } : base;
  }, [base, look, layout, kind, draft]);

  // What the stylesheet needs to know beyond the values themselves.
  const attrs = useMemo(() => {
    const out = {};
    for (const bar of ["head", "tools", "rail", "status"]) {
      const p = look[bar] || {};
      if (p.margin || p.corners) out[`data-loose-${bar}`] = "";
      if (!base?.highContrast && p.bg) out[`data-bg-${bar}`] = "";
      if (!base?.highContrast && (p.ink || p.bg)) out[`data-ink-${bar}`] = "";
    }
    if (layout.status != null) out["data-sized-status"] = "";
    for (const bar of ["rail", "tools"]) if (barSize(layout, kind, bar) >= NAMES_AT[bar]) out[`data-names-${bar}`] = "";
    return out;
  }, [look, layout, kind, base?.highContrast]);

  // While editing, a tap on a bar picks it instead of using it.
  const capture = (e) => {
    if (!editing) return;
    const bar = e.target.closest?.("[data-bar]");
    // Support opens as always, and with nothing changed the edit gets out of its way.
    if (e.target.closest?.('a[href="/grounding"]')) { if (!frameEditChanged(draft)) cancel(); return; }
    if (!bar || e.target.closest('[data-tone="warn"]')) return;
    e.preventDefault();
    e.stopPropagation();
    setPicked({ part: bar.getAttribute("data-bar"), at: Date.now() });
  };

  return {
    kind, tokens, attrs, layout, look, editing, saving, picked, capture, start, change, cancel, done,
    changed: frameEditChanged(draft),
    canUndo: !!draft?.past.length, canRedo: !!draft?.future.length,
    undo: () => setDraft((d) => d && undoFrameEdit(d)), redo: () => setDraft((d) => d && redoFrameEdit(d)),
    railSide: barSide(layout, "rail"), toolsSide: barSide(layout, "tools"), railRem: barSize(layout, kind, "rail"),
  };
}
