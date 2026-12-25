// The looks the edit menu gives the bars and the page's panels, as one
// <style> in the frame. A bar's first settings are drawn by its variables
// (frameVars); this adds the rest. Nothing set: nothing written.

import React, { useEffect, useMemo, useState } from "react";
import { IMAGE_CACHE_STALE_EVENT, resolveImageUrl } from "@/lib/imageUrlResolver";
import { turnPicture } from "@/lib/lookPicture";
import { elementCss, picturesOf } from "@/lib/elementLook";
import { barLook, FRAME_BARS } from "@/lib/frameLook";
import { EVERY_PANEL } from "@/lib/panelLook";

const ROOT = "[data-house][data-house][data-house][data-house]";
const BAR_AT = {
  head: { sel: `${ROOT}.hp-head, ${ROOT} .hf-topbar` },
  tools: { sel: `${ROOT} .hk-toolrow`, item: ".hk-tool", texts: ".hk-tool-name", textBase: "var(--house-frame-text-xs)" },
  rail: { sel: `${ROOT} .hk-rail`, item: ".hk-tool", texts: ".hk-tool-name", textBase: "var(--house-frame-text-xs)", column: true },
  status: { sel: `${ROOT} .hk-status`, item: ".hk-status-item", texts: ".hk-status-item:not(.hk-status-edit)" },
};

function usePictures(looks) {
  const want = [...new Set(looks.flatMap((l) => picturesOf(l).map((u) => `${l.bgRotate || 0}|${u}`)))].sort().join("\n");
  const [found, setFound] = useState({});
  const [stale, setStale] = useState(0);
  useEffect(() => {
    const on = () => setStale((n) => n + 1);
    window.addEventListener(IMAGE_CACHE_STALE_EVENT, on);
    return () => window.removeEventListener(IMAGE_CACHE_STALE_EVENT, on);
  }, []);
  useEffect(() => {
    if (!want) { setFound({}); return undefined; }
    let live = true;
    const made = [];
    (async () => {
      const out = {};
      await Promise.all(want.split("\n").map(async (key) => {
        const cut = key.indexOf("|"), deg = Number(key.slice(0, cut));
        try {
          const src = await resolveImageUrl(key.slice(cut + 1));
          if (!src) return;
          out[key] = src;
          if (deg) { const t = await turnPicture(src, deg); if (t !== src) made.push(t); out[key] = t; }
        } catch { /* a picture that can't be read is left out; the colour under it shows */ }
      }));
      if (live) setFound(out); else made.forEach((u) => URL.revokeObjectURL(u));
    })();
    return () => { live = false; made.forEach((u) => URL.revokeObjectURL(u)); };
  }, [want, stale]);
  return found;
}

const within = (sel, child) => sel.split(", ").map((s) => `${s} ${child}`).join(", ");

export default function ElementStyles({ look, panels, colours = true }) {
  const bars = useMemo(() => Object.fromEntries(FRAME_BARS.map((b) => [b, barLook(look[b], b)])), [look]);
  const pics = usePictures(colours ? [...Object.values(bars), ...Object.values(panels)] : []);
  const css = useMemo(() => {
    const resolve = (u, deg) => pics[`${deg}|${u}`] || null;
    const out = [];
    for (const [bar, l] of Object.entries(bars)) {
      if (!Object.keys(l).length) continue;
      const at = BAR_AT[bar];
      const sels = at.sel.split(", ");
      for (const sel of sels) {
        const phone = sel.endsWith(".hp-head");
        const head = bar === "head";
        out.push(elementCss(l, {
          sel, items: sel, column: at.column, resolve, colours, name: `${bar}${phone ? "-p" : ""}`,
          item: `${sel} > ${at.item || ":not(.hk-wave, .hk-swave)"}`,
          heads: head && phone ? `${sel} .hp-title` : undefined,
          texts: head ? within(sel, phone ? ":is(.hp-title, .hp-sub)" : ".hk-area-name") : `${sel} ${at.texts}`,
          textBase: at.textBase,
          // The title lines up inside its own space (--hb-head-align).
          skip: head ? ["halign", "valign"] : [],
        }).css);
      }
    }
    // "Every panel" first, so a panel's own values win over it.
    for (const id of [EVERY_PANEL, ...Object.keys(panels).filter((k) => k !== EVERY_PANEL)]) {
      const l = panels[id];
      if (!l) continue;
      const sel = id === EVERY_PANEL ? `${ROOT} .hk-panel[data-el]` : `${ROOT}[data-house] .hk-panel[data-el="${id}"]`;
      const from = l.css && id === EVERY_PANEL ? { ...l, css: undefined } : l;
      out.push(elementCss(from, { sel, body: `${sel} > .hk-panel-body`, heads: `${sel} > .hk-panel-head > .hk-panel-title`, strip: `${sel} > .hk-panel-head`, resolve, colours, name: id === EVERY_PANEL ? "every" : id }).css);
      // Someone's own CSS for every panel stays off Support's.
      if (from !== l) out.push(elementCss({ css: l.css }, { sel: `${sel}:not([data-el^="hs-"])` }).css);
    }
    return out.filter(Boolean).join("\n");
  }, [bars, panels, pics, colours]);
  return css ? <style data-house-elements="">{css}</style> : null;
}
