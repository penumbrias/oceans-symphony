// The new-day welcome, as pure rules: when it opens, what "last time" means,
// which days are still empty, what today holds. Records in, what to draw out.
// Nothing here writes.
//
// What is remembered lives on the system's own settings row, `new_day`:
//   { day: "YYYY-MM-DD", opened_at: ISO, auto: false?, starts_at: 0..12? }
// `day` is the last day the welcome opened on (so it opens once a day, on
// whichever device came first); `opened_at` is the moment it did, so things
// added while catching up don't become "the last thing you saved".
//
// Tested in scripts/test-house-newday.mjs.

import { statusFor, ACTIVITY_STATUSES } from "@/lib/activityStatus";
import { activityDate } from "@/lib/dateUtils";

export const NEW_DAY_FIELD = "new_day";
export const DEFAULT_STARTS_AT = 4; // 4 am: a late night still belongs to the day before
export const NEW_DAY_STEPS = Object.freeze(["sleep", "since", "today"]);
export const MAX_DAYS = 7;

const HOUR = 3600000;
const DAY = 24 * HOUR;
const ms = (v) => { if (!v) return NaN; const t = v instanceof Date ? v.getTime() : new Date(v).getTime(); return t; };
const pad = (n) => String(n).padStart(2, "0");
export const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dayFromKey = (k) => { const [y, m, d] = String(k).split("-").map(Number); return new Date(y, m - 1, d); };
const live = (r) => !!r && !r.trashed_at && !r.removed_at;

export function readNewDay(settings) {
  const v = settings?.[NEW_DAY_FIELD];
  const raw = v && typeof v === "object" && !Array.isArray(v) ? v : {};
  const h = Number(raw.starts_at);
  return {
    day: typeof raw.day === "string" ? raw.day : null,
    openedAt: raw.opened_at || null,
    auto: raw.auto !== false,
    startsAt: raw.starts_at != null && Number.isInteger(h) && h >= 0 && h <= 12 ? h : DEFAULT_STARTS_AT,
  };
}

/** The day a moment belongs to: before `startsAt` it is still the day before. */
export function dayKeyAt(now = new Date(), startsAt = DEFAULT_STARTS_AT) {
  const d = new Date(now);
  if (d.getHours() < startsAt) d.setDate(d.getDate() - 1);
  return keyOf(d);
}

/** When the day `now` belongs to began. */
export function dayStartAt(now = new Date(), startsAt = DEFAULT_STARTS_AT) {
  const d = dayFromKey(dayKeyAt(now, startsAt));
  d.setHours(startsAt, 0, 0, 0);
  return d;
}

// Every record that says "somebody was here then": [ms, label, record].
// A plan that hasn't happened, and anything made after `madeBefore`, isn't one.
function moments(src, { before, madeBefore }) {
  const out = [];
  const add = (r, at) => {
    const t = ms(at);
    if (!Number.isFinite(t) || t >= before) return;
    if (Number.isFinite(madeBefore) && ms(r.created_date) >= madeBefore) return;
    out.push(t);
  };
  for (const s of src.sessions || []) if (live(s)) { add(s, s.start_time); add(s, s.end_time); }
  for (const a of src.activities || []) {
    if (!live(a) || !a.timestamp || statusFor(a) === ACTIVITY_STATUSES.SCHEDULED || a.source_sleep_id) continue;
    if (statusFor(a) === ACTIVITY_STATUSES.SKIPPED || statusFor(a) === ACTIVITY_STATUSES.CANCELLED) continue;
    // A plan answered while catching up says nothing about when they were last here.
    if (Number.isFinite(madeBefore) && [ACTIVITY_STATUSES.DONE, ACTIVITY_STATUSES.PARTIAL].includes(statusFor(a)) && ms(a.updated_date) >= madeBefore) continue;
    add(a, a.timestamp);
  }
  for (const list of [src.emotions, src.statusNotes, src.symptomCheckIns, src.locationRecords]) for (const r of list || []) if (live(r)) add(r, r.timestamp);
  for (const s of src.sleeps || []) if (live(s)) add(s, s.bedtime);
  for (const t of src.tasks || []) if (live(t) && t.completed) add(t, String(t.completed_date || "").length > 10 ? t.completed_date : null);
  return out;
}

/** The last thing saved before today began, or null. */
export function lastSavedAt(src, { now = new Date(), startsAt = DEFAULT_STARTS_AT, openedAt = null } = {}) {
  const list = moments(src || {}, { before: dayStartAt(now, startsAt).getTime(), madeBefore: ms(openedAt) });
  let best = -Infinity;
  for (const t of list) if (t > best) best = t;
  return Number.isFinite(best) ? new Date(best) : null;
}

/** Should the welcome open by itself? Only for a system with a yesterday. */
export function shouldOpen({ state, lastSaved, now = new Date() }) {
  if (!state?.auto || !lastSaved) return false;
  const today = dayKeyAt(now, state.startsAt);
  // A clock set back must not make every day look new.
  return !state.day || state.day < today;
}

/** "9 hours", "2 days" — how long between two moments, in whole words. */
export function gapWords(from, to = new Date()) {
  const n = Math.max(0, ms(to) - ms(from));
  if (n < HOUR) { const m = Math.max(1, Math.round(n / 60000)); return `${m} minute${m === 1 ? "" : "s"}`; }
  if (n < 2 * DAY) { const h = Math.round(n / HOUR); return `${h} hour${h === 1 ? "" : "s"}`; }
  const d = Math.round(n / DAY);
  return `${d} days`;
}

export function helloFor(now = new Date()) {
  const h = now.getHours();
  if (h < 4) return "Hello, night owls";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

// ── Sleep ──────────────────────────────────────────────────────────────
/** { kind: "running" | "logged" | "none", sleep? } for the night before today. */
export function nightOf(sleeps = [], { now = new Date(), startsAt = DEFAULT_STARTS_AT } = {}) {
  const rows = (sleeps || []).filter((s) => live(s) && s.bedtime).sort((a, b) => ms(b.bedtime) - ms(a.bedtime));
  const running = rows.find((s) => !s.wake_time);
  if (running) return { kind: "running", sleep: running };
  const midnight = dayFromKey(dayKeyAt(now, startsAt)).getTime();
  const logged = rows.find((s) => ms(s.wake_time) >= midnight);
  return logged ? { kind: "logged", sleep: logged } : { kind: "none", sleep: null };
}

/** The night two clock times mean: waking is the last such time up to now, bed the last one before waking. */
export function nightTimes(bed, wake, now = new Date()) {
  const at = (hhmm, before) => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm || "");
    if (!m) return null;
    const d = new Date(before);
    d.setHours(Number(m[1]), Number(m[2]), 0, 0);
    if (d.getTime() > before.getTime()) d.setDate(d.getDate() - 1);
    return d;
  };
  const woke = at(wake, now);
  if (!woke) return null;
  const slept = at(bed, new Date(woke.getTime() - 60000));
  return slept ? { bedtime: slept, wakeTime: woke, minutes: Math.round((woke - slept) / 60000) } : null;
}

// ── The days since ─────────────────────────────────────────────────────
/** One row per day from the last thing saved to today, newest first: { key, date, count, today }. */
export function daysSince(src, { last, now = new Date(), startsAt = DEFAULT_STARTS_AT, max = MAX_DAYS } = {}) {
  const today = dayFromKey(dayKeyAt(now, startsAt));
  const first = last ? dayFromKey(dayKeyAt(last, startsAt)) : today;
  const counts = new Map();
  const count = (at) => { const t = ms(at); if (Number.isFinite(t) && t <= now.getTime()) { const k = dayKeyAt(new Date(t), startsAt); counts.set(k, (counts.get(k) || 0) + 1); } };
  for (const s of src.sessions || []) if (live(s)) count(s.start_time);
  for (const a of src.activities || []) {
    if (!live(a) || !a.timestamp || a.source_sleep_id) continue;
    if ([ACTIVITY_STATUSES.SCHEDULED, ACTIVITY_STATUSES.SKIPPED, ACTIVITY_STATUSES.CANCELLED].includes(statusFor(a))) continue;
    count(a.timestamp);
  }
  for (const list of [src.emotions, src.statusNotes, src.symptomCheckIns, src.locationRecords]) for (const r of list || []) if (live(r)) count(r.timestamp);
  for (const s of src.sleeps || []) if (live(s)) count(s.wake_time || s.bedtime);
  const out = [];
  let more = 0;
  for (const d = new Date(today); d >= first; d.setDate(d.getDate() - 1)) {
    if (out.length >= max) { more += 1; continue; }
    const key = keyOf(d);
    out.push({ key, date: dayFromKey(key), count: counts.get(key) || 0, today: key === keyOf(today) });
  }
  return { days: out, more };
}

/** Plans whose day has passed with no word on how they went, newest first. */
export function unansweredPlans(activities = [], { now = new Date(), startsAt = DEFAULT_STARTS_AT, days = 14 } = {}) {
  const from = now.getTime() - days * DAY;
  const start = dayStartAt(now, startsAt).getTime();
  return (activities || [])
    .filter((a) => live(a) && (a.timestamp || a.planned_date) && statusFor(a) === ACTIVITY_STATUSES.SCHEDULED)
    .map((a) => {
      const when = activityDate(a);
      // A plan with only a day is over when that day is.
      const over = a.timestamp ? ms(a.timestamp) : when.getTime() + DAY;
      return { activity: a, when, over };
    })
    .filter((p) => p.over >= from && p.over < start)
    .sort((a, b) => b.when - a.when);
}

// ── To-dos worth a look today ──────────────────────────────────────────
/** Late first, then due today, then undated ones (newest first). `today` counts the first two. */
export function todosForToday(tasks = [], { now = new Date(), startsAt = DEFAULT_STARTS_AT } = {}) {
  const key = dayKeyAt(now, startsAt);
  const open = (tasks || []).filter((t) => live(t) && !t.parent_task_id && t.title);
  const day = (t) => (t.due_date ? String(t.due_date).slice(0, 10) : null);
  const doneToday = (t) => t.completed && Number.isFinite(ms(t.completed_date)) && dayKeyAt(new Date(t.completed_date), startsAt) === key;
  const rows = [];
  for (const t of open) {
    const d = day(t);
    if (t.completed && !(doneToday(t) && d && d <= key)) continue;
    rows.push({ task: t, due: d, kind: !d ? "undated" : d < key ? "late" : d === key ? "today" : "later" });
  }
  const rank = { late: 0, today: 1, undated: 2 };
  const shown = rows.filter((r) => r.kind !== "later").sort((a, b) => rank[a.kind] - rank[b.kind]
    || (a.kind === "undated" ? ms(b.task.created_date) - ms(a.task.created_date) : String(a.due).localeCompare(String(b.due)))
    || String(a.task.title).localeCompare(String(b.task.title)));
  return { rows: shown, today: shown.filter((r) => r.kind !== "undated").length };
}
