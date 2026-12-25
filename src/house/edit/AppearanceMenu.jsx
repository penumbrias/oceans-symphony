// The Appearance tab: HOW an element looks (owner, 2026-12-25: "this is the
// menu that should be the exact same for every element edit menu. If a
// function wouldn't be utilized in an element, the relevant section should
// be greyed out/italicized"). One list of sections and rows, the same for a
// bar, the buttons, a page panel and a widget. Nothing here knows which one
// it is editing; it asks the element (`a`, see elementAdapters.js):
//
//   a.get(key)       its own value, or undefined
//   a.set(patch, key) change it (empty clears); `key` joins a slider sweep
//                    into one undo step
//   a.can(key)       true, or the reason this does nothing here
//   a.fix(key)       { label, run } when one step would make it work here
//   a.range(key)     [min, max, what it is when unset, step, unit]
//   a.colour(key)    the colour it shows while unset, if known
//
// A row that can't do anything here stays in its place, in grey italics.

import React, { useMemo, useState } from "react";
import { Circle, Dot, Plus, RotateCw, Trash2, X } from "lucide-react";
import { useFontOptions } from "@/lib/useFontOptions";
import { useResolvedAvatarUrl } from "@/hooks/useResolvedAvatarUrl";
import AssetPickerModal from "@/components/shared/AssetPickerModal";
import { HousePopups } from "@/house/kit/KitLayer";
import { Button, IconButton } from "@/house/kit/Button";
import { Checkbox, Segmented, SliderRow, Switch } from "@/house/kit/Choices";
import { TextField } from "@/house/kit/Field";
import { ColourField, NestedPicker } from "@/house/kit/Pickers";
import { FoldList, FoldSection } from "@/house/kit/FoldList";
import { isSet, LINE_KINDS, LOOK_PARTS, MAX_PICTURES, partKeys, partsIn, PICTURE_SPOTS, picturesOf, presetPatch, SHADOW_KINDS } from "@/lib/elementLook";
import { FONT_STYLE_OPTIONS } from "@/lib/widgetLook";

const SIDES = ["Top", "Right", "Bottom", "Left"];
const LINE_WORDS = { none: "None", solid: "Line", dashed: "Dashes", dotted: "Dots", double: "Double" };
const SHADOW_WORDS = { none: "None", hard: "Hard", soft: "Soft", glow: "Glow", inset: "Inside" };
const FIT_OPTIONS = [["cover", "Fill"], ["contain", "Fit"], ["stretch", "Stretch"], ["repeat", "Tile"], ["custom", "My size"]].map(([value, label]) => ({ value, label }));
const SPOT_WORDS = { center: "Middle", "left top": "Top left", "center top": "Top", "right top": "Top right", "left center": "Left", "right center": "Right", "left bottom": "Bottom left", "center bottom": "Bottom", "right bottom": "Bottom right" };
const UNITS = [["px", "px"], ["%", "%"], ["rem", "text"], ["vw", "screen"]].map(([value, label]) => ({ value, label }));
const UNIT_MAX = { px: 1200, "%": 100, rem: 80, vw: 100, vh: 100 };

// ── Rows ─────────────────────────────────────────────────────────────
// Tapping a greyed row says why. Where one step would make it work here
// (`fix`, from a.fix(key)), the reason and that step show straight away.
export function OffRow({ label, why, fix }) {
  if (fix) {
    return (
      <div className="em-fix">
        <p className="em-off">{label}</p>
        <p className="em-why">{why}</p>
        <Button onClick={fix.run}>{fix.label}</Button>
      </div>
    );
  }
  return <details className="em-offrow"><summary className="em-off">{label}</summary><p className="em-why">{why}</p></details>;
}
/** `keys`: draw the row if any of them does something here, else its greyed name. */
function Live({ a, keys, label, children }) {
  const cans = keys.map((k) => a.can(k));
  if (cans.some((c) => c === true)) return children;
  return <OffRow label={label} why={cans.find((c) => typeof c === "string") || "Does nothing here"} fix={keys.map((k) => a.fix?.(k)).find(Boolean)} />;
}
export function Num({ a, k, label, unit }) {
  const [min, max, house, step = 1, u = "px"] = a.range(k);
  return (
    <Live a={a} keys={[k]} label={label}>
      <SliderRow nudge plainInherited label={label} value={a.get(k)} fallback={house} min={min} max={max} step={step} unit={unit ?? u}
        onChange={(v) => a.set({ [k]: v }, k)} onClear={() => a.set({ [k]: "" })} />
    </Live>
  );
}
function Colour({ a, k, label, opacity }) {
  const v = a.get(k);
  return (
    <Live a={a} keys={[k]} label={label}>
      <ColourField label={label} value={v || a.colour(k) || null} onChange={(c) => a.set({ [k]: c }, k)} onClear={v ? () => a.set({ [k]: "", ...(opacity ? { [opacity]: "" } : {}) }) : undefined} hint={v ? undefined : a.colourFrom?.(k) || "From your theme"} />
      {opacity && v && a.can(opacity) === true ? <Num a={a} k={opacity} label={`${label}: how solid`} /> : null}
    </Live>
  );
}
export function Pick({ a, k, label, options, house }) {
  return (
    <Live a={a} keys={[k]} label={label}>
      <div className="em-row"><span className="hk-label" aria-hidden="true">{label}</span>
        <Segmented label={label} value={a.get(k) ?? house} onChange={(v) => a.set({ [k]: v === house ? "" : v })} options={options} /></div>
    </Live>
  );
}
/** One number for every side; switched off, one for each ("equilateral"). */
function Sides({ a, all, keys, names, label, each = "Same on every side" }) {
  const own = keys.some((k) => isSet(a.get(k)));
  const [open, setOpen] = useState(false);
  const split = own || open;
  const canEach = keys.some((k) => a.can(k) === true);
  return (
    <Live a={a} keys={[all, ...keys]} label={label}>
      {all ? <Num a={a} k={all} label={label} /> : <p className="em-sub">{label}</p>}
      {canEach ? (
        <Switch label={each} checked={!split} onChange={(same) => { setOpen(!same); if (same && own) a.set(Object.fromEntries(keys.map((k) => [k, ""]))); }} />
      ) : <OffRow label={each} why={a.can(keys[0])} />}
      {split && canEach ? <div className="em-in">{keys.map((k, i) => <Num key={k} a={{ ...a, range: (x) => { const r = a.range(x); return [r[0], r[1], a.get(all) ?? a.range(all || x)[2], r[3], r[4]]; } }} k={k} label={names[i]} />)}</div> : null}
    </Live>
  );
}
/** A length with its unit: 320 px, 80 %, half the screen. Unset is "no limit". */
function Length({ a, k, label }) {
  const v = a.get(k);
  const [, n, u] = /^([\d.]+)(px|%|rem|vw|vh)$/.exec(v || "") || [];
  const across = k.endsWith("W");
  const unit = u || "px", screen = across ? "vw" : "vh";
  const units = UNITS.map((o) => (o.value === "vw" ? { ...o, value: screen } : o));
  return (
    <Live a={a} keys={[k]} label={label}>
      <SliderRow nudge plainInherited label={label} hint={v ? undefined : "No limit"} value={n ? Number(n) : undefined} fallback={unit === "px" ? 0 : 0} min={0} max={UNIT_MAX[unit]} step={unit === "px" ? 4 : 1} unit={unit}
        onChange={(x) => a.set({ [k]: x ? `${x}${unit}` : "" }, k)} onClear={() => a.set({ [k]: "" })} />
      {v ? <div className="em-row em-units"><Segmented label={`${label}: measured in`} value={unit} options={units} onChange={(next) => a.set({ [k]: `${Math.min(UNIT_MAX[next], next === "px" ? 320 : next === "rem" ? 20 : 80)}${next}` })} /></div> : null}
    </Live>
  );
}
// Size, in % of the usual size or in real pixels.
function TextSize({ a, pct, px, label }) {
  const inPx = isSet(a.get(px));
  const [, , usual] = a.range(px);
  return (
    <Live a={a} keys={[pct, px]} label={label}>
      <Num a={a} k={inPx ? px : pct} label={label} />
      {a.can(px) === true && a.can(pct) === true ? (
        <div className="em-row em-units"><Segmented label={`${label}: measured in`} value={inPx ? "px" : "%"} options={[{ value: "%", label: "%" }, { value: "px", label: "px" }]}
          onChange={(u) => { if (u === "px" && !inPx) a.set({ [px]: Math.round((usual * (a.get(pct) ?? 100)) / 100), [pct]: "" }); if (u === "%" && inPx) a.set({ [pct]: Math.round((a.get(px) / usual) * 100), [px]: "" }); }} /></div>
      ) : null}
    </Live>
  );
}
function Styles({ a, k, label }) {
  const on = Array.isArray(a.get(k)) ? a.get(k) : [];
  const flip = (id) => {
    const next = on.includes(id) ? on.filter((x) => x !== id) : [...on.filter((x) => !(id === "bold" && x === "light") && !(id === "light" && x === "bold")), id];
    a.set({ [k]: next });
  };
  return (
    <Live a={a} keys={[k]} label={label}>
      <div className="em-row" role="group" aria-label={label}>
        <span className="hk-label" aria-hidden="true">{label}</span>
        <span className="em-styles">
          {FONT_STYLE_OPTIONS.map((o) => <Button key={o.id} rank={on.includes(o.id) ? "primary" : "secondary"} aria-pressed={on.includes(o.id)} onClick={() => flip(o.id)}><span data-em-style={o.id}>{o.label}</span></Button>)}
        </span>
      </div>
    </Live>
  );
}
function Gradient({ a, from, to, angle, label = "Gradient", opacity = [] }) {
  const on = isSet(a.get(from)) && isSet(a.get(to)) && a.get(from) !== "none";
  return (
    <Live a={a} keys={[from]} label={label}>
      <Switch label={label} checked={on} onChange={(v) => a.set(v ? { [from]: a.colour(from) || "#4A7CB2", [to]: "#9BD1F0" } : { [from]: "", [to]: "", [angle]: "", ...Object.fromEntries(opacity.map((k) => [k, ""])) })} />
      {on ? (
        <div className="em-in">
          <Colour a={a} k={from} label="From" opacity={opacity[0]} />
          <Colour a={a} k={to} label="To" opacity={opacity[1]} />
          <Num a={a} k={angle} label="Direction" />
          <Button icon={RotateCw} onClick={() => a.set({ [angle]: ((a.get(angle) ?? a.range(angle)[2]) + 45) % 360 })}>Turn it</Button>
        </div>
      ) : null}
    </Live>
  );
}
function Font({ a, k, inherit }) {
  const options = useFontOptions({ inheritLabel: inherit });
  return (
    <Live a={a} keys={[k]} label="Font">
      <NestedPicker label="Font" value={a.get(k) || ""} onChange={(v) => a.set({ [k]: v || "" })} options={options} searchPlaceholder="Search fonts…" />
    </Live>
  );
}

// ── Pictures ─────────────────────────────────────────────────────────
function Thumb({ url, turn }) {
  const src = useResolvedAvatarUrl(url);
  return <span className="em-thumb">{src ? <img src={src} alt="" style={{ transform: `rotate(${turn || 0}deg)` }} /> : null}</span>;
}
function Pictures({ a }) {
  const [picking, setPicking] = useState(false);
  const pics = picturesOf({ bgImage: a.get("bgImage"), bgImages: a.get("bgImages") });
  const save = (list) => a.set({ bgImage: list[0] || "", bgImages: list.slice(1), ...(list.length ? {} : { bgSize: "", bgPos: "", bgScale: "", bgRotate: "", bgTime: "" }) });
  const turn = a.get("bgRotate") || 0;
  const several = a.can("bgImages") === true;
  return (
    <Live a={a} keys={["bgImage"]} label="Pictures">
      <div className="em-row"><span className="hk-label">{several ? "Pictures" : "Picture"}</span>
        <span className="em-pics">
          {pics.map((u, i) => (
            <span key={`${u}-${i}`} className="em-pic">
              <Thumb url={u} turn={turn} />
              <IconButton icon={X} label={`Take away picture ${i + 1}`} onClick={() => save(pics.filter((_, j) => j !== i))} />
            </span>
          ))}
          {pics.length < (several ? MAX_PICTURES : 1) ? <IconButton icon={Plus} rank="secondary" label={pics.length ? "Add another picture" : "Choose a picture"} onClick={() => setPicking(true)} /> : null}
          {pics.length ? <IconButton icon={RotateCw} rank="secondary" label="Turn the picture" onClick={() => a.set({ bgRotate: (turn + 90) % 360 || "" })} /> : null}
        </span>
      </div>
      {pics.length ? (
        <div className="em-in">
          <Pick a={a} k="bgSize" label="Shown" options={FIT_OPTIONS} house="cover" />
          {["repeat", "custom"].includes(a.get("bgSize")) ? <Num a={a} k="bgScale" label="Picture size" /> : null}
          <div className="em-row" role="group" aria-label="Where it sits"><span className="hk-label" aria-hidden="true">Sits at</span>
            <span className="em-spots">{PICTURE_SPOTS.map((s) => (
              <IconButton key={s} className="em-spot" icon={(a.get("bgPos") || "center") === s ? Circle : Dot} label={SPOT_WORDS[s]} aria-pressed={(a.get("bgPos") || "center") === s} onClick={() => a.set({ bgPos: s === "center" ? "" : s })} />
            ))}</span></div>
          {pics.length > 1 ? <Num a={a} k="bgTime" label="Each one stays" /> : null}
        </div>
      ) : null}
      <HousePopups><AssetPickerModal open={picking} kind="image" onClose={() => setPicking(false)} onSelect={(url) => { setPicking(false); if (url) save([...pics, url]); }} /></HousePopups>
    </Live>
  );
}

// ── Presets ──────────────────────────────────────────────────────────
function PartTicks({ label, value, onChange, only }) {
  return (
    <div className="em-ticks" role="group" aria-label={label}>
      <span className="em-sub">{label}</span>
      {LOOK_PARTS.filter((p) => !only || only.includes(p.id)).map((p) => (
        <Checkbox key={p.id} label={p.label} checked={value.includes(p.id)} onChange={(on) => onChange(on ? [...value, p.id] : value.filter((x) => x !== p.id))} />
      ))}
    </div>
  );
}
function Presets({ a, presets, extra }) {
  const [parts, setParts] = useState(LOOK_PARTS.map((p) => p.id));
  const [carry, setCarry] = useState(LOOK_PARTS.map((p) => p.id));
  const [name, setName] = useState("");
  const [gone, setGone] = useState(null);
  const lay = (look) => {
    const patch = presetPatch(look, parts);
    // Only what this element can wear; the rest would sit there unseen.
    for (const k of Object.keys(patch)) if (a.lays?.(k) === false || (a.can(k) !== true && k !== "textSplit")) delete patch[k];
    a.set(patch);
  };
  const held = partsIn(Object.fromEntries(LOOK_PARTS.flatMap((p) => p.keys).map((k) => [k, a.get(k)])));
  const savable = carry.filter((p) => held.includes(p));
  return (
    <>
      <FoldSection title="Ready-made" defaultOpen>
        <div className="em-chips" role="group" aria-label="Ready-made looks">
          {a.shapes?.map((s) => <Button key={s.id} rank={s.on ? "primary" : "secondary"} aria-pressed={!!s.on} onClick={s.apply}>{s.label}</Button>)}
          {a.can("bgOpacity") === true ? presets.ready.map((s) => <Button key={s.id} title={s.description} onClick={() => lay(s.look)}>{s.label}</Button>) : null}
        </div>
      </FoldSection>
      <FoldSection title="Yours">
        {presets.mine.length ? presets.mine.map((s) => (
          <div key={s.id} className="em-mine">
            <Button onClick={() => lay(s.look)}>{s.label}</Button>
            <span className="hk-hint">{partsIn(s.look).map((p) => LOOK_PARTS.find((x) => x.id === p).label).join(", ") || "Nothing yet"}</span>
            {gone === s.id
              ? <><Button autoFocus onClick={() => setGone(null)}>Keep it</Button><Button rank="danger" onClick={() => { setGone(null); presets.remove(s.id); }}>Delete</Button></>
              : <IconButton icon={Trash2} label={`Delete the preset ${s.label}`} onClick={() => setGone(s.id)} />}
          </div>
        )) : <p className="fe-note">Nothing saved yet. Save this element&apos;s look below and you can use it on any other element.</p>}
      </FoldSection>
      <FoldSection title="Use only" mark={parts.length < LOOK_PARTS.length} onReset={() => setParts(LOOK_PARTS.map((p) => p.id))}>
        <PartTicks label="A preset changes" value={parts} onChange={setParts} />
      </FoldSection>
      <FoldSection title="Save this look">
        <TextField label="Name" value={name} onChange={setName} maxLength={40} placeholder="Name it" />
        <PartTicks label="It carries" value={carry} onChange={setCarry} only={held.length ? held : undefined} />
        <Button rank="primary" disabledReason={!held.length ? "Nothing here is changed yet" : !savable.length ? "Tick a part to save" : !name.trim() ? "Give it a name first" : undefined}
          onClick={() => { presets.save(name.trim(), a.lookFor(savable)); setName(""); }}>Save</Button>
      </FoldSection>
      {extra}
    </>
  );
}

// ── The menu ─────────────────────────────────────────────────────────
function Section({ a, title, keys, open, mark, children }) {
  const reasons = keys.map((k) => a.can(k));
  const off = !reasons.some((c) => c === true);
  const own = !off && (mark ?? keys.some((k) => k !== "textSplit" && isSet(a.get(k))));
  return (
    <FoldSection title={title} off={off} mark={own} defaultOpen={open} onReset={off ? undefined : () => a.set(Object.fromEntries(keys.map((k) => [k, ""])))}>
      {off ? <p className="fe-note">{reasons.find(Boolean)}.</p> : null}
      {children}
    </FoldSection>
  );
}
const HEAD = ["headerFont", "headerScale", "headerPx", "headerFontStyles", "headerColor", "headerOpacity", "headerGradFrom", "headerGradTo", "headerGradAngle"];
const SIZE_KEYS = ["thick", "side", "pixels", "size", "step", "controlScale"];
const ARRANGE_KEYS = ["layered", "zLayer", "boxRotate", "snap"];
export const ART_KEYS = ["waveKind", "wave", "waveEdge", "logoTop", "logoBottom"];

export default function AppearanceMenu({ a, presets, presetsExtra }) {
  const ownHead = HEAD.some((k) => isSet(a.get(k)));
  const [apart, setApart] = useState(false);
  const match = !(ownHead || a.get("textSplit") || apart);
  const body = useMemo(() => partKeys("text").filter((k) => !HEAD.includes(k) && k !== "textSplit"), []);
  const full = a.get("pixels") === "full";
  return (
    <FoldList label="Appearance">
      <FoldSection title="Presets"><Presets a={a} presets={presets} extra={presetsExtra} /></FoldSection>

      <Section a={a} title="Text" keys={partKeys("text")}>
        <Section a={a} title="Heading" keys={HEAD}>
          <Live a={a} keys={HEAD} label="Match body">
            <Switch label="Match body" checked={match} onChange={(on) => { setApart(!on); a.set(on ? { ...Object.fromEntries(HEAD.map((k) => [k, ""])), textSplit: "" } : { textSplit: true }); }} />
          </Live>
          {match && a.can("headerFont") === true ? null : (
            <>
              <Font a={a} k="headerFont" inherit="Same as body" />
              <TextSize a={a} pct="headerScale" px="headerPx" label="Text size" />
              <Styles a={a} k="headerFontStyles" label="Style" />
              <Colour a={a} k="headerColor" label="Colour" opacity="headerOpacity" />
              <Gradient a={a} from="headerGradFrom" to="headerGradTo" angle="headerGradAngle" />
            </>
          )}
        </Section>
        <Section a={a} title="Body" keys={body} open>
          <Font a={a} k="font" inherit="App font" />
          <TextSize a={a} pct="fontScale" px="fontPx" label="Text size" />
          <Styles a={a} k="fontStyles" label="Style" />
          <Colour a={a} k="textColor" label="Colour" opacity="textOpacity" />
          <Gradient a={a} from="textGradFrom" to="textGradTo" angle="textGradAngle" />
        </Section>
      </Section>

      <Section a={a} title="Background" keys={partKeys("background")}>
        <Colour a={a} k="bg" label="Background colour" opacity="bgOpacity" />
        <Gradient a={a} from="gradFrom" to="gradTo" angle="gradAngle" opacity={["gradFromOpacity", "gradToOpacity"]} />
        <Pictures a={a} />
        <Colour a={a} k="headerBg" label="Behind the title" />
        <Num a={a} k="blur" label="Frosted blur" />
      </Section>

      <Section a={a} title="Spacing" keys={partKeys("spacing")}>
        <Sides a={a} all="padding" keys={SIDES.map((s) => `pad${s}`)} names={SIDES} label="Inner spacing" />
        <Sides a={a} all="margin" keys={SIDES.map((s) => `margin${s}`)} names={SIDES} label="Around it" />
        <Num a={a} k="gapPx" label="Between items" />
        <Sides a={a} keys={SIDES.map((s) => `item${s}`)} all={null} names={SIDES} label="Around each item" each="None extra" />
        <Pick a={a} k="halign" label="Across" house="" options={[{ value: "", label: "Usual" }, { value: "left", label: "Left" }, { value: "center", label: "Middle" }, { value: "right", label: "Right" }]} />
        <Pick a={a} k="valign" label="Up and down" house="" options={[{ value: "", label: "Usual" }, { value: "top", label: "Top" }, { value: "center", label: "Middle" }, { value: "bottom", label: "Bottom" }]} />
      </Section>

      <Section a={a} title="Shape" keys={partKeys("shape")}>
        <Sides a={a} all="radius" keys={["radiusTL", "radiusTR", "radiusBR", "radiusBL"]} names={["Top left", "Top right", "Bottom right", "Bottom left"]} label="Corner rounding" each="Same on every corner" />
        <Length a={a} k="minW" label="Smallest width" />
        <Length a={a} k="maxW" label="Largest width" />
        <Length a={a} k="minH" label="Smallest height" />
        <Length a={a} k="maxH" label="Largest height" />
      </Section>

      <Section a={a} title="Outline" keys={partKeys("outline")}>
        <Sides a={a} all="outlineW" keys={SIDES.map((s) => `border${s}W`)} names={SIDES} label="Thickness" />
        <Pick a={a} k="borderStyle" label="Style" house="solid" options={[...LINE_KINDS, ...(a.lines || [])].map((s) => ({ value: s, label: LINE_WORDS[s] }))} />
        <Colour a={a} k="borderColor" label="Outline colour" opacity="borderOpacity" />
        <Num a={a} k="borderW" label="Lines inside" />
      </Section>

      <Section a={a} title="Shadow" keys={partKeys("shadow")}>
        <Pick a={a} k="shadow" label="Kind" house={isSet(a.get("shadowDepth")) || isSet(a.get("shadowColor")) ? "hard" : a.house?.shadow || "none"} options={SHADOW_KINDS.map((s) => ({ value: s, label: SHADOW_WORDS[s] }))} />
        <Num a={a} k="shadowDepth" label="Depth" />
        <Colour a={a} k="shadowColor" label="Shadow colour" />
      </Section>

      <Section a={a} title="Highlight" keys={["accent", "accentOpacity", "ink"]}>
        <Colour a={a} k="accent" label="Highlight" opacity="accentOpacity" />
        <Colour a={a} k="ink" label="Icon" />
      </Section>

      <Section a={a} title="Size and place" keys={SIZE_KEYS}>
        <Num a={a} k="thick" label={a.thickLabel || "Height"} />
        <Pick a={a} k="side" label="Place" house={a.sides?.[0]?.value} options={a.sides || []} />
        <Pick a={a} k="pixels" label="Drawing" house="fine" options={[{ value: "fine", label: "Smooth" }, { value: "full", label: "Full pixel" }]} />
        {full
          ? <Pick a={a} k="step" label="Button size" house="m" options={[{ value: "s", label: "Small" }, { value: "m", label: "Medium" }, { value: "l", label: "Large" }]} />
          : <Num a={a} k="size" label="Button size" />}
        <Num a={a} k="controlScale" label="Size of what's inside" />
      </Section>

      <Section a={a} title="Arrange" keys={ARRANGE_KEYS}>
        <Live a={a} keys={["layered"]} label="Overlap others"><Switch label="Overlap others" checked={a.get("layered") === true} onChange={(on) => a.set({ layered: on ? true : "" })} /></Live>
        <Live a={a} keys={["zLayer"]} label="Layer">
          <div className="em-row"><span className="hk-label">{`Layer ${a.layer ?? 0}`}</span>
            <span className="em-chips">{[["back", "To back"], ["backward", "Back"], ["forward", "Forward"], ["front", "To front"]].map(([id, l]) => <Button key={id} onClick={() => a.onLayer?.(id)}>{l}</Button>)}</span></div>
        </Live>
        <Num a={a} k="boxRotate" label="Turn" />
        <Pick a={a} k="snap" label="Snap to grid" house="" options={[{ value: "", label: "Like the page" }, { value: true, label: "On" }, { value: false, label: "Off" }]} />
      </Section>

      <Section a={a} title="Wave and logo" keys={ART_KEYS}>
        <Pick a={a} k="waveKind" label="Header wave" house={a.house?.waveKind} options={[{ value: "stepped", label: "Drawn" }, { value: "smooth", label: "Smooth" }, { value: "off", label: "Off" }]} />
        <Colour a={a} k="wave" label="Wave" />
        <Colour a={a} k="waveEdge" label="Wave's edge" />
        <Colour a={a} k="logoTop" label="Logo, top word" />
        <Colour a={a} k="logoBottom" label="Logo, bottom word" />
      </Section>

      <Section a={a} title="Your own CSS" keys={["css"]}>
        <Live a={a} keys={["css"]} label="CSS"><OwnCss a={a} /></Live>
      </Section>
    </FoldList>
  );
}
function OwnCss({ a }) {
  const saved = a.get("css") && a.get("css") !== "none" ? a.get("css") : "";
  const [text, setText] = useState(saved);
  React.useEffect(() => { setText(saved); }, [saved]);
  return (
    <div className="hk-field">
      <textarea className="hk-input em-css" rows={4} aria-label="Your own CSS for this element" value={text} spellCheck={false} placeholder={"letter-spacing: 0.04em;"}
        onChange={(e) => setText(e.target.value)} onBlur={() => { if (text !== saved) a.set({ css: text }); }} />
      <span className="hk-hint">Plain CSS lines, for this element only. Empty the box to remove it.</span>
    </div>
  );
}
