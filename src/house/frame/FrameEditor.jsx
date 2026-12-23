// The frame's edit mode on screen (useFrameEdit.js holds the state):
//
//   handles   one line per border, as the owner's drawing has them in red:
//             top bar / tools, tools / page, side bar / page, page / bottom
//             bar. Drag the grip (or focus it and use the arrow keys) to
//             resize; the side bar and the tools also have a button that
//             moves them to their other side.
//   menu      one folding list (FoldList): Ready-made, Buttons, All bars,
//             then each bar, each with its own folds inside. Tapping a bar
//             opens its section.
//
// The menu sits above the bottom bar and beside the side bar, so Support is
// never under it.

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, MoveHorizontal, MoveVertical, Redo2, Undo2 } from "lucide-react";
import { useEdgeSafeSliders } from "@/lib/gestureExclusion";
import { Button, IconButton } from "@/house/kit/Button";
import { Segmented, SliderRow, Switch } from "@/house/kit/Choices";
import { ColourField } from "@/house/kit/Pickers";
import { FoldList, FoldSection } from "@/house/kit/FoldList";
import {
  ALIGNS, applyButtonPreset, BAR_NUMBERS, BAR_SIDES, BAR_SIZES, BUTTON_NUMBERS, BUTTON_PRESETS, buttonPresetOf, barSide, barSize,
  clampBarSize, FRAME_BARS, LINE_STYLES, LOGO_COLOURS, WAVE_COLOURS, withFrameLook,
} from "@/lib/frameLook";
import { waveColours } from "@/lib/wavePalette";
import "./frameEdit.css";

const NAMES = { head: "Top bar", tools: "Tools", rail: "Side bar", status: "Bottom bar", buttons: "Buttons", all: "All bars" };
const SIDE_WORDS = { left: "Left", right: "Right", top: "Top", bottom: "Bottom" };
const STYLE_WORDS = { solid: "Line", dashed: "Dashes", dotted: "Dots", double: "Double" };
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

// ── The menu's rows ──────────────────────────────────────────────────
// `parts`: the bars a row edits. With several, a value they don't share
// reads as not set, and setting it sets them all.
function usePart(edit, parts) {
  const { look } = edit;
  const get = (key) => {
    const vals = parts.map((p) => look[p]?.[key]);
    return vals.every((v) => v === vals[0]) ? vals[0] : undefined;
  };
  const id = parts.join("+");
  const set = (key, v) => edit.change((now) => ({ look: withFrameLook(now.look, parts, key, v) }), `${id}:${key}`);
  const clear = (keys) => edit.change((now) => ({ look: keys.reduce((l, k) => withFrameLook(l, parts, k, null), now.look) }));
  const own = (keys) => parts.some((p) => keys.some((k) => look[p]?.[k] !== undefined));
  return { get, set, clear, own };
}
function NumberRow({ part, spec, k, label, unit = "px" }) {
  const [min, max, fallback] = spec[k];
  return <SliderRow label={label} value={part.get(k)} fallback={fallback} min={min} max={max} unit={unit} onChange={(v) => part.set(k, Math.round(v))} onClear={() => part.set(k, null)} />;
}
function ColourRow({ part, k, label, shown, from = "From your theme" }) {
  const v = part.get(k);
  return <ColourField label={label} value={v || shown || null} onChange={(c) => part.set(k, c)} onClear={v ? () => part.set(k, null) : undefined} hint={v ? undefined : from} />;
}
function Choice({ label, value, onChange, options }) {
  return <div className="fe-choice"><span className="hk-label" aria-hidden="true">{label}</span><Segmented label={label} value={value} onChange={onChange} options={options} /></div>;
}
function OutlineRows({ part, spec, unit }) {
  return (
    <>
      <NumberRow part={part} spec={spec} k="line" label="Thickness" unit={unit} />
      <Choice label="Style" value={part.get("lineStyle") || "solid"} onChange={(v) => part.set("lineStyle", v === "solid" ? null : v)} options={LINE_STYLES.map((s) => ({ value: s, label: STYLE_WORDS[s] }))} />
      <ColourRow part={part} k="lineColour" label="Outline colour" />
    </>
  );
}
function ShadowRows({ part, spec, unit }) {
  return (
    <>
      <NumberRow part={part} spec={spec} k="shadow" label="Depth" unit={unit} />
      <ColourRow part={part} k="shadowColour" label="Shadow colour" />
    </>
  );
}
function Fold({ title, part, keys, children }) {
  return <FoldSection title={title} mark={part.own(keys)} onReset={() => part.clear(keys)}>{children}</FoldSection>;
}

function BarBody({ edit, bar, wave }) {
  const parts = bar === "all" ? FRAME_BARS : [bar];
  const part = usePart(edit, parts);
  const { kind, layout } = edit;
  const lim = bar === "all" ? null : BAR_SIZES[kind][bar];
  const sides = BAR_SIDES[bar];
  const sized = lim ? layout[bar] != null || (sides && barSide(layout, bar) !== sides[0]) : false;
  // The drawing's own bars have no outline; other themes draw a line.
  const spec = edit.tokens?.vars?.["--house-bar-line"] ? { ...BAR_NUMBERS, line: [...BAR_NUMBERS.line.slice(0, 2), 0] } : BAR_NUMBERS;
  const art = bar === "head" && wave === "sprite" ? waveColours(edit.look.head) : null;
  return (
    <>
      {lim ? (
        <FoldSection title={sides ? "Size and place" : "Size"} mark={sized} defaultOpen
          onReset={() => edit.change((now) => ({ layout: withSize(sides ? withSide(now.layout, bar, sides[0]) : now.layout, kind, bar, lim[2]) }))}>
          <SliderRow label={bar === "rail" ? "Width" : "Height"} unit="px" value={layout[bar] == null ? undefined : Math.round(layout[bar] * 16)} fallback={lim[2] * 16} min={lim[0] * 16} max={lim[1] * 16} step={2}
            onChange={(v) => edit.change((now) => ({ layout: withSize(now.layout, kind, bar, v / 16) }), `size:${bar}`)}
            onClear={() => edit.change((now) => ({ layout: withSize(now.layout, kind, bar, lim[2]) }))} />
          {sides ? <Choice label="Place" value={barSide(layout, bar)} onChange={(v) => edit.change((now) => ({ layout: withSide(now.layout, bar, v) }))} options={sides.map((s) => ({ value: s, label: SIDE_WORDS[s] }))} /> : null}
          {sides ? <p className="fe-note">Drag it bigger and each tool shows its name.</p> : null}
        </FoldSection>
      ) : null}
      {bar === "head" || bar === "status" ? (
        <Fold title="Text" part={part} keys={bar === "head" ? ["textSize", "align"] : ["textSize"]}>
          <NumberRow part={part} spec={spec} k="textSize" label="Text size" unit="%" />
          {bar === "head" && kind === "phone" ? <Choice label="Line up" value={part.get("align") || "left"} onChange={(v) => part.set("align", v === "left" ? null : v)} options={ALIGNS.map((a) => ({ value: a, label: a === "center" ? "Middle" : SIDE_WORDS[a] }))} /> : null}
        </Fold>
      ) : null}
      {bar === "status" ? (
        <Fold title="What it shows" part={part} keys={["version"]}>
          <Switch label="Version number" checked={part.get("version") !== false} onChange={(on) => part.set("version", on ? null : false)} />
        </Fold>
      ) : null}
      {bar === "head" && wave !== "off" ? (
        <Fold title="Wave" part={part} keys={WAVE_COLOURS}>
          <ColourRow part={part} k="wave" label="Wave" shown={art?.wave} from={art ? "As drawn" : undefined} />
          {art ? <ColourRow part={part} k="waveEdge" label="Wave's edge" shown={art.waveEdge} from="Follows the wave and the sky" /> : null}
          <p className="fe-note">{art ? "The sky behind the wave is Background, below. " : ""}Display options, Look, Header wave turns it off or changes its shape.</p>
        </Fold>
      ) : null}
      {art ? (
        <Fold title="Logo" part={part} keys={LOGO_COLOURS}>
          <ColourRow part={part} k="logoTop" label="Top word" shown={art.logoTop} from="As drawn" />
          <ColourRow part={part} k="logoBottom" label="Bottom word" shown={art.logoBottom} from="As drawn" />
        </Fold>
      ) : null}
      <Fold title="Background" part={part} keys={["bg", "ink"]}>
        <ColourRow part={part} k="bg" label={art ? "Sky" : "Background"} shown={art?.sky} from={art ? "As drawn" : undefined} />
        <ColourRow part={part} k="ink" label="Words" />
      </Fold>
      <Fold title="Spacing" part={part} keys={bar === "head" ? ["margin"] : ["pad", "margin"]}>
        {bar === "head" ? null : <NumberRow part={part} spec={spec} k="pad" label="Inside" />}
        <NumberRow part={part} spec={spec} k="margin" label="Around it" />
      </Fold>
      <Fold title="Shape" part={part} keys={["corners"]}><NumberRow part={part} spec={spec} k="corners" label="Corner rounding" /></Fold>
      <Fold title="Outline" part={part} keys={["line", "lineStyle", "lineColour"]}><OutlineRows part={part} spec={spec} /></Fold>
      <Fold title="Shadow" part={part} keys={["shadow", "shadowColour"]}><ShadowRows part={part} spec={spec} /></Fold>
    </>
  );
}

// Counted in the drawing's own pixels, not the screen's.
const DOTS = "";
function ButtonsBody({ edit }) {
  const part = usePart(edit, ["buttons"]);
  const spec = BUTTON_NUMBERS;
  const pixel = edit.tokens?.look === "pixel"; // the smooth look has no drawn pixels
  const full = pixel && part.get("pixels") === "full";
  return (
    <>
      <FoldSection title="Size and spacing" defaultOpen mark={part.own(["pixels", "step", "size", "gap"])} onReset={() => part.clear(["pixels", "step", "size", "gap"])}>
        {pixel ? <Choice label="Drawing" value={full ? "full" : "fine"} onChange={(v) => part.set("pixels", v === "full" ? "full" : null)} options={[{ value: "fine", label: "Smooth" }, { value: "full", label: "Full pixel" }]} /> : null}
        {full
          ? <Choice label="Button size" value={part.get("step") || "m"} onChange={(v) => part.set("step", v === "m" ? null : v)} options={[{ value: "s", label: "Small" }, { value: "m", label: "Medium" }, { value: "l", label: "Large" }]} />
          : <NumberRow part={part} spec={spec} k="size" label="Button size" />}
        <p className="fe-note">{full ? "Full pixel comes in three sizes, so every drawn pixel stays square and sharp." : "Buttons grow in whole pixels, so they stay sharp."} The numbers below count the drawing&apos;s own pixels.</p>
        <NumberRow part={part} spec={spec} k="gap" label="Extra space between" unit={DOTS} />
      </FoldSection>
      <Fold title="Shape" part={part} keys={["corners"]}><NumberRow part={part} spec={spec} k="corners" label="Corner rounding" unit={DOTS} /></Fold>
      <Fold title="Outline" part={part} keys={["line", "lineStyle", "lineColour"]}><OutlineRows part={part} spec={spec} unit={DOTS} /></Fold>
      <Fold title="Shadow" part={part} keys={["shadow", "shadowColour"]}><ShadowRows part={part} spec={spec} unit={DOTS} /></Fold>
      <Fold title="Colours" part={part} keys={["bg", "ink"]}>
        <ColourRow part={part} k="bg" label="Button" />
        <ColourRow part={part} k="ink" label="Icon" />
      </Fold>
    </>
  );
}

// ── The editor ───────────────────────────────────────────────────────
export default function FrameEditor({ edit, rootRef, wave = "off", page = null }) {
  const phone = edit.kind === "phone";
  const rects = useBarRects(rootRef, JSON.stringify([edit.layout, edit.look]));
  const [listOpen, setListOpen] = useState(!phone);
  const [open, setOpen] = useState({ ready: true, buttons: true });
  const [asking, setAsking] = useState(false);
  const panelRef = useRef(null);
  const listRef = useRef(null);
  const titleRef = useRef(null);
  const sections = useRef({});
  useEdgeSafeSliders(listOpen, [JSON.stringify(open)]);
  useEffect(() => { titleRef.current?.focus({ preventScroll: true }); }, []);

  // A tapped bar opens its own section and brings it into view.
  const pickedPart = edit.picked?.part, pickedAt = edit.picked?.at;
  useEffect(() => {
    if (!pickedPart) return;
    setListOpen(true);
    setOpen({ [pickedPart]: true });
    // After the list has opened and laid itself out.
    const t = setTimeout(() => {
      const el = sections.current[pickedPart], list = listRef.current;
      if (el && list) list.scrollTop += el.getBoundingClientRect().top - list.getBoundingClientRect().top - 4;
    }, 80);
    return () => clearTimeout(t);
  }, [pickedPart, pickedAt]);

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
  const presetOn = buttonPresetOf(edit.look);
  const sectionProps = (id) => ({ open: !!open[id], onToggle: (v) => setOpen((o) => ({ ...o, [id]: v })), sectionRef: (el) => { sections.current[id] = el; } });
  const hasOwn = (part) => !!edit.look[part] || edit.layout[part] != null || edit.layout[`${part}Side`] != null;

  return (
    <div className="fe" data-frame-edit="" data-no-panic-taps="" data-phone={phone || undefined}>
      {FRAME_BARS.map((bar) => <Handle key={bar} bar={bar} edit={edit} rects={rects} />)}
      <section ref={panelRef} className="fe-panel" style={place} aria-labelledby="fe-title" data-open={listOpen || undefined}>
        <header className="fe-head">
          <h2 id="fe-title" ref={titleRef} tabIndex={-1} className="fe-title house-label">{phone ? "Editing" : "Editing the layout"}</h2>
          <IconButton icon={Undo2} label="Undo" onClick={edit.undo} disabledReason={edit.canUndo ? undefined : "Nothing to undo yet"} />
          <IconButton icon={Redo2} label="Redo" onClick={edit.redo} disabledReason={edit.canRedo ? undefined : "Nothing to redo"} />
          <Button rank="quiet" onClick={leave}>Cancel</Button>
          <Button rank="primary" busy={edit.saving} busyLabel="Saving…" onClick={edit.done}>Done</Button>
        </header>
        {asking ? (
          <div className="fe-ask" role="alertdialog" aria-label="Discard the changes?">
            <span>Discard the changes?</span>
            <Button autoFocus onClick={() => setAsking(false)}>Keep editing</Button>
            <Button rank="quiet" onClick={edit.cancel}>Discard</Button>
          </div>
        ) : null}
        <Button rank="quiet" block className="fe-toggle" icon={listOpen ? ChevronDown : ChevronUp} aria-expanded={listOpen} onClick={() => setListOpen((o) => !o)}>
          Drag a line to resize. Tap a bar to style it.
        </Button>
        {listOpen ? (
          <div ref={listRef} className="fe-list">
            <FoldList label="Edit menu">
              <FoldSection title="Ready-made" {...sectionProps("ready")}>
                <div className="fe-presets" role="group" aria-label="Ready-made button looks">
                  {BUTTON_PRESETS.map((p) => (
                    <Button key={p.id} rank={presetOn === p.id ? "primary" : "secondary"} aria-pressed={presetOn === p.id}
                      onClick={() => edit.change((now) => ({ look: applyButtonPreset(now.look, p.id) }))}>{p.label}</Button>
                  ))}
                </div>
                <p className="fe-note">These change the buttons&apos; shape and keep your colours.</p>
              </FoldSection>
              <FoldSection title={NAMES.buttons} mark={hasOwn("buttons")} {...sectionProps("buttons")}><ButtonsBody edit={edit} /></FoldSection>
              <FoldSection title={NAMES.all} {...sectionProps("all")}><BarBody edit={edit} bar="all" /></FoldSection>
              {FRAME_BARS.map((bar) => (
                <FoldSection key={bar} title={NAMES[bar]} mark={hasOwn(bar)} {...sectionProps(bar)}><BarBody edit={edit} bar={bar} wave={wave} /></FoldSection>
              ))}
            </FoldList>
            <div className="fe-foot">
              {page ? <Button onClick={async () => { if (!edit.changed || await edit.done()) { edit.cancel(); page.open(); } }}>{edit.changed ? `Save, then edit ${page.title}` : `Edit ${page.title} itself`}</Button> : null}
              <Button rank="quiet" onClick={() => edit.change({ look: {}, layout: {} })}
                disabledReason={Object.keys(edit.look).length || Object.keys(edit.layout).length ? undefined : "Everything is the house's own already"}>Reset everything here</Button>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
