// The kit's time lanes with time running DOWN the page (owner ask,
// 2026-12-22: "a vertical version, similar to the old one"). It takes the
// same groups, ticks and all-day items as TimeLanes.jsx, so both always show
// the same records: each lane becomes a column, hours run down the left.
// Like the old timeline, a column with nothing in it steps aside, an
// {alter}'s bar carries their picture, and holding on empty time adds
// something at that time.
//
//   <TimeLanesDown label ticks now nowLabel win={{ start, end }} hourPx={48}
//     groups allDay selected onSelect={(item) => …}
//     onHoldAt={(ms) => …}  onEarlier onLater earlierWords laterWords
//     alterOf={(id) => alter} scrollKey="day:…" compact empty />
//
// It scrolls inside itself, both ways: the names stay on top and the hours
// stay at the left. Every item is a button named "Planned: Walk, done".

import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { AlterAvatar } from "@/house/kit/Content";
import { Button } from "@/house/kit/Button";
import { downColumns, momentAt } from "@/house/kit/timeDownModel";
import { TONE_WORDS } from "@/house/kit/TimeLanes";
import "@/house/kit/kit.css";
import "@/house/kit/timeLanesDown.css";

const HOLD_MS = 450;
const MOVE_PX = 8;

function DownItem({ item, col, alter, selected, onSelect }) {
  const name = `${col.label}: ${item.label}${item.tone ? `, ${TONE_WORDS[item.tone] || item.tone}` : ""}`;
  const colour = item.color || col.color || null;
  const style = {
    top: `${item.top}px`, height: `${item.height}px`,
    left: `${(item.lane / item.lanes) * 100}%`, width: `${100 / item.lanes}%`,
  };
  if (colour) style["--hk-down-c"] = colour;
  return (
    <button type="button" className="hk-down-item" data-kind={item.kind} data-tone={item.tone || undefined} data-front={alter ? "" : undefined}
      aria-pressed={selected} aria-label={name} title={name} style={style} onClick={() => onSelect?.(item, col)}>
      {alter ? (item.height >= 28 ? <AlterAvatar alter={alter} size="sm" /> : null) : <span className="hk-down-text">{item.label}</span>}
    </button>
  );
}

export default function TimeLanesDown({
  label, ticks = [], now = null, nowLabel, win, hourPx = 48, groups = [], allDay = [], selected, onSelect,
  onHoldAt, onEarlier, onLater, earlierWords = "Earlier", laterWords = "Later", alterOf, scrollKey, compact = false, empty,
}) {
  const scrollRef = useRef(null);
  const bodyRef = useRef(null);
  const hold = useRef(null);
  const height = Math.round(((win.end - win.start) / 3600000) * hourPx);
  const cols = useMemo(() => downColumns(groups, height), [groups, height]);

  // Open on now, else on the first thing there is.
  const first = cols.length ? Math.min(...cols.flatMap((c) => c.items.map((it) => it.top))) : null;
  const landed = useRef(null);
  useLayoutEffect(() => {
    const el = scrollRef.current;
    const ready = now != null || first != null;
    const key = `${scrollKey}|${hourPx}`;
    if (!el || !ready || landed.current === key) return;
    landed.current = key;
    const at = now != null ? (now / 100) * height - el.clientHeight * 0.4 : first - hourPx / 2;
    el.scrollTop = Math.max(0, at + (bodyRef.current?.offsetTop || 0) - (now != null ? 0 : 40));
  }, [scrollKey, now, first, height, hourPx]);

  // Something picked from elsewhere (a link, Info) comes into view.
  useEffect(() => {
    if (!selected) return;
    const el = scrollRef.current?.querySelector('.hk-down-item[aria-pressed="true"]');
    const box = scrollRef.current?.getBoundingClientRect();
    const r = el?.getBoundingClientRect();
    if (r && (r.bottom < box.top + 40 || r.top > box.bottom)) el.scrollIntoView({ block: "center", inline: "nearest" });
  }, [selected]);

  const drop = () => { if (hold.current) clearTimeout(hold.current.timer); hold.current = null; };
  useEffect(() => drop, []);
  const press = (e) => {
    if (!onHoldAt || (e.button != null && e.button !== 0) || e.target.closest("button")) return;
    drop();
    const y = e.clientY - bodyRef.current.getBoundingClientRect().top;
    hold.current = {
      x: e.clientX, y: e.clientY,
      timer: setTimeout(() => { hold.current = null; navigator.vibrate?.(8); onHoldAt(momentAt(win, y, height)); }, HOLD_MS),
    };
  };
  const drift = (e) => { const h = hold.current; if (h && Math.hypot(e.clientX - h.x, e.clientY - h.y) > MOVE_PX) drop(); };

  const wide = (c) => (c.alterId ? "var(--hk-down-alter)" : `minmax(calc(var(--hk-down-col) * ${Math.min(c.lanes, 3)}), ${Math.min(c.lanes, 3)}fr)`);
  const grid = { gridTemplateColumns: `var(--hk-down-gutter) ${cols.map(wide).join(" ")}` };

  return (
    <div className="hk-down" ref={scrollRef} data-compact={compact || undefined} role="group" aria-label={label} tabIndex={-1}>
      <div className="hk-down-head" style={grid}>
        <span className="hk-down-corner" />
        {cols.map((c) => (
          <span key={c.id} className="hk-down-name" data-front={c.alterId ? "" : undefined} title={c.label} style={{ "--hk-down-c": c.color }}>
            {c.alterId ? <><AlterAvatar alter={alterOf?.(c.alterId)} size="sm" /><span className="sr-only">{c.label}</span></>
              : <span className="hk-down-nametext">{c.label}</span>}
          </span>
        ))}
      </div>
      {allDay.length ? (
        <div className="hk-down-allday">
          {allDay.map((a) => (
            <button key={a.key} type="button" className="hk-down-alldayitem" aria-pressed={selected === a.key}
              onClick={() => onSelect?.(a, { label: "All day" })}>{`${a.label} (all day)`}</button>
          ))}
        </div>
      ) : null}
      {onEarlier ? <div className="hk-down-more"><Button rank="quiet" onClick={onEarlier}>{earlierWords}</Button></div> : null}
      {!cols.length && empty ? <p className="hk-down-empty">{empty}</p> : null}
      <div className="hk-down-body" ref={bodyRef} style={{ ...grid, height: `${height}px` }}
        onPointerDown={press} onPointerMove={drift} onPointerUp={drop} onPointerCancel={drop} onPointerLeave={drop}
        onContextMenu={(e) => { if (onHoldAt && !e.target.closest("button")) e.preventDefault(); }}>
        <div className="hk-down-rules" aria-hidden="true">
          {ticks.map((t) => <span key={+t.at} className="hk-down-rule" data-day={t.day || undefined} style={{ top: `${(t.left / 100) * height}px` }} />)}
        </div>
        <div className="hk-down-hours" aria-hidden="true">
          {ticks.map((t) => <span key={+t.at} className="hk-down-hour" data-day={t.day || undefined} style={{ top: `${(t.left / 100) * height}px` }}>{t.label}</span>)}
          {now != null && nowLabel ? <span className="hk-down-nowtag" style={{ top: `${(now / 100) * height}px` }}>{nowLabel}</span> : null}
        </div>
        {cols.map((c) => (
          <div key={c.id} className="hk-down-col" role="group" aria-label={c.label}>
            {c.items.map((it) => (
              <DownItem key={it.key} item={it} col={c} alter={c.alterId ? alterOf?.(c.alterId) || {} : null}
                selected={selected === it.key} onSelect={onSelect} />
            ))}
          </div>
        ))}
        {now != null ? <span className="hk-down-now" style={{ top: `${(now / 100) * height}px` }} aria-hidden="true" /> : null}
      </div>
      {onLater ? <div className="hk-down-more"><Button rank="quiet" onClick={onLater}>{laterWords}</Button></div> : null}
    </div>
  );
}

export { TimeLanesDown };
