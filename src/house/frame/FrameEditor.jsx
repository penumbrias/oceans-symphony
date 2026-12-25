// The frame's edit mode on screen (useFrameEdit.js holds the state):
//
//   handles   one line per border, as the owner's drawing has them in red:
//             top bar / tools, tools / page, side bar / page, page / bottom
//             bar. Drag the grip (or focus it and use the arrow keys) to
//             resize; the side bar and the tools also have a button that
//             moves them to their other side.
//   menu      the same for every element (owner, 2026-12-25): folder tabs
//             Content (what it shows, ContentMenu.jsx) and Appearance (how,
//             AppearanceMenu.jsx, one menu for all of them). Tapping a bar
//             or a panel opens its own; the list at the top has them all.
//
// The menu sits above the bottom bar and beside the side bar, so Support is
// never under it.

import React, { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, MoveHorizontal, MoveVertical, Redo2, Undo2 } from "lucide-react";
import { useEdgeSafeSliders } from "@/lib/gestureExclusion";
import { houseHomePage } from "@/lib/houseSwitch";
import { Button, IconButton } from "@/house/kit/Button";
import { PopupLayer } from "@/components/shared/popupLayer";
import { NestedPicker } from "@/house/kit/Pickers";
import { PageTabs, TabPanel } from "@/house/kit/Panel";
import AppearanceMenu from "@/house/edit/AppearanceMenu";
import ContentMenu from "@/house/edit/ContentMenu";
import useLookPresets from "@/house/edit/useLookPresets";
import { barAdapter, buttonsAdapter, panelAdapter, severalAdapter } from "@/house/edit/elementAdapters";
import { showToast } from "@/house/kit/Toast";
import { writeUiLook } from "@/lib/houseLookWrites";
import { EVERY_PANEL } from "@/lib/panelLook";
import { BAR_SIDES, BAR_SIZES, barSide, barSize, clampBarSize, FRAME_BARS } from "@/lib/frameLook";
import "@/house/edit/editMenu.css";
import "./frameEdit.css";

const NAMES = { head: "Top bar", tools: "Tools", rail: "Side bar", status: "Bottom bar", buttons: "Buttons" };
const remPx = () => { try { return parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; } catch { return 16; } };
const otherSide = (bar, side) => BAR_SIDES[bar].find((s) => s !== side);
const withSide = (layout, bar, side) => {
  const next = { ...layout };
  if (side === BAR_SIDES[bar][0]) delete next[`${bar}Side`]; else next[`${bar}Side`] = side;
  return next;
};
const withSize = (layout, kind, bar, v) => {
  const next = { ...layout };
  const n = clampBarSize(kind, bar, v);
  if (n == null || n === BAR_SIZES[kind][bar][2]) delete next[bar]; else next[bar] = n;
  return next;
};

// ── Where the bars are, live ─────────────────────────────────────────
function useBarRects(rootRef, stamp) {
  const [rects, setRects] = useState({});
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const read = () => {
      const out = {};
      for (const bar of FRAME_BARS) {
        const el = root.querySelector(`[data-bar="${bar}"]`);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        out[bar] = { top: r.top, bottom: r.bottom, left: r.left, right: r.right };
      }
      out.w = window.innerWidth; out.h = window.innerHeight;
      setRects((prev) => (JSON.stringify(prev) === JSON.stringify(out) ? prev : out));
    };
    read();
    let ro;
    try { ro = new ResizeObserver(read); ro.observe(root); root.querySelectorAll("[data-bar]").forEach((el) => ro.observe(el)); } catch { /* old engine */ }
    window.addEventListener("resize", read);
    return () => { ro?.disconnect(); window.removeEventListener("resize", read); };
  }, [rootRef, stamp]);
  return rects;
}

// ── One border ───────────────────────────────────────────────────────
function Handle({ bar, edit, rects }) {
  const { kind, layout } = edit;
  const drag = useRef(null);
  const r = rects[bar];
  if (!r) return null;
  const side = bar === "rail" ? barSide(layout, "rail") : bar === "tools" ? barSide(layout, "tools") : bar === "status" ? "bottom" : "top";
  const vertical = bar === "rail"; // a vertical line, dragged sideways
  const grows = side === "left" || side === "top" ? 1 : -1;
  const [min, max, def] = BAR_SIZES[kind][bar];
  const value = barSize(layout, kind, bar);
  const set = (v) => edit.change((now) => ({ layout: withSize(now.layout, kind, bar, v) }), `size:${bar}`);
  const at = vertical
    ? { left: side === "left" ? r.right : r.left, top: r.top, height: r.bottom - r.top }
    : { top: side === "top" ? r.bottom : r.top, left: 0, right: 0 };
  const px = Math.round(value * 16);
  return (
    <div className="fe-handle" data-bar-of={bar} data-side={side} data-dir={vertical ? "v" : "h"} style={at}>
      <div role="separator" tabIndex={0} className="fe-grip" aria-orientation={vertical ? "vertical" : "horizontal"}
        aria-label={`Resize the ${NAMES[bar].toLowerCase()}`} aria-valuemin={Math.round(min * 16)} aria-valuemax={Math.round(max * 16)} aria-valuenow={px}
        aria-valuetext={`${px} pixels${value === def ? ", the usual size" : ""}`} title={`${NAMES[bar]}: drag to resize, tap to style it. Arrow keys work too.`}
        onKeyDown={(e) => {
          const step = { ArrowRight: vertical ? 1 : 0, ArrowLeft: vertical ? -1 : 0, ArrowDown: vertical ? 0 : 1, ArrowUp: vertical ? 0 : -1 }[e.key];
          if (step) { e.preventDefault(); set(value + (step * grows) / 4); }
          else if (e.key === "Home") { e.preventDefault(); set(min); }
          else if (e.key === "End") { e.preventDefault(); set(max); }
          else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); edit.start(bar); }
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          e.currentTarget.setPointerCapture?.(e.pointerId);
          // From what is on screen: a touch screen or big buttons can hold a
          // bar wider than its set size, and the first pixel shouldn't jump.
          const seen = (vertical ? r.right - r.left : r.bottom - r.top) / remPx();
          drag.current = { from: vertical ? e.clientX : e.clientY, size: bar === "tools" || bar === "rail" ? seen : value, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const delta = (vertical ? e.clientX : e.clientY) - d.from;
          if (!d.moved && Math.abs(delta) < 4) return;
          d.moved = true;
          set(d.size + (delta * grows) / remPx());
        }}
        onPointerUp={() => { const d = drag.current; drag.current = null; if (d && !d.moved) edit.start(bar); }}
        onPointerCancel={() => { drag.current = null; }}>
        <span aria-hidden="true" />
      </div>
      {BAR_SIDES[bar] ? (
        <IconButton className="fe-move" icon={vertical ? MoveHorizontal : MoveVertical} rank="secondary" label={`Move the ${NAMES[bar].toLowerCase()} to the ${otherSide(bar, side)}`}
          onClick={() => edit.change((now) => ({ layout: withSide(now.layout, bar, otherSide(bar, side)) }))} />
      ) : null}
    </div>
  );
}

// ── The editor ───────────────────────────────────────────────────────
const TABS = [{ id: "content", label: "Content", tour: "house-edit-content" }, { id: "appearance", label: "Appearance", tour: "house-edit-appearance" }];
export default function FrameEditor({ edit, rootRef, wave = "off", page = null }) {
  const phone = edit.kind === "phone";
  const qc = useQueryClient();
  const location = useLocation();
  const rects = useBarRects(rootRef, JSON.stringify([edit.layout, edit.look]));
  const [listOpen, setListOpen] = useState(true);
  const [target, setTarget] = useState(edit.picked?.part || "rail");
  const [tab, setTab] = useState(edit.picked?.tab || "content");
  const [several, setSeveral] = useState([]);
  const [asking, setAsking] = useState(false);
  const panelRef = useRef(null);
  const listRef = useRef(null);
  const titleRef = useRef(null);
  const presets = useLookPresets();
  const onPage = useSyncExternalStore(edit.panelList.subscribe, edit.panelList.get);
  useEdgeSafeSliders(listOpen, [target, tab]);
  useEffect(() => { titleRef.current?.focus({ preventScroll: true }); }, []);

  // A tapped bar or panel opens its own menu, on the tab that was open.
  const pickedPart = edit.picked?.part, pickedAt = edit.picked?.at;
  useEffect(() => { if (pickedPart) { setListOpen(true); setTarget(pickedPart); } }, [pickedPart, pickedAt]);
  useEffect(() => { if (listRef.current) listRef.current.scrollTop = 0; }, [target, tab]);

  const leave = () => { if (edit.changed) setAsking(true); else edit.cancel(); };
  const live = useRef({});
  live.current = { leave, edit };
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA)$/.test(e.target?.tagName || "") && e.target.type !== "range";
      if (e.key === "Escape" && !e.defaultPrevented && panelRef.current?.contains(e.target) && !typing) { e.preventDefault(); live.current.leave(); return; }
      if (typing || e.target?.isContentEditable || !(e.ctrlKey || e.metaKey) || (e.key !== "z" && e.key !== "Z")) return;
      e.preventDefault();
      if (e.shiftKey) live.current.edit.redo(); else live.current.edit.undo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Above the bottom bar (and the tools, when they are down there), clear
  // of the side bar on whichever side it is.
  const h = rects.h || 0, w = rects.w || 0;
  const floor = edit.toolsSide === "bottom" ? rects.tools?.top : rects.status?.top;
  const roof = edit.toolsSide === "bottom" ? rects.head?.bottom : rects.tools?.bottom;
  const railLeft = edit.railSide === "left";
  const place = {
    bottom: floor == null ? 0 : Math.max(0, h - floor),
    left: phone || !railLeft ? (railLeft ? rects.rail?.right ?? 0 : phone ? 0 : 8) : undefined,
    right: phone || railLeft ? (railLeft ? (phone ? 0 : 8) : w - (rects.rail?.left ?? w)) : undefined,
    maxHeight: phone ? undefined : Math.max(200, (floor || h) - (roof || 0) - 16),
  };

  // Everything that can be edited from here.
  const bars = [...FRAME_BARS, "buttons"].map((id) => ({ id, label: NAMES[id] }));
  const panels = onPage.map((p) => ({ id: `p:${p.id}`, label: edit.panels[p.id]?.title || p.name || "A panel" }));
  const choices = [...bars, ...panels];
  const everyPanel = `p:${EVERY_PANEL}`;
  const known = target === "several" || target === everyPanel || choices.some((c) => c.id === target);
  const options = [...choices, ...(known ? [] : [{ id: target, label: "A panel on another page" }]), { id: everyPanel, label: "Every panel" }, { id: "several", label: "Several at once" }];
  // The look is the whole app's, so it is saved at once; the row says where to
  // switch back.
  const toPixelLook = async () => {
    try {
      if (!(await writeUiLook("pixel", { queryClient: qc }))) throw new Error("The settings couldn't be reached");
    } catch (e) {
      showToast({ tone: "failed", message: "The look didn't change.", detail: e?.message || "Please try again." });
    }
  };
  const adapterFor = (id) => (id === "buttons" ? buttonsAdapter(edit, { usePixelLook: toPixelLook }) : id.startsWith("p:") ? panelAdapter(edit, id.slice(2)) : barAdapter(edit, id, { wave, openButtons: () => setTarget("buttons") }));
  const a = target === "several" ? severalAdapter(several.map(adapterFor)) : adapterFor(target);
  const resetOne = () => edit.change((now) => {
    if (target.startsWith("p:")) { const next = { ...now.panels }; delete next[target.slice(2)]; return { panels: next }; }
    const look = { ...now.look }; delete look[target];
    const layout = { ...now.layout }; delete layout[target]; delete layout[`${target}Side`];
    return { look, layout, ...(target === "head" ? { wave: null } : {}) };
  });
  const any = edit.ownWave || [edit.look, edit.layout, edit.panels, edit.home].some((o) => Object.keys(o).length);
  const name = options.find((o) => o.id === target)?.label;

  return (
    <PopupLayer lift={40}>
    <div className="fe" data-frame-edit="" data-no-panic-taps="" data-phone={phone || undefined}>
      {FRAME_BARS.map((bar) => <Handle key={bar} bar={bar} edit={edit} rects={rects} />)}
      <section ref={panelRef} className="fe-panel" style={place} aria-labelledby="fe-title" data-open={listOpen || undefined}>
        <h2 id="fe-title" ref={titleRef} tabIndex={-1} className="hk-sr">{`Editing: ${name}`}</h2>
        {/* As drawn: folder tabs on the strip, a small round button at its end. */}
        <div className="fe-strip">
          <PageTabs label={`Edit ${name}`} idPrefix="fe" withPanels={listOpen} tabs={TABS} value={tab} onChange={(id) => { setTab(id); setListOpen(true); }} />
          <IconButton className="fe-round" icon={listOpen ? ChevronDown : ChevronUp} label={listOpen ? "Fold the menu away" : "Open the menu"} aria-expanded={listOpen} onClick={() => setListOpen((o) => !o)} />
        </div>
        {listOpen ? (
          <div ref={listRef} className="fe-list">
            <div className="fe-what" data-tour="house-edit-element"><NestedPicker label="Editing" value={target} options={options} searchPlaceholder="Search…" onChange={(id) => { if (id) setTarget(id); }} /></div>
            <TabPanel key={`${target}:${tab}`} idPrefix="fe" id={tab}>
              {tab === "content"
                ? <ContentMenu edit={edit} target={target} choices={choices} several={several} onSeveral={setSeveral} homePage={location.pathname === "/" ? houseHomePage(location.search) : null} />
                : <AppearanceMenu a={a} presets={presets} />}
            </TabPanel>
            <div className="fe-foot">
              {page ? <Button onClick={async () => { if (!edit.changed || await edit.done()) { edit.cancel(); page.open(); } }}>{edit.changed ? `Save, then edit ${page.title}` : `Edit ${page.title} itself`}</Button> : null}
              {target === "several" ? null : <Button rank="quiet" onClick={resetOne} disabledReason={a.owns ? undefined : "Nothing here is changed yet"}>{`Reset ${name}`}</Button>}
              <Button rank="quiet" onClick={() => edit.change({ look: {}, layout: {}, panels: {}, home: {}, wave: null })}
                disabledReason={any ? undefined : "Everything is the house's own already"}>Reset everything here</Button>
            </div>
          </div>
        ) : null}
        {asking ? (
          <div className="fe-ask" role="alertdialog" aria-label="Discard the changes?">
            <span>Discard the changes?</span>
            <Button autoFocus onClick={() => setAsking(false)}>Keep editing</Button>
            <Button rank="quiet" onClick={edit.cancel}>Discard</Button>
          </div>
        ) : null}
        <footer className="fe-bar">
          <IconButton icon={Undo2} label="Undo" onClick={edit.undo} disabledReason={edit.canUndo ? undefined : "Nothing to undo yet"} />
          <IconButton icon={Redo2} label="Redo" onClick={edit.redo} disabledReason={edit.canRedo ? undefined : "Nothing to redo"} />
          <span className="fe-push" />
          <Button rank="quiet" onClick={leave}>Cancel</Button>
          <Button rank="primary" busy={edit.saving} busyLabel="Saving…" onClick={edit.done}>Done</Button>
        </footer>
      </section>
    </div>
    </PopupLayer>
  );
}
