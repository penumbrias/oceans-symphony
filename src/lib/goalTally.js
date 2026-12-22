// Trackers that count anything (v0.377.0): a GoalStep of kind "tally",
// counted by hand instead of read from an activity.
//   title, target_count, count_period ("week" | "total"), and
//   tally_log: [{ id, timestamp, alter_ids[], edited_at?, removed_at? }]
//
// tally_log is a sync log (LOG_FIELDS in syncMerge.js): two devices' counts
// are both kept. A union can hold two versions of one entry, so ALWAYS read
// it through tallyEntries, which keeps the newest version of each id and
// leaves out the removed ones. An entry is never dropped from the log when
// it's taken off; it's marked, or the other device would bring it back.
//
// Kept free of app imports besides the week rule, so
// scripts/test-goal-sections.mjs can check it.

import { goalWeekWindow } from "@/lib/goalCounting";

// An entry as first counted has no edited_at, so any edit of it is newer.
const versionOf = (e) => String(e?.edited_at || "");

// Newest version of every entry, removed ones included.
export function foldTally(log) {
  const byId = new Map();
  for (const e of Array.isArray(log) ? log : []) {
    if (!e?.id) continue;
    const prev = byId.get(e.id);
    if (!prev || versionOf(e) > versionOf(prev)) byId.set(e.id, e);
  }
  return [...byId.values()];
}

// The times it was counted, oldest first.
export function tallyEntries(step) {
  return foldTally(step?.tally_log)
    .filter((e) => !e.removed_at && !Number.isNaN(new Date(e.timestamp).getTime()))
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
}

export function tallyCount(step, now = new Date(), weekStartsOn) {
  const entries = tallyEntries(step);
  if (step?.count_period !== "week") return entries.length;
  const { start, end } = goalWeekWindow(now, weekStartsOn);
  return entries.filter((e) => { const d = new Date(e.timestamp); return d >= start && d <= end; }).length;
}

export function withTallyEntry(log, entry) {
  return [...foldTally(log), entry];
}

// Change (or, with { removed_at }, take off) one entry.
export function withTallyEdit(log, id, patch, now = new Date()) {
  return foldTally(log).map((e) => (e.id === id ? { ...e, ...patch, edited_at: now.toISOString() } : e));
}
