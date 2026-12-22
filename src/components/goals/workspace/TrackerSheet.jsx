// A tracker's one editor: what it counts (anything, or one of your
// activities), how many times, and, for a hand-counted one, every time it
// was counted, with when and who, all changeable afterwards. A half-height,
// non-modal sheet like Page info, so the page stays in view.
import React, { useMemo, useState } from "react";
import { format } from "date-fns";
import { X } from "lucide-react";
import { toast } from "sonner";
import { Drawer, DrawerContent, DrawerTitle, DrawerDescription } from "@/components/ui/drawer";
import { usePeekHeight, PeekHandle } from "@/components/v2/PeekResize";
import { sheetPortalGuards } from "@/lib/sheetPortalGuards";
import { Group, Row, ChoiceRow, StackedRow } from "@/components/shared/SettingRows";
import RowMenu from "@/components/shared/RowMenu";
import { DebouncedText } from "@/components/shared/DebouncedFields";
import { SearchableSelect } from "@/components/shared/SearchableSelect";
import SetFrontModal from "@/components/fronting/SetFrontModal";
import { inputBase } from "@/components/alters/info/entryEditors";
import { addTally, editTally, removeTally, restoreTally } from "@/lib/goals";
import { tallyEntries } from "@/lib/goalTally";
import { updateItem } from "@/lib/goalTree";
import { useAlterLabel } from "@/lib/useAlterLabel";
import { useTerms } from "@/lib/useTerms";
import { useWorkspace } from "./WorkspaceContext";
import { useCategoryOptions, indentOption } from "./categoryOptions";

const SHOWN = 20;
const toLocal = (iso) => format(new Date(iso), "yyyy-MM-dd'T'HH:mm");

// One time it was counted: when, and who.
function CountedRow({ step, entry }) {
  const { run, alters } = useWorkspace();
  const t = useTerms();
  const formatAlter = useAlterLabel();
  const [picking, setPicking] = useState(false);
  const ids = entry.alter_ids || [];
  const names = ids.map((id) => alters.find((a) => a.id === id)).filter(Boolean).map((a) => formatAlter(a)).join(", ");
  const remove = async () => {
    await run(() => removeTally(step, entry.id));
    toast("Taken off the count", { action: { label: "Undo", onClick: () => run(() => restoreTally(step, entry.id)) } });
  };
  return (
    <li className="flex items-center gap-2 min-h-[44px] py-1.5 border-b border-border/30 last:border-b-0">
      <div className="flex-1 min-w-0 flex flex-wrap items-center gap-x-3 gap-y-1">
        <input type="datetime-local" aria-label="When" className={`${inputBase} w-[12.5rem]`} defaultValue={toLocal(entry.timestamp)}
          key={entry.timestamp} onBlur={(e) => {
            const d = new Date(e.target.value);
            if (!e.target.value || Number.isNaN(d.getTime())) { e.target.value = toLocal(entry.timestamp); return; }
            if (e.target.value !== toLocal(entry.timestamp)) run(() => editTally(step, entry.id, { timestamp: d.toISOString() }));
          }} />
        <button type="button" onClick={() => setPicking(true)} aria-label={`Who: ${names || "nobody picked"}. Change`}
          className="min-h-[36px] text-sm text-left text-primary break-words min-w-0">
          {names || `Add ${t.alters}`}
        </button>
      </div>
      <RowMenu label="this time" items={[{ label: "Take it off the count", onSelect: remove, destructive: true }]} />
      {picking && <SetFrontModal open onClose={() => setPicking(false)} preselectedIds={ids}
        selectionTitle="Who was it?" selectionHint={`Pick one or more ${t.alters}, or nobody.`} confirmLabel="Done"
        onConfirm={(next) => run(() => editTally(step, entry.id, { alter_ids: next || [] }))} />}
    </li>
  );
}

export default function TrackerSheet({ step, open, onClose }) {
  const { run, busy, ctx } = useWorkspace();
  const peek = usePeekHeight("symphony_tracker_peek_h", 55);
  const [all, setAll] = useState(false);
  const categoryOptions = useCategoryOptions();
  const byHand = step.kind === "tally";
  // Turning a hand-counted tracker to an activity waits for the activity.
  const [wantsActivity, setWantsActivity] = useState(!byHand);
  const entries = useMemo(() => tallyEntries(step).reverse(), [step]);
  const category = (ctx.categories || []).find((c) => c.id === step.category_id);
  const name = byHand ? step.title : category?.name || step.title;
  // The times counted by hand stay in the record while it follows an activity.
  const setSource = (v) => {
    setWantsActivity(v === "activity");
    if (v === "any" && !byHand) run(() => updateItem(step.id, { kind: "tally", title: name || "Tracker" }));
  };
  return (
    <Drawer open={open} modal={false} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DrawerContent hideHandle style={{ maxHeight: `${peek.peekH}vh`, height: `${peek.peekH}vh` }} {...sheetPortalGuards}>
        <PeekHandle resize={peek} />
        <DrawerTitle className="sr-only">{name || "Tracker"} · tracker</DrawerTitle>
        <DrawerDescription className="sr-only">What this tracker counts. Changes save as you make them.</DrawerDescription>
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 pb-3">
          <div className="sticky top-0 z-20 -mx-1 px-1 py-2 bg-background/95 backdrop-blur flex items-center gap-2">
            <p className="flex-1 min-w-0 text-sm font-semibold truncate">{name || "Tracker"} · tracker</p>
            <button type="button" aria-label="Close" onClick={onClose}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-border/60"><X className="w-4 h-4" /></button>
          </div>
          <Group title="Tracker" first>
            <ChoiceRow label="Counts" value={wantsActivity ? "activity" : "any"} onChange={setSource}
              options={[{ value: "any", label: "Anything" }, { value: "activity", label: "An activity" }]} />
            {wantsActivity ? (
              <StackedRow label="Activity" hint={byHand ? "Pick one and it counts by itself from then on" : "Counts by itself when you log it"}>
                <SearchableSelect value={byHand ? null : step.category_id || null} options={categoryOptions} renderOption={indentOption}
                  placeholder="Which activity?" searchPlaceholder="Search activities…"
                  onChange={(id) => {
                    const cat = (ctx.categories || []).find((c) => c.id === id);
                    if (cat) run(() => updateItem(step.id, { kind: "activity_count", category_id: cat.id, title: cat.name || "Activity" }));
                  }} />
              </StackedRow>
            ) : (
              <Row label="Name">
                <DebouncedText value={step.title || ""} ariaLabel="Name" maxLength={200} className={`${inputBase} w-[13rem]`}
                  onCommit={(v) => { const x = String(v).trim(); if (x && x !== step.title) run(() => updateItem(step.id, { title: x })); }} />
              </Row>
            )}
            <Row label="Times">
              <DebouncedText value={String(step.target_count || 1)} ariaLabel="How many times" inputMode="numeric"
                className={`${inputBase} w-[5rem] text-right tabular-nums`}
                onCommit={(v) => {
                  const n = Math.round(Number(String(v).replace(/[^\d]/g, "")));
                  if (n > 0 && n !== step.target_count) run(() => updateItem(step.id, { target_count: n }));
                }} />
            </Row>
            <ChoiceRow label="Counted" value={step.count_period === "week" ? "week" : "total"}
              options={[{ value: "week", label: "Each week" }, { value: "total", label: "In total" }]}
              onChange={(v) => run(() => updateItem(step.id, { count_period: v }))} />
          </Group>
          {byHand && (
            <Group title="Each time">
              <button type="button" disabled={busy} onClick={() => run(() => addTally(step))}
                className="min-h-[44px] text-sm text-primary disabled:opacity-50">+ Count one now</button>
              {entries.length === 0 && <p className="text-xs text-muted-foreground py-1">Nothing counted yet.</p>}
              <ul>{(all ? entries : entries.slice(0, SHOWN)).map((e) => <CountedRow key={e.id} step={step} entry={e} />)}</ul>
              {!all && entries.length > SHOWN && (
                <button type="button" onClick={() => setAll(true)} className="min-h-[44px] text-sm text-primary">Show all {entries.length}</button>
              )}
            </Group>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
