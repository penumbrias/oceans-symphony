#!/usr/bin/env node
// The new-day welcome's rules (src/house/newday/newDayModel.js): which day a
// moment belongs to, when the welcome opens by itself, what "the last thing
// saved" is, last night, the days since, unanswered plans, today's to-dos.
// Pure: nothing is written.
//
//   node scripts/test-house-newday.mjs

import assert from "node:assert/strict";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

const src = pathToFileURL(new URL("../src/", import.meta.url).pathname).href;
register(`data:text/javascript,${encodeURIComponent(`
  export async function resolve(spec, ctx, next) {
    if (spec.startsWith("@/")) {
      let url = ${JSON.stringify(src)} + spec.slice(2);
      if (!/\\.[a-z]+$/.test(url)) url += ".js";
      return next(url, ctx);
    }
    return next(spec, ctx);
  }
`)}`);

const M = await import("../src/house/newday/newDayModel.js");
let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log(`ok  ${name}`); };
const at = (day, h, m = 0) => new Date(2026, 11, day, h, m);
const iso = (...a) => at(...a).toISOString();
const now = at(25, 9, 30);

test("the small hours still belong to the day before", () => {
  assert.equal(M.dayKeyAt(at(25, 2)), "2026-12-24");
  assert.equal(M.dayKeyAt(at(25, 4)), "2026-12-25");
  assert.equal(M.dayKeyAt(at(25, 2), 0), "2026-12-25");
  assert.equal(M.dayStartAt(at(25, 2)).getTime(), at(24, 4).getTime());
  assert.equal(M.dayStartAt(new Date(2027, 0, 1, 1)).getTime(), at(31, 4).getTime());
});

test("what is remembered survives odd values", () => {
  assert.deepEqual(M.readNewDay(null), { day: null, openedAt: null, auto: true, startsAt: 4 });
  assert.deepEqual(M.readNewDay({ new_day: { auto: false, starts_at: 0, day: "2026-12-24" } }), { day: "2026-12-24", openedAt: null, auto: false, startsAt: 0 });
  assert.equal(M.readNewDay({ new_day: { starts_at: 40 } }).startsAt, 4);
  assert.equal(M.readNewDay({ new_day: "x" }).auto, true);
});

test("the last thing saved: not today's, not plans, not trashed, not what was added while catching up", () => {
  const data = {
    sessions: [{ start_time: iso(23, 20), created_date: iso(23, 20) }],
    activities: [
      { timestamp: iso(24, 21, 40), status: "logged", created_date: iso(24, 21, 40) },
      { timestamp: iso(24, 22), status: "scheduled", created_date: iso(20, 9) },
      { timestamp: iso(24, 22, 30), status: "done", created_date: iso(20, 9), updated_date: iso(25, 9, 25) },
      { timestamp: iso(24, 23), status: "logged", created_date: iso(25, 9, 20) },
    ],
    statusNotes: [{ timestamp: iso(25, 9), note: "today" }, { timestamp: iso(24, 23, 30), note: "gone", trashed_at: "x" }],
  };
  assert.equal(M.lastSavedAt(data, { now, openedAt: iso(25, 9, 10) }).getTime(), at(24, 21, 40).getTime());
  assert.equal(M.lastSavedAt(data, { now }).getTime(), at(24, 23).getTime());
  assert.equal(M.lastSavedAt({}, { now }), null);
});

test("it opens once a day, only with a yesterday, and not when switched off", () => {
  const lastSaved = at(24, 21);
  const st = (o) => ({ day: null, auto: true, startsAt: 4, ...o });
  assert.equal(M.shouldOpen({ state: st(), lastSaved, now }), true);
  assert.equal(M.shouldOpen({ state: st({ day: "2026-12-24" }), lastSaved, now }), true);
  assert.equal(M.shouldOpen({ state: st({ day: "2026-12-25" }), lastSaved, now }), false);
  assert.equal(M.shouldOpen({ state: st({ day: "2026-12-26" }), lastSaved, now }), false, "a clock set back doesn't reopen it");
  assert.equal(M.shouldOpen({ state: st({ auto: false }), lastSaved, now }), false);
  assert.equal(M.shouldOpen({ state: st(), lastSaved: null, now }), false, "a brand-new system isn't asked about yesterday");
  assert.equal(M.shouldOpen({ state: st({ day: "2026-12-24" }), lastSaved, now: at(25, 2) }), false, "2 am is still last night");
});

test("last night: running, saved, or not written down", () => {
  assert.equal(M.nightOf([{ id: "r", bedtime: iso(24, 23) }], { now }).kind, "running");
  assert.equal(M.nightOf([{ id: "l", bedtime: iso(24, 23), wake_time: iso(25, 7) }], { now }).kind, "logged");
  assert.equal(M.nightOf([{ id: "l", bedtime: iso(23, 23), wake_time: iso(24, 7) }], { now }).kind, "none");
  assert.equal(M.nightOf([{ id: "l", bedtime: iso(24, 23), wake_time: iso(25, 7), trashed_at: "x" }], { now }).kind, "none");
});

test("two clock times make one night, never in the future", () => {
  const n = M.nightTimes("23:30", "07:15", now);
  assert.equal(n.bedtime.getTime(), at(24, 23, 30).getTime());
  assert.equal(n.wakeTime.getTime(), at(25, 7, 15).getTime());
  assert.equal(n.minutes, 465);
  assert.equal(M.nightTimes("01:00", "08:00", now).bedtime.getTime(), at(25, 1).getTime());
  assert.equal(M.nightTimes("14:00", "22:00", now).wakeTime.getTime(), at(24, 22).getTime(), "a wake time later than now was yesterday's");
  assert.equal(M.nightTimes("", "07:00", now), null);
  assert.equal(M.nightTimes("23:00", null, now), null);
});

test("the days since: newest first, counted, empty ones shown, long gaps folded", () => {
  const data = { statusNotes: [{ timestamp: iso(23, 12) }, { timestamp: iso(25, 9) }, { timestamp: iso(25, 2) }], activities: [{ timestamp: iso(24, 12), status: "scheduled" }] };
  const { days, more } = M.daysSince(data, { last: at(23, 12), now });
  assert.deepEqual(days.map((d) => [d.key, d.count, d.today]), [["2026-12-25", 1, true], ["2026-12-24", 1, false], ["2026-12-23", 1, false]]);
  assert.equal(more, 0);
  const long = M.daysSince({}, { last: at(5, 12), now });
  assert.equal(long.days.length, 7);
  assert.equal(long.more, 14);
  assert.deepEqual(M.daysSince({}, { last: null, now }).days.map((d) => d.key), ["2026-12-25"]);
});

test("plans nobody answered: past days only, newest first", () => {
  const acts = [
    { id: "walk", timestamp: iso(24, 17), status: "scheduled" },
    { id: "wash", planned_date: "2026-12-23", status: "scheduled" },
    { id: "done", timestamp: iso(24, 10), status: "done" },
    { id: "today", timestamp: iso(25, 8), status: "scheduled" },
    { id: "todayAny", planned_date: "2026-12-25", status: "scheduled" },
    { id: "old", timestamp: iso(1, 8), status: "scheduled" },
    { id: "gone", timestamp: iso(24, 9), status: "scheduled", trashed_at: "x" },
  ];
  assert.deepEqual(M.unansweredPlans(acts, { now }).map((p) => p.activity.id), ["walk", "wash"]);
});

test("to-dos for today: late, today, then undated; later ones and subtasks wait", () => {
  const tasks = [
    { id: "u", title: "Undated", created_date: iso(20, 9) },
    { id: "t", title: "Today", due_date: "2026-12-25" },
    { id: "l", title: "Late", due_date: "2026-12-20" },
    { id: "f", title: "Later", due_date: "2026-12-30" },
    { id: "s", title: "Sub", parent_task_id: "t" },
    { id: "d", title: "Ticked just now", due_date: "2026-12-25", completed: true, completed_date: iso(25, 9) },
    { id: "o", title: "Done before", due_date: "2026-12-24", completed: true, completed_date: iso(24, 9) },
  ];
  const r = M.todosForToday(tasks, { now });
  assert.deepEqual(r.rows.map((x) => x.task.id), ["l", "d", "t", "u"]);
  assert.equal(r.today, 3);
});

test("words", () => {
  assert.equal(M.gapWords(at(25, 9), now), "30 minutes");
  assert.equal(M.gapWords(at(24, 21, 30), now), "12 hours");
  assert.equal(M.gapWords(at(20, 9, 30), now), "5 days");
  assert.equal(M.helloFor(now), "Good morning");
});

console.log(`\n${passed} passed`);
