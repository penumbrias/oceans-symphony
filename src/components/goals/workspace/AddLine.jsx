// The "+ add" row at the end of a page or section. Pick what kind of line
// it is (the last pick is remembered), type, Enter. Shortcuts while typing:
// "# " starts a section, "[] " a checkbox, "() " a to-do.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import MentionTextarea from "@/components/shared/MentionTextarea";
import { SearchableSelect } from "@/components/shared/SearchableSelect";
import { useTerms } from "@/lib/useTerms";
import { addItem, addTodoItem, createPage, pageEntries, orderAfter, flattenPages } from "@/lib/goalTree";
import { sectionStyleOf, sectionStyleMeta, countWords, formatWords } from "@/lib/goalWriting";
import { prepareNote, recordNote } from "./ItemRow";
import { useCategoryOptions, indentOption } from "./categoryOptions";
import { useWorkspace, inputCls } from "./WorkspaceContext";
import { isItemList, isDeck, listLabel } from "@/lib/noteLists";

const radio = (value, set, choices, label) => (
  <div role="radiogroup" aria-label={label} className="flex gap-1 flex-wrap">
    {choices.map(([id, l]) => (
      <button key={id} type="button" role="radio" aria-checked={value === id} onClick={() => set(id)}
        className={`text-xs px-2 py-0.5 rounded-full border ${value === id ? "border-primary bg-primary/10 text-primary" : "border-border/60 text-muted-foreground"}`}>
        {l}
      </button>
    ))}
  </div>
);

const KINDS = [
  { id: "todo", label: "To-do" },
  { id: "check", label: "Checkbox" },
  { id: "text", label: "Note" },
  { id: "section", label: "Section" },
  { id: "link", label: "Link" },
  { id: "activity_count", label: "Tracker" },
  { id: "list_done", label: "List" },
  { id: "deck", label: "Flash cards" },
];
// Kinds that start by typing in the one-line box.
const TYPED_KINDS = new Set(["todo", "check", "section"]);
const LAST_KIND_KEY = "symphony_goals_last_line_kind";
const readKind = () => { try { return localStorage.getItem(LAST_KIND_KEY) || "todo"; } catch { return "todo"; } };
const writeKind = (k) => { try { localStorage.setItem(LAST_KIND_KEY, k); } catch { /* fine */ } };

export default function AddLine({ pageId, page, compact = false, kinds = null }) {
  const ws = useWorkspace();
  const { index, steps, run, busy, alters, ctx, addInto, setAddInto } = ws;
  const t = useTerms();
  const [openForm, setOpenForm] = useState(!compact);
  // Inside a chapter, part or scene the add row starts on writing.
  const writing = !!sectionStyleOf(page);
  const childStyle = sectionStyleMeta(page?.child_section_style);
  const [kind, setKindState] = useState(() => (writing ? "text" : readKind()));
  const [text, setText] = useState("");
  const [label, setLabel] = useState("");
  const [target, setTarget] = useState(null);
  const [categoryId, setCategoryId] = useState(null);
  const [trackWhat, setTrackWhat] = useState("any"); // any | activity
  const [count, setCount] = useState("3");
  const [period, setPeriod] = useState("week");
  // List / deck points.
  const [listId, setListId] = useState(null);
  const [deckGoal, setDeckGoal] = useState("cards"); // cards | study
  const [cardCount, setCardCount] = useState("10");
  const [cardPeriod, setCardPeriod] = useState("new");
  const [studyMins, setStudyMins] = useState("20");
  const [studyPeriod, setStudyPeriod] = useState("week");
  const setKind = (k) => { setKindState(k); writeKind(k); };
  // A line was just made into this section: open ready to type its first step.
  const inputRef = useRef(null);
  const [focusNext, setFocusNext] = useState(false);
  useEffect(() => {
    if (addInto !== pageId) return;
    setOpenForm(true);
    setKindState((k) => (TYPED_KINDS.has(k) ? k : "todo"));
    setFocusNext(true);
    setAddInto(null);
  }, [addInto, pageId, setAddInto]);
  useEffect(() => {
    if (!focusNext || !openForm || !inputRef.current) return;
    inputRef.current.focus();
    inputRef.current.scrollIntoView({ block: "nearest" });
    setFocusNext(false);
  }, [focusNext, openForm, kind]);
  const shownKinds = (kinds ? KINDS.filter((k) => kinds.includes(k.id)) : KINDS)
    .map((k) => (k.id === "section" && childStyle ? { ...k, label: childStyle.label } : k));

  const pageOptions = useMemo(() => flattenPages(index).filter((r) => r.page.id !== pageId)
    .map((r) => ({ id: r.page.id, label: `${r.page.icon ? `${r.page.icon} ` : ""}${r.page.title || "Untitled"}`, _depth: r.depth })), [index, pageId]);
  const listOptions = useMemo(() => (ctx.noteLists || [])
    .filter((l) => (kind === "deck" ? isDeck(l) : isItemList(l)))
    .map((l) => ({ id: l.id, label: listLabel(l) })), [ctx.noteLists, kind]);
  const categoryOptions = useCategoryOptions();

  const save = () => run(async () => {
    const order = orderAfter(pageEntries(index, steps, pageId));
    let k = kind;
    let v = text.trim();
    // Typed shortcuts.
    if (k === "list_done" || k === "deck") {
      const list = (ctx.noteLists || []).find((l) => l.id === listId);
      if (!list) return;
      const base = { ref_list_id: list.id, title: list.name || "List" };
      if (k === "list_done") await addItem(pageId, { kind: "list_done", ...base }, order);
      else if (deckGoal === "cards") {
        await addItem(pageId, { kind: "deck_cards", ...base, target_count: Math.max(1, Math.round(Number(cardCount) || 0)), count_period: cardPeriod === "total" ? "total" : "new" }, order);
      } else {
        await addItem(pageId, { kind: "deck_study", ...base, target_minutes: Math.max(1, Math.round(Number(studyMins) || 0)), count_period: studyPeriod === "week" ? "week" : "total" }, order);
      }
      setListId(null);
      return;
    }
    if (k !== "text" && k !== "link" && k !== "activity_count") {
      if (v.startsWith("# ")) { k = "section"; v = v.slice(2).trim(); }
      else if (v.startsWith("[] ")) { k = "check"; v = v.slice(3).trim(); }
      else if (v.startsWith("() ")) { k = "todo"; v = v.slice(3).trim(); }
    }
    if (k === "link") {
      if (!target) return;
      await addItem(pageId, { kind: "link", target_goal_id: target, label: label.trim(), title: "" }, order);
      setTarget(null); setLabel("");
      return;
    }
    if (k === "activity_count") {
      const times = { target_count: Math.max(1, Math.round(Number(count) || 0)), count_period: period === "week" ? "week" : "total" };
      if (trackWhat === "any") {
        if (!v) return;
        await addItem(pageId, { kind: "tally", title: v, tally_log: [], ...times }, order);
        setText("");
        return;
      }
      if (!categoryId) return;
      const cat = (ctx.categories || []).find((c) => c.id === categoryId);
      await addItem(pageId, {
        kind: "activity_count", title: cat?.name || "Activity", category_id: categoryId, ...times,
      }, order);
      setCategoryId(null);
      return;
    }
    if (!v) return;
    if (k === "section") await createPage({ title: v, parent_id: pageId, order, status: null, ...(childStyle ? { section_style: childStyle.id } : {}) });
    else if (k === "todo") await addTodoItem(pageId, v, order);
    else if (k === "check") await addItem(pageId, { kind: "check", title: v }, order);
    else if (k === "text") {
      const prepared = await prepareNote(v, { alters, terms: t });
      if (!prepared) return;
      const step = await addItem(pageId, { kind: "text", title: "", body: prepared.content, author_alter_ids: prepared.authorIds || [] }, order);
      await recordNote(prepared, { alters, pageId: step.goal_id, pageTitle: page?.title });
    }
    setText("");
  });

  if (!openForm) {
    return (
      <button type="button" onClick={() => setOpenForm(true)} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 py-1">
        <Plus className="w-3.5 h-3.5" /> Add
      </button>
    );
  }

  const tab = (k) => (
    <button key={k.id} type="button" role="tab" aria-selected={kind === k.id} onClick={() => setKind(k.id)}
      className={`text-xs px-2 py-0.5 rounded-full ${kind === k.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`}>
      {k.label}
    </button>
  );

  return (
    <div className="space-y-1.5 pt-1">
      <div role="tablist" aria-label="Kind of line" className="flex flex-wrap gap-1">{shownKinds.map(tab)}</div>
      {kind === "text" && (
        <div className="space-y-1.5">
          <MentionTextarea toolbar value={text} onChange={setText} alters={alters} signposts
            placeholder={writing ? "Write… [[Page title]] links a page" : "Write a note… [[Page title]] links a page"}
            className={writing ? "min-h-[180px] text-sm leading-relaxed" : "min-h-[60px] text-sm"} />
          <div className="flex justify-end items-center gap-2">
            {writing && <span className="text-xs text-muted-foreground tabular-nums mr-auto" aria-live="polite">{formatWords(countWords(text))}</span>}
            {compact && <Button size="sm" variant="ghost" onClick={() => setOpenForm(false)}>Close</Button>}
            <Button size="sm" disabled={busy || !text.trim()} onClick={save}>{writing ? "Add" : "Add note"}</Button>
          </div>
        </div>
      )}
      {(kind === "todo" || kind === "check" || kind === "section") && (
        <div className="flex gap-2">
          <input ref={inputRef} className={inputCls} value={text} onChange={(e) => setText(e.target.value)} aria-label="New line"
            placeholder={kind === "section" ? `New ${childStyle ? childStyle.label.toLowerCase() : "section"}…` : kind === "todo" ? "New to-do (goes on your To-Do list)…" : "New checkbox (stays on this page)…"}
            onKeyDown={(e) => { if (e.key === "Enter") save(); if (e.key === "Escape" && compact) setOpenForm(false); }} />
          <Button size="sm" variant="outline" disabled={busy || !text.trim()} onClick={save} aria-label="Add"><Plus className="w-4 h-4" /></Button>
        </div>
      )}
      {kind === "link" && (
        <div className="space-y-1.5">
          <SearchableSelect value={target} onChange={(id) => setTarget(id || null)} options={pageOptions}
            placeholder="Link to which page?" searchPlaceholder="Search pages…" renderOption={indentOption} />
          <div className="flex gap-2">
            <input className={inputCls} value={label} onChange={(e) => setLabel(e.target.value)} aria-label="How they connect"
              placeholder="How they connect (optional): needs, inspired by…" onKeyDown={(e) => { if (e.key === "Enter") save(); }} />
            <Button size="sm" variant="outline" disabled={busy || !target} onClick={save} aria-label="Add link"><Plus className="w-4 h-4" /></Button>
          </div>
        </div>
      )}
      {kind === "activity_count" && (
        <div className="space-y-1.5">
          {radio(trackWhat, setTrackWhat, [["any", "Anything"], ["activity", "An activity"]], "What it counts")}
          {trackWhat === "any" ? (
            <input className={inputCls} value={text} onChange={(e) => setText(e.target.value)} aria-label="What to track"
              placeholder="What to track: glasses of water, pages, calls…" onKeyDown={(e) => { if (e.key === "Enter") save(); }} />
          ) : (
          <SearchableSelect value={categoryId} onChange={(id) => setCategoryId(id || null)} options={categoryOptions}
            placeholder="Which activity?" searchPlaceholder="Search activities…" renderOption={indentOption} />
          )}
          <div className="flex flex-wrap gap-2 items-center">
            <input className={`${inputCls} w-20`} type="number" min={1} inputMode="numeric" value={count}
              onChange={(e) => setCount(e.target.value)} aria-label="How many times" />
            <span className="text-xs text-muted-foreground">times</span>
            {radio(period, setPeriod, [["week", "each week"], ["total", "in total"]], "Counted")}
            <Button size="sm" variant="outline" disabled={busy || (trackWhat === "any" ? !text.trim() : !categoryId)} onClick={save} aria-label="Add tracker"><Plus className="w-4 h-4" /></Button>
          </div>
          <p className="text-xs text-muted-foreground">{trackWhat === "any" ? "You count it yourself, with a tap on +1." : "Counts by itself when you log the activity."}</p>
        </div>
      )}
      {(kind === "list_done" || kind === "deck") && (
        <div className="space-y-1.5">
          {listOptions.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              {kind === "deck" ? "You don't have a flash-card deck yet. Make one in Notes & lists first." : "You don't have a list yet. Make one in your lists first."}
            </p>
          ) : (
            <SearchableSelect value={listId} onChange={(id) => setListId(id || null)} options={listOptions}
              placeholder={kind === "deck" ? "Which deck?" : "Which list?"} searchPlaceholder="Search…" />
          )}
          {kind === "list_done" && <p className="text-xs text-muted-foreground">Done when everything on the list is ticked.</p>}
          {kind === "deck" && (
            <>
              {radio(deckGoal, setDeckGoal, [["cards", "Make cards"], ["study", "Study it"]], "What counts")}
              {deckGoal === "cards" ? (
                <div className="flex flex-wrap gap-2 items-center">
                  <input className={`${inputCls} w-20`} type="number" min={1} inputMode="numeric" value={cardCount}
                    onChange={(e) => setCardCount(e.target.value)} aria-label="How many cards" />
                  <span className="text-xs text-muted-foreground">cards</span>
                  {radio(cardPeriod, setCardPeriod, [["new", "new from now"], ["total", "in the deck"]], "Counted")}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2 items-center">
                  <input className={`${inputCls} w-20`} type="number" min={1} inputMode="numeric" value={studyMins}
                    onChange={(e) => setStudyMins(e.target.value)} aria-label="How many minutes" />
                  <span className="text-xs text-muted-foreground">minutes</span>
                  {radio(studyPeriod, setStudyPeriod, [["week", "each week"], ["total", "in total"]], "Counted")}
                </div>
              )}
              {deckGoal === "study" && <p className="text-xs text-muted-foreground">"Study now" on the point runs the activity timer, so the time shows on your timeline too.</p>}
            </>
          )}
          <div className="flex justify-end">
            <Button size="sm" variant="outline" disabled={busy || !listId} onClick={save}><Plus className="w-4 h-4 mr-1" /> Add</Button>
          </div>
        </div>
      )}
      {compact && kind !== "text" && (
        <button type="button" onClick={() => setOpenForm(false)} className="text-xs text-muted-foreground hover:text-foreground">Close</button>
      )}
    </div>
  );
}
