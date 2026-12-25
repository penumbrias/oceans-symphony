// The Content tab: WHAT an element shows (owner, 2026-12-25: "for the side
// bars, which buttons are displayed, in which order"). This half of the edit
// menu is the element's own; how it looks is AppearanceMenu.jsx, the same
// for every element. Same folding list, same rows.
//
//   a bar       its buttons or parts: order, shown or not, name, drawing,
//               and any page of the app added as a button
//   Buttons     their names (when there's room, always, never), the drawings
//   a panel     its name, its header, and that panel's own settings
//   Every panel title and header buttons for all of them; Home's lists
//   Several     which elements the changes go to

import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import { useTerms } from "@/lib/useTerms";
import { ALL_PAGES, pageLabel } from "@/utils/navigationConfig";
import { TILES } from "@/house/kit/frame/TileIcons";
import HouseIcon from "@/house/tokens/HouseIcon";
import { Button, IconButton } from "@/house/kit/Button";
import { Checkbox, Segmented, SliderRow, Switch } from "@/house/kit/Choices";
import { TextField } from "@/house/kit/Field";
import { NestedPicker } from "@/house/kit/Pickers";
import { FoldList, FoldSection } from "@/house/kit/FoldList";
import { Layers } from "@/house/kit/Layers";
import { buttonInfo, glyphFor } from "@/house/frame/frameButtons";
import { STATUS_WORDS } from "@/house/frame/FrameStatus";
import { ADDABLE, barItems, HOUSE_ITEMS, isGapItem, isLocked, withItems } from "@/lib/frameItems";
import { EVERY_PANEL, homeList, HOME_PAGES, PANEL_FIELDS, panelField, withHomeList, withPanel } from "@/lib/panelLook";
import { isSupportPanel } from "@/house/edit/elements";
import { OffRow } from "@/house/edit/AppearanceMenu";

const HEAD_WORDS = { title: "Page title", area: "Its area", search: "Search", more: "More menu", areas: "Menus", tabs: "Page tabs, below" };
const PAGE_WORDS = { today: "Today", me: "Me", plans: "Plans" };
export const homePanelNames = (t) => ({ front: `Who's ${t.fronting}`, status: "Status", planner: "Plans", routines: "Routines", guide: "Guide", next: "Next 6 hours", timeline: "Timeline" });

function Choice({ label, value, onChange, options }) {
  return <div className="em-row"><span className="hk-label" aria-hidden="true">{label}</span><Segmented label={label} value={value} onChange={onChange} options={options} /></div>;
}

// ── A bar's list ─────────────────────────────────────────────────────
function IconPicker({ value, onChange }) {
  return (
    <div className="em-icons" role="group" aria-label="Drawing">
      <Button rank={value ? "secondary" : "primary"} aria-pressed={!value} onClick={() => onChange(undefined)}>Its own</Button>
      {Object.keys(TILES).map((n) => <IconButton key={n} icon={TILES[n]} label={`Drawing: ${n}`} aria-pressed={value === n} onClick={() => onChange(n)} />)}
    </div>
  );
}
function ItemDetails({ it, bar, house, save, list, usual }) {
  const buttons = bar === "tools" || bar === "rail";
  const patch = (p, key) => save(list.map((i) => (i.id === it.id ? { ...i, ...p } : i)), key);
  const added = !house.some((h) => h.id === it.id);
  const lock = isLocked(bar, it.id);
  const named = !isGapItem(it.id) && (buttons || (bar === "status" && ["edit", "saved"].includes(it.id)));
  return (
    <>
      {named ? <TextField label="Name" value={it.name || ""} placeholder={usual} maxLength={40} onChange={(v) => patch({ name: v || undefined }, `name:${it.id}`)} /> : null}
      {named && buttons ? <IconPicker value={it.icon} onChange={(icon) => patch({ icon })} /> : null}
      {lock ? <p className="fe-note">{`${lock}.`}</p> : null}
      {added ? <Button icon={Trash2} onClick={() => save(list.filter((i) => i.id !== it.id))}>Take it off this bar</Button> : null}
      {!named && !lock && !added ? <p className="fe-note">The eye shows or hides it; the arrows move it.</p> : null}
    </>
  );
}
function BarContent({ edit, bar }) {
  const terms = useTerms();
  const [open, setOpen] = useState(null);
  const { kind } = edit;
  const glyph = glyphFor(edit.icons);
  const list = barItems(edit.look[bar], bar, kind);
  const house = HOUSE_ITEMS[kind][bar];
  const save = (next, key) => edit.change((now) => ({ look: withItems(now.look, bar, kind, next) }), key && `${bar}:${key}`);
  const buttons = bar === "tools" || bar === "rail";
  const usual = (id) => (id.startsWith("push") ? "Space that pushes apart" : id.startsWith("sep") ? "Line between"
    : buttons ? buttonInfo(id, terms, glyph)?.label || "A button from a newer version" : (bar === "head" ? HEAD_WORDS : STATUS_WORDS)[id] || id);
  const layers = list.map((i) => ({ ...i, name: i.name || usual(i.id), visible: !i.off, lockedReason: isLocked(bar, i.id) || undefined }));
  const have = new Set(list.map((i) => i.id));
  const options = buttons ? [
    ...ADDABLE.filter((id) => !have.has(id)).map((id) => ({ id, label: buttonInfo(id, terms, glyph).label })),
    ...ALL_PAGES.filter((p) => p.path !== "/" && !have.has(`page:${p.id}`)).map((p) => ({ id: `page:${p.id}`, label: pageLabel(p, terms) })),
  ] : [];
  const gap = (what) => { let n = 1; while (have.has(`${what}:${n}`)) n += 1; save([...list, { id: `${what}:${n}` }]); };
  const own = !!edit.look[bar]?.items?.[kind] || edit.look[bar]?.version === false;
  return (
    <FoldList label="Content">
      <FoldSection title={buttons ? "Buttons" : "What it shows"} defaultOpen mark={own} resetLabel="Put back the usual ones" onReset={() => save(null)}>
        <Layers label={`On this bar, ${bar === "rail" ? "top" : "left"} first`} layers={layers} picked={open} onPick={setOpen}
          renderLead={buttons ? (l) => { const icon = TILES[l.icon] || buttonInfo(l.id, terms, glyph)?.icon; return icon ? <HouseIcon icon={icon} /> : null; } : undefined}
          onReorder={(next) => save(next.map((l) => list.find((i) => i.id === l.id)))}
          onToggle={(id, show) => save(list.map((i) => (i.id === id ? { ...i, off: show ? undefined : true } : i)))}
          renderMore={(l) => <ItemDetails it={list.find((i) => i.id === l.id)} bar={bar} house={house} save={save} list={list} usual={usual(l.id)} />} />
      </FoldSection>
      <FoldSection title="Add" off={!buttons} defaultOpen={buttons}>
        {buttons ? (
          <>
            <NestedPicker label="A button or a page" value={null} placeholder="Choose one…" searchPlaceholder="Search buttons and pages…" options={options} onChange={(id) => { if (id) { save([...list, { id }]); setOpen(id); } }} />
            <div className="em-chips"><Button onClick={() => gap("sep")}>Add a line</Button><Button onClick={() => gap("push")}>Add a space</Button></div>
          </>
        ) : <OffRow label="A button or a page" why="Buttons sit on the tools and the side bar" />}
      </FoldSection>
    </FoldList>
  );
}

// ── The buttons ──────────────────────────────────────────────────────
function ButtonsContent({ edit }) {
  const names = edit.look.buttons?.names;
  const setNames = (v) => edit.change((now) => {
    const b = { ...(now.look.buttons || {}) };
    if (v === "auto") delete b.names; else b.names = v;
    const look = { ...now.look, buttons: b };
    if (!Object.keys(b).length) delete look.buttons;
    return { look };
  });
  return (
    <FoldList label="Content">
      <FoldSection title="Names" defaultOpen mark={!!names} onReset={() => setNames("auto")}>
        <Choice label="Names under them" value={names || "auto"} onChange={setNames} options={[{ value: "auto", label: "If they fit" }, { value: "on", label: "Always" }, { value: "off", label: "Never" }]} />
        <p className="fe-note">If they fit: a bar shows them once you drag it big enough.</p>
      </FoldSection>
      <FoldSection title="Drawings" defaultOpen mark={!!edit.icons} onReset={() => edit.change({ icons: null })}>
        <Choice label="Icon set" value={edit.icons || "tiles"} onChange={(v) => edit.change({ icons: v === "tiles" ? null : v })} options={[{ value: "tiles", label: "Tiles" }, { value: "pixel", label: "Pixel" }, { value: "classic", label: "Classic" }]} />
        <p className="fe-note">Tools and Side bar, in the list at the top, choose which buttons there are, their order and each one&apos;s own drawing.</p>
      </FoldSection>
    </FoldList>
  );
}

// ── Home's pages ─────────────────────────────────────────────────────
function HomeLists({ edit, page }) {
  const terms = useTerms();
  const [at, setAt] = useState(HOME_PAGES.includes(page) ? page : "today");
  const names = homePanelNames(terms);
  const list = homeList(edit.home, edit.kind, at);
  const save = (next) => edit.change((now) => ({ home: withHomeList(now.home, edit.kind, at, next) }));
  return (
    <FoldSection title="Panels on Home" defaultOpen mark={!!edit.home?.[edit.kind]} resetLabel={`Put back the usual ${PAGE_WORDS[at]}`} onReset={() => save(null)}>
      <Choice label="Page" value={at} onChange={setAt} options={HOME_PAGES.map((p) => ({ value: p, label: PAGE_WORDS[p] }))} />
      <Layers label={`Panels on ${PAGE_WORDS[at]}`} layers={list.map((i) => ({ ...i, name: names[i.id], visible: !i.off }))}
        onReorder={(next) => save(next.map((l) => list.find((i) => i.id === l.id)))}
        onToggle={(id, show) => save(list.map((i) => (i.id === id ? { id, ...(show ? {} : { off: true }) } : i)))} />
    </FoldSection>
  );
}

// ── A panel, or every one ────────────────────────────────────────────
function PanelContent({ edit, id, name, folds, homePage }) {
  const own = edit.panels[id] || {}, every = id === EVERY_PANEL;
  const above = every ? {} : edit.panels[EVERY_PANEL] || {};
  const set = (patch, key) => edit.change((now) => ({ panels: withPanel(now.panels, id, patch) }), key && `p:${id}:${key}`);
  const fields = PANEL_FIELDS[id] || [];
  const on = (k) => (own[k] ?? above[k]) !== true;
  // "Every panel" hides it: one panel can't bring it back yet, so say so.
  const flag = (k, label) => (above[k] ? <OffRow label={label} why="Turned off for every panel" /> : <Switch label={label} checked={on(k)} onChange={(v) => set({ [k]: v ? "" : true })} />);
  const headKeys = ["title", "hideTitle", "hideTools", "folded"];
  return (
    <FoldList label="Content">
      <FoldSection title="Name and header" defaultOpen mark={headKeys.some((k) => own[k] !== undefined)} onReset={() => set(Object.fromEntries(headKeys.map((k) => [k, ""])))}>
        {every ? <OffRow label="Name" why="Each panel has its own name" /> : <TextField label="Name" value={own.title || ""} placeholder={name || ""} maxLength={80} onChange={(v) => set({ title: v }, "title")} />}
        {flag("hideTitle", "Display name")}
        {isSupportPanel(id) ? <OffRow label="Header buttons" why="Support's buttons always stay" /> : flag("hideTools", "Header buttons")}
        {folds ? <Switch label="Start folded" checked={!!own.folded} onChange={(v) => set({ folded: v ? true : "" })} /> : <OffRow label="Start folded" why={every ? "Each panel has its own" : "This panel doesn't fold"} />}
      </FoldSection>
      <FoldSection title="What it shows" defaultOpen={!!fields.length} off={!fields.length} mark={fields.some((f) => own[f.k] !== undefined)} onReset={fields.length ? () => set(Object.fromEntries(fields.map((f) => [f.k, ""]))) : undefined}>
        {fields.length ? fields.map((f) => (f.on !== undefined
          ? <Switch key={f.k} label={f.label} checked={!!panelField(own, id, f.k)} onChange={(v) => set({ [f.k]: v ? "" : false })} />
          : <SliderRow key={f.k} nudge plainInherited label={f.label} value={own[f.k]} fallback={f.def} min={f.min} max={f.max} onChange={(v) => set({ [f.k]: v }, f.k)} onClear={() => set({ [f.k]: "" })} />))
          : <p className="fe-note">{every ? "Each panel has its own. Pick one in the list at the top." : "This panel's page sets what it shows, with the panel's own buttons."}</p>}
      </FoldSection>
      {homePage && (every || id.startsWith("home-")) ? <HomeLists edit={edit} page={homePage} /> : null}
    </FoldList>
  );
}

function SeveralContent({ choices, several, onSeveral }) {
  return (
    <FoldList label="Content">
      <FoldSection title="Change these together" defaultOpen>
        <div className="em-ticks" role="group" aria-label="Change these together">
          {choices.map((c) => <Checkbox key={c.id} label={c.label} checked={several.includes(c.id)} onChange={(on) => onSeveral(on ? [...several, c.id] : several.filter((x) => x !== c.id))} />)}
        </div>
        <p className="fe-note">Then open Appearance: every change goes to all of them.</p>
      </FoldSection>
    </FoldList>
  );
}

export default function ContentMenu({ edit, target, choices, several, onSeveral, homePage }) {
  if (target === "several") return <SeveralContent choices={choices} several={several} onSeveral={onSeveral} />;
  if (target === "buttons") return <ButtonsContent edit={edit} />;
  if (target.startsWith("p:")) {
    const id = target.slice(2), p = edit.panelList.get().find((x) => x.id === id);
    return <PanelContent edit={edit} id={id} name={p?.name} folds={!!p?.folds} homePage={homePage} />;
  }
  return <BarContent key={target} edit={edit} bar={target} />;
}
