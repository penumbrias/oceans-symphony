// The new-day welcome (Home's "New day" page): what Penumblob walks a person
// through the first time the app is opened on a new day. Three steps, every
// one of them optional:
//
//   1. Sleep          finish the running night, write last night down, or
//                     see the one already saved.
//   2. Since last time  what was going on when the app was last used, plans
//                     nobody answered, and each day since with an Add.
//   3. Today          the planner, to-dos and Notebook pages, with a quick add.
//
// Everything saves as it is pressed, through the records' own write paths
// (sleepEntry, resolvePlan, linkedCompletion, taskCreate, activityEntry,
// goals, and the day editors for past entries); nothing waits for the last
// step. The rules are in newDayModel.js, opening by itself in useNewDay.js.

import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useTerms } from "@/lib/useTerms";
import { useAlterLabel } from "@/lib/useAlterLabel";
import { useFrontPresence } from "@/lib/useFrontPresence";
import { redactWhispers } from "@/lib/whisperRedact";
import { checkInIsDistress } from "@/lib/emotionDistress";
import { prepareAuthoredText, recordAuthoredText, isLogCommandError } from "@/lib/authoredText";
import { endSleep, logPastSleep } from "@/lib/sleepEntry";
import { getActiveActivities, ACTIVE_ACTIVITY_EVENT } from "@/lib/activitySession";
import { resolveOutcome } from "@/lib/planner/resolvePlan";
import { createActivityEntry } from "@/lib/activityEntry";
import { createTask } from "@/lib/taskCreate";
import { setTaskCompleted } from "@/lib/linkedCompletion";
import { editRecord } from "@/lib/recordEdit";
import { useGoalCtx } from "@/lib/useGoalCtx";
import { GOALS_QUERY_KEY, GOAL_STEPS_QUERY_KEY, DERIVED_KINDS, isOpenGoal, stepsForGoal, stepState, toggleStep } from "@/lib/goals";
import { Button } from "@/house/kit/Button";
import { Panel } from "@/house/kit/Panel";
import { Row, AlterAvatar } from "@/house/kit/Content";
import { Checkbox, Segmented, SliderRow, Switch } from "@/house/kit/Choices";
import { AuthoredField, TextField, TimeField } from "@/house/kit/Field";
import { EmptyBlock } from "@/house/kit/States";
import { showToast } from "@/house/kit/Toast";
import { timeOf, dayWords } from "@/house/day/DayParts";
import { hhmmOf } from "@/house/day/dayView";
import { latestStatus, planTitle } from "@/house/home/homeModel";
import GuideShell, { DoneMark } from "@/house/stage/GuideStage";
import {
  NEW_DAY_STEPS, dayFromKey, dayKeyAt, daysSince, gapWords, helloFor, lastSavedAt, nightOf, nightTimes, todosForToday, unansweredPlans,
} from "@/house/newday/newDayModel";
import { patchNewDay, useMarkNewDay, useNewDayState } from "@/house/newday/useNewDay";
import "./newday.css";

const SleepEditModal = React.lazy(() => import("@/components/sleep/SleepEditModal"));

const plain = (s) => redactWhispers(String(s || "")).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const failed = (what) => (e) => showToast({ message: what, detail: e?.message, tone: "failed" });

// "9:40 PM", "yesterday, 9:40 PM", "Tue, Dec 22, 9:40 PM"
function whenWords(at, now) {
  if (!at) return "";
  const d = new Date(at);
  const y = new Date(now); y.setDate(y.getDate() - 1);
  if (d.toDateString() === now.toDateString()) return timeOf(d);
  return `${d.toDateString() === y.toDateString() ? "yesterday" : dayWords(d)}, ${timeOf(d)}`;
}
const lengthWords = (min) => { const h = Math.floor(min / 60); const m = min % 60; return `${h ? `${h} h` : ""}${h && m ? " " : ""}${m || !h ? `${m} min` : ""}`; };

function useRefresh() {
  const qc = useQueryClient();
  return (...keys) => keys.forEach((k) => qc.invalidateQueries({ queryKey: Array.isArray(k) ? k : [k] }));
}

// ── 1. Sleep ───────────────────────────────────────────────────────────
function SleepForm({ running, lastSaved, now }) {
  const terms = useTerms();
  const refresh = useRefresh();
  const { data: alters = [] } = useQuery({ queryKey: ["alters"], queryFn: () => base44.entities.Alter.list() });
  // Without a night running, the last thing saved is a fair first guess at
  // bedtime when it was an evening one, and it says it is a guess.
  const guess = !running && lastSaved && now - lastSaved < 24 * 3600000 && (lastSaved.getHours() >= 19 || lastSaved.getHours() < 5) ? hhmmOf(lastSaved, 5) : null;
  const [bed, setBed] = useState(guess);
  const [wake, setWake] = useState(running ? hhmmOf(now, 5) : null);
  const [bad, setBad] = useState({});
  const [quality, setQuality] = useState(running?.quality ?? null);
  const [flags, setFlags] = useState({ dreamed: !!running?.dreamed, had_nightmare: !!running?.had_nightmare, is_interrupted: !!running?.is_interrupted });
  const [note, setNote] = useState(running?.notes || "");
  const [busy, setBusy] = useState(false);
  const night = running
    ? (() => { const w = nightTimes("00:00", wake, new Date())?.wakeTime; const b = new Date(running.bedtime); return w && w > b ? { bedtime: b, wakeTime: w, minutes: Math.round((w - b) / 60000) } : null; })()
    : nightTimes(bed, wake, new Date());
  const why = bad.bed || bad.wake ? "Fix the time first"
    : !running && !bed ? "Add when you fell asleep first"
      : !wake ? "Add when you woke up first"
        : !night ? "Waking up has to come after falling asleep" : undefined;
  const save = async () => {
    setBusy(true);
    try {
      const prepared = await prepareAuthoredText(note, { alters, terms, surfaceLabel: "sleep note" });
      if (prepared === null) return;
      const fields = {
        quality, ...flags, notes: prepared.content || null,
        ...(prepared.authorIds?.length || !running ? { author_alter_ids: prepared.authorIds || [] } : {}),
      };
      const saved = running
        ? await endSleep(running, { wakeTime: night.wakeTime, ...fields })
        : await logPastSleep({ bedtime: night.bedtime, wakeTime: night.wakeTime, ...fields });
      if (prepared.content) await recordAuthoredText({ ...prepared, alters, sourceType: "sleep", sourceId: saved?.id || running?.id, sourceLabel: "Sleep note", navigatePath: "/sleep" });
      refresh("sleep", "sleeps", "sleepLogs", "sleepRecords", "sleepForDailyTriggers", "activities", "activityCategories", "mentionLogs");
      showToast({ message: "Sleep saved", detail: lengthWords(night.minutes) });
    } catch (e) {
      if (isLogCommandError(e)) showToast({ message: e.message, tone: "failed" });
      else failed("Couldn't save your sleep. What you wrote is still here.")(e);
    } finally { setBusy(false); }
  };
  return (
    <div className="nd-form">
      {running ? <p className="nd-p">{`Sleep has been running since ${whenWords(running.bedtime, now)}.`}</p> : null}
      <div className="nd-pair">
        {running ? null : (
          <TimeField label="Fell asleep" placeholder="like 11 pm" value={bed} onChange={setBed} onInvalidChange={(b) => setBad((x) => ({ ...x, bed: b }))} step={15} clearable
            hint={guess && bed === guess ? "A guess, from the last thing you saved" : "Around when is fine"} />
        )}
        <TimeField label="Woke up" placeholder="like 7 am" value={wake} onChange={setWake} onInvalidChange={(b) => setBad((x) => ({ ...x, wake: b }))} step={15} clearable
          hint={night ? `${lengthWords(night.minutes)} of sleep` : "Around when is fine"} />
      </div>
      <SliderRow label="How it was, 1 to 10" value={quality} fallback={5} min={1} max={10} plainInherited onChange={setQuality} onClear={() => setQuality(null)} />
      <div className="nd-ticks">
        <Checkbox label="Dreamed" checked={flags.dreamed} onChange={(v) => setFlags((f) => ({ ...f, dreamed: v }))} />
        <Checkbox label="Nightmare" checked={flags.had_nightmare} onChange={(v) => setFlags((f) => ({ ...f, had_nightmare: v }))} />
        <Checkbox label="Woke in the night" checked={flags.is_interrupted} onChange={(v) => setFlags((f) => ({ ...f, is_interrupted: v }))} />
      </div>
      <AuthoredField label="Note" value={note} onChange={setNote} alters={alters} rows={2} toolbar={false} placeholder="A dream, a thought, or nothing" />
      <div className="nd-acts"><Button rank="secondary" busy={busy} busyLabel="Saving…" onClick={save} disabledReason={why}>Save sleep</Button></div>
    </div>
  );
}

function SleepStep({ night, lastSaved, now }) {
  const navigate = useNavigate();
  const refresh = useRefresh();
  const [editing, setEditing] = useState(null);
  const s = night.sleep;
  const facts = night.kind === "logged"
    ? [s.quality ? `${s.quality} of 10` : null, s.dreamed ? "dreamed" : null, s.had_nightmare ? "nightmare" : null, s.is_interrupted ? "woke in the night" : null].filter(Boolean)
    : [];
  return (
    <Panel title="Sleep" el="newday-sleep" className="nd-panel"
      tools={night.kind === "logged" ? <DoneMark>Saved</DoneMark> : <Button rank="quiet" onClick={() => navigate("/sleep")}>All sleep</Button>}>
      {night.kind === "logged" ? (
        <>
          <p className="nd-big">{lengthWords(Math.max(0, Math.round((new Date(s.wake_time) - new Date(s.bedtime)) / 60000)))}</p>
          <p className="nd-p">{`${timeOf(s.bedtime)} to ${timeOf(s.wake_time)}${facts.length ? ` · ${facts.join(", ")}` : ""}`}</p>
          {plain(s.notes) ? <p className="nd-p">{plain(s.notes)}</p> : null}
          <div className="nd-acts">
            <Button rank="secondary" onClick={() => setEditing(s)}>Edit</Button>
            <Button rank="quiet" onClick={() => navigate("/sleep")}>All sleep</Button>
          </div>
        </>
      ) : <SleepForm key={s?.id || "past"} running={s} lastSaved={lastSaved} now={now} />}
      {editing ? (
        <React.Suspense fallback={null}>
          <SleepEditModal sleep={editing} onClose={() => setEditing(null)} onSave={() => { setEditing(null); refresh("sleep", "sleeps", "sleepLogs", "sleepRecords", "activities"); }} />
        </React.Suspense>
      ) : null}
    </Panel>
  );
}

// ── 2. Since last time ─────────────────────────────────────────────────
function useRunning() {
  const [list, setList] = useState(getActiveActivities);
  useEffect(() => {
    const on = () => setList(getActiveActivities());
    window.addEventListener(ACTIVE_ACTIVITY_EVENT, on);
    return () => window.removeEventListener(ACTIVE_ACTIVITY_EVENT, on);
  }, []);
  return list;
}

function WhereThingsWere({ src, now, onSetFront }) {
  const terms = useTerms();
  const formatAlter = useAlterLabel();
  const navigate = useNavigate();
  const { fronters } = useFrontPresence();
  const running = useRunning();
  const status = latestStatus(src.statusNotes);
  const names = useMemo(() => new Map((src.symptoms || []).map((s) => [s.id, s.label || s.name])), [src.symptoms]);
  const open = (src.symptomSessions || []).filter((s) => s && !s.end_time && !s.trashed_at && s.start_time);
  const feeling = useMemo(() => [...(src.emotions || [])].filter((e) => e?.timestamp && !e.trashed_at && (e.emotions || []).length).sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)))[0], [src.emotions]);
  const rows = [
    ...running.map((a) => ({ key: `a:${a.id}`, title: a.name || "Activity", sub: `still running, since ${whenWords(a.startTime, now)}`, act: <Button rank="secondary" onClick={() => navigate("/planner")}>Open</Button> })),
    ...open.slice(0, 4).map((s) => ({ key: `s:${s.id}`, title: names.get(s.symptom_id) || "A symptom", sub: `still open, since ${whenWords(s.start_time, now)}`, act: <Button rank="secondary" onClick={() => navigate("/checkin-log")}>Open</Button> })),
    status ? { key: "status", title: plain(status.note), sub: `last status, ${whenWords(status.timestamp, now)}` } : null,
    feeling ? { key: "feel", title: feeling.emotions.slice(0, 4).join(", "), sub: `last feeling${checkInIsDistress(feeling) ? "s, a hard one" : "s"}, ${whenWords(feeling.timestamp, now)}` } : null,
  ].filter(Boolean);
  return (
    <Panel title="Where things were" el="newday-were" className="nd-panel"
      tools={<Button rank="quiet" onClick={onSetFront}>{fronters.length ? terms.Switch : `Set who's ${terms.fronting}`}</Button>}>
      {fronters.length ? (
        <ul className="nd-list" aria-label={`Who's ${terms.fronting}`}>
          {fronters.slice(0, 6).map(({ s, alter }) => (
            <li key={s.id}><Row lead={<AlterAvatar alter={alter} size="sm" />} title={formatAlter(alter)} subtitle={`${terms.fronting} since ${whenWords(s.start_time, now)}`} /></li>
          ))}
        </ul>
      ) : <p className="nd-p nd-muted">{`Nobody is set as ${terms.fronting}.`}</p>}
      {rows.length ? (
        <ul className="nd-list" aria-label="What was going on">
          {rows.map((r) => <li key={r.key} className="nd-row"><Row title={r.title} subtitle={r.sub} />{r.act || null}</li>)}
        </ul>
      ) : null}
    </Panel>
  );
}

function DidTheseHappen({ plans, now }) {
  const navigate = useNavigate();
  const refresh = useRefresh();
  const [busy, setBusy] = useState(null);
  if (!plans.length) return null;
  const answer = async (a, status) => {
    setBusy(`${a.id}:${status}`);
    try { await resolveOutcome(a, status); refresh("activities", "tasks", "dailyProgress"); }
    catch (e) { failed("Couldn't save that")(e); }
    finally { setBusy(null); }
  };
  const rest = plans.length - 5;
  return (
    <Panel title="Did these happen?" el="newday-happened" className="nd-panel" tools={<span className="nd-count">{plans.length}</span>}>
      <ul className="nd-list">
        {plans.slice(0, 5).map(({ activity: a, when }) => (
          <li key={a.id} className="nd-row nd-ask">
            <Row title={planTitle(a)} subtitle={a.timestamp ? whenWords(when, now) : dayWords(when)} />
            <span className="nd-acts" role="group" aria-label={`Did ${a.activity_name || "it"} happen?`}>
              {[["done", "Done"], ["partial", "Partly"], ["skipped", "Skipped"]].map(([id, word]) => (
                <Button key={id} rank="secondary" busy={busy === `${a.id}:${id}`} onClick={() => answer(a, id)}>{word}</Button>
              ))}
            </span>
          </li>
        ))}
      </ul>
      {rest > 0 ? <Button rank="quiet" onClick={() => navigate("/planner?view=plans")}>{`${rest} more in the Planner`}</Button> : null}
    </Panel>
  );
}

function DaysSince({ since, startsAt, lastSaved, editors }) {
  const navigate = useNavigate();
  const { days, more } = since;
  return (
    <Panel title="Add what's missing" el="newday-days" className="nd-panel">
      <p className="nd-p nd-muted">Anything you remember can go in now, at the time it happened. Gaps are fine too.</p>
      <ul className="nd-list">
        {days.map((d) => {
          // The add sheet starts where the gap does: just after the last thing saved that day, else midday (or now, today).
          const at = d.today ? undefined : lastSaved && dayKeyAt(lastSaved, startsAt) === d.key && lastSaved.toDateString() === d.date.toDateString() ? hhmmOf(lastSaved, 15) : "12:00";
          return (
            <li key={d.key} className="nd-row">
              <Row title={d.today ? "Today" : dayWords(d.date)} subtitle={d.count ? `${d.count} saved` : "nothing saved"} />
              <Button rank="quiet" onClick={() => navigate(`/timeline?date=${d.key}`)} aria-label={`See ${d.today ? "today" : dayWords(d.date)} on the Timeline`}>See</Button>
              <Button rank="secondary" icon={Plus} onClick={() => editors.open({ kind: "addAt", day: d.date, time: at })} aria-label={`Add to ${d.today ? "today" : dayWords(d.date)}`}>Add</Button>
            </li>
          );
        })}
      </ul>
      {more ? <Button rank="quiet" onClick={() => navigate("/timeline")}>{`${more} earlier day${more === 1 ? "" : "s"} on the Timeline`}</Button> : null}
    </Panel>
  );
}

// ── 3. Today ───────────────────────────────────────────────────────────
function QuickAdd({ dayKey }) {
  const terms = useTerms();
  const refresh = useRefresh();
  const [kind, setKind] = useState("todo");
  const [title, setTitle] = useState("");
  const [time, setTime] = useState(null);
  const [bad, setBad] = useState(false);
  const [busy, setBusy] = useState(false);
  const add = async () => {
    const name = title.trim();
    if (!name || busy || (kind === "plan" && bad)) return;
    setBusy(true);
    try {
      if (kind === "todo") await createTask({ title: name, due_date: dayKey });
      else {
        const start = dayFromKey(dayKey);
        if (time) { const [h, m] = time.split(":").map(Number); start.setHours(h, m, 0, 0); }
        await createActivityEntry({ mode: "plan", name, start, minutes: null, untimed: !time }, { terms });
      }
      setTitle(""); setTime(null);
      refresh("tasks", "activities");
      showToast({ message: kind === "todo" ? "To-do added for today" : "Planned for today", detail: name });
    } catch (e) { failed("Couldn't add it. Your words are still here.")(e); }
    finally { setBusy(false); }
  };
  return (
    <Panel title="Add to today" el="newday-add" className="nd-panel">
      <div className="nd-add" onKeyDown={(e) => { if (e.key === "Enter" && e.target.tagName === "INPUT" && !e.nativeEvent.isComposing && kind === "todo") { e.preventDefault(); add(); } }}>
        <Segmented label="What to add" value={kind} onChange={setKind} options={[{ value: "todo", label: "To-do" }, { value: "plan", label: "Plan" }]} />
        <TextField label={kind === "todo" ? "To-do" : "Plan"} value={title} onChange={setTitle} placeholder={kind === "todo" ? "Something small counts" : "What's the plan?"} />
        {kind === "plan" ? <TimeField label="At" value={time} onChange={setTime} onInvalidChange={setBad} step={15} clearable hint="Leave empty for any time today" /> : null}
        <Button rank="secondary" icon={Plus} busy={busy} onClick={add} disabledReason={bad && kind === "plan" ? "Fix the time first" : title.trim() ? undefined : "Write it first"}>Add</Button>
      </div>
    </Panel>
  );
}

const TODO_MOST = 8;
function TodosPanel({ tasks, now, startsAt, dayKey }) {
  const navigate = useNavigate();
  const refresh = useRefresh();
  const { rows, today } = useMemo(() => todosForToday(tasks, { now, startsAt }), [tasks, now, startsAt]);
  const run = async (fn, what) => { try { await fn(); refresh("tasks", "activities"); } catch (e) { failed(what)(e); } };
  const say = { late: (d) => `was for ${dayWords(dayFromKey(d))}`, today: () => "today", undated: () => "no day yet" };
  const rest = rows.length - TODO_MOST;
  return (
    <Panel title="To-dos" el="newday-todos" className="nd-panel" tools={<Button rank="quiet" onClick={() => navigate("/todo")}>All to-dos</Button>}>
      {rows.length ? (
        <ul className="nd-list" aria-label={`To-dos, ${today} for today`}>
          {rows.slice(0, TODO_MOST).map(({ task, due, kind }) => (
            <li key={task.id} className="nd-row">
              <Checkbox label={plain(task.title)} description={say[kind](due)} checked={!!task.completed} done onChange={(v) => run(() => setTaskCompleted(task.id, v), "Couldn't save that tick")} />
              {kind === "today" || task.completed ? null : (
                <Button rank="quiet" onClick={() => run(() => editRecord("Task", task.id, { due_date: dayKey }), "Couldn't move it to today")} aria-label={`Put ${plain(task.title)} on today`}>Do today</Button>
              )}
            </li>
          ))}
        </ul>
      ) : <EmptyBlock compact title="No to-dos waiting" body="Add one above whenever something comes to mind." />}
      {rest > 0 ? <p className="nd-p nd-muted">{`and ${rest} more`}</p> : null}
    </Panel>
  );
}

function GoalsPanel() {
  const navigate = useNavigate();
  const refresh = useRefresh();
  const { ctx } = useGoalCtx();
  const { data: goals = [] } = useQuery({ queryKey: GOALS_QUERY_KEY, queryFn: () => base44.entities.Goal.list() });
  const { data: steps = [] } = useQuery({ queryKey: GOAL_STEPS_QUERY_KEY, queryFn: () => base44.entities.GoalStep.list() });
  const rows = useMemo(() => goals.filter((g) => g && !g.trashed_at && isOpenGoal(g)).map((g) => {
    const next = stepsForGoal(steps, g.id).map((s) => ({ s, st: stepState(s, ctx) })).find((x) => !x.st.done && !x.st.missing) || null;
    return { g, next };
  }).filter((r) => r.next), [goals, steps, ctx]);
  if (!rows.length) return null;
  // Only a step the person ticks themselves gets a box; a counted one says how far it is.
  const byHand = ({ s, st }) => ["check", "todo", "plan"].includes(s.kind || "check") && !DERIVED_KINDS.has(s.kind) && !st.ongoing;
  return (
    <Panel title="From the Notebook" el="newday-goals" className="nd-panel" tools={<Button rank="quiet" onClick={() => navigate("/goals")}>Notebook</Button>}>
      <ul className="nd-list">
        {rows.slice(0, 4).map(({ g, next }) => {
          const title = plain(next.s.title) || next.st.linked?.title || next.st.linked?.activity_name || "Next step";
          return (
            <li key={g.id} className="nd-row">
              {byHand(next) ? (
                <Checkbox label={title} description={plain(g.title)} checked={false} done
                  onChange={() => toggleStep(next.s, next.st).then(() => refresh(GOAL_STEPS_QUERY_KEY, "tasks", "activities")).catch(failed("Couldn't save that tick"))} />
              ) : <Row title={title} subtitle={`${plain(g.title)}${next.st.target ? ` · ${next.st.current || 0} of ${next.st.target}` : ""}`} />}
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function OptionsPanel({ state }) {
  const save = (patch) => patchNewDay(patch).catch(failed("Couldn't save that"));
  return (
    <Panel title="About this page" el="newday-options" className="nd-panel" collapsible defaultOpen={false}>
      <div className="nd-form">
        <Switch label="Open by itself" description="The first time Home is opened on a new day. It is always on Home's New day tab too." checked={state.auto} onChange={(v) => save({ auto: v })} />
        <SliderRow label="A new day starts at" hint={`${timeOf(new Date(2026, 0, 1, state.startsAt))}. Before that, it still counts as the night before.`}
          value={state.startsAt} min={0} max={12} unit=":00" onChange={(v) => save({ starts_at: v })} />
      </div>
    </Panel>
  );
}

// ── The page ───────────────────────────────────────────────────────────
export default function HouseNewDay({ src, now, phone, planner, editors, onSetFront }) {
  const navigate = useNavigate();
  const { state, ready } = useNewDayState();
  useMarkNewDay({ state, ready, now });
  const [step, setStep] = useState(NEW_DAY_STEPS[0]);
  const { startsAt } = state;
  const today = dayKeyAt(now, startsAt);
  const openedAt = state.day === today ? state.openedAt : null;
  const last = useMemo(() => lastSavedAt(src, { now, startsAt, openedAt }), [src, now, startsAt, openedAt]);
  const night = useMemo(() => nightOf(src.sleeps, { now, startsAt }), [src.sleeps, now, startsAt]);
  const plans = useMemo(() => unansweredPlans(src.activities, { now, startsAt }), [src.activities, now, startsAt]);
  const since = useMemo(() => daysSince(src, { last, now, startsAt }), [src, last, now, startsAt]);
  const leave = () => navigate("/");

  const lines = {
    sleep: {
      line: last ? `${helloFor(now)}! The last thing saved here was ${whenWords(last, now)}, ${gapWords(last, now)} ago.` : `${helloFor(now)}! Nothing is saved from before today yet, so this is a fresh page.`,
      sub: night.kind === "logged" ? "Last night is already written down." : night.kind === "running" ? "Sleep is still running. Did you just wake up?" : "How was the night? Leave out anything you like.",
    },
    since: {
      line: last ? `Here's what was going on ${whenWords(last, now)}.` : "Here's how things stand.",
      sub: "Check it still fits, and add anything that happened while the app was closed.",
    },
    today: { line: "And here's today.", sub: "Tick, move or add things. Nothing here has to get done." },
  };
  const steps = [
    { id: "sleep", label: "Sleep", done: night.kind === "logged" },
    { id: "since", label: "Since last time" },
    { id: "today", label: "Today" },
  ];
  return (
    <>
      <GuideShell label="New day" idPrefix="nd-steps" phone={phone} steps={steps} value={step} onChange={setStep}
        line={lines[step].line} sub={lines[step].sub} cue={step}
        onLeave={leave} leaveLabel="Go to Home" onFinish={leave} finishLabel="Start the day">
        {step === "sleep" ? <SleepStep night={night} lastSaved={last} now={now} /> : null}
        {step === "since" ? (
          <>
            <WhereThingsWere src={src} now={now} onSetFront={onSetFront} />
            <DidTheseHappen plans={plans} now={now} />
            <DaysSince since={since} startsAt={startsAt} lastSaved={last} editors={editors} />
          </>
        ) : null}
        {step === "today" ? (
          <>
            {planner}
            <QuickAdd dayKey={today} />
            <TodosPanel tasks={src.tasks} now={now} startsAt={startsAt} dayKey={today} />
            <GoalsPanel />
            <OptionsPanel state={state} />
          </>
        ) : null}
      </GuideShell>
      {editors.node}
    </>
  );
}
