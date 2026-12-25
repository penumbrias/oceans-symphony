// The pages of a profile in the house, drawn with the kit: Notes, Fronting,
// Links (relationships, lineage, places, activities) and Options. Each one
// does everything the old tab does (components/alters/profile/*Tab.jsx) and
// saves through the same writers: alterNotes, alterRelationships,
// lineageEvents, setAlterFields, alterMerge, deleteAlter. The old house
// keeps the old tabs. Board and Messages are in ProfileTalk.jsx.

import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { ArrowRight, BarChart2, GitMerge, Pencil, Share2, Trash2 } from "lucide-react";
import { base44, localEntities } from "@/api/base44Client";
import { Button } from "@/house/kit/Button";
import { Checkbox, Switch } from "@/house/kit/Choices";
import { Row } from "@/house/kit/Content";
import { AuthoredField } from "@/house/kit/Field";
import Menu from "@/house/kit/Menu";
import { Panel } from "@/house/kit/Panel";
import { AlterPicker } from "@/house/kit/Pickers";
import { ConfirmSheet, Sheet } from "@/house/kit/Sheet";
import { LoadingBlock } from "@/house/kit/States";
import { showToast, trashWithUndo } from "@/house/kit/Toast";
import RichText from "@/components/shared/RichText";
import SessionActionPopover from "@/components/fronting/SessionActionPopover";
import RecordSystemChangeModal from "@/components/alters/RecordSystemChangeModal";
import CreateRelationshipModal from "@/components/systemmap/CreateRelationshipModal";
import AlterExportModal from "@/components/alters/AlterExportModal";
import PrivacyLevelsManager from "@/components/friends/PrivacyLevelsManager";
import { useAlterFrontSessions } from "@/hooks/useAlterFrontSessions";
import { useTerms } from "@/lib/useTerms";
import { useAlterLabel } from "@/lib/useAlterLabel";
import { clockPattern } from "@/lib/timeFormat";
import { isLogCommandError } from "@/lib/authoredText";
import { saveAlterNote, deleteAlterNote } from "@/lib/alterNotes";
import { saveRelationship, deleteRelationship, relationshipsOf, relativeArrow, relationshipTypeLabel, RELATIONSHIPS_KEY } from "@/lib/alterRelationships";
import { deleteLineageEvent, LINEAGE_KEY } from "@/lib/lineageEvents";
import { placesForAlter } from "@/lib/alterPlaces";
import { allRelations, clampStrength, LINK_TYPES_QUERY_KEY } from "@/lib/activityLinks";
import { setAlterFields, refreshAlter, deleteAlter } from "@/lib/alterEntry";
import { mergeAlterInto } from "@/lib/alterMerge";
import { getPrivacyLevels, sortedLevels } from "@/lib/privacyLevels";
import { pickPrimarySystemSettings } from "@/lib/systemSettingsSingleton";
import { SquareAvatar } from "@/house/alters/AlterParts";
import { useKeptText } from "@/house/alters/keptText";
import { sessionLength, transitionsOf, eventDay, LINEAGE_WORDS } from "@/house/alters/altersModel";

const PAGE = 30;
export const failed = (e, what = "That didn't save.") => showToast({ tone: "failed", message: isLogCommandError(e) ? e.message : what, detail: isLogCommandError(e) ? "Your words are still here." : "Nothing changed." });
const colourBox = (colour) => <span className="hal-sq hal-sq--lg" style={{ background: colour || "var(--house-title)" }} aria-hidden="true" />;

// ── Notes ───────────────────────────────────────────────────────────────
export function NotesPage({ alter, alters }) {
  const t = useTerms();
  const qc = useQueryClient();
  const formatAlter = useAlterLabel();
  const [draft, setDraft] = useKeptText(`note|${alter.id}`);
  const [editing, setEditing] = useState(null); // { id, text }
  const [busy, setBusy] = useState(false);
  const key = ["alterNotes", alter.id];
  const { data: notes = [], isLoading } = useQuery({
    queryKey: key,
    queryFn: () => base44.entities.AlterNote.filter({ alter_id: alter.id }, "-created_date"),
  });
  const refresh = () => { qc.invalidateQueries({ queryKey: key }); qc.invalidateQueries({ queryKey: ["mentionLogs"] }); };
  const save = async (text, noteId = null) => {
    if (!text.trim() || busy) return;
    setBusy(true);
    try {
      const row = await saveAlterNote({ alterId: alter.id, noteId, text, alters, terms: t });
      if (row === null) return; // backed out of the whisper warning
      refresh();
      if (noteId) setEditing(null); else setDraft("");
    } catch (e) { failed(e); } finally { setBusy(false); }
  };
  return (
    <Panel className="hal-pf-panel" title={`Notes about ${formatAlter(alter)}`} tools={notes.length ? <span className="hal-muted">{notes.length}</span> : null}>
      <div className="hal-page">
        <div className="hal-write">
          <AuthoredField label="New note" value={draft} onChange={setDraft} alters={alters} rows={3} placeholder="Write anything…" />
          {draft.trim() ? <div className="hal-write-foot"><Button rank="primary" busy={busy && !editing} onClick={() => save(draft)}>Save note</Button></div> : null}
        </div>
        {isLoading ? <LoadingBlock label="Loading notes" /> : null}
        {!isLoading && !notes.length ? <p className="hal-muted">No notes yet. The first one you save shows up here.</p> : null}
        <ul className="hal-notes">
          {notes.map((n) => (
            <li key={n.id} className="hal-note" data-highlight-id={n.id}>
              <div className="hal-note-top">
                <span className="hal-muted">{n.created_date ? format(new Date(n.created_date), "EEE, MMM d, yyyy") : ""}</span>
                <Menu label="More for this note" items={[
                  { id: "edit", label: "Edit", icon: Pencil, onSelect: () => setEditing({ id: n.id, text: n.content || "" }) },
                  { id: "delete", label: "Delete", icon: Trash2, danger: true, onSelect: () => trashWithUndo({ thing: "Note", run: () => deleteAlterNote(n.id), refresh }) },
                ]} />
              </div>
              {editing?.id === n.id ? (
                <div className="hal-write">
                  <AuthoredField label="Edit note" value={editing.text} onChange={(v) => setEditing({ id: n.id, text: v })} alters={alters} rows={4} autoFocus />
                  <div className="hal-write-foot">
                    <Button onClick={() => setEditing(null)}>Cancel</Button>
                    <Button rank="primary" busy={busy} onClick={() => save(editing.text, n.id)} disabledReason={editing.text.trim() ? undefined : "A note can't be empty"}>Save</Button>
                  </div>
                </div>
              ) : <div className="hal-note-text"><RichText content={n.content} alters={alters} /></div>}
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

// ── Fronting history ────────────────────────────────────────────────────
const inheritKey = (id) => `symphony_alter_inherit_history_v1_${id}`;
const readInherit = (id) => { try { return localStorage.getItem(inheritKey(id)) === "1"; } catch { return false; } };

export function HistoryPage({ alter, alters }) {
  const t = useTerms();
  const formatAlter = useAlterLabel();
  const byId = useMemo(() => Object.fromEntries(alters.map((a) => [a.id, a])), [alters]);
  // Past sessions of who they came from, folded in only when asked.
  const [inherit, setInherit] = useState(() => readInherit(alter.id));
  const [shown, setShown] = useState(PAGE);
  useEffect(() => { setInherit(readInherit(alter.id)); setShown(PAGE); }, [alter.id]);
  const [open, setOpen] = useState(null); // { session, alter }
  const { sessions, isLoading, inheritanceMap, inheritedAlterIds } = useAlterFrontSessions(alter.id, { includeInherited: inherit });
  const setMerge = (on) => { setInherit(on); try { localStorage.setItem(inheritKey(alter.id), on ? "1" : "0"); } catch { /* only this look */ } };
  const clock = clockPattern("h:mm a");
  // One heading per day, newest first.
  const days = useMemo(() => {
    const out = [];
    for (const s of sessions.slice(0, shown)) {
      const day = format(new Date(s.start_time), "EEE, MMM d, yyyy");
      if (out[out.length - 1]?.day !== day) out.push({ day, rows: [] });
      out[out.length - 1].rows.push(s);
    }
    return out;
  }, [sessions, shown]);
  return (
    <Panel className="hal-pf-panel" title={`${t.Fronting} history`} tools={sessions.length ? <span className="hal-muted">{sessions.length}</span> : null}>
      <div className="hal-page">
        {inheritedAlterIds.length ? (
          <Switch label={`Include ${inheritedAlterIds.map((id) => formatAlter(byId[id]) || "someone").join(", ")}`}
            description={`${alter.name || "They"} came from them in ${t.System} history. Their past sessions show here too when this is on.`} checked={inherit} onChange={setMerge} />
        ) : null}
        {isLoading ? <LoadingBlock label={`Loading ${t.fronting} history`} /> : null}
        {!isLoading && !sessions.length ? <p className="hal-muted">{`No ${t.fronting} recorded yet.`}</p> : null}
        {days.map((d) => (
          <section key={d.day}>
            <h3 className="hal-day house-label">{d.day}</h3>
            <ul className="hal-rowlist">
              {d.rows.map((s) => {
                const from = s._sourceAlterId ? byId[s._sourceAlterId] : null;
                const co = s.alter_id ? !s.is_primary : s.primary_alter_id !== alter.id;
                const start = new Date(s.start_time);
                const end = s.end_time ? new Date(s.end_time) : null;
                const sub = [
                  from ? `as ${formatAlter(from)}, before the ${inheritanceMap[s._sourceAlterId]?.eventType || "change"}` : "",
                  co ? `co-${t.fronting}` : "",
                ].filter(Boolean).join(" · ");
                return (
                  <li key={`${s.id}-${s._sourceAlterId || ""}`}>
                    <Row lead={colourBox((from || alter).color)} title={`${format(start, clock)} to ${end ? format(end, clock) : "now"}`} subtitle={sub || undefined}
                      meta={end ? sessionLength(start, end) : "now"} onClick={() => setOpen({ session: s, alter: from || alter })} />
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        {sessions.length > shown ? <Button onClick={() => setShown((n) => n + PAGE)}>{`Show ${Math.min(PAGE, sessions.length - shown)} more`}</Button> : null}
      </div>
      <SessionActionPopover open={!!open} onClose={() => setOpen(null)} session={open?.session} alter={open?.alter} startTime={open?.session?.start_time} />
    </Panel>
  );
}

// ── Relationships ───────────────────────────────────────────────────────
export function RelationshipsPage({ alter, alters }) {
  const t = useTerms();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const formatAlter = useAlterLabel();
  const [edit, setEdit] = useState(null); // "new" | a relationship
  const byId = useMemo(() => Object.fromEntries(alters.map((a) => [a.id, a])), [alters]);
  const { data: all = [] } = useQuery({ queryKey: RELATIONSHIPS_KEY, queryFn: () => base44.entities.AlterRelationship.list() });
  const mine = useMemo(() => relationshipsOf(all, alter.id, byId), [all, alter.id, byId]);
  // People outside the system, read here and changed on their own page.
  const { data: contactRels = [] } = useQuery({
    queryKey: ["contactRelationshipsForAlter", alter.id],
    queryFn: () => base44.entities.ContactRelationship.filter({ target_type: "alter", target_id: alter.id }),
  });
  const { data: contacts = [] } = useQuery({ queryKey: ["contacts"], queryFn: () => base44.entities.Contact.list() });
  const outside = contactRels.map((r) => ({ r, c: contacts.find((c) => c.id === r.contact_id) })).filter((x) => x.c);
  const refresh = () => qc.invalidateQueries({ queryKey: RELATIONSHIPS_KEY });
  const save = async (data) => {
    try {
      const row = await saveRelationship({ id: edit === "new" ? null : edit.id, data, alters, terms: t, navigatePath: `/alter/${alter.id}?tab=relationships` });
      if (row === null) return;
      refresh(); setEdit(null);
    } catch (e) { failed(e); }
  };
  return (
    <Panel className="hal-pf-panel" title="Relationships" tools={<Button rank="quiet" onClick={() => setEdit("new")}>+ add</Button>}>
      <div className="hal-page">
        {mine.length ? (
          <ul className="hal-rowlist">
            {mine.map((r) => (
              <li key={r.id} className="hal-line">
                <Row lead={<SquareAvatar alter={r.other} size="sm" />} title={formatAlter(r.other)}
                  subtitle={<>{r.color ? <>{colourBox(r.color)} </> : null}{`${relativeArrow(r.direction, r._selfIsA)} ${relationshipTypeLabel(r)}`}</>} onClick={() => navigate(`/alter/${r.other.id}`)} />
                <Menu label={`More for ${formatAlter(r.other)}`} items={[
                  { id: "edit", label: "Edit", icon: Pencil, onSelect: () => setEdit(r) },
                  { id: "delete", label: "Delete", icon: Trash2, danger: true, onSelect: () => trashWithUndo({ thing: "Relationship", run: () => deleteRelationship(r.id), refresh }) },
                ]} />
              </li>
            ))}
          </ul>
        ) : <p className="hal-muted">{`None yet. Add one to show how ${formatAlter(alter)} connects to other ${t.alters}.`}</p>}
        {outside.length ? (
          <>
            <h3 className="hal-day house-label">{`Outside the ${t.system}`}</h3>
            <ul className="hal-rowlist">
              {outside.map(({ r, c }) => (
                <li key={r.id}><Row lead={colourBox(c.color)} title={c.nickname?.trim() || c.name?.trim() || "Unnamed"} subtitle={r.relationship_type} onClick={() => navigate(`/contacts/${c.id}`)} /></li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
      {edit === "new" ? (
        <CreateRelationshipModal allAlters={alters.filter((a) => !a.is_archived || a.id === alter.id)} alterA={alter} alterB={null} onSave={save} onClose={() => setEdit(null)} />
      ) : edit ? <CreateRelationshipModal rel={edit} allAlters={alters} onSave={save} onClose={() => setEdit(null)} /> : null}
    </Panel>
  );
}

// ── Lineage ─────────────────────────────────────────────────────────────
function Who({ ids, byId }) {
  const navigate = useNavigate();
  const formatAlter = useAlterLabel();
  return (ids || []).map((id) => byId[id]).filter(Boolean).map((a) => (
    <Button key={a.id} rank="quiet" className="hal-who" onClick={() => navigate(`/alter/${a.id}`)}>{colourBox(a.color)} {formatAlter(a)}</Button>
  ));
}

export function LineagePage({ alter, alters }) {
  const t = useTerms();
  const qc = useQueryClient();
  const [adding, setAdding] = useState(false);
  const byId = useMemo(() => Object.fromEntries(alters.map((a) => [a.id, a])), [alters]);
  const { data: all = [] } = useQuery({ queryKey: LINEAGE_KEY, queryFn: () => localEntities.SystemChangeEvent.list() });
  const { events, from, became } = useMemo(() => transitionsOf(all, alter.id), [all, alter.id]);
  const refresh = () => qc.invalidateQueries({ queryKey: LINEAGE_KEY });
  return (
    <Panel className="hal-pf-panel" title="Lineage" tools={<Button rank="quiet" onClick={() => setAdding(true)}>+ add</Button>}>
      <div className="hal-page">
        {!events.length ? <p className="hal-muted">Nothing recorded. A fusion, split, dormancy, return or reformation shows up here.</p> : null}
        {from.length || became.length ? (
          <dl className="hal-kv">
            {from.length ? <div><dt>Came from</dt><dd><Who ids={from} byId={byId} /></dd></div> : null}
            {became.length ? <div><dt>Became</dt><dd><Who ids={became} byId={byId} /></dd></div> : null}
          </dl>
        ) : null}
        <ul className="hal-notes">
          {events.map((e) => {
            const w = LINEAGE_WORDS[e.type] || { label: e.type || "Change" };
            return (
              <li key={e.id} className="hal-note" data-highlight-id={e.id}>
                <div className="hal-note-top">
                  <span><strong>{w.label}</strong>{e.fusion_type === "absorption" ? " · absorption" : e.fusion_type === "new_formation" ? " · new formation" : ""}</span>
                  <span className="hal-muted">{eventDay(e)}</span>
                  <Menu label={`More for this ${w.label.toLowerCase()}`} items={[
                    { id: "delete", label: "Delete", icon: Trash2, danger: true, onSelect: () => trashWithUndo({ thing: w.label, run: () => deleteLineageEvent(e.id), refresh }) },
                  ]} />
                </div>
                <div className="hal-who-row">
                  <Who ids={e.source_alter_ids} byId={byId} />
                  {w.both && (e.result_alter_ids || []).length ? <><ArrowRight aria-label="became" className="hal-arrow" /><Who ids={e.result_alter_ids} byId={byId} /></> : null}
                </div>
                {e.new_name ? <p className="hal-p">{`New name: ${e.previous_name ? `${e.previous_name}, now ` : ""}${e.new_name}`}</p> : null}
                {e.what_changed ? <div className="hal-note-text"><span className="hal-muted">What changed: </span><RichText content={e.what_changed} /></div> : null}
                {e.cause ? <div className="hal-note-text"><span className="hal-muted">{e.type === "reformation" ? "Trigger: " : "Cause: "}</span><RichText content={e.cause} /></div> : null}
                {e.notes ? <div className="hal-note-text"><RichText content={e.notes} /></div> : null}
              </li>
            );
          })}
        </ul>
        <p className="hal-muted">{`Everyone's together is in ${t.System} history.`}</p>
      </div>
      {adding ? <RecordSystemChangeModal open onClose={() => setAdding(false)} preselectedAlterIds={[alter.id]} /> : null}
    </Panel>
  );
}

// ── Places on the inner world map ───────────────────────────────────────
export function PlacesPage({ alter }) {
  const t = useTerms();
  const navigate = useNavigate();
  const { data: locations = [] } = useQuery({ queryKey: ["innerWorldLocations"], queryFn: () => base44.entities.InnerWorldLocation.list() });
  const { data: maps = [] } = useQuery({ queryKey: ["innerWorldMaps"], queryFn: () => base44.entities.InnerWorldMap.list() });
  const { data: layers = [] } = useQuery({ queryKey: ["innerWorldLayers"], queryFn: () => base44.entities.InnerWorldLayer.list() });
  const { data: placements = [] } = useQuery({ queryKey: ["innerWorldPlacements"], queryFn: () => base44.entities.InnerWorldPlacement.list() });
  const { within, placedLayerIds } = useMemo(() => placesForAlter(alter, locations, placements), [alter, locations, placements]);
  const mapName = (id) => maps.find((m) => m.id === id)?.name || "Map";
  const layer = (id) => layers.find((l) => l.id === id);
  const openMap = (layerId) => {
    const mapId = layer(layerId)?.map_id;
    navigate(`/system-map?view=inner${mapId ? `&map=${encodeURIComponent(mapId)}` : ""}&layer=${encodeURIComponent(layerId)}&solo=1`);
  };
  return (
    <Panel className="hal-pf-panel" title="Places" tools={<Button rank="quiet" onClick={() => navigate("/system-map?view=inner")}>open map</Button>}>
      <div className="hal-page">
        {!within.length && !placedLayerIds.length ? <p className="hal-muted">{`Not on the inner world map yet. Place them on the ${t.System} map and the places they're in show here.`}</p> : null}
        <ul className="hal-rowlist">
          {within.map((l) => <li key={l.id}><Row lead={colourBox(l.color)} title={l.name || "Untitled location"} subtitle={[mapName(l.map_id), layer(l.layer_id)?.name].filter(Boolean).join(" · ")} onClick={() => navigate(`/location/${l.id}`)} /></li>)}
          {placedLayerIds.map((id) => <li key={id}><Row lead={colourBox(null)} title={layer(id)?.name || "Layer"} subtitle={`On ${mapName(layer(id)?.map_id)}, outside any place`} onClick={() => openMap(id)} /></li>)}
        </ul>
      </div>
    </Panel>
  );
}

// ── Activities they enjoy, need, avoid… ─────────────────────────────────
export function ActivitiesPage({ alter }) {
  const t = useTerms();
  const navigate = useNavigate();
  const { data: links = [] } = useQuery({ queryKey: ["alterActivityLinks"], queryFn: () => base44.entities.AlterActivityLink.list() });
  const { data: cats = [] } = useQuery({ queryKey: ["activityCategories"], queryFn: () => base44.entities.ActivityCategory.list() });
  const { data: types = [] } = useQuery({ queryKey: LINK_TYPES_QUERY_KEY, queryFn: () => base44.entities.ActivityLinkType.list().catch(() => []) });
  const groups = useMemo(() => {
    const mine = links.filter((l) => l.alter_id === alter.id);
    const rel = allRelations(types, { includeRemoved: true });
    const known = new Set(rel.map((r) => r.id));
    return [...rel, { id: "__other", label: "Other" }]
      .map((r) => ({ ...r, links: mine.filter((l) => (r.id === "__other" ? !known.has(l.relation) : l.relation === r.id)).sort((a, b) => clampStrength(b.strength) - clampStrength(a.strength)) }))
      .filter((r) => r.links.length);
  }, [links, types, alter.id]);
  return (
    <Panel className="hal-pf-panel" title="Activities" tools={<Button rank="quiet" onClick={() => navigate("/activities")}>open activities</Button>}>
      <div className="hal-page">
        {!groups.length ? <p className="hal-muted">{`None linked yet. Open an activity and use “Link ${t.alter}”.`}</p> : null}
        {groups.map((g) => (
          <section key={g.id}>
            <h3 className="hal-day house-label">{g.label}</h3>
            <ul className="hal-rowlist">
              {g.links.map((l) => {
                const c = cats.find((x) => x.id === l.category_id);
                return <li key={l.id}><Row lead={colourBox(c?.color)} title={c?.name || "Deleted activity"} subtitle={l.note ? <RichText content={l.note} /> : undefined} meta={`${clampStrength(l.strength)} of 5`} onClick={() => navigate(`/activities?category=${encodeURIComponent(l.category_id)}`)} /></li>;
              })}
            </ul>
          </section>
        ))}
      </div>
    </Panel>
  );
}

// ── Options: sharing, export, merge, archive, delete ────────────────────
export function OptionsPage({ alter, bare = false }) {
  const t = useTerms();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const formatAlter = useAlterLabel();
  const [sheet, setSheet] = useState(null); // export | levels | merge | delete
  const [into, setInto] = useState(null);
  const [busy, setBusy] = useState(false);
  const { data: alters = [] } = useQuery({ queryKey: ["alters"], queryFn: () => base44.entities.Alter.list() });
  const { data: settings = [] } = useQuery({ queryKey: ["systemSettings"], queryFn: () => base44.entities.SystemSettings.list() });
  const levels = sortedLevels(getPrivacyLevels(pickPrimarySystemSettings(settings)));
  const mine = Array.isArray(alter.privacy_levels) ? alter.privacy_levels : [];
  const shown = alter.friends_visible ?? true;
  const name = formatAlter(alter);
  const set = async (patch) => {
    try { await setAlterFields(alter.id, patch); refreshAlter(qc, alter.id); } catch (e) { failed(e); }
  };
  const merge = async () => {
    if (!into || busy) return;
    setBusy(true);
    try {
      const { mergedName, intoName } = await mergeAlterInto(alter.id, into);
      qc.invalidateQueries();
      showToast({ message: `${mergedName || "Profile"} merged into ${intoName || "the other profile"}.`, detail: "All their history moved across." });
      navigate(`/alter/${into}`);
    } catch (e) {
      showToast({ tone: "failed", message: "Couldn't merge them.", detail: e?.message || "Nothing was deleted." });
      setBusy(false);
    }
  };
  const remove = async () => {
    setSheet(null);
    const ok = await trashWithUndo({ thing: name, run: () => deleteAlter(alter), refresh: () => qc.invalidateQueries() });
    if (ok) navigate("/Home");
  };
  const body = (
    <div className="hal-page">
      <h3 className="hal-day house-label">Friends</h3>
      <Switch label={`Show to friends when ${t.fronting}`} description="For friends you haven't given a sharing level. Friends with levels go by the levels below." checked={shown} onChange={(on) => set({ friends_visible: on })} />
      <fieldset className="hal-levels">
        <legend className="hk-label">Sharing levels</legend>
        {levels.length ? levels.map((l) => (
          <Checkbox key={l.id} label={`${l.number}. ${l.name}`} checked={mine.includes(l.id)} onChange={(on) => set({ privacy_levels: on ? [...mine, l.id] : mine.filter((x) => x !== l.id) })} />
        )) : <p className="hal-muted">No levels made yet.</p>}
        <p className="hal-muted">{mine.length
          ? `Friends you've given ${mine.length === 1 ? "this level" : "one of these levels"} see this profile, and when they're ${t.fronting}.`
          : `In no levels, so friends with levels can't see them at all.${shown ? ` Friends without levels still see them while ${t.fronting}.` : ""}`}</p>
        <div><Button onClick={() => setSheet("levels")}>Manage levels…</Button></div>
      </fieldset>
      <h3 className="hal-day house-label">Tools</h3>
      <div className="hal-actions">
        <Button icon={Share2} onClick={() => setSheet("export")}>Export or share…</Button>
        <Button icon={BarChart2} onClick={() => navigate(`/analytics?tab=alters&alter=${alter.id}`)}>Their analytics</Button>
        <Button icon={GitMerge} onClick={() => { setInto(null); setSheet("merge"); }}>{`Merge into another ${t.alter}…`}</Button>
      </div>
      {alter.sp_id ? <dl className="hal-kv"><div><dt>Simply Plural ID</dt><dd>{alter.sp_id}</dd></div></dl> : null}
      <h3 className="hal-day house-label">Put away</h3>
      <Switch label="Archived" description={`Kept safe, but left out of lists, counts and searches.`} checked={!!alter.is_archived} onChange={(on) => set({ is_archived: on })} />
      <div data-tour="alter-profile-delete"><Button rank="danger" icon={Trash2} onClick={() => setSheet("delete")}>{`Delete ${t.alter}…`}</Button></div>

      <AlterExportModal isOpen={sheet === "export"} onClose={() => setSheet(null)} alters={[alter]} presetAlterId={alter.id} />
      <PrivacyLevelsManager isOpen={sheet === "levels"} onClose={() => setSheet(null)} />
      <ConfirmSheet open={sheet === "delete"} thing={name} onCancel={() => setSheet(null)} onConfirm={remove} />
      <Sheet open={sheet === "merge"} onClose={() => { if (!busy) setSheet(null); }} title={`Merge ${name} into…`} size="half" modal
        footer={<><Button onClick={() => setSheet(null)}>Cancel</Button><Button rank="danger" busy={busy} busyLabel="Merging…" onClick={merge} disabledReason={into ? undefined : `Pick the ${t.alter} to keep`}>Merge</Button></>}>
        <div className="hal-page">
          <p className="hal-p">{`Everything of ${name}'s moves onto the ${t.alter} you pick: ${t.fronting} history, check-ins, journals, notes, messages, relationships and groups. Empty details there are filled in from here, and nothing is written over.`}</p>
          <p className="hal-p"><strong>{`${name}'s own profile is then removed. This can't be undone.`}</strong></p>
          <AlterPicker label={`The ${t.alter} to keep`} value={into} onChange={setInto} alters={alters.filter((a) => a.id !== alter.id)} showNone={false} />
        </div>
      </Sheet>
    </div>
  );
  return bare ? body : <Panel className="hal-pf-panel" title="Options">{body}</Panel>;
}
