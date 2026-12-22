#!/usr/bin/env node
// Checks to-dos and checkboxes that are also sections (goalTree.js) and
// trackers counted by hand (goalTally.js).
//
//   node scripts/test-goal-sections.mjs

import assert from "node:assert/strict";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

const src = pathToFileURL(new URL("../src/", import.meta.url).pathname).href;
register(`data:text/javascript,${encodeURIComponent(`
  // A small in-memory store stands in for IndexedDB.
  const STUBS = {
    "@/api/base44Client": "export const base44 = { entities: globalThis.__entities };",
    "@/lib/localDb": "export const withTrashBatch = (f) => f();",
    "@/lib/taskCreate": "export const createTask = (d) => globalThis.__entities.Task.create(d); export const deleteTask = (id) => globalThis.__entities.Task.delete(id);",
    "@/lib/boardStore": "export const trashProfileBoards = () => {};",
    "@/lib/profileBoard": "export const PAGE_BOARD_OWNER_TYPE = 'page';",
    "@/lib/linkedCompletion": "export const setTaskCompleted = (id, completed) => globalThis.__entities.Task.update(id, { completed });",
    "@/lib/checkinEntry": "export const defaultAttributionIds = async () => ['a1'];",
  };
  export async function resolve(spec, ctx, next) {
    if (STUBS[spec]) return { url: "data:text/javascript," + encodeURIComponent(STUBS[spec]), shortCircuit: true };
    if (spec.startsWith("@/")) {
      let url = ${JSON.stringify(src)} + spec.slice(2);
      if (!/\\.[a-z]+$/.test(url)) url += ".js";
      return next(url, ctx);
    }
    return next(spec, ctx);
  }
`)}`);

const local = new Map();
globalThis.localStorage = { getItem: (k) => local.get(k) ?? null, setItem: (k, v) => local.set(k, String(v)) };

const db = {};
let n = 0;
const col = (name) => (db[name] ||= new Map());
globalThis.__entities = new Proxy({}, { get: (_, name) => ({
  list: async () => [...col(name).values()],
  filter: async (q) => [...col(name).values()].filter((r) => Object.entries(q).every(([k, v]) => r[k] === v)),
  get: async (id) => col(name).get(id) || null,
  create: async (d) => { const r = { created_date: new Date().toISOString(), ...d, id: `${name}${n += 1}` }; col(name).set(r.id, r); return r; },
  update: async (id, d) => { if (!col(name).has(id)) throw new Error("not found"); const r = { ...col(name).get(id), ...d }; col(name).set(id, r); return r; },
  delete: async (id) => col(name).delete(id),
  bulkDelete: async (ids) => ids.forEach((id) => col(name).delete(id)),
}) });

const T = await import("../src/lib/goalTree.js");
const G = await import("../src/lib/goals.js");
const Y = await import("../src/lib/goalTally.js");
const { goalXpEvents } = await import("../src/lib/goalXp.js");
const { mergeEntityRecord } = await import("../src/lib/syncMerge.js");

let passed = 0;
const test = async (name, fn) => {
  for (const c of Object.values(db)) c.clear();
  await fn(); passed += 1; console.log(`ok  ${name}`);
};
const goals = () => [...col("Goal").values()];
const steps = () => [...col("GoalStep").values()];
const tasks = () => [...col("Task").values()];
const index = () => T.indexPages(goals());
const ctx = () => ({ tasks: tasks() });
const entries = (id) => T.pageEntries(index(), steps(), id);

await test("a to-do made into a section keeps its to-do, spot and tick", async () => {
  const page = await T.createPage({ title: "House" });
  await T.addItem(page.id, { kind: "check", title: "First" }, 1);
  const todo = await T.addTodoItem(page.id, "Kitchen", 2);
  await T.addItem(page.id, { kind: "check", title: "Last" }, 3);
  const section = await T.itemToSection(todo);
  const list = entries(page.id);
  assert.deepEqual(list.map((e) => [e.type, e.rec.title]), [["item", "First"], ["page", "Kitchen"], ["item", "Last"]]);
  assert.equal(list[1].tick.id, todo.id);
  assert.equal(tasks().length, 1);
  await G.toggleStep(list[1].tick, G.stepState(list[1].tick, ctx()));
  assert.equal(tasks()[0].completed, true);
  await T.addItem(section.id, { kind: "check", title: "Wash up" }, 1);
  assert.deepEqual(T.subtreeProgress(index(), steps(), ctx(), page.id), { done: 1, total: 4, notes: 0, sections: 1 });
  assert.deepEqual(T.subtreeProgress(index(), steps(), ctx(), section.id), { done: 0, total: 1, notes: 0, sections: 0 });
});

await test("making it twice gives one section", async () => {
  const page = await T.createPage({ title: "P" });
  const line = await T.addItem(page.id, { title: "x" }, 1);
  const a = await T.itemToSection(line);
  const b = await T.itemToSection(line);
  assert.equal(a.id, b.id);
  assert.equal(goals().length, 2);
});

await test("renaming and moving the section takes its line and to-do along", async () => {
  const p1 = await T.createPage({ title: "One" });
  const p2 = await T.createPage({ title: "Two" });
  const todo = await T.addTodoItem(p1.id, "Old", 1);
  const s = await T.itemToSection(todo);
  await T.updatePage(s.id, { title: "New" });
  assert.equal(steps()[0].title, "New");
  assert.equal(tasks()[0].title, "New");
  await T.movePage(index(), s.id, p2.id, 5);
  assert.equal(steps()[0].goal_id, p2.id);
  assert.equal(tasks()[0].goal_id, p2.id);
  assert.equal(entries(p2.id).length, 1);
  await T.movePage(index(), s.id, null);
  assert.equal(entries(p2.id).length, 0);
  assert.equal(T.tickOf(steps(), s.id).id, todo.id);
  assert.equal(entries(s.id).length, 0);
  assert.equal(T.subtreeProgress(index(), steps(), ctx(), s.id).total, 0);
  await T.putTaskOnPage(tasks()[0], p1.id);
  assert.equal(col("Goal").get(s.id).parent_id, p1.id);
  await T.putTaskOnPage({ ...tasks()[0], goal_id: p1.id }, s.id); // into itself: stays
  assert.equal(col("Goal").get(s.id).parent_id, p1.id);
});

await test("a line whose section is gone shows as a line again", async () => {
  const page = await T.createPage({ title: "P" });
  const line = await T.addItem(page.id, { title: "x" }, 1);
  const s = await T.itemToSection(line);
  col("Goal").delete(s.id);
  assert.deepEqual(entries(page.id).map((e) => e.type), ["item"]);
});

await test("deleting the section takes its own to-do, keeping others", async () => {
  const page = await T.createPage({ title: "P" });
  const keep = await T.addTodoItem(page.id, "Keep", 1);
  const s = await T.itemToSection(await T.addTodoItem(page.id, "Go", 2));
  await T.addTodoItem(s.id, "Inside", 1);
  await T.deletePage(index(), steps(), s.id);
  assert.deepEqual(steps().map((x) => x.id), [keep.id]);
  assert.deepEqual(tasks().map((x) => x.title), ["Keep"]);
});

await test("back to a plain line only when the section is bare", async () => {
  const page = await T.createPage({ title: "P" });
  const s = await T.itemToSection(await T.addItem(page.id, { title: "x" }, 1));
  assert.equal(T.isBareSection(index(), steps(), s), true);
  assert.equal(T.isBareSection(index(), steps(), s, { noteLists: [{ notebook_page_id: s.id }] }), false);
  assert.equal(T.isBareSection(index(), steps(), { ...s, why: "note" }), false);
  await T.sectionToItem(s, T.tickOf(steps(), s.id));
  assert.deepEqual(entries(page.id).map((e) => [e.type, e.rec.title]), [["item", "x"]]);
});

await test("a plain section can be given a checkbox and lose it again", async () => {
  const page = await T.createPage({ title: "P" });
  const s = await T.createPage({ title: "S", parent_id: page.id, order: 1 });
  await T.addTickToSection(s, page.id);
  assert.equal(entries(page.id).length, 1);
  await T.removeTick(entries(page.id)[0].tick);
  assert.equal(entries(page.id)[0].tick, null);
});

await test("a tracker of anything counts up by hand, with who", async () => {
  const page = await T.createPage({ title: "P" });
  const s = await T.addItem(page.id, { kind: "tally", title: "Water", target_count: 2, count_period: "total", tally_log: [] }, 1);
  const e1 = await G.addTally(s);
  await G.addTally(s); // the stale copy still adds to the fresh one
  let cur = col("GoalStep").get(s.id);
  assert.deepEqual(e1.alter_ids, ["a1"]);
  assert.deepEqual(G.stepState(cur, {}), { done: true, ongoing: false, current: 2, target: 2 });
  assert.equal(goalXpEvents({ goals: goals(), steps: steps() }).length, 2);
  await G.removeTally(cur, e1.id);
  cur = col("GoalStep").get(s.id);
  assert.equal(Y.tallyCount(cur), 1);
  await G.restoreTally(cur, e1.id);
  assert.equal(Y.tallyCount(col("GoalStep").get(s.id)), 2);
});

await test("this week only counts this week", () => {
  const now = new Date("2026-12-22T12:00:00");
  const at = (d) => ({ id: d, timestamp: new Date(d).toISOString() });
  const s = { count_period: "week", tally_log: [at("2026-12-22T09:00:00"), at("2026-12-14T09:00:00")] };
  assert.equal(Y.tallyCount(s, now), 1);
});

await test("counts from two devices both stay; a removal isn't undone by sync", () => {
  const e = (id, x = {}) => ({ id, timestamp: "2026-12-22T09:00:00.000Z", alter_ids: [], ...x });
  const base = { id: "s", kind: "tally", created_date: "2026-12-01", updated_date: "2026-12-22T09:00:00.000Z" };
  const phone = { ...base, tally_log: [e("1"), e("2")] };
  const desk = { ...base, tally_log: Y.withTallyEdit([e("1"), e("3")], "1", { removed_at: "x" }) };
  for (const [a, b] of [[phone, desk], [desk, phone]]) {
    const out = mergeEntityRecord("GoalStep", a, b);
    assert.deepEqual(Y.tallyEntries(out).map((x) => x.id).sort(), ["2", "3"]);
  }
});

console.log(`\n${passed} passed`);
