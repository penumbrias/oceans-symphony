// The house's "New alter" sheet: One person, or Several at once.
//
// One      The basics first, then the same folding list Info shows on a
//          profile (AlterForm), and Profile style as a page of its own.
//          "Add" makes them; "Add and open" also opens their profile.
// Several  A line each (SeveralList), and a group to put them all in.
//
// Handed to the shared doors through useHouseSheet().NewAlter, so
// AlterEditModal and QuickPeopleSheet open this wherever the new house is
// on; with it off they are the old dialogs, unchanged.
//
// Saving goes through the same writers as before: createAlter and
// setAlterGroups for one, saveQuickPeople (useQuickPeopleSave) and
// addGroupMember for several.
//
// Closing never loses typing: what was filled in is kept (in memory, for
// this system only, until the app closes) and is there when the sheet is
// opened again, with "Start over" to clear it.

import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Redo2, Undo2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useTerms } from "@/lib/useTerms";
import { PS } from "@/lib/profileStyle";
import { createAlter, refreshAlter } from "@/lib/alterEntry";
import { addGroupMember } from "@/lib/groupMembership";
import { registerAlterUpload } from "@/lib/assetFolders";
import { isLocalImageUrl } from "@/lib/localImageStorage";
import { getActiveSystemId } from "@/lib/systems";
import { newLine, countToSave } from "@/lib/quickPeople";
import { useAlterDraftForm, blankAlterForm } from "@/components/alters/info/useAlterInfoForm";
import { useQuickPeopleSave } from "@/components/shared/QuickPeopleSheet";
import ProfileLookTabs, { PROFILE_LOOK_TAB_KEYS } from "@/components/profile/ProfileLookTabs";
import { HouseScope } from "@/house/tokens/HouseRoot";
import { Button, IconButton } from "@/house/kit/Button";
import { Segmented } from "@/house/kit/Choices";
import { FoldList, FoldSection } from "@/house/kit/FoldList";
import { Sheet } from "@/house/kit/Sheet";
import { showToast } from "@/house/kit/Toast";
import AlterForm, { DraftGroups, OldRows } from "@/house/alters/AlterForm";
import SeveralList from "@/house/alters/SeveralList";

const DRAFT_LOOK_ID = "__new_alter_draft__";
const LOOK_KEYS = Object.values(PROFILE_LOOK_TAB_KEYS).flat();
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// What was typed and not added yet: { system, form, lines, groupIds }.
let kept = null;
const keptHere = () => (kept && kept.system === getActiveSystemId() ? kept : null);
const linesTyped = (lines) => lines.some((l) => l.name || l.color || l.emoji);

export default function HouseNewAlter({ open, onClose, start = "one", unsure = false, initialGroupIds = [], tokens, phone }) {
  if (!open) return null;
  return (
    <HouseScope tokens={tokens} style={{ display: "contents" }}>
      <NewAlterSheet onClose={onClose} start={start} unsure={unsure} initialGroupIds={initialGroupIds} phone={phone} />
    </HouseScope>
  );
}

function NewAlterSheet({ onClose, start, unsure, initialGroupIds, phone }) {
  const t = useTerms();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const info = useAlterDraftForm();
  const { form, update } = info;
  const saveSeveral = useQuickPeopleSave();
  const was = useRef(keptHere()).current;
  const [mode, setMode] = useState(start);
  const [page, setPage] = useState("form"); // form | look
  const [lookTab, setLookTab] = useState("content");
  const [lines, setLines] = useState(() => (was?.lines && linesTyped(was.lines) ? was.lines : [newLine({ unsure })]));
  const [groupIds, setGroupIds] = useState(() => (initialGroupIds.length ? [...initialGroupIds] : was?.groupIds || []));
  const [busy, setBusy] = useState(false);

  // Put back what was typed last time, once.
  useEffect(() => {
    if (was?.form && !same(was.form, blankAlterForm())) { update(() => was.form); info.reseed(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Keep what's typed as it changes, so any way of leaving keeps it. The
  // first run is skipped: it would keep the blank draft over the old one.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    kept = { system: getActiveSystemId(), form, lines, groupIds };
  }, [form, lines, groupIds]);

  const name = (form.name || "").trim();
  const typed = !same(form, blankAlterForm()) || linesTyped(lines) || groupIds.length > 0;
  const startOver = () => {
    const before = { form, lines, groupIds };
    info.reset(); setLines([newLine({ unsure })]); setGroupIds([...initialGroupIds]);
    showToast({ message: "Cleared.", action: { label: "Undo", onClick: () => { update(() => before.form); info.reseed(); setLines(before.lines); setGroupIds(before.groupIds); } } });
  };

  // Profile style lands on the draft's custom_fields (undefined removes a
  // key), the way patchProfileLook does on a record.
  const applyLook = (changes) => update((f) => {
    const cf = { ...(f.custom_fields || {}) };
    for (const [k, v] of Object.entries(changes)) { if (v === undefined) delete cf[k]; else cf[k] = v; }
    return { ...f, custom_fields: cf };
  });
  const lookCount = LOOK_KEYS.filter((k) => (form.custom_fields || {})[k] !== undefined).length;

  const addOne = async (andOpen) => {
    if (!name || busy) return;
    setBusy(true);
    try {
      const created = await createAlter(form, { groupIds });
      if (groupIds.length) qc.invalidateQueries({ queryKey: ["groups"] });
      // Pictures added while drafting are filed under the new alter now
      // they have an id (best effort: the pictures are saved either way).
      const cf = form.custom_fields || {};
      for (const [url, role] of [[form.avatar_url, "avatar"], [cf[PS.HEADER_IMAGE], "header"], [cf[PS.BG_IMAGE], "background"]]) {
        if (created?.id && url && isLocalImageUrl(url)) registerAlterUpload({ url, alterId: created.id, role }).catch(() => {});
      }
      refreshAlter(qc);
      kept = linesTyped(lines) ? { system: getActiveSystemId(), form: blankAlterForm(), lines, groupIds: [] } : null;
      first.current = true;
      const openIt = () => navigate(`/alter/${created.id}`);
      onClose?.();
      if (andOpen) navigate(`/alter/${created.id}?new=1`);
      showToast({ message: `${name} added.`, action: andOpen ? undefined : { label: "Open profile", onClick: openIt } });
    } catch (e) {
      showToast({ tone: "failed", message: `Couldn't add ${name}.`, detail: `${e?.message ? `${e.message}. ` : ""}What you typed is still here.` });
      setBusy(false);
    }
  };

  const count = countToSave(lines);
  const addSeveral = async () => {
    if (!count || busy) return;
    setBusy(true);
    try {
      const { remaining, alters } = await saveSeveral(lines);
      if (groupIds.length && alters.length) {
        try {
          const groups = await base44.entities.Group.list();
          for (const id of groupIds) {
            const group = groups.find((g) => g.id === id);
            for (const a of group ? alters : []) await addGroupMember({ group, alterId: a.record.id });
          }
        } catch { showToast({ tone: "failed", message: "Added, but not put in the group.", detail: "You can do that from Groups." }); }
        qc.invalidateQueries({ queryKey: ["groups"] });
        qc.invalidateQueries({ queryKey: ["alters"] });
      }
      if (remaining.length) { setLines(remaining); setBusy(false); return; }
      kept = same(form, blankAlterForm()) ? null : { system: getActiveSystemId(), form, lines: [], groupIds: [] };
      onClose?.();
    } catch (e) {
      showToast({ tone: "failed", message: "That didn't save.", detail: `${e?.message ? `${e.message}. ` : ""}Your list is still here.` });
      setBusy(false);
    }
  };

  const look = page === "look";
  const title = look ? "Profile style" : mode === "several" ? "Add several" : `New ${t.alter}`;
  const tools = (
    <>
      {mode === "one" ? (
        <>
          <IconButton icon={Undo2} label="Undo" onClick={info.undo} disabledReason={info.canUndo ? undefined : "Nothing to undo"} />
          <IconButton icon={Redo2} label="Redo" onClick={info.redo} disabledReason={info.canRedo ? undefined : "Nothing to redo"} />
        </>
      ) : null}
    </>
  );
  let footer;
  if (look) footer = <Button rank="primary" onClick={() => setPage("form")}>{`Back to new ${t.alter}`}</Button>;
  else if (mode === "several") {
    footer = (
      <>
        <Button onClick={() => onClose?.()}>Cancel</Button>
        <Button rank="primary" busy={busy} busyLabel="Adding…" onClick={addSeveral} disabledReason={count ? undefined : "Type a name first"}>{count > 1 ? `Add ${count}` : "Add"}</Button>
      </>
    );
  } else {
    footer = (
      <>
        <Button onClick={() => onClose?.()}>Cancel</Button>
        {name ? <Button busy={busy} onClick={() => addOne(true)}>Add and open</Button> : null}
        <Button rank="primary" busy={busy} busyLabel="Adding…" onClick={() => addOne(false)} disabledReason={name ? undefined : "Type a name first"}>Add</Button>
      </>
    );
  }

  return (
    <Sheet open onClose={() => (look ? setPage("form") : onClose?.())} title={title} holdsTyping
      size="full" modal={phone} side={phone ? "bottom" : "right"} className="hal-new" tools={tools} footer={footer}
      initialFocus={mode === "several" ? ".hal-sev .hk-input" : ".hal-form-top .hk-input"}>
      <div data-new-alter-sheet="" data-tour="new-alter-sheet" data-mode={mode}>
        {look ? (
          <OldRows>
            <ProfileLookTabs subject={{ type: "alter", id: DRAFT_LOOK_ID, label: name, customFields: form.custom_fields || {} }}
              tab={lookTab} onTab={setLookTab} onDraft={applyLook} />
          </OldRows>
        ) : (
          <>
            <div className="hal-new-how" data-tour="new-alter-how">
              <Segmented label="How many" value={mode} onChange={setMode} options={[{ value: "one", label: "One" }, { value: "several", label: "Several at once" }]} />
              {typed ? <Button rank="quiet" onClick={startOver}>Start over</Button> : null}
            </div>
            {mode === "several" ? (
              <>
                <p className="hal-muted">Put commas between names, paste a list, or press Enter for the next line. A colour or an emoji is enough. Tick “Not sure yet” for anyone you can't pin down.</p>
                <SeveralList lines={lines} onChange={setLines} />
                <FoldList label="For everyone on this list">
                  <FoldSection title="Put them all in a group" mark={groupIds.length > 0}><DraftGroups several groupIds={groupIds} onChange={setGroupIds} /></FoldSection>
                </FoldList>
              </>
            ) : (
              <AlterForm info={info} groupIds={groupIds} onGroupIds={setGroupIds}
                profilePage={<Button onClick={() => setPage("look")}>{lookCount ? `Profile style (${lookCount} set)…` : "Profile style…"}</Button>} />
            )}
          </>
        )}
      </div>
    </Sheet>
  );
}
