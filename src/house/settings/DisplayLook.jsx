// Display options in the house's Settings room, drawn as board 07's
// "Appearance: the look": the file tabs Look · Text · Shape · Bars · Colour ·
// Styles, the Look tab's rows (Look, Colours, fonts, Border / Bevel depth /
// Corner rounding, Icons, Header wave, Penumblob) and the footer Reset the
// look · Import a look · Share this look. The Preview column beside it is
// HouseSettings' LookPreview.
//
// Every control writes through a path that already exists (lookModel.js
// lists which): the settings writer (ui_look, ui_pixel, wave_color_custom),
// ThemeContext's custom colours, the accessibility font setters, the setup
// pack sheet for import and share. Text, Shape, Bars, Colour and Styles show
// the existing Display options tabs (UiEditSheet) in the house's row style;
// "Open the full options" opens the old sheet with everything, including
// the per-page and profile-default looks.

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Button } from "@/house/kit/Button";
import { FoldList, FoldSection } from "@/house/kit/FoldList";
import { Segmented, SliderRow } from "@/house/kit/Choices";
import { NestedPicker } from "@/house/kit/Pickers";
import { HousePopups } from "@/house/kit/KitLayer";
import { Sheet } from "@/house/kit/Sheet";
import { LoadingBlock } from "@/house/kit/States";
import { showToast } from "@/house/kit/Toast";
import { useHouse } from "@/house/tokens/HouseRoot";
import { announcePaintChanged } from "@/house/tokens/useHouseTokens";
import ColorPicker from "@/components/shared/ColorPicker";
import { useTheme } from "@/lib/ThemeContext";
import { useTerms } from "@/lib/useTerms";
import { useT } from "@/lib/i18n";
import { writeUiLook, writeHouseSwatch, writeFrameLook, writeWaveColour, writeLookReset, restoreLook } from "@/lib/houseLookWrites";
import { usePixelLook } from "@/lib/uiLook";
import { pickPrimarySystemSettings } from "@/lib/systemSettingsSingleton";
import { readPixelLook } from "@/lib/pixelLook";
import { houseLookFromRow } from "@/house/tokens/roles";
import { themeColours, readDevicePaint, HOUSE_DEFAULT_THEME, HOUSE_THEMES, houseThemeShowing } from "@/house/paint/translate";
import { withFrameLook } from "@/lib/frameLook";
import { WAVE_ART } from "@/lib/wavePalette";
import { useFontOptions } from "@/lib/useFontOptions";
import {
  getAccessibilitySettings, setAccessibilityFontFamily, setAccessibilityHeadingFont,
  A11Y_CHANGED_EVENT, APP_FONT_OPTIONS,
} from "@/lib/useAccessibility";
import { useBoardField } from "@/lib/boardWriter";
import { resolveUserStyles } from "@/lib/widgetLook";
import { FRAME_EDIT_EVENT } from "@/house/frame/useFrameEdit";
import {
  LOOK_SWATCHES, LOOK_SLIDERS, swatchTarget, swatchShown, swatchIsOwn, themeDraft,
  waveChoice, lookResetPatch, houseBodyOptions, houseHeadingOptions, isUnchosenBody,
  HOUSE_BODY_DEFAULT_ID, HOUSE_HEADING_DEFAULT_ID,
} from "@/house/settings/lookModel";

const UiEditSheet = React.lazy(() => import("@/components/v2/UiEditSheet"));
const SetupPackSheet = React.lazy(() => import("@/components/dashboard/SetupPackSheet"));

function useSettingsRow() {
  const { data: list = [] } = useQuery({ queryKey: ["systemSettings"], queryFn: () => base44.entities.SystemSettings.list() });
  return pickPrimarySystemSettings(list) || null;
}

// A settings write that waits for the picker to settle (a drag across the
// colour square would otherwise queue one write per step).
function useSettled(ms = 250) {
  const timer = useRef(null);
  const last = useRef(null);
  useEffect(() => () => { if (timer.current) { clearTimeout(timer.current); last.current?.(); } }, []);
  return (fn) => {
    last.current = fn;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { timer.current = null; const f = last.current; last.current = null; f?.(); }, ms);
  };
}

export default function DisplayLookPage({ onOpenSheet, phone = false }) {
  const tr = useT();
  // One folding list (owner's drawing, 2026-12-21) instead of a tab strip.
  // The old Display options sheet draws every section but Look, so one of
  // its sections is open at a time; Look can stay open beside it.
  const startBars = (() => { try { return !!sessionStorage.getItem("os_bars_focus"); } catch { return false; } })();
  const [lookOpen, setLookOpen] = useState(!startBars);
  const [tab, setTab] = useState(startBars ? "bars" : null);
  const goTo = (id) => {
    setTab(id);
    setTimeout(() => {
      const head = document.getElementById(`inspector-tab-${id}`);
      head?.scrollIntoView({ block: "start" });
      head?.focus({ preventScroll: true });
    }, 60);
  };
  const tabs = [
    { id: "text", label: tr("editSheet.tabText") },
    { id: "shape", label: tr("editSheet.tabShape") },
    { id: "bars", label: tr("editSheet.bars") },
    { id: "colour", label: tr("editSheet.tabColour") },
    { id: "styles", label: tr("editSheet.tabStyles") },
  ];
  return (
    <div className="hst-insp hst-lk" data-tour="settings-display-inspector" data-phone={phone || undefined}>
      <FoldList label="Display options">
        <FoldSection title="Look" headId="inspector-tab-look" open={lookOpen} onToggle={setLookOpen}><LookTab onTab={goTo} /></FoldSection>
        {tabs.map((t) => (
          <FoldSection key={t.id} title={t.label} headId={`inspector-tab-${t.id}`} open={tab === t.id} onToggle={(v) => setTab(v ? t.id : null)}>
            <Suspense fallback={<LoadingBlock label="Loading Display options" />}>
              <div className="hst-lk-old"><UiEditSheet tab={t.id} scopeless renderTabs={() => null} /></div>
            </Suspense>
          </FoldSection>
        ))}
      </FoldList>
      <div className="hst-insp-foot">
        <Button rank="quiet" onClick={onOpenSheet}>Open the full options</Button>
      </div>
    </div>
  );
}

// ── The Look tab (board 07) ────────────────────────────────────────────
function LookTab({ onTab }) {
  const terms = useTerms();
  const qc = useQueryClient();
  const house = useHouse();
  const paint = house?.paint;
  const roles = house?.roles || {};
  const row = useSettingsRow();
  const px = readPixelLook(row);
  const look = houseLookFromRow(row);
  const { customColors, updateCustomColorsFull, stashAndClearCustomColors, setSelectedTheme, setThemeMode, saveCustomPreset, clearCustomColors, userCustomPresets } = useTheme();
  const settle = useSettled();
  const [picking, setPicking] = useState(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [pack, setPack] = useState(null); // "import" | "export" | null

  const opts = { queryClient: qc };
  // ui_pixel keys go through the pixel look's own writer ("" clears a key).
  const writePixel = usePixelLook().write;

  // ── Colours ──
  const variant = paint?.tokens?.variant === "light" ? "light" : "dark";
  const setSwatch = (key, hex) => {
    const target = swatchTarget(key, px);
    if (!target) return;
    if (target.kind === "theme") {
      let device = {};
      try { device = readDevicePaint((k) => localStorage.getItem(k)); } catch { /* storage blocked */ }
      const base = themeColours(device, HOUSE_DEFAULT_THEME);
      const draft = themeDraft(customColors, base, variant, target.key, hex);
      updateCustomColorsFull(draft.light, draft.dark);
      announcePaintChanged();
    } else if (target.kind === "pixel") {
      settle(() => writePixel({ [target.key]: hex }));
    } else if (target.kind === "house") {
      settle(() => writeHouseSwatch(target.key, hex, opts));
    } else if (target.kind === "wave") {
      settle(() => writeWaveColour(hex, opts));
    }
  };
  const clearSwatch = (key) => setSwatch(key, "");

  const { data: alters = [] } = useQuery({ queryKey: ["alters"], queryFn: () => base44.entities.Alter.list() });
  const alterChips = alters.filter((a) => !a.is_archived && a.color).slice(0, 2).map((a) => a.color);

  // ── Fonts ──
  const fontOptions = useFontOptions({ includeInherit: false });
  const [a11y, setA11y] = useState(() => getAccessibilitySettings());
  useEffect(() => {
    const refresh = () => setA11y(getAccessibilitySettings());
    window.addEventListener(A11Y_CHANGED_EVENT, refresh);
    return () => window.removeEventListener(A11Y_CHANGED_EVENT, refresh);
  }, []);
  const bodyOptions = useMemo(() => houseBodyOptions(fontOptions, look), [fontOptions, look]);
  const headingOptions = useMemo(() => houseHeadingOptions(fontOptions, look), [fontOptions, look]);
  const bodyValue = isUnchosenBody(a11y.fontFamily) ? HOUSE_BODY_DEFAULT_ID : a11y.fontFamily;
  const headingValue = a11y.headingFont || HOUSE_HEADING_DEFAULT_ID;
  const pickBody = (id) => {
    setAccessibilityFontFamily(id === HOUSE_BODY_DEFAULT_ID ? APP_FONT_OPTIONS[0].value : id);
    setA11y(getAccessibilitySettings());
  };
  const pickHeading = (id) => { setAccessibilityHeadingFont(id || HOUSE_HEADING_DEFAULT_ID); setA11y(getAccessibilitySettings()); };

  // ── Reset ──
  const reset = async () => {
    setResetOpen(false);
    const { clear, undo } = lookResetPatch(row?.ui_pixel);
    const waveBefore = row?.wave_color_custom ?? null;
    const fontBefore = a11y.fontFamily;
    const headingBefore = a11y.headingFont || HOUSE_HEADING_DEFAULT_ID;
    const hadColours = !!(customColors && (customColors.light || customColors.dark));
    try {
      await writeLookReset(clear, opts);
      // The colours are kept as a preset ("Unsaved colours (auto-kept)"),
      // never thrown away.
      if (hadColours) stashAndClearCustomColors();
      setAccessibilityFontFamily(APP_FONT_OPTIONS[0].value);
      setAccessibilityHeadingFont(HOUSE_HEADING_DEFAULT_ID);
      setA11y(getAccessibilitySettings());
      announcePaintChanged();
      showToast({
        message: "The look is back to the house's own.",
        detail: hadColours ? "Your colours are kept under Styles as “Unsaved colours (auto-kept)”." : undefined,
        action: {
          label: "Undo",
          onClick: async () => {
            await restoreLook(undo, waveBefore, opts);
            if (hadColours) updateCustomColorsFull(customColors.light || {}, customColors.dark || {});
            if (fontBefore) setAccessibilityFontFamily(fontBefore);
            setAccessibilityHeadingFont(headingBefore);
            setA11y(getAccessibilitySettings());
            announcePaintChanged();
          },
        },
      });
    } catch (e) {
      showToast({ tone: "failed", message: e?.message || "Couldn't reset the look" });
    }
  };

  const homeField = useBoardField();
  const lookChoice = waveChoice(paint);
  // The header wave's colour is the top bar's own (Edit page → Top bar →
  // Wave), so this row edits that one. The "wave" square above is the
  // theme's wave colour, which the smooth wave uses until this is set.
  const frameLook = paint?.tokens?.frame || {};
  const ownWave = frameLook.head?.wave;
  const setHeaderWave = (hex) => settle(() => writeFrameLook(withFrameLook(frameLook, "head", "wave", hex), opts));

  // ── Theme: Resprite (cream, the house's own) or Night ──
  // A theme is paint only; the layout never changes with it. Picking one
  // while own colours are set first saves those colours as a named preset
  // of their own ("My colours", "My colours 2"…), so they are never lost
  // and a second switch can't overwrite the first one's copy.
  let deviceNow = {};
  try { deviceNow = readDevicePaint((k) => localStorage.getItem(k)); } catch { /* storage blocked */ }
  const themeShown = houseThemeShowing(deviceNow, HOUSE_DEFAULT_THEME) || "own";
  const pickTheme = (id) => {
    const t = HOUSE_THEMES.find((x) => x.id === id);
    if (!t || id === themeShown) return;
    if (customColors && (customColors.light || customColors.dark)) {
      let name = "My colours";
      for (let n = 2; userCustomPresets?.[name]; n++) name = `My colours ${n}`;
      saveCustomPreset(name, { light: { ...(customColors.light || {}) }, dark: { ...(customColors.dark || {}) } });
      clearCustomColors();
      showToast({ message: "Theme changed.", detail: `Your own colours are kept under Styles as “${name}”.` });
    }
    setSelectedTheme(t.id);
    setThemeMode(t.variant);
    announcePaintChanged();
  };
  const themeOptions = [
    ...HOUSE_THEMES.map((t) => ({ value: t.id, label: t.label })),
    ...(themeShown === "own" ? [{ value: "own", label: "Your own" }] : []),
  ];

  return (
    <div className="hst-lk-tab" data-tour="settings-look">
      <LookRow label="Look">
        <Segmented label="Look" value={look} onChange={(v) => { if (v !== look) writeUiLook(v, opts); }}
          options={[{ value: "pixel", label: "Pixel" }, { value: "smooth", label: "Smooth" }]} />
      </LookRow>

      <LookRow label="Theme">
        <Segmented label="Theme" value={themeShown} onChange={(v) => { if (v !== "own") pickTheme(v); }}
          options={themeOptions} />
      </LookRow>

      <LookRow label="Colours" top>
        <div className="hst-lk-colours">
          <div className="hst-lk-grid">
            {LOOK_SWATCHES.map((s) => {
              const shown = swatchShown(s.key, paint, roles) || "#888888";
              const own = swatchIsOwn(s.key, px, row);
              return (
                <div key={s.key} className="hst-lk-sw" data-picking={picking === s.key || undefined}
                  onPointerDownCapture={() => setPicking(s.key)} onFocusCapture={() => setPicking(s.key)}>
                  <HousePopups>
                    <ColorPicker compact caption={false} label={`Colour: ${s.label}`} value={shown}
                      onChange={(hex) => setSwatch(s.key, hex)}
                      onClear={own ? () => clearSwatch(s.key) : undefined} />
                  </HousePopups>
                  <span className="hst-lk-swname" aria-hidden="true">{s.label}</span>
                </div>
              );
            })}
          </div>
          <p className="hst-lk-note">
            {alterChips.map((c, i) => <span key={i} className="hst-lk-chip" style={{ background: c }} aria-hidden="true" />)}
            {`Each ${terms.alter} keeps the colour from their own profile. The look never changes it.`}
          </p>
          <div className="hst-lk-btns">
            <Button onClick={() => onTab("styles")}>Presets</Button>
          </div>
        </div>
      </LookRow>

      <LookRow label="Heading font">
        <div className="hst-lk-font hst-lk-font--heading">
          <NestedPicker label="Heading font" value={headingValue} onChange={pickHeading} options={headingOptions}
            placeholder="Heading font" searchPlaceholder="Find a font…" />
        </div>
      </LookRow>
      <LookRow label="Body font">
        <div className="hst-lk-font">
          <NestedPicker label="Body font" value={bodyValue} onChange={pickBody} options={bodyOptions}
            placeholder="Body font" searchPlaceholder="Find a font…" />
        </div>
        <span className="hst-lk-hint">OpenDyslexic, Lexend and your own fonts are in the list</span>
      </LookRow>

      {LOOK_SLIDERS.map((sl) => (
        <div key={sl.id} className="hst-lk-slider">
          <SliderRow label={sl.label} value={px[sl.id]} fallback={sl.fallback} min={sl.min} max={sl.max} unit="px"
            onChange={(v) => writePixel({ [sl.id]: Math.round(v) })}
            onClear={() => writePixel({ [sl.id]: "" })} />
        </div>
      ))}

      <LookRow label="Icons">
        <Segmented label="Icons" value={px.icons || "tiles"}
          onChange={(v) => writePixel({ icons: v === "tiles" ? "" : v })}
          options={[{ value: "tiles", label: "Tiles" }, { value: "pixel", label: "Pixel" }, { value: "classic", label: "Classic" }]} />
        <Button onClick={() => onTab("bars")}>My icon pack</Button>
      </LookRow>

      <LookRow label="Bars and buttons">
        <Button onClick={() => window.dispatchEvent(new CustomEvent(FRAME_EDIT_EVENT))}>Edit them on the screen</Button>
        <span className="hst-lk-hint">size, place, outline, shadow, corners, spacing and colours</span>
      </LookRow>

      <LookRow label="Header wave">
        <Segmented label="Header wave" value={lookChoice} onChange={(v) => writePixel({ wave: v })}
          options={[{ value: "off", label: "Off" }, { value: "stepped", label: "Stepped" }, { value: "smooth", label: "Smooth" }]} />
        <span className="hst-lk-sw hst-lk-sw--one">
          <HousePopups>
            <ColorPicker compact caption={false} label="Wave colour" value={ownWave || (lookChoice === "stepped" ? WAVE_ART.wave : swatchShown("wave", paint, roles)) || "#6D73B0"}
              onChange={setHeaderWave}
              onClear={ownWave ? () => setHeaderWave("") : undefined} />
          </HousePopups>
        </span>
        <span className="hst-lk-hint">its edge, sky and logo colours are in Edit page, Top bar</span>
      </LookRow>

      <LookRow label="Penumblob">
        <Segmented label="Penumblob" value={px.guide || "shown"} onChange={(v) => writePixel({ guide: v === "shown" ? "" : v })}
          options={[{ value: "shown", label: "Shown" }, { value: "small", label: "Small" }, { value: "hidden", label: "Hidden" }]} />
      </LookRow>

      <div className="hst-lk-foot">
        <Button onClick={() => setResetOpen(true)}>Reset the look</Button>
        <span className="hst-lk-grow" />
        <Button onClick={() => setPack("import")}>Import a look</Button>
        <Button onClick={() => setPack("export")}>Share this look</Button>
      </div>

      <Sheet open={resetOpen} onClose={() => setResetOpen(false)} title="Reset the look?" size="half" modal
        footer={(
          <div className="hst-lk-btns">
            <Button rank="primary" onClick={reset}>Reset the look</Button>
            <Button onClick={() => setResetOpen(false)}>Keep it</Button>
          </div>
        )}>
        <p className="hst-lk-sheet-p">
          Colours, fonts, border, bevel, corners, icons, the bars&apos; and buttons&apos; look and the header wave go back to the house&apos;s own.
          Your colours are kept under Styles as a preset, and Undo brings everything back.
          The Look choice and Penumblob stay as they are.
        </p>
      </Sheet>

      {pack ? (
        <Suspense fallback={null}>
          <HousePopups>
            <SetupPackSheet open onClose={() => setPack(null)} initialTab={pack}
              home={row?.[homeField] || null} uiV2Raw={row?.ui_v2 || {}} userStyles={resolveUserStyles(row?.ui_v2_styles)}
              settingsRow={row} homeField={homeField} />
          </HousePopups>
        </Suspense>
      ) : null}
    </div>
  );
}

function LookRow({ label, top = false, children }) {
  return (
    <div className="hst-lk-row" data-top={top || undefined}>
      <span className="hst-lk-lab">{label}</span>
      <div className="hst-lk-ctl">{children}</div>
    </div>
  );
}
