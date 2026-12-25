// The File menu's contents (owner, 2026-11-28: "the logo = the File menu":
// every page, search everything, quick jump). One copy for both frames: the
// phone shows it in a full sheet, the desktop in a popover under the logo.

import React, { Suspense, useMemo } from "react";
import { Clock } from "lucide-react";
import { Row } from "@/house/kit/Content";
import { HouseIconLite } from "@/house/frame/DoSheet";
import { tileForPage } from "@/house/kit/frame/TileIcons";
import { useHouse } from "@/house/tokens/HouseRoot";
import { resolvePageTitle } from "@/house/frame/pageTitle";

const GlobalSearch = React.lazy(() => import("@/components/dashboard/GlobalSearch"));

const bare = (path) => { const at = String(path).indexOf("?"); return at < 0 ? path : path.slice(0, at); };

/**
 * `groups`: navAreaGroups (every page by area). `recent`: [{ path }], newest
 * first (the phone's recent pages, the desktop's open tabs). `here`: the
 * current path, left out of "Open recently". `onNavigate`: close the menu.
 */
export default function FileMenu({ groups, recent = [], terms, formatAlter, here, onNavigate, autoFocus = false }) {
  // The Tiles icon set draws the pages it has a drawing for.
  const tiles = !useHouse()?.paint?.tokens?.icons;
  const recentRows = useMemo(() => recent
    .filter((r) => r?.path && bare(r.path) !== bare(here))
    .slice(0, 5)
    .map((r) => {
      const at = r.path.indexOf("?");
      return { path: r.path, title: resolvePageTitle(bare(r.path), { search: at < 0 ? "" : r.path.slice(at), terms, formatAlter }).title };
    })
    .filter((r) => r.title !== "Page not found"), [recent, here, terms, formatAlter]);
  return (
    <>
      <section aria-label="Search everything" className="hp-ev-group hp-ev-search">
        <Suspense fallback={<p className="hp-muted">Loading search…</p>}>
          <GlobalSearch autoFocus={autoFocus} onNavigate={onNavigate} />
        </Suspense>
      </section>
      {recentRows.length ? (
        <section aria-labelledby="hp-ev-recent" className="hp-ev-group">
          <h3 id="hp-ev-recent" className="house-label hp-subhead">Open recently</h3>
          <ul className="hp-list">
            {recentRows.map((r) => <li key={r.path}><Row title={r.title} lead={<HouseIconLite icon={Clock} />} href={r.path} /></li>)}
          </ul>
        </section>
      ) : null}
      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`hp-ev-${g.id}`} className="hp-ev-group">
          <h3 id={`hp-ev-${g.id}`} className="house-label hp-subhead">{g.label}</h3>
          <ul className="hp-list">
            {g.items.filter((p) => p.path).map((p) => <li key={p.id}><Row title={p.label} lead={p.icon ? <HouseIconLite icon={(tiles && tileForPage(p.id)) || p.icon} page={p.id} /> : null} href={p.path} /></li>)}
          </ul>
        </section>
      ))}
    </>
  );
}
