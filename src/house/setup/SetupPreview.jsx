// The new setup, as a clickable draft (onboarding plan, approved 2026-12-25).
// Reached by typing /house/setup-preview. It WRITES NOTHING: every choice
// lives in this page's own state and is gone on reload, so it is safe to try
// on a real system. Penumblob's words are the owner's to write; each line is
// "[Your line here]" with a note saying what it is for.
//
// When the draft is approved, each chapter is wired to today's save paths
// (onboardingState.js, the storage setup, terms, presenceEntry/createAlter,
// the check-in writer) one by one; this file is the shape they fill.

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LifeBuoy, FolderOpen, Sparkles, ShieldCheck, X } from "lucide-react";
import { useTerms } from "@/lib/useTerms";
import HouseRoot from "@/house/tokens/HouseRoot";
import {
  Button, IconButton, Panel, RadioGroup, Checkbox, Switch, Segmented, SliderRow, TextField, AuthoredField, ToastHost, showToast,
} from "@/house/kit";
import GuideShell, { GuideStage } from "@/house/stage/GuideStage";
import { SpriteWave } from "@/house/kit/frame/Sprites";
import { PIXEL_BODY_FONT, PIXEL_LABEL_FONT } from "@/house/tokens/roles";
import { DEFAULT_FRONT_LEVELS, NEW_SYSTEM_FRONT_LEVELS, newFrontLevelId } from "@/lib/frontLevels";
import { applyTerms } from "@/lib/dailyTaskSystem";
import { isValidCommandSign } from "@/lib/commandTerms";
import "@/house/setup/setupPreview.css";

const SLOT = "[Your line here]";
const PLAIN_FONT = "'Atkinson Hyperlegible', system-ui, sans-serif";
const EASY_FONT = "OpenDyslexic, 'Atkinson Hyperlegible', sans-serif";

const CHAPTERS = [
  { id: "door", label: "The doorway", needed: true },
  { id: "safe", label: "Keep it safe", needed: true },
  { id: "notice", label: "Before we start", needed: true },
  { id: "read", label: "Comfortable to read" },
  { id: "look", label: "Your look" },
  { id: "words", label: "Your words" },
  { id: "levels", label: "Fronting levels", termLabel: (t) => `${t.Fronting} levels` },
  { id: "who", label: "Who's here" },
  { id: "talk", label: "Talking to the app" },
  { id: "walk", label: "A walk through the house" },
];

// What each chapter's Penumblob line is for (draft notes for the owner).
const LINE_FOR = {
  door: "Says hello and what the app is: first for your AuDHD DID system, then other systems.",
  safe: "Says your data stays on this device and why a backup matters.",
  notice: "Says gently that this isn't a medical app.",
  read: "Says you can make the text easier to read, now or any time.",
  look: "Says you can choose how the house looks; your pictures and colours always stay yours.",
  words: "Says every word can be your own.",
  levels: "Says levels can describe how close to the front someone is, in your own words.",
  who: "Says you can list who you know of, even roughly, and add more later.",
  talk: "Shows that you can talk to the app with symbols, and that the symbols can be your own.",
  walk: "Offers a short walk around the house, or to skip it.",
  done: "Says setup is done and where to find it again.",
};

const NOT_SAVED = "This is a draft: nothing here is saved.";

// ── Chapter bodies ───────────────────────────────────────────────────
function Doorway({ go }) {
  const [view, setView] = useState(null);
  return (
    <>
      <Panel title="Welcome">
        <div className="sp-door">
          <Button rank="primary" block icon={Sparkles} onClick={() => go("safe")}>Start</Button>
          <Button rank="secondary" block icon={LifeBuoy} onClick={() => setView("support")}>Need support right now?</Button>
          <Button rank="quiet" block icon={FolderOpen} onClick={() => setView("back")}>Been here before?</Button>
        </div>
      </Panel>
      {view === "support" ? (
        <Panel title="Support right now">
          <p className="sp-p">Today's static support page opens here, before anything is set up, and never waits for the notice. Breathing, grounding and crisis lines.</p>
        </Panel>
      ) : null}
      {view === "back" ? (
        <Panel title="Been here before?">
          <div className="sp-row">
            <Button rank="secondary" disabledReason={NOT_SAVED}>Find my data</Button>
            <Button rank="secondary" disabledReason={NOT_SAVED}>Bring in a backup</Button>
          </div>
        </Panel>
      ) : null}
    </>
  );
}

function KeepSafe({ st, set }) {
  return (
    <Panel title="Keep it safe">
      <div className="sp-stack">
        <RadioGroup
          label="Backups"
          value={st.backup}
          onChange={(v) => set({ backup: v })}
          options={[
            { value: "auto", label: "Back up automatically", description: "A copy is saved for you on a schedule." },
            { value: "remind", label: "Remind me to back up" },
            { value: "later", label: "Not now", description: "You can choose this later in Settings." },
          ]}
        />
        <Switch label="Lock the app with a password" description="Optional. Without the password the data can't be opened, so keep it somewhere safe." checked={st.lock} onChange={(v) => set({ lock: v })} />
        {st.lock ? <TextField label="Password" value="" onChange={() => {}} disabled placeholder="Draft: not asked here" /> : null}
      </div>
    </Panel>
  );
}

function Notice({ st, set }) {
  return (
    <Panel title="Before we start">
      <div className="sp-stack">
        <p className="sp-p">{SLOT} <span className="house-muted">(the not-medical notice, in your words)</span></p>
        <Checkbox label="I understand" checked={st.understood} onChange={(v) => set({ understood: v })} />
      </div>
    </Panel>
  );
}

function Readable({ st, set }) {
  return (
    <Panel title="Comfortable to read">
      <div className="sp-stack">
        <Segmented label="Type" showLabel value={st.font} onChange={(v) => set({ font: v })}
          options={[{ value: "pixel", label: "Pixel" }, { value: "plain", label: "Plain" }, { value: "easy", label: "Easy-read" }]} />
        <SliderRow label="Text size" value={st.size} min={80} max={200} step={10} unit="%" onChange={(v) => set({ size: v })} />
        <Switch label="Less motion" description="Penumblob stays still and the wave stops." checked={st.still} onChange={(v) => set({ still: v })} />
        <Switch label="Stronger contrast" checked={st.contrast} onChange={(v) => set({ contrast: v })} />
      </div>
    </Panel>
  );
}

function Look({ st, set }) {
  return (
    <Panel title="Your look">
      <div className="sp-stack">
        <Segmented label="Colours" showLabel value={st.colours} onChange={(v) => set({ colours: v })}
          options={[{ value: "night", label: "Night" }, { value: "cream", label: "Cream" }]} />
        <Segmented label="Buttons" showLabel value={st.buttons} onChange={(v) => set({ buttons: v })}
          options={[{ value: "smooth", label: "Smooth" }, { value: "pixel", label: "Full pixel" }]} />
        <Segmented label="Icons" showLabel value={st.icons} onChange={(v) => set({ icons: v })}
          options={[{ value: "tiles", label: "Your sprites" }, { value: "lines", label: "Line icons" }]} />
        <p className="sp-p house-muted house-text-sm">Built from the same Appearance menu as Edit page, so anything chosen here can be changed there later. Your pictures and {"alter"} colours are never touched.</p>
      </div>
    </Panel>
  );
}

function Words({ st, set, t }) {
  return (
    <Panel title="Your words">
      <div className="sp-stack">
        <Segmented label="Start from" showLabel value={st.wordsPreset} onChange={(v) => set({ wordsPreset: v, ...(v === "plain" ? { wAlter: "part", wSystem: "us", wFront: "here" } : v === "default" ? { wAlter: t.alter, wSystem: t.system, wFront: t.front } : {}) })}
          options={[{ value: "default", label: "As now" }, { value: "plain", label: "Plain words" }, { value: "own", label: "My own" }]} />
        <TextField label="One of you is called" value={st.wAlter} onChange={(v) => set({ wAlter: v, wordsPreset: "own" })} />
        <TextField label="All of you together are" value={st.wSystem} onChange={(v) => set({ wSystem: v, wordsPreset: "own" })} />
        <TextField label="Being in charge right now is" value={st.wFront} onChange={(v) => set({ wFront: v, wordsPreset: "own" })} />
      </div>
    </Panel>
  );
}

// One line each; "?" at the start (or no name) means "Not sure yet".
export function parseWho(text) {
  return String(text || "").split(/\r?\n|,/).map((s) => s.trim()).filter(Boolean).map((s) => {
    const unsure = s.startsWith("?");
    const name = s.replace(/^\?\s*/, "");
    return { name, unsure: unsure || !/[\p{L}\p{N}]/u.test(name) };
  });
}

function Who({ st, set, words }) {
  const list = parseWho(st.who);
  return (
    <Panel title="Who's here">
      <div className="sp-stack">
        <label className="hk-label" htmlFor="sp-who">Names, one per line (or paste a list)</label>
        <div className="hk-authored">
          <textarea id="sp-who" className="hk-textarea" rows={6} value={st.who} onChange={(e) => set({ who: e.target.value })}
            placeholder={"River\nAsh\n? the quiet one"} />
        </div>
        <p className="hk-hint">Start a line with ? when you're not sure yet. A colour or emoji alone is fine too.</p>
        <p className="sp-p house-text-sm house-muted">{list.filter((x) => !x.unsure).length} new {words.wAlter}{list.filter((x) => !x.unsure).length === 1 ? "" : "s"}, {list.filter((x) => x.unsure).length} not sure yet.</p>
      </div>
    </Panel>
  );
}

const esc = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// A tiny reading of what the practice line would do with the person's own
// symbols (draft only; the real chapter runs prepareAuthoredText and saves a
// real check-in).
export function readPractice(text, { sign = "~", replace = "-", add = "+" } = {}) {
  const s = String(text || "");
  const out = [];
  for (const m of s.matchAll(new RegExp(`${esc(sign)}feel(?:ing)?\\s+([\\p{L}-]+)`, "giu"))) out.push({ kind: "feeling", value: m[1] });
  for (const m of s.matchAll(new RegExp(`(?:^|\\s)${esc(replace)}([\\p{L}\\p{N}_]+)`, "gu"))) out.push({ kind: "signpost", value: m[1] });
  for (const m of s.matchAll(new RegExp(`(?:^|\\s)${esc(add)}([\\p{L}\\p{N}_]+)`, "gu"))) out.push({ kind: "cosign", value: m[1] });
  for (const m of s.matchAll(/(?:^|\s)@([\p{L}\p{N}_]+)/gu)) out.push({ kind: "mention", value: m[1] });
  return out;
}

// Why a symbol can't be used, or null when it can (the same rules as
// Settings → Terminology → Commands: one character, not a letter, digit or
// space, not a reserved symbol, and the three symbols all different).
export function symbolProblem(ch, others) {
  if (!ch) return "Pick one symbol";
  if (others.includes(ch)) return "Each job needs its own symbol";
  if (ch.length !== 1 || /[\w\s]/.test(ch)) return "One symbol, not a letter, number or space";
  if (!isValidCommandSign(ch, { signpostAdd: "", signpostReplace: "" })) return `${ch} already means something else`;
  return null;
}

export function practiceSigns(st) {
  const ok = (ch, others, fb) => (symbolProblem(ch, others) ? fb : ch);
  return {
    sign: ok(st.sign, [st.replace, st.add], "~"),
    replace: ok(st.replace, [st.sign, st.add], "-"),
    add: ok(st.add, [st.sign, st.replace], "+"),
  };
}

function Talk({ st, set, words }) {
  const signs = practiceSigns(st);
  const read = readPractice(st.talk, signs);
  return (
    <>
      <Panel title="Your symbols">
        <div className="sp-stack">
          <TextField label="Run a command" hint={`${signs.sign}feeling calm logs a feeling`} value={st.sign} maxLength={1}
            error={symbolProblem(st.sign, [st.replace, st.add]) || undefined} onChange={(v) => set({ sign: v.trim() })} />
          <TextField label="Sign who wrote it" hint={`${signs.replace}River means River wrote this`} value={st.replace} maxLength={1}
            error={symbolProblem(st.replace, [st.sign, st.add]) || undefined} onChange={(v) => set({ replace: v.trim() })} />
          <TextField label="Add a co-writer" hint={`${signs.add}Ash adds Ash as well`} value={st.add} maxLength={1}
            error={symbolProblem(st.add, [st.sign, st.replace]) || undefined} onChange={(v) => set({ add: v.trim() })} />
          <p className="sp-p house-text-sm house-muted">Your own command words (for example "mood" for feeling) can be added later in Settings, Terminology, Commands.</p>
        </div>
      </Panel>
      <Panel title="Try it">
        <div className="sp-stack">
          <AuthoredField label="Practice line" value={st.talk} onChange={(v) => set({ talk: v })} rows={3} toolbar={false}
            placeholder={`${signs.sign}feeling calm ${signs.replace}River`} />
          <ul className="sp-read" aria-live="polite">
            {read.length === 0 ? <li className="house-muted">Type {signs.sign}feeling calm to see what happens.</li> : null}
            {read.map((r, i) => (
              <li key={i}>
                {r.kind === "feeling" ? <>Logs the feeling <b>{r.value}</b></> : null}
                {r.kind === "signpost" ? <>Signed by <b>{r.value}</b></> : null}
                {r.kind === "cosign" ? <>Also written by <b>{r.value}</b></> : null}
                {r.kind === "mention" ? <>Lets <b>{r.value}</b> know</> : null}
              </li>
            ))}
          </ul>
          <Button rank="secondary" disabledReason={NOT_SAVED}>Save my first feeling</Button>
          <p className="sp-p house-text-sm house-muted">Everyone in {words.wFront} gets the credit unless you sign it.</p>
        </div>
      </Panel>
    </>
  );
}

// Fronting levels: start from the new-system set, rename, add, remove, and
// say which ones count as being in front.
function Levels({ st, set, t }) {
  const levels = st.levels;
  const put = (i, patch) => set({ levels: levels.map((l, j) => (j === i ? { ...l, ...patch } : l)) });
  return (
    <Panel title={`${t.Fronting} levels`}>
      <div className="sp-stack">
        <Segmented label="Start from" showLabel value={st.levelsPreset}
          onChange={(v) => set({ levelsPreset: v, levels: (v === "two" ? DEFAULT_FRONT_LEVELS : NEW_SYSTEM_FRONT_LEVELS).map((l) => ({ ...l, label: applyTerms(l.label, t) })) })}
          options={[{ value: "three", label: "Three levels" }, { value: "two", label: `${t.Front} and co-${t.front}` }]} />
        {levels.map((l, i) => (
          <div key={l.id} className="sp-level">
            <TextField label={`Level ${i + 1}`} value={l.label} maxLength={40} onChange={(v) => put(i, { label: v })} />
            <Switch label={`Counts as ${t.fronting}`} checked={l.counts_as_front} onChange={(v) => put(i, { counts_as_front: v })} />
            <Button rank="quiet" onClick={() => set({ levels: levels.filter((_, j) => j !== i) })}
              disabledReason={levels.length <= 1 ? "Keep at least one level" : undefined}>Remove {l.label || "this level"}</Button>
          </div>
        ))}
        <Button rank="secondary" onClick={() => set({ levels: [...levels, { id: newFrontLevelId(), label: "", counts_as_front: false }] })}>Add a level</Button>
      </div>
    </Panel>
  );
}

// The walk: a little drawing of the frame with one stop lit and Penumblob's
// speech panel beside it, the way every tour stop will look.
const STOPS = [
  { id: "file", label: "Logo (File) menu", where: "head-left", line: "Every page, search everything and quick jump live here." },
  { id: "tools", label: "Tool row", where: "tools", line: "The things you do most on this page." },
  { id: "rail", label: "Side bar", where: "rail", line: "Your places: Home, Alters, Timeline, Write, Support." },
  { id: "tabs", label: "Page tabs", where: "tabs", line: "Pages you have open, like a drawing app's files." },
  { id: "dock", label: "Info and Help", where: "dock", line: "What you picked, and how this page works." },
  { id: "edit", label: "Edit page", where: "edit", line: "Move and restyle anything on the page." },
  { id: "status", label: "Status bar", where: "status", line: "Saved, the next reminder, who's signing." },
  { id: "support", label: "Support", where: "support", line: "One tap away, everywhere." },
];

function Walk({ st, set }) {
  const i = st.stop;
  const stop = STOPS[i];
  return (
    <>
      <Panel title="A walk through the house">
        <div className="sp-stack">
          <div className="sp-mini" data-lit={stop.where} aria-hidden="true">
            <span className="sp-mini-head" data-p="head-left" />
            <span className="sp-mini-tools" data-p="tools" />
            <span className="sp-mini-tabs" data-p="tabs" />
            <span className="sp-mini-rail" data-p="rail" />
            <span className="sp-mini-page" />
            <span className="sp-mini-dock" data-p="dock" />
            <span className="sp-mini-status"><span data-p="edit" /><span data-p="status" /><span data-p="support" /></span>
          </div>
          <GuideStage side cue={stop.id} title={`${stop.label} · ${i + 1} of ${STOPS.length}`} line={stop.line}
            sub="Draft words. On the real walk this panel sits next to the real thing, outlined.">
            <div className="sp-tools">
              <Button rank="secondary" onClick={() => set({ stop: Math.max(0, i - 1) })} disabledReason={i === 0 ? "This is the first stop" : undefined}>Back</Button>
              <Button rank="primary" onClick={() => set({ stop: (i + 1) % STOPS.length })}>{i === STOPS.length - 1 ? "Start again" : "Next stop"}</Button>
            </div>
          </GuideStage>
        </div>
      </Panel>
      <p className="sp-p house-text-sm house-muted">After the frame, each room offers its own short walk from its Help tab.</p>
    </>
  );
}

// ── Previews (right column on wide screens, under the chapter on phones) ──
function Preview({ id, st, words }) {
  if (id === "read") {
    const family = st.font === "pixel" ? PIXEL_BODY_FONT : st.font === "easy" ? EASY_FONT : PLAIN_FONT;
    const head = st.font === "pixel" ? PIXEL_LABEL_FONT : family;
    return (
      <Panel title="Preview">
        <div className="sp-sample" style={{ fontFamily: family, fontSize: `${st.size}%` }} data-contrast={st.contrast || undefined}>
          <p style={{ fontFamily: head, fontSize: "1.3em", margin: 0 }}>Slow morning</p>
          <p style={{ margin: 0 }}>Tea helped. Walk at 3, then lunch.</p>
        </div>
      </Panel>
    );
  }
  if (id === "look") {
    return (
      <Panel title="Preview">
        <div className="sp-swatches" data-colours={st.colours}>
          {(st.colours === "night" ? ["#092236", "#0E2E48", "#13385A", "#295683", "#4A7CB2"] : ["#EFE9C8", "#E2D9AE", "#C9BE8C", "#5B9CE4", "#13385A"]).map((c) => (
            <span key={c} style={{ background: c }} title={c} />
          ))}
        </div>
        <div className="sp-row sp-pad">
          <Button rank="primary">Save</Button>
          <Button rank="secondary">Cancel</Button>
        </div>
      </Panel>
    );
  }
  if (id === "words") {
    return (
      <Panel title="Preview">
        <div className="sp-sample">
          <p style={{ margin: 0 }}><b>River</b> is {words.wFront === "front" ? "fronting" : `in ${words.wFront}`} since 9:12.</p>
          <p style={{ margin: 0 }}>{(words.wSystem || "").replace(/^./, (c) => c.toUpperCase())} has 4 {words.wAlter}s.</p>
          <p style={{ margin: 0 }} className="house-muted">Add {words.wAlter}</p>
        </div>
      </Panel>
    );
  }
  if (id === "levels") {
    return (
      <Panel title="Preview">
        <ul className="sp-who">
          {st.levels.map((l) => (
            <li key={l.id}><span className="sp-dot" data-unsure={!l.counts_as_front || undefined} /><b>River</b>&nbsp;· {l.label || "(no name yet)"}</li>
          ))}
        </ul>
        <p className="sp-p sp-pad house-text-sm house-muted">Filled squares count as {words.wFront}; outlined ones are close by but not in it.</p>
      </Panel>
    );
  }
  if (id === "who") {
    const list = parseWho(st.who);
    return (
      <Panel title="Preview">
        {list.length === 0 ? <p className="sp-p sp-pad house-muted">Your list shows here.</p> : (
          <ul className="sp-who">
            {list.map((x, i) => (
              <li key={i}><span className="sp-dot" data-unsure={x.unsure || undefined} />{x.name || "(no name)"}{x.unsure ? <span className="house-muted"> · not sure yet</span> : null}</li>
            ))}
          </ul>
        )}
      </Panel>
    );
  }
  return null;
}

function usePhone() {
  const q = "(max-width: 899px)";
  const [phone, setPhone] = useState(() => { try { return window.matchMedia(q).matches; } catch { return false; } });
  useEffect(() => {
    let m;
    try { m = window.matchMedia(q); } catch { return undefined; }
    const on = () => setPhone(m.matches);
    m.addEventListener?.("change", on);
    return () => m.removeEventListener?.("change", on);
  }, []);
  return phone;
}

export default function SetupPreview() {
  const t = useTerms();
  const navigate = useNavigate();
  const phone = usePhone();
  const [current, setCurrent] = useState("door");
  const [finished, setFinished] = useState(false);
  const [visited, setVisited] = useState(() => new Set());
  const [st, setSt] = useState(() => ({
    backup: "auto", lock: false, understood: false, font: "pixel", size: 100, still: false, contrast: false,
    colours: "night", buttons: "smooth", icons: "tiles", wordsPreset: "default",
    wAlter: t.alter, wSystem: t.system, wFront: t.front, who: "", talk: "", stop: 0,
    sign: "~", replace: "-", add: "+", levelsPreset: "three",
    levels: NEW_SYSTEM_FRONT_LEVELS.map((l) => ({ ...l, label: applyTerms(l.label, t) })),
  }));
  const set = (patch) => setSt((s) => ({ ...s, ...patch }));
  const words = { wAlter: st.wAlter || t.alter, wSystem: st.wSystem || t.system, wFront: st.wFront || t.front };

  const idx = CHAPTERS.findIndex((c) => c.id === current);
  const required = CHAPTERS.findIndex((c) => c.id === "notice");
  // Done because of something real (a choice made, a box ticked, a name
  // typed), never because Next was pressed; the chapters that only show
  // things count once they've been seen and left.
  const isDone = (id) => {
    if (id === "notice") return st.understood;
    if (id === "who") return parseWho(st.who).length > 0;
    if (id === "talk") return readPractice(st.talk, practiceSigns(st)).some((r) => r.kind === "feeling");
    return visited.has(id) && id !== current;
  };
  const steps = CHAPTERS.map((c) => ({ id: c.id, label: c.termLabel ? c.termLabel(t) : c.label, done: isDone(c.id) }));

  const go = (id) => {
    setVisited((v) => new Set(v).add(current));
    setCurrent(id);
    setFinished(false);
  };
  const nextReason = current === "notice" && !st.understood ? "Tick \"I understand\" first" : undefined;
  const chapter = CHAPTERS[idx];

  const body = {
    door: <Doorway go={go} />,
    safe: <KeepSafe st={st} set={set} />,
    notice: <Notice st={st} set={set} />,
    read: <Readable st={st} set={set} />,
    look: <Look st={st} set={set} />,
    words: <Words st={st} set={set} t={t} />,
    levels: <Levels st={st} set={set} t={t} />,
    who: <Who st={st} set={set} words={words} />,
    talk: <Talk st={st} set={set} words={words} />,
    walk: <Walk st={st} set={set} />,
  }[current];
  const hasPreview = ["read", "look", "words", "levels", "who"].includes(current);

  return (
    <HouseRoot className="sp-root" data-still={st.still || undefined}>
      <header className="sp-head">
        <SpriteWave />
        <h1 className="sp-head-title house-label">Setup</h1>
        <IconButton icon={X} label="Close setup" className="sp-head-close"
          onClick={() => { showToast({ message: "Closed. Setup picks up where you left off." }); navigate("/"); }} />
      </header>
      <p className="sp-draft house-text-sm"><ShieldCheck aria-hidden="true" className="sp-draft-icon" /> Draft to try: nothing is saved, and Penumblob's words are placeholders for yours.</p>
      <div className="sp-body">
        {finished ? (
          <div className="sp-finished">
            <GuideStage cue="done" line={SLOT} sub={LINE_FOR.done} phone={phone} />
            <Panel title="All set">
              <div className="sp-stack">
                <p className="sp-p">Opens the new Home. Anything skipped waits on the setup card and in Settings, Setup.</p>
                <Button rank="primary" onClick={() => go("door")}>Try it again from the start</Button>
              </div>
            </Panel>
          </div>
        ) : (
          <GuideShell
            label="Setup"
            idPrefix="sp-steps"
            phone={phone}
            steps={steps}
            value={current}
            onChange={go}
            cue={current}
            line={SLOT}
            sub={`${LINE_FOR[current]}${chapter.needed && !isDone(current) ? " (This one is needed before the app opens.)" : ""}`}
            nextReason={nextReason}
            onLeave={idx > required ? () => { setVisited((v) => new Set(v).add(current)); setFinished(true); } : undefined}
            leaveLabel="Skip the rest"
            onFinish={() => { setVisited((v) => new Set(v).add(current)); setFinished(true); }}
            finishLabel="Finish setup"
          >
            <div className={hasPreview ? "sp-split" : undefined}>
              <div className="sp-col">{body}</div>
              {hasPreview ? <div className="sp-col"><Preview id={current} st={st} words={words} /></div> : null}
            </div>
          </GuideShell>
        )}
      </div>
      <ToastHost />
    </HouseRoot>
  );
}
