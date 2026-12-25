// The Journal page of a profile: what this person wrote, or co-wrote. A row
// opens the entry in the Journals room; writing uses the one journal editor
// (JournalEditorModal), signed by them to start with. Locked entries never
// show their words.

import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Lock, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/house/kit/Button";
import { Row } from "@/house/kit/Content";
import Menu from "@/house/kit/Menu";
import { Panel } from "@/house/kit/Panel";
import { EmptyBlock, LoadingBlock } from "@/house/kit/States";
import { trashWithUndo } from "@/house/kit/Toast";
import HouseIcon from "@/house/tokens/HouseIcon";
import JournalEditorModal from "@/components/journal/JournalEditorModal";
import { trashJournalEntry } from "@/lib/journalEntry";
import { journalAuthorIds } from "@/lib/journalAuthors";
import { journalDisplayDate, journalEntryTime } from "@/lib/journalDate";
import { sharedList } from "@/lib/sharedLists";
import { clockPattern } from "@/lib/timeFormat";
import { useAlterLabel } from "@/lib/useAlterLabel";

const PAGE = 40;

export default function JournalPage({ alter, alters }) {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const formatAlter = useAlterLabel();
  const [writing, setWriting] = useState(null); // { entry? }
  const [shown, setShown] = useState(PAGE);
  const { data: entries = [], isLoading } = useQuery(sharedList("journalEntries"));
  const byId = useMemo(() => Object.fromEntries(alters.map((a) => [a.id, a])), [alters]);
  const mine = useMemo(() => entries
    .filter((e) => (e.author_alter_id || e.alter_id) === alter.id || journalAuthorIds(e).includes(alter.id))
    .sort((a, b) => journalEntryTime(b) - journalEntryTime(a)), [entries, alter.id]);
  const refresh = () => { qc.invalidateQueries({ queryKey: ["journalEntries"] }); qc.invalidateQueries({ queryKey: ["journals"] }); };
  const about = (e) => {
    const others = journalAuthorIds(e).filter((id) => id !== alter.id).map((id) => byId[id]).filter(Boolean).map((a) => formatAlter(a));
    return [format(journalDisplayDate(e), clockPattern("MMM d, yyyy, h:mm a")), e.folder, others.length ? `with ${others.join(", ")}` : null].filter(Boolean).join(" · ");
  };
  return (
    <Panel className="hal-pf-panel" title="Journal" tools={mine.length ? <span className="hal-muted">{mine.length}</span> : null}>
      <div className="hal-page">
        {mine.length ? (
          <div className="hal-write-foot">
            <Button rank="quiet" onClick={() => navigate(`/journals?author=${alter.id}`)}>Open in Journals</Button>
            <Button rank="primary" onClick={() => setWriting({})}>New entry</Button>
          </div>
        ) : null}
        {isLoading ? <LoadingBlock label="Loading entries" kind="rows" rows={3} /> : !mine.length ? (
          <EmptyBlock compact title="No entries yet" body={`What ${formatAlter(alter)} writes, or writes with someone, gathers here.`}
            action={{ label: "New entry", onClick: () => setWriting({}) }} />
        ) : (
          <ul className="hal-rowlist">
            {mine.slice(0, shown).map((e) => (
              <li key={e.id} className="hal-line">
                <Row title={e.title || "Untitled"} subtitle={about(e)} lead={e.is_encrypted ? <HouseIcon icon={Lock} size="inline" label="Locked" /> : undefined}
                  onClick={() => navigate(`/journals?id=${e.id}`)} />
                <Menu label={`More for ${e.title || "this entry"}`} items={[
                  { id: "edit", label: "Edit", icon: Pencil, onSelect: () => setWriting({ entry: e }) },
                  { id: "delete", label: "Delete", icon: Trash2, danger: true, onSelect: () => trashWithUndo({ thing: `"${e.title || "This entry"}"`, run: () => trashJournalEntry(e.id), refresh }) },
                ]} />
              </li>
            ))}
          </ul>
        )}
        {mine.length > shown ? <Button onClick={() => setShown((n) => n + PAGE)}>Show more</Button> : null}
      </div>
      {writing ? <JournalEditorModal key={writing.entry?.id || "new"} open onClose={() => setWriting(null)} entry={writing.entry} alters={alters} currentAlterId={alter.id} /> : null}
    </Panel>
  );
}
