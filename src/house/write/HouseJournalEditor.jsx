// The journal editor as the house draws it (board 05): a page with a large
// title, the day and who's writing under it, then the words. Where the entry
// lives and who signs it sit beside it.
//
// JournalEditorModal owns every value, check, draft and the save; this only
// lays them out, so the old and the new house can't drift apart.
//
//   inline   on the Journals room's own page. `slots` are the room's toolbar
//            (Save, Cancel) and its Info panel (the details).
//   else     a full-height sheet, with the details folded under the words.

import React, { useState } from "react";
import { createPortal } from "react-dom";
import { format } from "date-fns";
import { Undo2, X } from "lucide-react";
import BioEditor from "@/components/alters/BioEditor";
import AlterTreeSelect from "@/components/shared/AlterTreeSelect";
import SystemAvatar from "@/components/shared/SystemAvatar";
import { fromLocalDatetimeValue } from "@/lib/dateTimeInput";
import { isSystemSignpost } from "@/lib/signpostAuthors";
import { clockPattern } from "@/lib/timeFormat";
import { useAlterLabel } from "@/lib/useAlterLabel";
import { useTerms } from "@/lib/useTerms";
import { Button, IconButton } from "@/house/kit/Button";
import { Checkbox } from "@/house/kit/Choices";
import { AlterAvatar, Row } from "@/house/kit/Content";
import { AuthoredField, DateField, FieldShell, TextField, TimeField } from "@/house/kit/Field";
import { FoldList, FoldSection } from "@/house/kit/FoldList";
import { NestedPicker } from "@/house/kit/Pickers";
import { Sheet } from "@/house/kit/Sheet";
import { OldRows } from "@/house/alters/AlterForm";
import "@/house/kit/kit.css";
import "@/house/write/write.css";

const NO_FOLDER = "__none__";

function WhoSheet({ ed, onClose }) {
  const t = useTerms();
  const ids = ed.authors.filter((a) => !isSystemSignpost(a)).map((a) => a.id);
  const setMany = (list, on) => ed.setAuthorIds(on ? [...ids, ...list.map((a) => a.id).filter((id) => !ids.includes(id))] : ids.filter((id) => !list.some((a) => a.id === id)));
  return (
    <Sheet open onClose={onClose} title="Written by" size="half"
      footer={<><Button rank="secondary" onClick={() => ed.setAuthorIds([])}>No one in particular</Button><Button rank="primary" onClick={onClose}>Done</Button></>}>
      <p className="hw-muted">{`Pick as many ${t.alters} as you like. The first one picked is the main writer.`}</p>
      <OldRows>
        <AlterTreeSelect isSelected={(id) => ids.includes(id)} onToggle={(a, on) => setMany([a], on)} onSetMany={setMany} maxHeight="44vh" />
      </OldRows>
    </Sheet>
  );
}

function Details({ ed }) {
  const t = useTerms();
  const formatAlter = useAlterLabel();
  const [who, setWho] = useState(false);
  const [day = "", time = ""] = String(ed.date || "").split("T");
  const paths = [...new Set([...ed.folders, ...(ed.folder ? [ed.folder] : [])])].sort((a, b) => a.localeCompare(b));
  const nameOf = (a) => (isSystemSignpost(a) ? ed.systemName : formatAlter(a));
  return (
    <div className="hw-details">
      <FieldShell label="Written by" labelAs="span">
        {() => (
          <>
            {ed.authors.length ? (
              <ul className="hw-authors">
                {ed.authors.map((a) => (
                  <li key={a.id}>
                    {isSystemSignpost(a) ? <SystemAvatar size="sm" /> : <AlterAvatar alter={a} size="xs" />}
                    <span>{nameOf(a)}</span>
                    <IconButton icon={X} rank="quiet" label={`Remove ${nameOf(a)} as a writer`} onClick={() => ed.removeAuthor(a)} />
                  </li>
                ))}
              </ul>
            ) : <p className="hw-muted">No one in particular</p>}
            <div><Button rank="secondary" onClick={() => setWho(true)}>Choose</Button></div>
          </>
        )}
      </FieldShell>
      <FieldShell label="Or sign it" hint={`Type ${t.signpostReplace || "-"}name or ${t.signpostAdd || "+"}name`}>
        {({ inputId, describedBy }) => (
          <div className="hw-sign">
            <input id={inputId} aria-describedby={describedBy} ref={ed.signpost.inputRef} className="hk-input" autoComplete="off"
              value={ed.signpost.text} onChange={ed.signpost.onChange} onBlur={() => setTimeout(ed.signpost.close, 150)} />
            {ed.signpost.suggestions.length ? (
              <div className="hw-sign-list" onMouseDown={(e) => e.preventDefault()}>
                {ed.signpost.suggestions.map((a) => (
                  <Row key={a.id} lead={a.isSystem ? <SystemAvatar size="sm" /> : <AlterAvatar alter={a} size="xs" />}
                    title={a.isSystem ? ed.systemName : a.name} subtitle={a.isSystem ? `No specific ${t.alter}` : a.alias || undefined} onClick={() => ed.signpost.insert(a)} />
                ))}
              </div>
            ) : null}
          </div>
        )}
      </FieldShell>
      <NestedPicker label="Folder" value={ed.folder || NO_FOLDER} onChange={(v) => ed.setFolder(!v || v === NO_FOLDER ? null : v)} placeholder="No folder"
        options={[{ id: NO_FOLDER, label: "No folder", _depth: 0 }, ...paths.map((p) => ({ id: p, label: p.split("/").pop(), _depth: Math.min(p.split("/").length - 1, 6) }))]} />
      <DateField label="Day" value={day} onChange={(d) => { if (d) ed.setDate(`${d}T${time || "12:00"}`); }} />
      <TimeField label="Time" value={time.slice(0, 5)} onChange={(v) => { if (v && day) ed.setDate(`${day}T${v}`); }} />
      {ed.dateChanged ? <div><Button rank="quiet" icon={Undo2} onClick={ed.undoDate}>Put the date back</Button></div> : null}
      <AuthoredField label={`Let ${t.alters} know`} hint="Anyone you @mention here gets a notice about this entry" value={ed.mentionNote} onChange={ed.setMentionNote} alters={ed.alters} rows={2} />
      {ed.isNew ? (
        <Checkbox label="Lock this entry" description="Only its password opens it. No one can recover a forgotten one." checked={ed.isEncrypted} onChange={(on) => ed.setIsEncrypted(!!on)} />
      ) : null}
      {ed.isNew && ed.isEncrypted ? <TextField label="Password" type="password" autoComplete="new-password" value={ed.encryptionPassword} onChange={ed.setEncryptionPassword} hint="Keep it somewhere safe. It isn't saved anywhere." /> : null}
      {who ? <WhoSheet ed={ed} onClose={() => setWho(false)} /> : null}
    </div>
  );
}

export default function HouseJournalEditor(ed) {
  const { inline, slots, onClose } = ed;
  const formatAlter = useAlterLabel();
  const names = ed.authors.map((a) => (isSystemSignpost(a) ? ed.systemName : formatAlter(a)));
  const at = fromLocalDatetimeValue(ed.date);
  const why = ed.locked ? "Open the entry with its password first" : ed.isNew && ed.isEncrypted && !ed.encryptionPassword ? "Give it a password first" : undefined;
  const actions = (
    <>
      <Button rank="secondary" onClick={onClose}>Cancel</Button>
      <Button rank="primary" busy={ed.saving} busyLabel="Saving…" disabledReason={why} onClick={ed.onSave}>Save</Button>
    </>
  );
  const page = (
    <div className="hw-write" data-journal-editor={inline ? "inline" : "sheet"}>
      <div className="hw-title-field">
        <input aria-label="Title" className="hw-title-input" autoComplete="off" value={ed.title} onChange={(e) => ed.setTitle(e.target.value)} placeholder="Title" />
      </div>
      <p className="hw-page-meta house-label">
        {at ? format(at, clockPattern("EEE MMM d, h:mm a")) : ""}
        {names.length ? `  ·  written by ${names[0]}${names.length > 1 ? `, with ${names.slice(1).join(", ")}` : ""}` : ""}
      </p>
      {ed.locked ? (
        <div className="hw-details">
          <TextField label="This entry is locked. Its password" type="password" autoComplete="current-password" value={ed.decryptionPassword} onChange={ed.setDecryptionPassword}
            error={ed.decryptionError || undefined} onKeyDown={(e) => { if (e.key === "Enter" && ed.decryptionPassword) ed.decrypt(); }} />
          <div><Button rank="primary" busy={ed.isDecrypting} busyLabel="Opening…" disabledReason={ed.decryptionPassword ? undefined : "Type its password first"} onClick={ed.decrypt}>Open</Button></div>
        </div>
      ) : (
        <OldRows className="hw-words"><BioEditor value={ed.content} onChange={ed.setContent} label="" placeholder="Write your entry…" /></OldRows>
      )}
    </div>
  );

  if (inline) {
    return (
      <>
        {page}
        {slots?.bar ? createPortal(actions, slots.bar) : <div className="hw-actions">{actions}</div>}
        {slots?.info ? createPortal(<Details ed={ed} />, slots.info) : <Details ed={ed} />}
      </>
    );
  }
  return (
    <Sheet open onClose={onClose} title={ed.isNew ? "New entry" : "Edit entry"} size="full" holdsTyping footer={actions}>
      {page}
      <FoldList label="About this entry">
        <FoldSection title="Writer, folder and day" defaultOpen={false}><Details ed={ed} /></FoldSection>
      </FoldList>
    </Sheet>
  );
}
