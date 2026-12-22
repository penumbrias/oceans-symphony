// The kit's time columns (board 04-Planner's week): an hour gutter on the
// left, one column per day with its name on top and an "all day" row under
// the names, entries as blocks at their real times, a now line on today.
// The host hands in days whose blocks already carry their place
// ({ startMin, endMin, left, width } from layoutDay) and their tone; the
// columns draw them and report what the person did.
//
//   <TimeColumns label="Week of Nov 16" hourPx={34} hourLabel={(h) => "8 AM"}
//     days={[{ key, name, today, now, blocks: [{ key, startMin, endMin, left, width, tone, toneWords,
//              colour, label, time, movable }], allDay: [{ key, label, kind, colour }],
//              bands, marks }]}
//     onSelect={(block, dayIndex) => …}   onSelectAllDay={(item, dayIndex) => …}
//     onCreate={(dayIndex, fromMin, toMin) => …}   (press and drag on empty time;
//              toMin passes 1440 when the drag ran into later days)
//     onTapEmpty={(dayIndex, min) => …}             (a plain tap on empty time)
//     onMove={(block, dayIndex, startMin, endMin) => …} (drag a block, or its bottom edge;
//              minutes from dayIndex's midnight, below 0 or past 1440 on other days)
//     rangeWords={(fromDay, fromMin, toDay, toMin) => "Tue 10 AM to Thu 2 PM"}  (said while dragging)
//     onSelectMark={(mark) => …} scrollToHour={7} compact />
//
// Gestures. With a mouse: drag on empty time makes a range, drag a block
// moves it (to another day too), drag its bottom edge resizes it. A new
// range and an edge both carry on into the other days when the drag does,
// and past midnight when it goes below the last hour. Near the top or the
// bottom the grid scrolls along. With a finger: the same after holding
// still for a moment, so a swipe still scrolls. A tap opens. Every block is a button named by its words
// ("Walk, 5 PM, planned"), never by colour alone; a block over several days
// carries its whole stretch as spanStart / spanEnd; moving by keyboard is
// the editor's job (Enter opens the block).

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { dragRange, dragBlock, pieceOn, TC_DAY_MINUTES } from "@/house/kit/timeColumnsModel";
import "@/house/kit/kit.css";
import "@/house/kit/timeColumns.css";

const HOLD_MS = 420;
const MOVE_PX = 6;
const EDGE_PX = 44; // this close to the top or bottom, the grid scrolls along

function Block({ block, hourPx, dragging, away, onPointerDown, onClick }) {
  const top = (block.startMin / 60) * hourPx;
  const h = Math.max(((block.endMin - block.startMin) / 60) * hourPx - 2, 18);
  const one = h < 34;
  const style = {
    top: `${top}px`, height: `${h}px`,
    left: `calc(${block.left * 100}% + 3px)`, width: `calc(${block.width * 100}% - 6px)`,
  };
  if (block.colour) style["--hk-tc-c"] = block.colour;
  const words = `${block.label}, ${block.time}${block.toneWords ? `, ${block.toneWords}` : ""}`;
  return (
    <button type="button" className="hk-tc-block" data-tone={block.tone} data-one={one || undefined}
      data-dragging={dragging || undefined} data-away={away || undefined} data-cont-before={block.continuesBefore || undefined} data-cont-after={block.continuesAfter || undefined}
      style={style} aria-label={words} title={words}
      onPointerDown={(e) => onPointerDown(e, block, "move")} onClick={onClick}>
      {/* The words stay in sight while a long block scrolls by. While dragging, the tag says the time. */}
      <span className="hk-tc-words">
        {block.mark ? <span className="hk-tc-mark" aria-hidden="true">{block.mark}</span> : null}
        {dragging ? null : <><span className="hk-tc-time">{block.time}</span>{one ? " " : <br />}</>}
        <span className="hk-tc-name">{block.label}</span>
      </span>
      {block.movable && !block.continuesAfter ? (
        <span className="hk-tc-edge" aria-hidden="true" onPointerDown={(e) => { e.stopPropagation(); onPointerDown(e, block, "resize"); }} />
      ) : null}
    </button>
  );
}

/** What scrolls the hours: the grid itself, or (on a phone) the page around it. */
function scrollerOf(el) {
  for (let n = el; n; n = n.parentElement) {
    if (n.scrollHeight > n.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(n).overflowY)) return n;
  }
  return document.scrollingElement;
}

/** The part of the scroller on screen: bars and outer scrolling can cover its ends. */
function seenOf(el) {
  let top = 0, bottom = window.innerHeight;
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    if (getComputedStyle(n).overflowY === "visible") continue;
    const r = n.getBoundingClientRect();
    top = Math.max(top, r.top);
    bottom = Math.min(bottom, r.bottom);
  }
  return { top, bottom };
}

export default function TimeColumns({
  label, days = [], hourPx = 34, hourLabel = (h) => String(h), hourStep = 2,
  onSelect, onSelectAllDay, onCreate, onTapEmpty, onMove, onSelectMark, rangeWords,
  scrollToHour = 7, compact = false, empty,
}) {
  const rootRef = useRef(null);
  const scrollRef = useRef(null);
  const colsRef = useRef([]);
  const gesture = useRef(null);
  // Both in minutes from the FIRST column's midnight, so they can cross days.
  const [draft, setDraft] = useState(null); // { fromMin, toMin } (new range)
  const [ghost, setGhost] = useState(null); // { key, block, fromMin, toMin } (a block on the move)
  const suppressClick = useRef(false);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = Math.max(0, scrollToHour * hourPx - 4);
    // Only on first draw and when the scale changes.
  }, [hourPx]); // eslint-disable-line react-hooks/exhaustive-deps

  // `past`: below the last hour the time carries on into the next day.
  const minAt = useCallback((dayIndex, clientY, past = false) => {
    const col = colsRef.current[dayIndex];
    if (!col) return 0;
    const r = col.getBoundingClientRect();
    const over = past && clientY > r.bottom + MOVE_PX;
    return Math.max(0, Math.min(over ? TC_DAY_MINUTES * 2 : TC_DAY_MINUTES, ((clientY - r.top) / hourPx) * 60));
  }, [hourPx]);
  const dayAt = useCallback((clientX, fallback) => {
    for (let i = 0; i < colsRef.current.length; i += 1) {
      const c = colsRef.current[i];
      if (!c) continue;
      const r = c.getBoundingClientRect();
      if (clientX >= r.left && clientX < r.right) return i;
    }
    return fallback;
  }, []);

  // A finger needs the page to stop scrolling only once a drag has begun.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return undefined;
    const stop = (e) => { if (gesture.current?.active) e.preventDefault(); };
    el.addEventListener("touchmove", stop, { passive: false });
    return () => el.removeEventListener("touchmove", stop);
  }, []);

  const begin = (e, payload) => {
    if (e.button != null && e.button !== 0) return;
    const touch = e.pointerType === "touch" || e.pointerType === "pen";
    const g = { ...payload, x: e.clientX, y: e.clientY, at: { x: e.clientX, y: e.clientY }, active: !touch, started: false, pointerId: e.pointerId, touch, grab: minAt(payload.dayIndex, e.clientY) };
    if (touch) g.timer = setTimeout(() => { if (gesture.current === g) { g.active = true; navigator.vibrate?.(8); } }, HOLD_MS);
    gesture.current = g;
    const last = days.length * TC_DAY_MINUTES;
    // Where the drag stands: a new range, or the block's new stretch.
    const rangeNow = (cur) => {
      const { x, y } = cur.at;
      const over = dayAt(x, cur.over ?? cur.dayIndex);
      cur.over = over;
      const base = cur.dayIndex * TC_DAY_MINUTES;
      if (cur.kind === "create") return dragRange(base + cur.min, over * TC_DAY_MINUTES + minAt(over, y, true), last + TC_DAY_MINUTES);
      const delta = (over - cur.dayIndex) * TC_DAY_MINUTES + minAt(over, y, cur.mode === "resize") - cur.grab;
      const b = cur.block;
      const span = { startMin: base + (b.spanStart ?? b.startMin), endMin: base + (b.spanEnd ?? b.endMin) };
      const r = dragBlock(span, delta, cur.mode, cur.mode === "resize" ? { max: last + TC_DAY_MINUTES } : { max: last, spill: true });
      return { fromMin: r.startMin, toMin: r.endMin, same: r.startMin === span.startMin && r.endMin === span.endMin };
    };
    const show = (cur) => {
      const r = rangeNow(cur);
      if (cur.kind === "create") setDraft({ ...r, ...cur.at });
      else setGhost({ key: cur.block.key, block: cur.block, fromMin: r.fromMin, toMin: r.toMin, ...cur.at });
    };
    // Near an edge the grid scrolls along, so a range can reach any hour.
    const el = scrollerOf(scrollRef.current);
    const seen = seenOf(el);
    const follow = () => {
      const cur = gesture.current;
      if (cur !== g || !el) return;
      const r = seen;
      const up = r.top + EDGE_PX - cur.at.y, down = cur.at.y - (r.bottom - EDGE_PX);
      const by = up > 0 ? -Math.min(12, up / 4) : down > 0 ? Math.min(12, down / 4) : 0;
      const before = el.scrollTop;
      if (by) el.scrollTop += by;
      if (el.scrollTop !== before) show(cur);
      g.frame = requestAnimationFrame(follow);
    };
    const move = (ev) => {
      const cur = gesture.current;
      if (!cur || ev.pointerId !== cur.pointerId) return;
      const dx = ev.clientX - cur.x, dy = ev.clientY - cur.y;
      if (!cur.active) { if (Math.hypot(dx, dy) > MOVE_PX) { clearTimeout(cur.timer); gesture.current = null; detach(); } return; }
      if (!cur.started && Math.hypot(dx, dy) < MOVE_PX) return;
      cur.at = { x: ev.clientX, y: ev.clientY };
      if (!cur.started) { cur.started = true; g.frame = requestAnimationFrame(follow); }
      show(cur);
    };
    const up = (ev) => {
      const cur = gesture.current;
      if (cur && ev.pointerId !== cur.pointerId) return;
      detach();
      gesture.current = null;
      if (!cur) return;
      clearTimeout(cur.timer);
      setDraft(null);
      setGhost(null);
      if (!cur.started) {
        if (cur.kind === "create") onTapEmpty?.(cur.dayIndex, cur.min);
        return;
      }
      cur.at = { x: ev.clientX, y: ev.clientY };
      const r = rangeNow(cur);
      if (cur.kind === "create") {
        const first = Math.min(days.length - 1, Math.floor(r.fromMin / TC_DAY_MINUTES));
        onCreate?.(first, r.fromMin - first * TC_DAY_MINUTES, r.toMin - first * TC_DAY_MINUTES);
        return;
      }
      suppressClick.current = true;
      setTimeout(() => { suppressClick.current = false; }, 0);
      const base = cur.dayIndex * TC_DAY_MINUTES;
      if (!r.same) onMove?.(cur.block, cur.dayIndex, r.fromMin - base, r.toMin - base);
    };
    const cancel = () => { const cur = gesture.current; if (cur) clearTimeout(cur.timer); gesture.current = null; detach(); setDraft(null); setGhost(null); };
    // A drag across the page must not select the words it passes.
    const noSelect = (ev) => ev.preventDefault();
    function detach() {
      document.removeEventListener("selectstart", noSelect);
      cancelAnimationFrame(g.frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    }
    document.addEventListener("selectstart", noSelect);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
  };

  const drawn = draft || ghost;
  const box = drawn ? rootRef.current?.getBoundingClientRect() : null;
  const drawnAt = box ? { top: `${drawn.y - box.top}px`, left: `clamp(6rem, ${drawn.x - box.left}px, 100% - 6rem)` } : undefined;
  const drawnWords = drawn && rangeWords
    ? rangeWords(Math.floor(drawn.fromMin / TC_DAY_MINUTES), ((drawn.fromMin % TC_DAY_MINUTES) + TC_DAY_MINUTES) % TC_DAY_MINUTES,
      Math.floor(drawn.toMin / TC_DAY_MINUTES), ((drawn.toMin % TC_DAY_MINUTES) + TC_DAY_MINUTES) % TC_DAY_MINUTES)
    : null;
  const hours = [];
  for (let h = 0; h < 24; h += hourStep) hours.push(h);
  const tall = 24 * hourPx;

  return (
    <div className="hk-tc" ref={rootRef} data-compact={compact || undefined} role="group" aria-label={label}
      style={{ "--hk-tc-n": days.length || 1, "--hk-tc-hour": `${hourPx}px` }}>
      <div className="hk-tc-head" aria-hidden={compact || undefined}>
        <span className="hk-tc-gutter" />
        {days.map((d) => (
          <span key={d.key} className="hk-tc-dayname" data-today={d.today || undefined}>{d.name}</span>
        ))}
      </div>
      <div className="hk-tc-allday">
        <span className="hk-tc-gutter hk-tc-allday-label">all day</span>
        {days.map((d, i) => (
          <span key={d.key} className="hk-tc-allday-cell">
            {(d.allDay || []).map((it) => (
              <button key={it.key} type="button" className="hk-tc-chip" data-kind={it.kind} data-tone={it.tone || undefined}
                style={it.colour ? { "--hk-tc-c": it.colour } : undefined}
                aria-label={`${d.name}: ${it.label}${it.kindWords ? `, ${it.kindWords}` : ""}`} title={it.label}
                onClick={() => onSelectAllDay?.(it, i)}>{it.label}</button>
            ))}
          </span>
        ))}
      </div>
      <div className="hk-tc-scroll" ref={scrollRef}>
        <div className="hk-tc-body" style={{ height: `${tall}px` }}>
          <div className="hk-tc-gutter hk-tc-hours" aria-hidden="true">
            {hours.map((h) => (
              <span key={h} className="hk-tc-hour" style={{ top: `${h * hourPx}px` }}>{h === 0 ? "" : hourLabel(h)}</span>
            ))}
          </div>
          {days.map((d, i) => (
            <div key={d.key} ref={(el) => { colsRef.current[i] = el; }} className="hk-tc-col" data-today={d.today || undefined}
              role="group" aria-label={d.name}
              onPointerDown={(e) => { if (e.target === e.currentTarget) begin(e, { kind: "create", dayIndex: i, min: minAt(i, e.clientY) }); }}>
              {(d.bands || []).map((b) => (
                <span key={b.key} className="hk-tc-band" aria-hidden="true" title={b.label}
                  style={{ top: `${(b.startMin / 60) * hourPx}px`, height: `${Math.max(3, ((b.endMin - b.startMin) / 60) * hourPx)}px`, left: `${b.lane * 4}px`, "--hk-tc-c": b.colour }} />
              ))}
              {/* The block being dragged stays in place, unseen: taking the element a
                  finger went down on away makes the browser drop the touch. */}
              {d.blocks.map((b) => (
                <Block key={b.key} block={b} hourPx={hourPx} dragging={false} away={ghost?.key === b.key}
                  onPointerDown={(e, block, mode) => { if (block.movable) { e.stopPropagation(); begin(e, { kind: "block", block, mode, dayIndex: i }); } }}
                  onClick={() => { if (!suppressClick.current) onSelect?.(b, i); }} />
              ))}
              {ghost ? (() => {
                const at = pieceOn(ghost.fromMin, ghost.toMin, i);
                return at ? <Block block={{ ...ghost.block, ...at, left: 0, width: 1, continuesBefore: ghost.fromMin < i * TC_DAY_MINUTES, continuesAfter: ghost.toMin > (i + 1) * TC_DAY_MINUTES }} hourPx={hourPx} dragging onPointerDown={() => {}} onClick={() => {}} /> : null;
              })() : null}
              {draft ? (() => {
                const at = pieceOn(draft.fromMin, draft.toMin, i);
                return at ? (
                  <span className="hk-tc-draft" aria-hidden="true"
                    style={{ top: `${(at.startMin / 60) * hourPx}px`, height: `${((at.endMin - at.startMin) / 60) * hourPx}px` }} />
                ) : null;
              })() : null}
              {(d.marks || []).map((m) => (
                <button key={m.key} type="button" className="hk-tc-markdot" data-kind={m.kind}
                  style={{ top: `${(m.min / 60) * hourPx}px`, "--hk-tc-c": m.colour }}
                  aria-label={m.label} title={m.label} onClick={() => onSelectMark?.(m)} />
              ))}
              {d.now != null ? <span className="hk-tc-now" style={{ top: `${d.now * tall}px` }} aria-hidden="true" /> : null}
            </div>
          ))}
        </div>
      </div>
      {drawnWords ? <span className="hk-tc-drawn" aria-hidden="true" style={drawnAt}>{drawnWords}</span> : null}
      {empty ? <div className="hk-tc-empty">{empty}</div> : null}
    </div>
  );
}
