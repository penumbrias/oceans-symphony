// The guide's stage and the step shell: the one place Penumblob talks a
// person through something (the new-day welcome now, setup and the tour
// next). Shared on purpose, so they all feel like the same place.
//
//   <GuideShell label="New day" steps={[{ id, label, done }]} value={step}
//     onChange={setStep} line="Good morning…" cue={step} onLeave={skip}
//     leaveLabel="Go to Home" onFinish={finish} finishLabel="Start the day">
//     …this step's panels…
//   </GuideShell>
//
// - Penumblob is drawn at whole multiples of the 32 px sprite only: 4x on a
//   wide screen, 3x on a phone (Small in Display options: 2x), so the pixels stay
//   square. The backdrop is the top bar's own sky and wave (SpriteWave), so
//   it follows whatever colours the person chose.
// - `done` on a step comes from a real record, never from pressing Next.
// - On a phone the stage is full size on the first step only, then small, so
//   the panels start higher up.
// - Every step can be left out: Next never asks for anything, and Leave is
//   always there. Back and Next sit under the panels, in reach.
// - Setup's few must-do steps pass `nextReason` ("Tick I understand
//   first"): Next stays findable and says why, never a dead button. Leave
//   shows only when the host gives `onLeave`.
// - GuideStage options for the tour: `title` (a small line above the words,
//   such as "Page tabs · 3 of 8") and `side` (Penumblob beside the words
//   instead of above them, for a stop that sits next to the thing it shows).
//   Buttons go in as children, under the words.

import React, { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Penumblob, { usePenumblobSize } from "@/components/shared/Penumblob";
import { useHouseElements } from "@/house/edit/elements";
import HouseIcon from "@/house/tokens/HouseIcon";
import { Button } from "@/house/kit/Button";
import { PageTabs, TabPanel } from "@/house/kit/Panel";
import { SpriteWave } from "@/house/kit/frame/Sprites";
import "./stage.css";

// A moon behind the guide, on the same pixels as the sprite: the navy blob
// needs something light behind it on a dark page (as its tile does elsewhere).
const MOON = (() => {
  const r = 13;
  let d = "";
  for (let y = 0; y < r * 2; y += 1) {
    const half = Math.round(Math.sqrt(r * r - (y + 0.5 - r) ** 2));
    d += `M${r - half} ${y}h${half * 2}v1h-${half * 2}z`;
  }
  return d;
})();
function PixelMoon({ size }) {
  return (
    <svg className="gs-moon" viewBox="0 0 26 26" width={(size / 32) * 26} height={(size / 32) * 26} shapeRendering="crispEdges" aria-hidden="true">
      <path d={MOON} fill="#c9d0f2" />
      <path d="M7 4h3v1h-3zM6 5h5v2h-5zM7 7h3v1h-3zM18 8h2v1h-2zM17 9h4v2h-4zM18 11h2v1h-2z" fill="#aab3e0" />
    </svg>
  );
}

export function GuideStage({ line, sub, cue, phone = false, brief = false, side = false, title, children }) {
  const guide = usePenumblobSize();
  const colours = useHouseElements()?.frame?.bars?.top;
  const px = 32 * (guide === "small" || brief || side ? 2 : phone ? 3 : 4);
  return (
    <section className="gs-stage" aria-label="Penumblob, your guide" data-phone={phone || undefined} data-brief={brief || undefined} data-side={side || undefined}>
      {guide === "hidden" ? null : (
        <div className="gs-scene" aria-hidden="true">
          <span className="gs-stars" />
          <PixelMoon size={px} />
          <SpriteWave colours={colours} />
          <Penumblob backdrop={false} cue={cue} className="gs-blob" style={{ width: px, height: px }} />
        </div>
      )}
      <div className="gs-speech" role="status">
        {title ? <p className="gs-title house-label">{title}</p> : null}
        <p className="gs-line">{line}</p>
        {sub ? <p className="gs-sub">{sub}</p> : null}
        {children}
      </div>
    </section>
  );
}

export default function GuideShell({
  label, steps, value, onChange, line, sub, cue, speech = null, phone = false,
  onLeave, leaveLabel = "Not now", onFinish, finishLabel = "Done", nextReason, idPrefix = "gs", children,
}) {
  const at = Math.max(0, steps.findIndex((s) => s.id === value));
  const last = at === steps.length - 1;
  const top = useRef(null);
  const first = useRef(true);
  // A new step starts at its top, and a screen reader lands on it.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = top.current;
    if (el) el.scrollTop = 0;
    document.getElementById(`${idPrefix}-panel-${value}`)?.focus({ preventScroll: true });
  }, [value, idPrefix]);
  const tabs = steps.map((s, i) => ({ id: s.id, label: `${i + 1}. ${s.label}${s.done ? " ✓" : ""}` }));
  return (
    <div className="gs-shell" data-phone={phone || undefined} ref={top}>
      <h1 className="hk-sr">{label}</h1>
      <GuideStage line={line} sub={sub} cue={cue} phone={phone} brief={phone && at > 0}>{speech}</GuideStage>
      <div className="gs-main">
        <PageTabs label={`Steps of ${label}`} tabs={tabs} value={value} onChange={onChange} idPrefix={idPrefix} withPanels />
        <TabPanel idPrefix={idPrefix} id={value} className="gs-step">{children}</TabPanel>
        <div className="gs-foot">
          {at > 0 ? <Button rank="secondary" icon={ArrowLeft} onClick={() => onChange(steps[at - 1].id)}>Back</Button> : null}
          {last || !onLeave ? null : <Button rank="quiet" onClick={onLeave}>{leaveLabel}</Button>}
          <span className="gs-gap" />
          <Button rank="primary" icon={last ? Check : ArrowRight} disabledReason={nextReason} onClick={() => (last ? onFinish?.() : onChange(steps[at + 1].id))}>
            {last ? finishLabel : `Next: ${steps[at + 1].label}`}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** A small "saved" mark for a panel's title bar. */
export function DoneMark({ children }) {
  return <span className="gs-done"><HouseIcon icon={Check} size="inline" />{children}</span>;
}
