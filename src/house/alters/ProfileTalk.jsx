// A profile's Board (what they posted, wrote and were mentioned in) and
// Messages (notes left for them), drawn with the kit. Same feed
// (useAlterBoardFeed) and writers (alterMessages.js) as the old tabs, and
// the same whisper rules: previews only ever go through mentionPreview.

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format, formatDistanceToNow } from "date-fns";
import { Pencil, Pin, Trash2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/house/kit/Button";
import { Checkbox, FilterChips } from "@/house/kit/Choices";
import { AuthoredField, TextField } from "@/house/kit/Field";
import Menu from "@/house/kit/Menu";
import { Panel } from "@/house/kit/Panel";
import { AlterPicker } from "@/house/kit/Pickers";
import { LoadingBlock } from "@/house/kit/States";
import { trashWithUndo } from "@/house/kit/Toast";
import RichText from "@/components/shared/RichText";
import { useAlterBoardFeed, BOARD_KINDS, boardKindMatches, boardItemMatchesSearch } from "@/hooks/useAlterBoardFeed";
import {
  postBoardMessage, deleteAlterMessage, refreshBoard, refreshInbox, inboxKey, sendInboxMessage, editInboxMessage,
  setInboxMessagePinned, setInboxMessageRead,
} from "@/lib/alterMessages";
import { renderBulletinContent } from "@/lib/renderBulletinContent";
import { mentionPreview } from "@/lib/whisperRedact";
import { useTerms } from "@/lib/useTerms";
import { useAlterLabel } from "@/lib/useAlterLabel";
import { SquareAvatar } from "@/house/alters/AlterParts";
import { useKeptText } from "@/house/alters/keptText";
import { failed } from "@/house/alters/ProfilePages";
import { feedWords } from "@/house/alters/altersModel";

const PAGE = 40;

// ── Board ───────────────────────────────────────────────────────────────
export function BoardPage({ alter, alters }) {
  const t = useTerms();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const formatAlter = useAlterLabel();
  const [draft, setDraft] = useKeptText(`board|${alter.id}`);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [kinds, setKinds] = useState([]);
  const [shown, setShown] = useState(PAGE);
  useEffect(() => setShown(PAGE), [alter.id, kinds, search]);
  const { items } = useAlterBoardFeed(alter.id, { alters, sessionLabel: `${t.Alter} session`, systemLabel: t.System });
  const options = BOARD_KINDS.filter((k) => kinds.includes(k.key) || items.some((i) => boardKindMatches(k.key, i))).map((k) => ({ value: k.key, label: k.label }));
  const list = items.filter((i) => boardItemMatchesSearch(i, search) && (!kinds.length || kinds.some((k) => boardKindMatches(k, i))));
  const refresh = () => refreshBoard(qc, alter.id);
  const post = async () => {
    if (!draft.trim() || busy) return;
    setBusy(true);
    try {
      const row = await postBoardMessage({ alterId: alter.id, text: draft, alters, terms: t });
      if (row === null) return;
      refresh(); setDraft("");
    } catch (e) { failed(e, "Couldn't post that."); } finally { setBusy(false); }
  };
  return (
    <Panel className="hal-pf-panel" title={`${formatAlter(alter)}'s board`} tools={items.length ? <span className="hal-muted">{items.length}</span> : null}>
      <div className="hal-page">
        <div className="hal-write">
          <AuthoredField label="Post on their board" value={draft} onChange={setDraft} alters={alters} rows={2} placeholder="Leave a message…" />
          {draft.trim() ? <div className="hal-write-foot"><Button rank="primary" busy={busy} onClick={post}>Post</Button></div> : null}
        </div>
        {items.length ? (
          <>
            <TextField label="Find" type="search" value={search} onChange={setSearch} placeholder="Words on this board" />
            {options.length > 1 ? <FilterChips label="Kinds" options={options} value={kinds} onChange={setKinds} /> : null}
          </>
        ) : null}
        {!list.length ? <p className="hal-muted">{items.length ? "Nothing matches." : "Nothing here yet. What they post, write, check in with or are mentioned in gathers here."}</p> : null}
        <ul className="hal-notes">
          {list.slice(0, shown).map((i) => (
            <li key={i.id} className="hal-note">
              <div className="hal-note-top">
                <span><strong>{feedWords(i)}</strong>{i.source_label ? ` · ${i.source_label}` : ""}</span>
                <span className="hal-muted">{i.source_date ? format(new Date(i.source_date), "MMM d, yyyy") : ""}</span>
                {i._is_message ? (
                  <Menu label="More for this message" items={[{ id: "delete", label: "Delete", icon: Trash2, danger: true, onSelect: () => trashWithUndo({ thing: "Message", run: () => deleteAlterMessage(i._raw_id), refresh }) }]} />
                ) : null}
              </div>
              {i.preview_text ? <div className="hal-note-text hal-note-text--short wysiwyg-content">{renderBulletinContent(mentionPreview(i), alters, t)}</div> : null}
              {i.navigate_path ? <div><Button rank="quiet" onClick={() => navigate(i.navigate_path)}>Open</Button></div> : null}
            </li>
          ))}
        </ul>
        {list.length > shown ? <Button onClick={() => setShown((n) => n + PAGE)}>Show more</Button> : null}
      </div>
    </Panel>
  );
}

// ── Messages ────────────────────────────────────────────────────────────
export function MessagesPage({ alter, alters, highlightId = null, compose = false }) {
  const t = useTerms();
  const qc = useQueryClient();
  const formatAlter = useAlterLabel();
  const [draft, setDraft] = useKeptText(`inbox|${alter.id}`);
  const [fromPick, setFromPick] = useState(null);
  const [pinned, setPinned] = useState(false);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(null); // { id, text }
  const box = useRef(null);
  const byId = useMemo(() => Object.fromEntries(alters.map((a) => [a.id, a])), [alters]);
  const { data: messages = [], isLoading } = useQuery({
    queryKey: inboxKey(alter.id),
    queryFn: () => base44.entities.AlterMessage.filter({ to_alter_id: alter.id }, "-created_date"),
  });
  const { data: active = [] } = useQuery({ queryKey: ["activeFront"], queryFn: () => base44.entities.FrontingSession.filter({ is_active: true }) });
  // From: whoever is in front, preferring anyone but the person it's for.
  const inFront = active.find((s) => s.alter_id && s.alter_id !== alter.id) || active.find((s) => s.alter_id);
  const from = fromPick || inFront?.alter_id || null;
  const unread = messages.filter((m) => !m.is_read).length;
  const refresh = () => { refreshInbox(qc, alter.id); qc.invalidateQueries({ queryKey: ["mentionLogs"] }); };

  useEffect(() => { if (compose) setTimeout(() => box.current?.querySelector("textarea")?.focus(), 150); }, [compose]);
  // Arriving from a notification: go to that message and mark it for a bit.
  const ready = messages.length > 0;
  const [lit, setLit] = useState(highlightId);
  useEffect(() => {
    if (!highlightId || !ready) return undefined;
    setLit(highlightId);
    const a = setTimeout(() => document.querySelector(`[data-message-id="${CSS.escape(highlightId)}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 200);
    const b = setTimeout(() => setLit(null), 5000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [highlightId, ready]);

  const run = async (fn, what) => {
    try { await fn(); refresh(); } catch (e) { failed(e, what); }
  };
  const send = async () => {
    if (!draft.trim() || !from || busy) return;
    setBusy(true);
    try {
      const row = await sendInboxMessage({ toAlterId: alter.id, fromAlterId: from, text: draft, pinned, alters, terms: t });
      if (row === null) return;
      refresh(); setDraft(""); setPinned(false);
    } catch (e) { failed(e, "Couldn't send that."); } finally { setBusy(false); }
  };
  const saveEdit = async (message) => {
    if (!editing.text.trim() || busy) return;
    setBusy(true);
    try {
      const row = await editInboxMessage({ message, text: editing.text.trim(), alters, terms: t });
      if (row === null) return;
      refresh(); setEditing(null);
    } catch (e) { failed(e); } finally { setBusy(false); }
  };
  return (
    <Panel className="hal-pf-panel" title={`Messages for ${formatAlter(alter)}`} tools={unread ? <span className="hal-chip hal-chip--on">{`${unread} unread`}</span> : null}>
      <div className="hal-page">
        <div className="hal-write" ref={box}>
          <AuthoredField label="Leave a message" hint={`They see it on Home while they're ${t.fronting}.`} value={draft} onChange={setDraft} alters={alters} rows={3} placeholder="Write to them…" />
          {draft.trim() ? (
            <>
              <AlterPicker label="From" value={from} onChange={setFromPick} alters={alters} showNone={false} placeholder="Who is this from?" />
              <Checkbox label="Keep it at the top of Home until dismissed" checked={pinned} onChange={setPinned} />
              <div className="hal-write-foot"><Button rank="primary" busy={busy && !editing} onClick={send} disabledReason={from ? undefined : "Pick who it's from"}>Send</Button></div>
            </>
          ) : null}
        </div>
        {isLoading ? <LoadingBlock label="Loading messages" /> : null}
        {!isLoading && !messages.length ? <p className="hal-muted">No messages yet.</p> : null}
        <ul className="hal-notes">
          {messages.map((m) => {
            const who = byId[m.from_alter_id];
            return (
              <li key={m.id} className="hal-note" data-message-id={m.id} data-lit={lit === m.id || undefined} data-unread={!m.is_read || undefined}>
                <div className="hal-note-top">
                  <SquareAvatar alter={who} size="sm" />
                  <span><strong>{who ? formatAlter(who) : "Someone"}</strong>{m.pinned ? " · pinned" : ""}</span>
                  <span className="hal-muted">{m.created_date ? formatDistanceToNow(new Date(m.created_date), { addSuffix: true }) : ""}{m.edited_date ? ", edited" : ""}</span>
                  <Menu label="More for this message" items={[
                    { id: "edit", label: "Edit", icon: Pencil, onSelect: () => setEditing({ id: m.id, text: m.content || "" }) },
                    { id: "pin", label: m.pinned ? "Unpin" : "Pin", icon: Pin, onSelect: () => run(() => setInboxMessagePinned(m.id, !m.pinned)) },
                    { id: "delete", label: "Delete", icon: Trash2, danger: true, onSelect: () => trashWithUndo({ thing: "Message", run: () => deleteAlterMessage(m.id), refresh }) },
                  ]} />
                </div>
                {editing?.id === m.id ? (
                  <div className="hal-write">
                    <AuthoredField label="Edit message" value={editing.text} onChange={(v) => setEditing({ id: m.id, text: v })} alters={alters} rows={3} autoFocus />
                    <div className="hal-write-foot">
                      <Button onClick={() => setEditing(null)}>Cancel</Button>
                      <Button rank="primary" busy={busy} onClick={() => saveEdit(m)} disabledReason={editing.text.trim() ? undefined : "A message can't be empty"}>Save</Button>
                    </div>
                  </div>
                ) : <div className="hal-note-text"><RichText content={m.content} alters={alters} /></div>}
                {!m.is_read ? <div><Button rank="quiet" onClick={() => run(() => setInboxMessageRead(m.id, true))}>Mark as read</Button></div> : null}
              </li>
            );
          })}
        </ul>
      </div>
    </Panel>
  );
}
