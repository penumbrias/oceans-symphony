// The folding list (owner's layout drawing, 2026-12-21): an edit menu is
// ONE list of headings that fold open in place, instead of a row of tabs.
// Each heading is a pill with a line running to a round arrow (down: open,
// left: closed). An open section's contents hang off a line down the left,
// with a small up arrow at its foot that closes it, so a long section can
// be closed from where you are. Sections nest (a section inside a section).
//
//   <FoldList label="Edit menu">
//     <FoldSection title="Text" open={…} onToggle={…}>…</FoldSection>
//     <FoldSection title="Body" defaultOpen>…</FoldSection>
//   </FoldList>
//
// `off`: nothing in it does anything for what is being edited. It stays in
// the list, greyed and in italics, and opens to say why.
// `mark`: something inside is the person's own setting (a dot, with words
// for a screen reader). Contents are only drawn once the section is open.

import React, { useId, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronUp } from "lucide-react";
import HouseIcon from "@/house/tokens/HouseIcon";
import { Button } from "@/house/kit/Button";
import "./foldList.css";

export function FoldList({ label, children }) {
  return <div className="hk-fold-list" role="group" aria-label={label}>{children}</div>;
}

export function FoldSection({ title, icon, open: openProp, defaultOpen = false, onToggle, mark = false, off = false, onReset, resetLabel, tour, sectionRef, headId, children }) {
  const [own, setOwn] = useState(defaultOpen);
  const open = openProp ?? own;
  const id = useId();
  const toggle = () => { if (openProp === undefined) setOwn(!open); onToggle?.(!open); };
  return (
    <section className="hk-fold" data-open={open || undefined} data-off={off || undefined} ref={sectionRef} data-tour={tour}>
      <h3 className="hk-fold-h">
        <button type="button" id={headId || `${id}-b`} className="hk-fold-head" aria-expanded={open} aria-controls={open ? `${id}-c` : undefined} onClick={toggle}>
          <span className="hk-fold-pill">
            {icon ? <HouseIcon icon={icon} /> : null}
            <span>{title}{off ? <span className="hk-sr"> (does nothing here)</span> : null}</span>
            {mark ? <span className="hk-fold-dot" role="img" aria-label="has its own settings" /> : null}
          </span>
          <span className="hk-fold-line" aria-hidden="true" />
          <span className="hk-fold-arrow" aria-hidden="true"><HouseIcon icon={open ? ChevronDown : ChevronLeft} size="inline" /></span>
        </button>
      </h3>
      {open ? (
        <div id={`${id}-c`} className="hk-fold-body" role="group" aria-labelledby={headId || `${id}-b`}>
          {children}
          {onReset ? <div className="hk-fold-reset"><Button rank="quiet" onClick={onReset} disabledReason={mark ? undefined : "Nothing here is changed yet"}>{resetLabel || `Reset ${String(title).toLowerCase()}`}</Button></div> : null}
          <button type="button" className="hk-fold-close" aria-label={`Close ${title}`} title={`Close ${title}`}
            onClick={() => { toggle(); document.getElementById(headId || `${id}-b`)?.focus(); }}>
            <span className="hk-fold-arrow" aria-hidden="true"><HouseIcon icon={ChevronUp} size="inline" /></span>
          </button>
        </div>
      ) : null}
    </section>
  );
}

export default FoldList;
