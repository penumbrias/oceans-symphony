// Display options — the app-wide inspector (v0.288.0), built to
// docs/inspector-design-guide.md: the same five-tab anatomy as the widget
// inspector. This file is the popup BODY; V2Frame's OptionsSheet and the
// home board's "Home screen" drawer mount it.
//
//  • A fixed tab strip — Text · Shape · Bars · Colour · Styles — one tab on
//    screen at a time (no accordion, no 4000px scroll).
//  • One row grammar (src/components/shared/SettingRows.jsx): name left,
//    control right; every size is an always-visible slider with the number
//    beside it; a value a bar inherits shows greyed and dashed, with a ×
//    to clear it.
//  • Bars: one bar at a time, chosen on a segmented row, each laid out the
//    same way — Show · Position · Size · Look · What's on it.
//  • Colour boxes open the shared picker with per-colour opacity; image
//    slots offer upload or the asset library; font pickers include the
//    user's custom fonts; the audio background doubles as the page song.
//
// Storage: nothing new. ui_v2 tokens via useV2Display (the one write
// path), the eight color roles via ThemeContext's customColors, the page
// background on the home-board field (ui_v2_home / _desktop), presets via
// the theme preset store (which already applies on fronting via
// alterThemeLinks).

import React, { useEffect, useMemo, useRef, useState } from "react";
import { clockOpts } from "@/lib/timeFormat";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { SlidersHorizontal, Plus, X, Copy, Pencil, Heart, PenLine, Zap, Activity as ActivityIcon, CheckSquare, Users, Timer, ChevronUp as ChevronUpIcon, ChevronDown as ChevronDownIcon, Undo2, Link2, Download, Upload, Type, Square, PanelTop, Palette, Star as StarIcon, Loader2, Trash2 } from "lucide-react";
import { confirm } from "@/components/shared/ConfirmDialog";
import { installExtraFonts, uninstallExtraFonts } from "@/lib/fontPacks";
import { refreshCustomFontFaces, customFontFamilyCss } from "@/lib/customFontFaces";
import { CORNER_MODES } from "@/lib/useCornerMode";
import { UI_LOOKS, readUiLook, usePixelLook, PIXEL_LOOK_DEFAULTS, PIXEL_STATUS_ITEMS, PIXEL_DOCK_LAYERS } from "@/lib/uiLook";
import { isNative } from "@/lib/platform";
import { buildSidebarGroups } from "@/components/layout/SidebarNav";
import { Row, StackedRow, Group, SwitchRow, Segmented, ChoiceRow, SliderRow, ColourRow, TabBar, Chips, ResetRow, LinkRow, useInspectorPages, inspectorPages } from "@/components/shared/SettingRows";
import { useEdgeSafeSliders } from "@/lib/gestureExclusion";
import ColorPicker from "@/components/shared/ColorPicker";
import { AssetButton } from "@/components/shared/AssetPickerModal";
import ProfileSongPicker from "@/components/shared/ProfileSongPicker";
import { SearchableSelect } from "@/components/shared/SearchableSelect";
import IconPicker from "@/components/shared/IconPicker";
import FontUploadButton from "@/components/shared/FontUploadButton";
import PinnedAltersConfigPanel from "@/components/alters/PinnedAltersConfigPanel";
import { listLookHistory, pushLookHistory } from "@/lib/lookHistory";
import { toast } from "sonner";
import { IconSlot } from "@/components/shared/LucideByName";
import { useV2Display } from "@/components/settings/V2DisplaySettings";
import { V2_TOKEN_DEFS, V2_COMMAND_KEYS, V2_TOP_BAR_ITEMS } from "@/lib/uiV2";
import { useHouseSwitch } from "@/lib/houseSwitch";
import { WAVE_COLOR_KEYS, WAVE_COLOR_LABELS, readWaveColorKey } from "@/lib/waveColorKey";
import { applyTerms } from "@/lib/dailyTaskSystem";
import { ALL_PAGES, DEFAULT_CONFIG, orderSidebarGroups, pageLabel } from "@/utils/navigationConfig";
import { pageForPath, readPageLook, hasPageLook, writePageLook } from "@/lib/pageLooks";
import { takeLookFocus, useLookSubject, LOOK_DEFAULTS_ID } from "@/lib/lookSubject";
import { readLookDefaults } from "@/lib/profileLookDefaults";
import ProfileLookTabs from "@/components/profile/ProfileLookTabs";
import { HOME_STYLES, getStyleLook } from "@/lib/homeStyles";
import { useNavigate, useLocation } from "react-router-dom";
import { buildApplyPatch, packToJson, applyAppTheme, savePackFile } from "@/lib/setupPacks";
import { lookToStyle, lookCoverage, resolveUserStyles, USER_STYLE_PREFIX, themeToLook, SHADOW_PRESETS, BORDER_STYLES } from "@/lib/widgetLook";
import { boxStyle } from "@/v2/primitives";
import { applyHomePresetToBoard, captureHomeLayout, captureHomeLook } from "@/lib/homePresetParts";
import { writeBoard, writeSettingsWithBoards, useBoardField } from "@/lib/boardWriter";
import WidgetGapRow, { useBoardGap } from "@/components/shared/WidgetGapRow";
import { useTheme } from "@/lib/ThemeContext";
import { useFontOptions, useExtraFontsInstalled } from "@/lib/useFontOptions";
import {
  getAccessibilitySettings, setAccessibilityFontSize,
  setAccessibilityFontFamily, setAccessibilityHeadingFont,
  setAccessibilityLargeTouch, setAccessibilityNavHeight, A11Y_CHANGED_EVENT,
  APP_FONT_OPTIONS, isDyslexiaFont, setDyslexiaFont,
} from "@/lib/useAccessibility";
import { useResolvedAvatarUrl } from "@/hooks/useResolvedAvatarUrl";
import { resolveBackground } from "@/components/v2/PageBackground";
import { useT } from "@/lib/i18n";
import { useTerms } from "@/lib/useTerms";
import { useAlterLabel } from "@/lib/useAlterLabel";
import { useIsWide } from "@/lib/useIsWide";
import { readPinnedBar, pinnedBarLook, pinnedBarPatch, pinnedBarLookPatch } from "@/lib/barsModel";
import { writeSettings as writeSettingsRow } from "@/lib/settingsWriter";
import { resolveUiV2 } from "@/lib/uiV2";
import BarShowSwitch, { useBarsChrome, useBarLabels } from "@/components/v2/BarShowSwitch";
import { pickPrimarySystemSettings } from "@/lib/systemSettingsSingleton";
import { sharedList } from "@/lib/sharedLists";

const tokenById = Object.fromEntries(V2_TOKEN_DEFS.map((d) => [d.id, d]));

// ── #rrggbbaa helpers — opacity rides inside the stored color ─────────
export function splitHexAlpha(value) {
  const v = String(value || "").trim();
  if (/^#[0-9a-fA-F]{8}$/.test(v)) {
    return { hex: v.slice(0, 7), alpha: Math.round((parseInt(v.slice(7, 9), 16) / 255) * 100) };
  }
  return { hex: /^#[0-9a-fA-F]{6}$/.test(v) ? v : "", alpha: 100 };
}
export function joinHexAlpha(hex, alpha) {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex || "")) return hex || "";
  const a = Math.max(0, Math.min(100, Number(alpha)));
  if (a >= 100) return hex;
  return hex + Math.round((a / 100) * 255).toString(16).padStart(2, "0");
}

// A ui_v2 token as a slider row — the value is always on screen with the
// number beside it (the old "set" button hid the slider until tapped).
function TokenSliderRow({ v2, id, label, hint }) {
  const def = tokenById[id];
  const value = v2.uiV2.tokens[id] ?? def.default;
  return (
    <SliderRow label={label || def.label} hint={hint} value={value} fallback={def.default}
      min={def.min} max={def.max} step={def.step} unit={def.unit || ""}
      onChange={(val) => v2.setToken(id, val)} />
  );
}

// One list row for "arrange these": checkbox + label + chevron moves —
// the standard treatment for every reorderable list in the edit sheets.
function ArrangeRow({ label, checked, onCheck, onUp, onDown, leading = null }) {
  return (
    <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-border/40">
      {leading}
      <label className="flex items-center gap-2 flex-1 min-w-0 text-xs cursor-pointer">
        <input type="checkbox" checked={checked}
          onChange={(e) => onCheck?.(e.target.checked)}
          className="w-3.5 h-3.5 rounded accent-primary" aria-label={label} />
        <span className="truncate">{label}</span>
      </label>
      <button type="button" onClick={onUp || undefined} disabled={!onUp} aria-label={`${label} up`}
        className="w-7 h-7 rounded-md border border-border/50 text-muted-foreground hover:text-foreground disabled:opacity-30 flex items-center justify-center">
        <ChevronUpIcon className="w-3.5 h-3.5" />
      </button>
      <button type="button" onClick={onDown || undefined} disabled={!onDown} aria-label={`${label} down`}
        className="w-7 h-7 rounded-md border border-border/50 text-muted-foreground hover:text-foreground disabled:opacity-30 flex items-center justify-center">
        <ChevronDownIcon className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// A choice among a few options — the inspector's ChoiceRow (segmented when
// it fits beside the name, chips otherwise). Kept under its old name so the
// bar sections read as before.
function PillRow({ label, options, value, onChange }) {
  return (
    <ChoiceRow label={label} value={value} onChange={onChange}
      options={options.map((o) => ({ value: o.v, label: o.label }))} />
  );
}

// Font-style toggles render as the styles themselves — a bold B, an
// italic i — instead of words. Full names stay in the aria-label/title.
const STYLE_GLYPHS = {
  bold: <span className="font-bold">B</span>,
  italic: <span className="italic">i</span>,
  underline: <span className="underline">U</span>,
  strike: <span className="line-through">S</span>,
  smallcaps: <span style={{ fontVariantCaps: "small-caps" }}>Aa</span>,
};

// UI-size steps (mirrors the a11y engine's discrete scale) and the root
// font size each one sets (index.css html.a11y-text-*), shown as a %.
const SIZE_STEPS = ["xs3", "xs2", "xs", "sm", "default", "lg", "xl", "xl2", "xl3", "xl4", "xl5"];
const SIZE_PCT = { xs3: 50, xs2: 62.5, xs: 75, sm: 87.5, default: 100, lg: 112.5, xl: 125, xl2: 137.5, xl3: 150, xl4: 175, xl5: 200 };
const TOUCH_STEPS = ["default", "comfortable", "large"];

// − value + stepper — font sizes read as a number you nudge, not a knob
// hidden behind a button.
function StyleFlagButtons({ def, value = [], onChange }) {
  const toggle = (f) => onChange(value.includes(f) ? value.filter((x) => x !== f) : [...value, f]);
  return (
    <div className="flex gap-1">
      {def.options.map((o) => (
        <button key={o.v} type="button" aria-pressed={value.includes(o.v)}
          aria-label={o.label} title={o.label}
          onClick={() => toggle(o.v)}
          className={`w-8 h-8 rounded-lg border text-sm flex items-center justify-center ${
            value.includes(o.v) ? "border-primary/60 bg-primary/10 text-primary" : "border-border/50 text-muted-foreground"
          }`}>
          {STYLE_GLYPHS[o.v] || o.label}
        </button>
      ))}
    </div>
  );
}

// The classic bottom bar's height is four named steps (a11y navHeight);
// the new UI's is a pixel token (stripH). One row, whichever engine the
// chrome on screen reads (barsModel's rule).
const NAV_STEPS = ["compact", "default", "tall", "extra-tall"];

// Get / remove the optional pack of 14 extra decorative fonts — the one
// place it lives now (it used to sit only under Settings → Appearance).
function FontPackRow() {
  const tr = useT();
  const installed = useExtraFontsInstalled();
  const [busy, setBusy] = useState(false);
  const install = async () => {
    setBusy(true);
    try { await installExtraFonts(); toast.success(tr("editSheet.fontPackDone")); }
    catch (e) { toast.error(e?.message || tr("editSheet.fontPackFailed")); }
    finally { setBusy(false); }
  };
  return (
    <Row label={tr("editSheet.fontPack")} hint={installed ? tr("editSheet.fontPackHintOn") : tr("editSheet.fontPackHint")}>
      {installed ? (
        <button type="button" onClick={() => { uninstallExtraFonts(); toast.success(tr("editSheet.fontPackRemoved")); }}
          className="text-xs px-2.5 h-8 rounded-lg border border-border/60 text-muted-foreground hover:text-destructive">
          {tr("editSheet.fontPackRemove")}
        </button>
      ) : (
        <button type="button" onClick={install} disabled={busy}
          className="text-xs px-2.5 h-8 rounded-lg border border-primary/60 text-primary disabled:opacity-50 flex items-center gap-1">
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
          {tr("editSheet.fontPackGet")}
        </button>
      )}
    </Row>
  );
}

// The person's uploaded fonts, each with a delete. The font goes to the
// trash; its file stays until the purge, so restoring brings it back.
function UploadedFontsGroup({ a11y, refresh }) {
  const tr = useT();
  const qc = useQueryClient();
  const { data: customFonts = [] } = useQuery({ queryKey: ["customFonts"], queryFn: () => base44.entities.CustomFont.list() });
  if (!customFonts.length) return null;
  const remove = async (f) => {
    try {
      const family = customFontFamilyCss(f.id);
      await base44.entities.CustomFont.delete(f.id);
      await refreshCustomFontFaces();
      qc.invalidateQueries({ queryKey: ["customFonts"] });
      // Never leave the app pointing at a family that no longer exists.
      if (a11y.fontFamily === family) setAccessibilityFontFamily(APP_FONT_OPTIONS[0].value);
      if (a11y.headingFont === family) setAccessibilityHeadingFont("default");
      refresh();
      toast.success(tr("editSheet.fontDeleted"));
    } catch (e) { toast.error(e?.message || tr("editSheet.fontDeleteFailed")); }
  };
  return (
    <Group title={tr("editSheet.yourFonts")}>
      {customFonts.map((f) => (
        <Row key={f.id} label={f.display_name}>
          <button type="button" onClick={() => remove(f)} aria-label={`Delete ${f.display_name}`} title={tr("editSheet.presetDelete")}
            className="w-7 h-7 rounded-lg border border-border/50 text-muted-foreground hover:text-destructive flex items-center justify-center">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </Row>
      ))}
    </Group>
  );
}

// ── TEXT tab ───────────────────────────────────────────────────────────
// Body | Headings on one segmented row; the font, size and style of the
// chosen kind sit together under it, so a change can't bleed into the
// other kind. The preview at the top shows both.
function TextTab({ v2 }) {
  const tr = useT();
  const fontOptions = useFontOptions({ includeInherit: false });
  const [a11y, setA11y] = useState(() => getAccessibilitySettings());
  const refresh = () => setA11y(getAccessibilitySettings());
  // Undo/redo (UndoRedoHistory) sets these from outside — follow it.
  useEffect(() => {
    window.addEventListener(A11Y_CHANGED_EVENT, refresh);
    return () => window.removeEventListener(A11Y_CHANGED_EVENT, refresh);
  }, []);
  const [kind, setKind] = useState("body");

  const sizeIdx = Math.max(0, SIZE_STEPS.indexOf(a11y.fontSize || "default"));
  const setBodySize = (i) => { setAccessibilityFontSize(SIZE_STEPS[Math.round(i)]); refresh(); };
  const hDef = tokenById.headerScale;
  const hScale = v2.uiV2.tokens.headerScale ?? hDef.default;

  return (
    <div>
      <div className="rounded-xl border border-border/50 bg-muted/20 px-3 py-2.5 mb-2" aria-hidden>
        <h3 className="font-display font-semibold leading-tight" style={{ fontSize: `${1.125 * hScale / 100}em` }}>
          {tr("editSheet.previewHeading")}
        </h3>
        <p className="text-sm text-muted-foreground mt-0.5">{tr("editSheet.previewBody")}</p>
      </div>
      <Segmented label={tr("editSheet.groupText")} value={kind} onChange={setKind}
        options={[{ value: "body", label: tr("editSheet.textBody") }, { value: "headings", label: tr("editSheet.textHeadings") }]} />
      {kind === "body" ? (
        <div className="pt-1">
          <SwitchRow label={tr("editSheet.dyslexiaFont")} hint={tr("editSheet.dyslexiaFontHint")}
            checked={isDyslexiaFont(a11y.fontFamily)}
            onChange={(on) => { setDyslexiaFont(on); refresh(); }} />
          <Row label={tr("editSheet.font")} align="start">
            <span className="flex items-center gap-1.5 w-[11.5rem] max-w-full">
              <span className="flex-1 min-w-0">
                <SearchableSelect
                  value={a11y.fontFamily || "inter"}
                  onChange={(id) => { setAccessibilityFontFamily(id); refresh(); }}
                  options={fontOptions}
                  placeholder={tr("editSheet.fontBody")}
                />
              </span>
              <FontUploadButton onUploaded={(family) => { setAccessibilityFontFamily(family); refresh(); }} />
            </span>
          </Row>
          <FontPackRow />
          <SliderRow label={tr("editSheet.textSize")} value={sizeIdx} fallback={sizeIdx}
            min={0} max={SIZE_STEPS.length - 1} step={1}
            labels={SIZE_STEPS.map((k) => `${SIZE_PCT[k]}%`)} onChange={setBodySize} />
          <Row label={tr("editSheet.textStyle")}>
            <StyleFlagButtons def={tokenById.bodyStyle} value={v2.uiV2.tokens.bodyStyle ?? []}
              onChange={(val) => v2.setToken("bodyStyle", val)} />
          </Row>
        </div>
      ) : (
        <div className="pt-1">
          <Row label={tr("editSheet.font")} align="start">
            <span className="flex items-center gap-1.5 w-[11.5rem] max-w-full">
              <span className="flex-1 min-w-0">
                <SearchableSelect
                  value={a11y.headingFont || "default"}
                  onChange={(id) => { setAccessibilityHeadingFont(id); refresh(); }}
                  options={[{ id: "default", label: tr("editSheet.fontSameAsBody") }, ...fontOptions]}
                  placeholder={tr("editSheet.fontHeader")}
                />
              </span>
              <FontUploadButton onUploaded={(family) => { setAccessibilityHeadingFont(family); refresh(); }} />
            </span>
          </Row>
          <TokenSliderRow v2={v2} id="headerScale" label={tr("editSheet.textSizeRelative")} />
          <Row label={tr("editSheet.textStyle")}>
            <StyleFlagButtons def={tokenById.headerStyle} value={v2.uiV2.tokens.headerStyle ?? []}
              onChange={(val) => v2.setToken("headerStyle", val)} />
          </Row>
        </div>
      )}
      <UploadedFontsGroup a11y={a11y} refresh={refresh} />
      <ResetRow label={tr("editSheet.resetTab")} onReset={async () => {
        const ok = await confirm({ title: tr("editSheet.resetTabTitle"), body: tr("editSheet.resetTextBody"), confirmLabel: tr("editSheet.resetConfirm"), destructive: true });
        if (!ok) return;
        setAccessibilityFontSize("default");
        setAccessibilityFontFamily(APP_FONT_OPTIONS[0].value);
        setAccessibilityHeadingFont("default");
        v2.write((cur) => {
          const next = { ...(resolveUiV2(cur).tokens || {}) };
          for (const id of ["headerScale", "bodyStyle", "headerStyle"]) delete next[id];
          return { tokens: next };
        });
        refresh();
      }} />
    </div>
  );
}

// ── SHAPE tab — width, alignment, spacing, edges ───────────────────────
function ShapeTab({ v2 }) {
  const tr = useT();
  const qc = useQueryClient();
  const { v2Chrome } = useBarsChrome();
  const { data: settingsRows = [] } = useQuery({ queryKey: ["systemSettings"], queryFn: () => base44.entities.SystemSettings.list() });
  const settingsRow = pickPrimarySystemSettings(settingsRows) || null;
  // Under the classic chrome corners are a mode (SystemSettings.corner_mode:
  // "sharp" zeroes every corner; the radius token draws nothing there), so
  // the row is the mode's own choice. The new UI gets the slider. The one
  // never writes the other's key.
  const cornerMode = settingsRow?.corner_mode === CORNER_MODES.SHARP ? CORNER_MODES.SHARP : CORNER_MODES.ROUNDED;
  const writeCornerMode = async (mode) => {
    if (!settingsRow?.id || mode === cornerMode) return;
    await writeSettingsRow({ corner_mode: mode }, { queryClient: qc });
  };
  // The app look (uiLook.js): Smooth or Pixel. Changes how every shared
  // block is drawn, never what a page holds.
  const uiLook = readUiLook(settingsRow);
  const writeUiLook = async (look) => {
    if (!settingsRow?.id || look === uiLook) return;
    await writeSettingsRow({ ui_look: look }, { queryClient: qc });
  };
  const densityDef = tokenById.density;
  const [a11y, setA11y] = useState(() => getAccessibilitySettings());
  const refresh = () => setA11y(getAccessibilitySettings());
  // Undo/redo (UndoRedoHistory) sets these from outside — follow it.
  useEffect(() => {
    window.addEventListener(A11Y_CHANGED_EVENT, refresh);
    return () => window.removeEventListener(A11Y_CHANGED_EVENT, refresh);
  }, []);
  const touchIdx = Math.max(0, TOUCH_STEPS.indexOf(a11y.largeTouch || "default"));
  const alignDef = tokenById.alignX;
  // Opened on a home board: that board's space between widgets.
  const boardGap = useBoardGap();
  // Pixel look on: its own corners, edge depth and lettering take the place
  // of the corner rows below (the classic corner mode does nothing there).
  const pixel = usePixelLook();
  const pixelEdges = pixel.on && !v2Chrome;
  return (
    <div>
      <Group title={tr("editSheet.groupAppLook")} first>
        <ChoiceRow label={tr("editSheet.appLook")} hint={tr(uiLook === UI_LOOKS.PIXEL ? "editSheet.appLookPixelHint" : "editSheet.appLookHint")}
          value={uiLook} onChange={writeUiLook}
          options={[{ value: UI_LOOKS.SMOOTH, label: tr("editSheet.appLookSmooth") }, { value: UI_LOOKS.PIXEL, label: tr("editSheet.appLookPixel") }]} />
        {pixelEdges && (
          <ChoiceRow label={tr("editSheet.pixelType")} hint={tr("editSheet.pixelTypeHint")}
            value={pixel.px.type || "pixel"} own={!!pixel.px.type} onClear={() => pixel.write({ type: "" })}
            onChange={(v) => pixel.write({ type: v === "plain" ? "plain" : "" })}
            options={[{ value: "pixel", label: tr("editSheet.pixelTypePixel") }, { value: "plain", label: tr("editSheet.pixelTypePlain") }]} />
        )}
      </Group>
      {boardGap && (
        <Group title={tr("editSheet.groupWidgets")}>
          <div data-board-gap="">
            <WidgetGapRow value={boardGap.value} fallback={boardGap.fallback} onChange={boardGap.onChange} />
          </div>
        </Group>
      )}
      <Group title={tr("editSheet.groupLayout")}>
        <TokenSliderRow v2={v2} id="contentW" hint={tr("editSheet.contentWidthHint")} />
        <ChoiceRow label={alignDef.label} value={v2.uiV2.tokens.alignX ?? "center"}
          onChange={(val) => v2.setToken("alignX", val)}
          options={alignDef.options.map((o) => ({ value: o.v, label: o.label }))} />
        {/* Touch target spacing — the engine today is one all-sides scale;
            per-side values arrive with the engine work (spec notes this). */}
        <SliderRow label={tr("editSheet.touchSpacing")} value={touchIdx} fallback={touchIdx}
          min={0} max={TOUCH_STEPS.length - 1} step={1} labels={TOUCH_STEPS.map((k) => tr(`editSheet.touch.${k}`))}
          onChange={(i) => { setAccessibilityLargeTouch(TOUCH_STEPS[Math.round(i)]); refresh(); }} />
        {/* The new UI's spacing scale (density) — a sizing control, so it
            lives with the sizes. Inert under the classic chrome. */}
        {v2Chrome && (
          <ChoiceRow label={densityDef.label} value={v2.uiV2.tokens.density ?? densityDef.default}
            onChange={(val) => v2.setToken("density", val)}
            options={densityDef.options.map((o) => ({ value: o.v, label: o.label }))} />
        )}
      </Group>
      <Group title={tr("editSheet.groupEdges")}>
        {v2Chrome ? (
          <>
            <TokenSliderRow v2={v2} id="borderW" label={tr("editSheet.borderW")} />
            <TokenSliderRow v2={v2} id="radius" label={tr("editSheet.radius")} />
          </>
        ) : pixelEdges ? (
          <>
            <SliderRow label={tr("editSheet.corners")} value={pixel.px.corners} fallback={PIXEL_LOOK_DEFAULTS.corners}
              min={0} max={16} unit="px"
              onChange={(v) => pixel.write({ corners: Math.round(v) })} onClear={() => pixel.write({ corners: "" })} />
            <SliderRow label={tr("editSheet.pixelBevel")} hint={tr("editSheet.pixelBevelHint")} value={pixel.px.bevel} fallback={PIXEL_LOOK_DEFAULTS.bevel}
              min={0} max={4} unit="px"
              onChange={(v) => pixel.write({ bevel: Math.round(v) })} onClear={() => pixel.write({ bevel: "" })} />
          </>
        ) : (
          <ChoiceRow label={tr("editSheet.corners")} value={cornerMode} onChange={writeCornerMode}
            options={[{ value: CORNER_MODES.ROUNDED, label: tr("editSheet.cornersRounded") }, { value: CORNER_MODES.SHARP, label: tr("editSheet.cornersSharp") }]} />
        )}
      </Group>
      <ResetRow label={tr("editSheet.resetTab")} onReset={async () => {
        const ok = await confirm({ title: tr("editSheet.resetTabTitle"), body: tr("editSheet.resetShapeBody"), confirmLabel: tr("editSheet.resetConfirm"), destructive: true });
        if (!ok) return;
        setAccessibilityLargeTouch("default");
        // Only this chrome's own keys: the new UI's tokens stay as they
        // are for a classic user, and the classic mode for a v2 user.
        await v2.write((cur) => {
          const next = { ...(resolveUiV2(cur).tokens || {}) };
          for (const id of (v2Chrome ? ["contentW", "alignX", "alignY", "density", "borderW", "radius"] : ["contentW", "alignX", "alignY"])) delete next[id];
          return { tokens: next };
        });
        if (pixelEdges) await pixel.write({ corners: "", bevel: "", type: "" });
        else if (!v2Chrome) await writeCornerMode(CORNER_MODES.ROUNDED);
        if (boardGap?.value !== undefined) boardGap.onChange(undefined);
        refresh();
      }} />
    </div>
  );
}

// ── BAR SIZES + LAYOUT (spec §2 — page-level surfaces only) ───────────
// Each bar: show/hide, its real size/placement knobs, and its content
// arrangement where the engine has one (bottom-bar section order, quick
// action keys). Wave color rides SystemSettings like the classic picker.
// The wireframe's [SET 5] on each bar: per-bar border width, corner
// radius, font and text size, shadowing the global tokens on that bar
// only. Unset = inherit the app-wide value.
function BarLookRows({ v2, barId, look: lookIn = null, write: writeIn = null, onReset = null }) {
  const tr = useT();
  const fontOptions = useFontOptions({ includeInherit: true, inheritLabel: tr("editSheet.inherit") });
  // The pinned bar passes its own look/write (lib/barsModel.js owns where
  // that look lives); every other bar is ui_v2.barLooks[barId].
  const look = lookIn || v2.uiV2.barLooks?.[barId] || {};
  const write = writeIn || ((patch) => v2.write((cur) => {
    const looks = resolveUiV2(cur).barLooks || {};
    return { barLooks: { ...looks, [barId]: { ...(looks[barId] || {}), ...patch } } };
  }));
  const reset = onReset || (() => v2.write((cur) => {
    const rest = { ...(resolveUiV2(cur).barLooks || {}) };
    delete rest[barId];
    return { barLooks: rest };
  }));
  const hasLook = Object.values(look).some((v) => v !== undefined && v !== null && v !== "");
  // Inherited (unset) values show the app-wide number greyed and dashed;
  // the × puts a value back to inherited.
  const slider = (key, labelKey, min, max, fallback, unit) => (
    <SliderRow label={tr(labelKey)} value={look[key]} fallback={fallback}
      min={min} max={max} step={key === "fontScale" ? 5 : 1} unit={unit}
      onChange={(v) => write({ [key]: Math.round(v) })}
      onClear={() => write({ [key]: undefined })} />
  );
  const colorRow = (key, opKey, labelKey, fallback) => (
    <ColourRow label={tr(labelKey)} value={look[key]} fallback={fallback}
      onChange={(v) => write({ [key]: v })}
      opacity={{ value: look[opKey], onChange: (v) => write({ [opKey]: v, ...(look[key] ? {} : { [key]: fallback }) }) }}
      onClear={() => write({ [key]: undefined, [opKey]: undefined })} />
  );
  const choice = (key, labelKey, values) => (
    <ChoiceRow label={tr(labelKey)} value={look[key] ?? ""} own={look[key] !== undefined}
      onClear={() => write({ [key]: undefined })}
      onChange={(v) => write({ [key]: v === "" ? undefined : v })}
      options={values.map((v) => ({ value: v, label: v }))} />
  );
  return (
    <>
      {slider("borderW", "editSheet.borderW", 0, 6, 1, "px")}
      {slider("radius", "editSheet.radius", 0, 24, 12, "px")}
      {slider("fontScale", "editSheet.textSize", 70, 160, 100, "%")}
      {slider("padding", "editSheet.innerSpacing", 0, 32, 8, "px")}
      <Row label={tr("editSheet.font")} align="start" own={!!look.font} onClear={() => write({ font: undefined })}>
        <span className="flex items-center gap-1.5 w-[11.5rem] max-w-full">
          <span className="flex-1 min-w-0">
            <SearchableSelect
              value={look.font || ""}
              onChange={(id) => write({ font: id || undefined })}
              options={fontOptions}
              placeholder={tr("editSheet.inherit")}
            />
          </span>
          <FontUploadButton onUploaded={(family) => write({ font: family })} />
        </span>
      </Row>
      {/* The same colour set every widget gets — highlight / background /
          text / border, each with its own opacity — plus gradient, shadow
          and border style. Unset = inherit the app look. */}
      {colorRow("accent", "accentOpacity", "editSheet.highlight", "#8b5cf6")}
      {colorRow("bg", "bgOpacity", "editSheet.background", "#111827")}
      {colorRow("textColor", "textOpacity", "editSheet.textColor", "#e5e7eb")}
      {colorRow("borderColor", "borderOpacity", "editSheet.borderColor", "#8b5cf6")}
      {/* Toggle-owned: gradient swatches only exist while it's on —
          always-visible pickers read as unrelated colours. */}
      <SwitchRow label={tr("editSheet.gradient")} checked={!!(look.gradFrom && look.gradTo)}
        onChange={(on) => on
          ? write({ gradFrom: look.gradFrom || "#312e81", gradTo: look.gradTo || "#831843" })
          : write({ gradFrom: undefined, gradTo: undefined, gradAngle: undefined, gradFromOpacity: undefined, gradToOpacity: undefined })} />
      {look.gradFrom && look.gradTo && (
        <div className="pl-3 border-l border-border/40">
          {colorRow("gradFrom", "gradFromOpacity", "editSheet.gradFrom", "#312e81")}
          {colorRow("gradTo", "gradToOpacity", "editSheet.gradTo", "#831843")}
          {slider("gradAngle", "editSheet.gradAngle", 0, 360, 135, "\u00b0")}
        </div>
      )}
      {choice("shadow", "editSheet.shadow", Object.keys(SHADOW_PRESETS))}
      {choice("borderStyle", "editSheet.borderStyle", BORDER_STYLES)}
      {hasLook && (
        <button type="button" onClick={reset}
          className="mt-2 text-xs px-2.5 py-1 rounded-full border border-border/50 text-muted-foreground hover:text-foreground">
          {tr("editSheet.resetLook")}
        </button>
      )}
    </>
  );
}

// A bar's parts, in the same order on every bar: Show · Position · Size ·
// Look · What's on it. A part with nothing to offer is left out.
function BarPart({ label, children, first = false }) {
  return <Group title={label} first={first}>{children}</Group>;
}

function BarToggle({ label, on, onChange }) {
  return <SwitchRow label={label} checked={on} onChange={onChange} />;
}

// Default glyphs for the quick-action keys (mirrors V2Frame's KEY_ICONS) —
// shown on the change-icon button until the user picks another.
const KEY_ICON_DEFAULTS = { quick_checkin: Heart, quick_note: PenLine, start_activity: Zap, start_symptom: ActivityIcon, quick_thing: CheckSquare, set_front: Users, active_now: Timer };

function BarsTab({ v2, alignX }) {
  const tr = useT();
  const terms = useTerms();
  const qc = useQueryClient();
  // Which nav page / quick-action key is picking an icon right now.
  const [iconFor, setIconFor] = useState(null); // { kind, id, label }
  const { data: settingsRows = [] } = useQuery({ queryKey: ["systemSettings"], queryFn: () => base44.entities.SystemSettings.list() });
  const settingsRow = pickPrimarySystemSettings(settingsRows) || null;
  const { v2Chrome: v2ChromeNow } = useBarsChrome();

  // `patch` is an object, or a function of the FRESH settings row (the one
  // settings writer reads it inside its queue), so nothing here is built
  // from a cached row.
  const writeSettings = async (patch) => {
    if (!settingsRow?.id) return;
    await writeSettingsRow(patch, { queryClient: qc });
  };
  const navOf = (row) => (row?.navigation_config && typeof row.navigation_config === "object" ? row.navigation_config : {});

  const tokenRow = (id, labelKey) => <TokenSliderRow v2={v2} id={id} label={tr(labelKey)} />;

  // The classic bottom bar's height lives in the a11y engine (navHeight).
  const [a11y, setA11y] = useState(() => getAccessibilitySettings());
  const refreshA11y = () => setA11y(getAccessibilitySettings());
  useEffect(() => {
    window.addEventListener(A11Y_CHANGED_EVENT, refreshA11y);
    return () => window.removeEventListener(A11Y_CHANGED_EVENT, refreshA11y);
  }, []);
  const navIdx = Math.max(0, NAV_STEPS.indexOf(a11y.navHeight || "default"));

  // The new UI's apps button (its own rows on the top bar).
  const appsIconUrl = useResolvedAvatarUrl(v2.uiV2.appsIcon || "");

  // Bottom bar arrangement — the REAL list the bar renders is
  // navigation_config.bottomBar (the same one Settings → Navigation
  // edits), resolved against ALL_PAGES with the user's terms.
  const navConfig = settingsRow?.navigation_config || {};
  const bottomIds = Array.isArray(navConfig.bottomBar) ? navConfig.bottomBar : DEFAULT_CONFIG.bottomBar;
  const pageName = (id) => pageLabel(id, terms);
  const writeBottomBar = (next) => writeSettings((fresh) => ({ navigation_config: { ...navOf(fresh), bottomBar: next } }));
  // The classic top navigation bar (web only — phones never show it) is
  // the same kind of list: navigation_config.topBar, up to six pages.
  const topIds = Array.isArray(navConfig.topBar) ? navConfig.topBar : DEFAULT_CONFIG.topBar;
  const writeClassicTopBar = (next) => writeSettings((fresh) => ({ navigation_config: { ...navOf(fresh), topBar: next } }));
  const classicTopBarShown = !v2ChromeNow && !isNative();
  // Pixel look on: its header is always shown and draws the top bar's
  // items in its own frame, so only the items list and the wave colour
  // apply there (Penumbra: no rows that only change the other look).
  const pixelLook = usePixelLook();
  const pixelTop = pixelLook.on && !v2ChromeNow;

  // One page-list editor for both: icon (bottom tabs only) · name · ↑ ↓ · ×,
  // then "Add a tab…" while there is room.
  const pageList = (ids, write, max, withIcons) => {
    const move = (idx, dir) => {
      const next = [...ids];
      const to = idx + dir;
      if (to < 0 || to >= next.length) return;
      [next[idx], next[to]] = [next[to], next[idx]];
      write(next);
    };
    const addOptions = ALL_PAGES.filter((p) => !ids.includes(p.id)).map((p) => ({ id: p.id, label: pageLabel(p, terms) }));
    return (
      <>
        {ids.map((id, idx) => (
          <div key={id} className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-border/40">
            {withIcons && (
              <button type="button" onClick={() => setIconFor({ kind: "pages", id, label: pageName(id) })}
                aria-label={`${pageName(id)} — change icon`} title="Change icon"
                className="w-7 h-7 rounded-md border border-border/60 text-muted-foreground hover:text-foreground flex items-center justify-center flex-shrink-0">
                <IconSlot override={v2.uiV2.icons?.pages?.[id]} Default={ALL_PAGES.find((p) => p.id === id)?.icon} className="w-3.5 h-3.5" />
              </button>
            )}
            <span className="text-xs flex-1 min-w-0 truncate">{pageName(id)}</span>
            <button type="button" onClick={() => move(idx, -1)} disabled={idx === 0}
              aria-label={`${pageName(id)} ↑`}
              className="w-7 h-7 rounded-md border border-border/50 text-muted-foreground hover:text-foreground disabled:opacity-30 flex items-center justify-center"><ChevronUpIcon className="w-3.5 h-3.5" /></button>
            <button type="button" onClick={() => move(idx, 1)} disabled={idx === ids.length - 1}
              aria-label={`${pageName(id)} ↓`}
              className="w-7 h-7 rounded-md border border-border/50 text-muted-foreground hover:text-foreground disabled:opacity-30 flex items-center justify-center"><ChevronDownIcon className="w-3.5 h-3.5" /></button>
            <button type="button" onClick={() => write(ids.filter((x) => x !== id))}
              disabled={ids.length <= 1}
              aria-label={tr("editSheet.removeTab", { name: pageName(id) })}
              className="w-6 h-6 rounded-md border border-border/60 text-muted-foreground hover:text-destructive disabled:opacity-30">
              <X className="w-3 h-3 mx-auto" />
            </button>
          </div>
        ))}
        {ids.length < max && (
          <SearchableSelect
            value=""
            onChange={(id) => { if (id) write([...ids, id]); }}
            options={addOptions}
            placeholder={tr("editSheet.addTab")}
            searchPlaceholder={tr("editSheet.addTab")}
          />
        )}
      </>
    );
  };

  // The classic sidebar (desktop) and phone drawer: every page in its
  // group, in the person's order, hidden ones unticked in place —
  // navigation_config.sidebar, the same config SidebarNav reads.
  const sidebarGroups = orderSidebarGroups(buildSidebarGroups(terms.Alters, terms.System), navConfig.sidebar);
  const sidebarHidden = new Set(navConfig.sidebar?.hidden || []);
  const writeSidebar = (patch) => writeSettings((fresh) => {
    const nav = navOf(fresh);
    return { navigation_config: { ...nav, sidebar: { ...(nav.sidebar || {}), ...patch } } };
  });
  const toggleSidebar = (pageId) => {
    const hidden = new Set(sidebarHidden);
    if (hidden.has(pageId)) hidden.delete(pageId); else hidden.add(pageId);
    writeSidebar({ hidden: [...hidden] });
  };
  const moveSidebar = (group, index, dir) => {
    const a = group.items[index]?.id;
    const b = group.items[index + dir]?.id;
    if (!a || !b) return;
    const flat = sidebarGroups.flatMap((g) => g.items.map((i) => i.id));
    const ia = flat.indexOf(a), ib = flat.indexOf(b);
    [flat[ia], flat[ib]] = [flat[ib], flat[ia]];
    writeSidebar({ order: flat });
  };

  // Wave color: a palette key ("Off" = background), or a custom hex.
  // The new house keeps the wave's settings with its top bar's.
  const newHouse = useHouseSwitch();
  const waveKey = readWaveColorKey(settingsRow);
  const waveCustom = settingsRow?.wave_color_custom || "";

  // The pinned bar: placement + look through lib/barsModel.js (it lives on
  // this device's ui_v2 — older records are moved across on first change);
  // its size and pins are the pinned config the gallery reads.
  const v2Chrome = v2ChromeNow;
  const labels = useBarLabels();
  const wide = useIsWide();
  const pinnedBar = readPinnedBar(settingsRow);
  const pinnedLook = pinnedBarLook(settingsRow);
  const writePinnedBar = (patch) => writeSettings((fresh) => pinnedBarPatch(fresh, patch));
  const writePinnedLook = (patch) => writeSettings((fresh) => pinnedBarLookPatch(fresh, patch));
  const pinnedCfg = settingsRow?.pinned_alters_config || {};
  // pinned_alters_config merges key by key in the settings writer.
  const writePinnedCfg = (patch) => writeSettings({ pinned_alters_config: patch });
  const classicBars = v2.uiV2.classicBars;

  // One bar on screen at a time. Opened for one bar (openBarsEditor), that
  // bar is the one shown.
  const [bar, setBar] = useState(() => {
    let id = null;
    try { id = sessionStorage.getItem("os_bars_focus"); sessionStorage.removeItem("os_bars_focus"); } catch { /* storage off */ }
    return ["top", "tabs", "actions", "alters", "rail", "sidebar", "status", "pxrail", "pxdock"].includes(id) ? id : "top";
  });

  // Top-bar arrangement — order + per-item show/hide (the wireframe's
  // "arrangement / icon images, labels ... toggle display"). No on/off
  // for the whole bar: it carries the recovery paths, so it stays.
  const topBar = v2.uiV2.topBar;
  const writeTopBar = (patch) => v2.write((cur) => ({ topBar: { ...resolveUiV2(cur).topBar, ...patch } }));
  const moveTopItem = (idx, dir) => {
    const next = [...topBar.order];
    const to = idx + dir;
    if (to < 0 || to >= next.length) return;
    [next[idx], next[to]] = [next[to], next[idx]];
    writeTopBar({ order: next });
  };

  const actionsMode = v2.uiV2.tokens.actionsMode ?? "bar";
  const pinnedPlace = pinnedBar.mode === "bubble" ? "bubble" : pinnedBar.position;

  const barOptions = [
    { value: "top", label: labels.top }, { value: "tabs", label: labels.tabs },
    { value: "actions", label: labels.actions }, { value: "alters", label: labels.alters },
    ...(v2Chrome ? [{ value: "rail", label: labels.rail }] : [{ value: "sidebar", label: tr("editSheet.barSidebar") }]),
    // The pixel look's status bar along the bottom (computer only).
    ...(pixelTop ? [{ value: "status", label: tr("editSheet.barStatus") }, { value: "pxrail", label: tr("editSheet.barToolRail") }, { value: "pxdock", label: tr("editSheet.barTimelineDock") }] : []),
  ];
  const shownBar = (bar === "rail" && !v2Chrome) || (bar === "sidebar" && v2Chrome) || ((bar === "status" || bar === "pxrail" || bar === "pxdock") && !pixelTop) ? "top" : bar;

  return (
    <div>
      <ChoiceRow label={tr("editSheet.whichBar")} value={shownBar} onChange={setBar} options={barOptions} />
      {/* Classic chrome on a wide screen: whether the phone's bars come
          along beside the sidebar at all. */}
      {!v2Chrome && wide && (
        <BarToggle label={tr("editSheet.wideBars")} on={classicBars.wide === true}
          onChange={(on) => v2.write((cur) => ({ classicBars: { ...(cur.classicBars || {}), wide: on } }))} />
      )}

      {/* ── Top bar ── */}
      {shownBar === "top" && (<div data-bar-section="top">
        {!v2Chrome && !pixelTop && <BarPart label={tr("editSheet.show")} first><BarShowSwitch barId="top" /></BarPart>}
        {!pixelTop && (
          <BarPart label={tr("editSheet.partSize")}>
            {tokenRow("statusH", "editSheet.barHeight")}
          </BarPart>
        )}
        <BarPart label={tr("editSheet.partLook")} first={pixelTop}>
          {!pixelTop && <BarLookRows v2={v2} barId="top" alignX={alignX} />}
          {v2Chrome && <BarShowSwitch barId="wave" label={tr("editSheet.wave")} />}
          {/* The classic header has the wave too ("Off" = the Background
              key); it was only ever reachable from Settings → Appearance. */}
          {newHouse ? (
            <StackedRow label={tr("editSheet.waveColor")}>
              <button type="button" className="text-xs px-3 py-1.5 rounded-full border border-border/60 text-foreground"
                onClick={() => window.dispatchEvent(new CustomEvent("house-edit-frame", { detail: { part: "head", tab: "appearance" } }))}>Edit it with the top bar</button>
            </StackedRow>
          ) : (v2Chrome ? v2.uiV2.bars.wave : true) && (
            <StackedRow label={tr("editSheet.waveColor")}>
              <div className="flex gap-1.5 flex-wrap items-center">
                {/* Swatches, not word-pills: the choice IS a colour. The
                    "background" key means Off and stays a word. */}
                {WAVE_COLOR_KEYS.map((k) => {
                  const on = !waveCustom && waveKey === k;
                  if (k === "background") return (
                    <button key={k} type="button" aria-pressed={on}
                      onClick={() => writeSettings({ wave_color_key: k, wave_color_custom: null })}
                      className={`text-[0.6875em] px-2 py-1 rounded-full border ${on ? "border-primary/60 bg-primary/10 text-primary" : "border-border/50 text-muted-foreground"}`}>
                      {WAVE_COLOR_LABELS[k]}
                    </button>
                  );
                  const cssVar = k === "text" ? "--color-text-primary" : k === "text-2nd" ? "--color-text-secondary" : `--color-${k}`;
                  return (
                    <button key={k} type="button" aria-pressed={on} aria-label={WAVE_COLOR_LABELS[k]} title={WAVE_COLOR_LABELS[k]}
                      onClick={() => writeSettings({ wave_color_key: k, wave_color_custom: null })}
                      className={`w-6 h-6 rounded-full border-2 flex-shrink-0 ${on ? "border-primary ring-2 ring-primary/40" : "border-border/60"}`}
                      style={{ background: `var(${cssVar})` }} />
                  );
                })}
                <ColorPicker compact caption={false} label={tr("editSheet.waveColor")}
                  value={waveCustom || "#7dd3fc"}
                  onChange={(hex) => writeSettings({ wave_color_custom: hex })}
                  onClear={() => writeSettings({ wave_color_custom: null })} />
              </div>
            </StackedRow>
          )}
        </BarPart>
        {(v2Chrome || pixelTop || classicTopBarShown) && (
          <BarPart label={tr("editSheet.partContent")}>
            {v2Chrome || pixelTop ? (
              <>
                {topBar.order.map((id, idx) => {
                  const item = V2_TOP_BAR_ITEMS.find((i) => i.id === id);
                  if (!item) return null;
                  const shown = !topBar.hidden.includes(id);
                  return (
                    <ArrangeRow key={id} label={applyTerms(tr(item.labelKey), terms)}
                      checked={shown}
                      onCheck={(v) => writeTopBar({ hidden: v ? topBar.hidden.filter((x) => x !== id) : [...topBar.hidden, id] })}
                      onUp={idx === 0 ? null : () => moveTopItem(idx, -1)}
                      onDown={idx === topBar.order.length - 1 ? null : () => moveTopItem(idx, 1)} />
                  );
                })}
                {/* The apps button: what it opens and the picture on it. */}
                {!pixelTop && (<>
                <ChoiceRow label={tr("options.appsView")} value={v2.uiV2.appsView || "grid"}
                  onChange={(val) => v2.write({ appsView: val })}
                  options={[{ value: "grid", label: tr("options.appsViewGrid") }, { value: "sidebar", label: tr("options.appsViewSidebar") }]} />
                <Row label={tr("options.appsIcon")} own={!!v2.uiV2.appsIcon} onClear={() => v2.write({ appsIcon: "" })}>
                  <span className="w-8 h-8 flex items-center justify-center rounded-lg border border-border">
                    {appsIconUrl
                      ? <img src={appsIconUrl} alt="" className="w-5 h-5 object-cover rounded" />
                      : <img src="/logo.png" alt="" className="w-5 h-5 object-contain rounded" />}
                  </span>
                  <AssetButton onPick={(url) => v2.write({ appsIcon: url || "" })} title={tr("options.appsIconPick")} allowFolders />
                </Row>
                </>)}
              </>
            ) : (
              // The classic top navigation bar: its pages (web only).
              pageList(topIds, writeClassicTopBar, 6, false)
            )}
          </BarPart>
        )}
      </div>)}

      {/* ── Status bar (pixel look, computer) ── */}
      {shownBar === "status" && (<div data-bar-section="status">
        <BarPart label={tr("editSheet.show")} first>
          <SwitchRow label={tr("editSheet.barStatus")} hint={tr("editSheet.barStatusHint")}
            checked={pixelLook.px.statusBar} onChange={(on) => pixelLook.write({ statusBar: on ? "" : false })} />
        </BarPart>
        {pixelLook.px.statusBar && (
          <BarPart label={tr("editSheet.partContent")}>
            {PIXEL_STATUS_ITEMS.map((item) => {
              const hidden = pixelLook.px.statusHidden;
              return (
                <SwitchRow key={item.id} label={item.label} checked={!hidden.includes(item.id)}
                  onChange={(on) => {
                    const next = on ? hidden.filter((x) => x !== item.id) : [...hidden, item.id];
                    pixelLook.write({ statusHidden: next.length ? next : "" });
                  }} />
              );
            })}
          </BarPart>
        )}
      </div>)}

      {/* ── Tool rail (pixel look, computer) ── */}
      {shownBar === "pxrail" && (<div data-bar-section="pxrail">
        <BarPart label={tr("editSheet.show")} first>
          <SwitchRow label={tr("editSheet.barToolRail")} hint={tr("editSheet.barToolRailHint")}
            checked={pixelLook.px.rail} onChange={(on) => pixelLook.write({ rail: on ? "" : false })} />
        </BarPart>
        {pixelLook.px.rail && (<>
          <BarPart label={tr("editSheet.partPosition")}>
            <ChoiceRow label={tr("editSheet.alignEdge")} value={pixelLook.px.railSide}
              onChange={(val) => pixelLook.write({ railSide: val === "right" ? "right" : "" })}
              options={[{ value: "left", label: tr("editSheet.left") }, { value: "right", label: tr("editSheet.right") }]} />
          </BarPart>
          <BarPart label={tr("editSheet.partContent")}>
            <LinkRow label={tr("editSheet.toolRailKeys")} onClick={() => setBar("actions")} />
          </BarPart>
        </>)}
      </div>)}

      {/* ── Timeline dock (pixel look, computer, Home) ── */}
      {shownBar === "pxdock" && (<div data-bar-section="pxdock">
        <BarPart label={tr("editSheet.show")} first>
          <SwitchRow label={tr("editSheet.barTimelineDock")} hint={tr("editSheet.barTimelineDockHint")}
            checked={pixelLook.px.dock} onChange={(on) => pixelLook.write({ dock: on ? true : "" })} />
        </BarPart>
        {pixelLook.px.dock && (
          <BarPart label={tr("editSheet.partContent")}>
            {PIXEL_DOCK_LAYERS.map((layer) => {
              const hidden = pixelLook.px.dockHidden;
              return (
                <SwitchRow key={layer.id} label={applyTerms(layer.label, terms)} checked={!hidden.includes(layer.id)}
                  onChange={(on) => {
                    const next = on ? hidden.filter((x) => x !== layer.id) : [...hidden, layer.id];
                    pixelLook.write({ dockHidden: next.length ? next : "" });
                  }} />
              );
            })}
          </BarPart>
        )}
      </div>)}

      {/* ── Bottom tabs ── */}
      {shownBar === "tabs" && (<div data-bar-section="tabs">
        <BarPart label={tr("editSheet.show")} first><BarShowSwitch barId="tabs" /></BarPart>
        <BarPart label={tr("editSheet.partSize")}>
          {v2Chrome ? tokenRow("stripH", "editSheet.barHeight") : (
            <SliderRow label={tr("editSheet.barHeight")} value={navIdx} fallback={navIdx}
              min={0} max={NAV_STEPS.length - 1} step={1} labels={NAV_STEPS.map((k) => tr(`editSheet.navH.${k}`))}
              onChange={(i) => { setAccessibilityNavHeight(NAV_STEPS[Math.round(i)]); refreshA11y(); }} />
          )}
        </BarPart>
        <BarPart label={tr("editSheet.partLook")}>
          <BarLookRows v2={v2} barId="tabs" alignX={alignX} />
        </BarPart>
        <BarPart label={tr("editSheet.partContent")}>
          {pageList(bottomIds, writeBottomBar, v2Chrome ? 6 : 5, true)}
        </BarPart>
      </div>)}

      {/* ── Sidebar / phone drawer (classic chrome) ── */}
      {!v2Chrome && shownBar === "sidebar" && (<div data-bar-section="sidebar">
        <BarPart label={tr("editSheet.partContent")} first>
          <p className="text-[0.6875rem] text-muted-foreground pb-1">{tr("editSheet.sidebarHint")}</p>
          {sidebarGroups.map((group) => (
            <div key={group.label} className="space-y-1 pt-2">
              <p className="text-[0.625rem] font-semibold uppercase tracking-wider text-muted-foreground px-1">{group.label}</p>
              {group.items.map((item, index) => (
                <ArrangeRow key={item.id} label={item.label}
                  checked={!sidebarHidden.has(item.id)}
                  onCheck={() => toggleSidebar(item.id)}
                  onUp={index === 0 ? null : () => moveSidebar(group, index, -1)}
                  onDown={index === group.items.length - 1 ? null : () => moveSidebar(group, index, 1)} />
              ))}
            </div>
          ))}
        </BarPart>
      </div>)}

      {/* ── Quick actions bar ── */}
      {shownBar === "actions" && (<div data-bar-section="actions">
        <BarPart label={tr("editSheet.show")} first><BarShowSwitch barId="actions" /></BarPart>
        <BarPart label={tr("editSheet.partPosition")}>
          <PillRow label={tr("editSheet.placement")} value={actionsMode}
            onChange={(val) => v2.setToken("actionsMode", val)} alignX={alignX}
            options={[
              { v: "bar", label: tr("editSheet.placementBar") },
              { v: "float", label: tr("editSheet.placementFloat") },
              { v: "bubble", label: tr("editSheet.placementBubble") },
            ]} />
          {/* No edge pill for float/bubble — they're freely repositioned by
              hold-and-drag, so a setting here just lied. */}
          {actionsMode === "bar" && (
            <PillRow label={tr("editSheet.actionsEdge")} value={v2.uiV2.tokens.actionsEdge ?? "bottom"}
              onChange={(val) => v2.setToken("actionsEdge", val)} alignX={alignX}
              options={[{ v: "bottom", label: tr("editSheet.bottom") }, { v: "top", label: tr("editSheet.top") }]} />
          )}
          {actionsMode === "bar" && (
            <PillRow label={tr("editSheet.actionsAttach")} value={v2.uiV2.tokens.actionsAttach ?? "float"}
              onChange={(val) => v2.setToken("actionsAttach", val)} alignX={alignX}
              options={[{ v: "float", label: tr("editSheet.attachFloat") }, { v: "attached", label: tr("editSheet.attachBar") }]} />
          )}
          {actionsMode === "bar" && (v2.uiV2.tokens.actionsEdge ?? "bottom") !== "top" && (
            <PillRow label={tr("editSheet.barsSwap")} value={v2.uiV2.tokens.barsSwap ?? "normal"}
              onChange={(val) => v2.setToken("barsSwap", val)} alignX={alignX} stacked
              options={[
                { v: "normal", label: tr("editSheet.barsSwapNormal") },
                { v: "swapped", label: tr("editSheet.barsSwapSwapped") },
              ]} />
          )}
          {actionsMode === "bar" && (
            <PillRow label={tr("editSheet.handleSides")} value={v2.uiV2.tokens.handleSides ?? "alters-left"}
              onChange={(val) => v2.setToken("handleSides", val)} alignX={alignX} stacked
              options={[
                { v: "alters-left", label: tr("editSheet.handleAltersLeft", { alters: terms.alters }) },
                { v: "alters-right", label: tr("editSheet.handleAltersRight", { alters: terms.alters }) },
              ]} />
          )}
        </BarPart>
        <BarPart label={tr("editSheet.partSize")}>
          {tokenRow("cmdSize", "editSheet.buttonSize")}
        </BarPart>
        <BarPart label={tr("editSheet.partLook")}>
          <BarLookRows v2={v2} barId="actions" alignX={alignX} />
        </BarPart>
        <BarPart label={tr("editSheet.partContent")}>
          {V2_COMMAND_KEYS.map((k) => {
            const on = v2.uiV2.commandKeys.includes(k.id);
            const idx = v2.uiV2.commandKeys.indexOf(k.id);
            const move = (dir) => {
              const next = [...v2.uiV2.commandKeys];
              const to = idx + dir;
              if (to < 0 || to >= next.length) return;
              [next[idx], next[to]] = [next[to], next[idx]];
              v2.setCommandKeys(next);
            };
            return (
              <div key={k.id} className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-border/40">
                <label className="flex items-center gap-2 flex-1 min-w-0 text-xs cursor-pointer">
                  <input type="checkbox" checked={on}
                    onChange={(e) => v2.setCommandKeys(e.target.checked
                      ? [...v2.uiV2.commandKeys, k.id]
                      : v2.uiV2.commandKeys.filter((x) => x !== k.id))}
                    className="w-3.5 h-3.5 rounded accent-primary" aria-label={applyTerms(k.label, terms)} />
                  <span className="truncate">{applyTerms(k.label, terms)}</span>
                </label>
                {on && (
                  <span className="flex gap-1 flex-shrink-0">
                    <button type="button" onClick={() => move(-1)} disabled={idx <= 0}
                      aria-label={`${applyTerms(k.label, terms)} ↑`}
                      className="w-7 h-7 rounded-md border border-border/50 text-muted-foreground hover:text-foreground disabled:opacity-30 flex items-center justify-center"><ChevronUpIcon className="w-3.5 h-3.5" /></button>
                    <button type="button" onClick={() => move(1)} disabled={idx < 0 || idx >= v2.uiV2.commandKeys.length - 1}
                      aria-label={`${applyTerms(k.label, terms)} ↓`}
                      className="w-7 h-7 rounded-md border border-border/50 text-muted-foreground hover:text-foreground disabled:opacity-30 flex items-center justify-center"><ChevronDownIcon className="w-3.5 h-3.5" /></button>
                  </span>
                )}
              </div>
            );
          })}
          <PillRow label={tr("editSheet.activeBubble")} value={v2.uiV2.tokens.activeBubble ?? "off"}
            onChange={(val) => v2.setToken("activeBubble", val)} alignX={alignX} stacked
            options={[
              { v: "off", label: tr("editSheet.activeOff") },
              { v: "when-active", label: tr("editSheet.activeWhen") },
              { v: "always", label: tr("editSheet.activeAlways") },
            ]} />
          {(v2.uiV2.tokens.activeBubble ?? "off") !== "off" && (
            <div className="pl-2 border-l border-border/30">
              <BarLookRows v2={v2} barId="active" alignX={alignX} />
            </div>
          )}
        </BarPart>
      </div>)}

      {/* ── Pinned alters bar ── */}
      {shownBar === "alters" && (<div data-bar-section="alters">
        <BarPart label={tr("editSheet.show")} first><BarShowSwitch barId="alters" /></BarPart>
        <BarPart label={tr("editSheet.partPosition")}>
          <PillRow label={tr("editSheet.placement")} value={pinnedPlace} stacked
            onChange={(val) => writePinnedBar(val === "bubble"
              ? { mode: "bubble", collapsed: false }
              : { mode: "bar", position: val, collapsed: false })} alignX={alignX}
            options={[
              { v: "top", label: tr("editSheet.top") }, { v: "bottom", label: tr("editSheet.bottom") },
              { v: "left", label: tr("editSheet.left") }, { v: "right", label: tr("editSheet.right") },
              { v: "bubble", label: tr("editSheet.placementBubble") },
            ]} />
          {(pinnedPlace === "top" || pinnedPlace === "bottom") && (
            <PillRow label={tr("editSheet.altersAttach")} value={pinnedBar.attached ? "attached" : "float"}
              onChange={(val) => writePinnedBar({ attached: val === "attached" })} alignX={alignX}
              options={[{ v: "float", label: tr("editSheet.attachFloat") }, { v: "attached", label: tr("editSheet.attachBar") }]} />
          )}
        </BarPart>
        <BarPart label={tr("editSheet.partSize")}>
          <SliderRow label={tr("editSheet.barHeight")}
            hint={pinnedCfg.barHeight > 0 ? undefined : tr("editSheet.fitIcons")}
            value={pinnedCfg.barHeight || 0} fallback={0} min={0} max={200} step={4}
            onChange={(v) => writePinnedCfg({ barHeight: Math.round(v) || 0 })} />
          <SliderRow label={tr("editSheet.iconSize")}
            value={pinnedCfg.chipSize ?? 48} fallback={48} min={14} max={88} step={2}
            onChange={(v) => writePinnedCfg({ chipSize: Math.round(v) })} />
          {pinnedCfg.barHeight > 0 && (
            <PillRow label={tr("editSheet.iconsSit")} value={pinnedLook.valign || "center"}
              onChange={(val) => writePinnedLook({ valign: val === "center" ? undefined : val })} alignX={alignX}
              options={[
                { v: "top", label: tr("editSheet.top") },
                { v: "center", label: tr("editSheet.middle") },
                { v: "bottom", label: tr("editSheet.bottom") },
              ]} />
          )}
        </BarPart>
        <BarPart label={tr("editSheet.partLook")}>
          <BarLookRows v2={v2} barId="alters" alignX={alignX}
            look={pinnedLook} write={writePinnedLook}
            onReset={() => writeSettings((fresh) => pinnedBarLookPatch(fresh, {}, { replace: true }))} />
        </BarPart>
        {/* Pins, order, names, fronting emphasis, front levels — the same
            panel the Alters page uses for its pinned row. */}
        <BarPart label={tr("editSheet.partContent")}>
          <PinnedAltersConfigPanel />
        </BarPart>
      </div>)}

      {/* ── Side rail (new UI, wide screens) ── */}
      {v2Chrome && shownBar === "rail" && (
        <div data-bar-section="rail">
          <BarPart label={tr("editSheet.show")} first><BarShowSwitch barId="rail" /></BarPart>
          <BarPart label={tr("editSheet.partPosition")}>
            <PillRow label={tr("editSheet.alignEdge")} value={v2.uiV2.tokens.railSide ?? "left"}
              onChange={(val) => v2.setToken("railSide", val)} alignX={alignX}
              options={[{ v: "left", label: tr("editSheet.left") }, { v: "right", label: tr("editSheet.right") }]} />
          </BarPart>
          <BarPart label={tr("editSheet.partSize")}>
            {tokenRow("railW", "editSheet.barWidth")}
          </BarPart>
          <BarPart label={tr("editSheet.partLook")}>
            <BarLookRows v2={v2} barId="rail" alignX={alignX} />
          </BarPart>
          <BarPart label={tr("editSheet.partContent")}>
            <PillRow label={tr("editSheet.railContent")} value={v2.uiV2.tokens.railActions ?? "labels"}
              onChange={(val) => v2.setToken("railActions", val)} alignX={alignX}
              options={[{ v: "labels", label: tr("editSheet.labels") }, { v: "icons", label: tr("editSheet.icons") }]} />
          </BarPart>
        </div>
      )}
      {/* Reset the bar on screen: its look, show flag, size and contents,
          back to the app's defaults. Confirms first. */}
      <ResetRow label={tr("editSheet.resetBar")} onReset={async () => {
        const ok = await confirm({ title: tr("editSheet.resetTabTitle"), body: tr("editSheet.resetBarBody"), confirmLabel: tr("editSheet.resetConfirm"), destructive: true });
        if (!ok) return;
        // Which keys this bar's reset clears; applied to the FRESH ui_v2
        // below, so a change made a moment ago elsewhere is kept.
        const drop = { looks: [], tokens: [], bars: [] };
        const patch = {};
        if (shownBar === "top") {
          drop.looks.push("top"); drop.tokens.push("statusH");
          patch.topBar = null; patch.appsView = "grid"; patch.appsIcon = "";
          await writeSettings((fresh) => ({ wave_color_key: null, wave_color_custom: null, ...(v2Chrome ? {} : { navigation_config: { ...navOf(fresh), topBar: DEFAULT_CONFIG.topBar } }) }));
        } else if (shownBar === "tabs") {
          drop.looks.push("tabs"); drop.tokens.push("stripH"); drop.bars.push("tabs");
          if (!v2Chrome) { setAccessibilityNavHeight("default"); refreshA11y(); }
          await writeSettings((fresh) => ({ navigation_config: { ...navOf(fresh), bottomBar: DEFAULT_CONFIG.bottomBar } }));
        } else if (shownBar === "actions") {
          drop.looks.push("actions", "active"); drop.bars.push("actions");
          drop.tokens.push("cmdSize", "actionsMode", "actionsEdge", "actionsAttach", "barsSwap", "handleSides", "activeBubble");
          patch.commandKeys = null;
        } else if (shownBar === "alters") {
          drop.looks.push("alters");
          await writeSettings((fresh) => pinnedBarLookPatch(fresh, {}, { replace: true }));
        } else if (shownBar === "rail") {
          drop.looks.push("rail"); drop.bars.push("rail"); drop.tokens.push("railW", "railSide", "railActions");
        } else if (shownBar === "status") {
          await pixelLook.write({ statusBar: "", statusHidden: "" });
        } else if (shownBar === "pxrail") {
          await pixelLook.write({ rail: "", railSide: "" });
        } else if (shownBar === "pxdock") {
          await pixelLook.write({ dock: "", dockHidden: "" });
        } else if (shownBar === "sidebar") {
          await writeSettings((fresh) => ({ navigation_config: { ...navOf(fresh), sidebar: {} } }));
        }
        await v2.write((ui) => {
          const looks = { ...(ui.barLooks || {}) };
          const tokens = { ...(ui.tokens || {}) };
          const bars = { ...(ui.bars || {}) };
          for (const k of drop.looks) delete looks[k];
          for (const k of drop.tokens) delete tokens[k];
          for (const k of drop.bars) delete bars[k];
          const next = { ...patch, barLooks: looks, tokens, bars };
          for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
          return next;
        });
      }} />
      <IconPicker open={!!iconFor} onClose={() => setIconFor(null)}
        title={iconFor ? `Icon for ${iconFor.label}` : "Choose an icon"}
        current={iconFor ? (v2.uiV2.icons?.[iconFor.kind]?.[iconFor.id]?.iconName || "") : ""}
        onPick={(o) => { if (iconFor) v2.setIcon(iconFor.kind, iconFor.id, o); }} />
    </div>
  );
}

// ── COLORS section — the eight roles from the wireframe ───────────────
const COLOR_ROLES = [
  ["bg", "editSheet.colorBackground"], ["surface", "editSheet.colorSurface"],
  ["primary", "editSheet.colorPrimary"], ["secondary", "editSheet.colorSecondary"],
  ["muted", "editSheet.colorMuted"],
  ["text-primary", "editSheet.colorTextBody"], ["text-secondary", "editSheet.colorTextHeader"],
];

// A pixel-look colour as drawn right now (hex), for the greyed swatch.
function readPxLive(cssVar) {
  try {
    const probe = document.createElement("span");
    probe.style.color = `var(${cssVar})`;
    probe.style.display = "none";
    document.documentElement.appendChild(probe);
    const rgb = getComputedStyle(probe).color;
    probe.remove();
    const m = rgb.match(/\d+(\.\d+)?/g);
    if (!m || m.length < 3) return "#888888";
    return "#" + m.slice(0, 3).map((n) => Math.round(Number(n)).toString(16).padStart(2, "0")).join("");
  } catch { return "#888888"; }
}

function ColourTab({ children, v2, onResetBackground = null }) {
  const pixel = usePixelLook();
  const tr = useT();
  const {
    themeMode, selectedTheme, customColors, updateCustomColorsFull, clearCustomColors,
    allPresets, userCustomPresets,
  } = useTheme();
  const isDark = themeMode === "dark" ||
    (themeMode === "system" && typeof document !== "undefined" && document.documentElement.classList.contains("dark"));

  const readCss = (k) => {
    try {
      return getComputedStyle(document.documentElement).getPropertyValue(`--color-${k}`).trim() || "#888888";
    } catch { return "#888888"; }
  };

  // The swatches must show what the UI is ACTUALLY using right now, so
  // re-read the live CSS whenever the theme inputs change (same pattern
  // as the classic editor) instead of trusting a stale first read.
  const [, setLiveTick] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setLiveTick((t) => t + 1));
    return () => cancelAnimationFrame(id);
  }, [customColors, selectedTheme, themeMode, isDark]);

  // Seed a full two-mode draft the first time any swatch changes, exactly
  // like the classic editor — so editing one role never clears the others.
  const seedDraft = () => {
    const presetColors = allPresets[selectedTheme] || userCustomPresets[selectedTheme];
    const light = { ...(customColors?.light || presetColors?.light || {}) };
    const dark = { ...(customColors?.dark || presetColors?.dark || {}) };
    for (const [k] of COLOR_ROLES) {
      if (!light[k]) light[k] = isDark ? "#888888" : readCss(k);
      if (!dark[k]) dark[k] = isDark ? readCss(k) : "#888888";
    }
    return { light, dark };
  };

  const current = (k) => {
    const src = customColors || allPresets[selectedTheme] || userCustomPresets[selectedTheme];
    const mode = src ? (isDark ? src.dark : src.light) : null;
    return (mode && mode[k]) || readCss(k);
  };

  const write = (k, nextValue) => {
    const draft = customColors ? { light: { ...customColors.light }, dark: { ...customColors.dark } } : seedDraft();
    draft[isDark ? "dark" : "light"][k] = nextValue;
    updateCustomColorsFull(draft.light, draft.dark);
  };

  return (
    <div>
      <Group title={tr("editSheet.groupAppColours")} first>
        {COLOR_ROLES.map(([key, labelKey]) => {
          const { hex, alpha } = splitHexAlpha(current(key));
          return (
            <ColourRow key={key} label={tr(labelKey)} value={hex || "#888888"}
              onChange={(h) => write(key, joinHexAlpha(h, alpha))}
              opacity={{ value: alpha, onChange: (a) => write(key, joinHexAlpha(hex || readCss(key), a)) }} />
          );
        })}
        {/* HIGHLIGHT — the new UI's own accent (--v2-accent): page dots,
            active tab, focus rings, chip highlights, the Peek ring. It
            follows Primary unless set here — this tile is what was
            missing when "the UI has this blue but I can't find it in the
            colors": the token existed, the grid didn't show it. */}
        {v2 && (() => {
          const stored = v2.uiV2.tokens.accent || "";
          const following = !stored;
          const shown = stored || readCss("primary");
          const { hex, alpha } = splitHexAlpha(shown);
          return (
            <ColourRow key="v2-highlight" label={tr("editSheet.colorHighlight")}
              hint={following ? tr("editSheet.followsPrimary") : null}
              value={following ? "" : hex} live={hex || "#888888"}
              onChange={(h) => v2.setToken("accent", joinHexAlpha(h, alpha))}
              opacity={{ value: alpha, onChange: (a) => v2.setToken("accent", joinHexAlpha(hex || readCss("primary"), a)) }}
              onClear={() => v2.setToken("accent", "")}
              extraAction={following ? null : { label: tr("editSheet.followPrimary"), onClick: () => v2.setToken("accent", "") }} />
          );
        })()}
      </Group>
      {/* Pixel look on: the colours it draws its frame with (outline, title
          bars, the page floor). Unset = mixed from the app colours above. */}
      {pixel.on && (
        <Group title={tr("editSheet.groupPixelColours")}>
          {[["outline", "editSheet.pixelOutline", "--px-line"], ["titleBar", "editSheet.pixelTitleBar", "--px-bar"],
            ["floorTop", "editSheet.pixelFloorTop", "--px-floor-top-live"], ["floorBottom", "editSheet.pixelFloorBottom", "--px-sunk"]].map(([key, labelKey, liveVar]) => (
            <ColourRow key={key} label={tr(labelKey)} value={pixel.px[key] || ""} live={readPxLive(liveVar)}
              onChange={(h) => pixel.write({ [key]: splitHexAlpha(h).hex || h })}
              onClear={() => pixel.write({ [key]: "" })} />
          ))}
        </Group>
      )}
      {children}
      <ResetRow label={tr("editSheet.resetTab")} onReset={async () => {
        const ok = await confirm({ title: tr("editSheet.resetTabTitle"), body: tr("editSheet.resetColourBody"), confirmLabel: tr("editSheet.resetConfirm"), destructive: true });
        if (!ok) return;
        if (pixel.on) await pixel.write({ outline: "", titleBar: "", floorTop: "", floorBottom: "" });
        clearCustomColors();
        if (v2) v2.setToken("accent", "");
        onResetBackground?.();
      }} />
    </div>
  );
}

// ── BACKGROUND section ─────────────────────────────────────────────────

function ImageSlot({ url, onPick, onClear, title }) {
  const resolved = useResolvedAvatarUrl(url || "");
  return (
    <span className="flex items-center gap-1.5">
      {/* Preview only when an image exists — an always-there empty square
          read as a broken color picker. */}
      {resolved && (
        <span className="w-8 h-8 rounded-lg border border-border overflow-hidden flex items-center justify-center bg-muted/30">
          <img src={resolved} alt="" className="w-full h-full object-cover" />
        </span>
      )}
      <AssetButton onPick={onPick} title={title} allowFolders />
      {url && (
        <button type="button" onClick={onClear} aria-label={`${title} — clear`}
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:text-destructive">
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </span>
  );
}

// Rendered INSIDE the "Colors & background" section (the user's call —
// one section for everything painted, not two).
function BackgroundBlock({ background, onChange, wallpaper }) {
  const tr = useT();
  const bg = background;
  const patch = (p) => onChange({ ...bg, ...p });
  const patchGrad = (p) => patch({ gradient: { ...bg.gradient, ...p } });

  const POSITIONS = ["cover", "fill", "tile", "stretch", "center"];

  // Wallpaper folders — a folder instead of one image rotates on each
  // app open (the legacy wallpaper's headline feature, kept here now
  // that the pill row is gone).
  const { data: allAssets = [] } = useQuery({
    ...sharedList("imageAssets"),
  });
  const assetFolders = useMemo(
    () => [...new Set(allAssets.map((a) => a.folder).filter(Boolean))].sort(),
    [allAssets]
  );
  const wall = wallpaper || {};

  // NO type selector — the type is inferred from what's in the boxes
  // (the user's design): one box with a color = flat; one box with an
  // image = full-page image (the wallpaper); press the + box and it
  // becomes a gradient, each box holding a color OR an image.
  const layers = bg.type === "gradient"
    ? bg.gradient.stops.map((s) => ({ color: s.color || "", image: s.image || "" }))
    : bg.type === "flat"
      ? [{ color: bg.flat.color || "", image: bg.flat.image || "" }]
      : bg.type === "image"
        ? [{ color: "", image: bg.image.url || "" }]
        // Legacy wallpaper appears as the single box's image, so nothing
        // a user set before this UI existed goes invisible.
        : [{ color: "", image: wall.url || "" }];

  // Where single-image settings (position / rotation folder) live —
  // carried over from the legacy wallpaper the first time it's touched.
  const imageCfg = bg.type === "image"
    ? bg.image
    : { url: wall.url || "", position: "cover", folder: wall.folder || "", mode: wall.mode || "random" };

  const readCssBg = () => {
    try { return getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim() || "#222233"; }
    catch { return "#222233"; }
  };

  const writeLayers = (next) => {
    const clean = next.map((l) => ({ color: l.color || "", image: l.image || "" }));
    if (clean.length >= 2) {
      patch({ type: "gradient", gradient: { ...bg.gradient, stops: clean } });
      return;
    }
    const L = clean[0] || { color: "", image: "" };
    if (L.image) patch({ type: "image", image: { ...imageCfg, url: L.image } });
    else if (L.color) patch({ type: "flat", flat: { color: L.color, image: "" } });
    else patch({ type: "none" });
  };
  const setLayer = (i, l) => writeLayers(layers.map((s, j) => (j === i ? l : s)));

  const isGradient = layers.length >= 2;
  const singleImage = !isGradient && !!layers[0].image;

  return (
    <Group title={tr("editSheet.background")}>
      <div className="space-y-1.5 py-1">
        {layers.map((s, i) => {
          const { hex, alpha } = splitHexAlpha(s.color);
          return (
            <div key={i} className="flex items-center gap-2">
              {isGradient && (
                <span className="text-xs text-muted-foreground w-4 flex-shrink-0 tabular-nums">{i + 1}</span>
              )}
              <ColorPicker compact label={tr("editSheet.background")}
                value={hex || readCssBg()}
                onChange={(h) => setLayer(i, { color: joinHexAlpha(h, alpha), image: "" })}
                opacity={{
                  value: alpha,
                  onChange: (a) => setLayer(i, { color: joinHexAlpha(hex || readCssBg(), a), image: "" }),
                }} />
              <ImageSlot url={s.image} title={tr("editSheet.bgImage")}
                onPick={(url) => setLayer(i, { color: "", image: url })}
                onClear={() => setLayer(i, { ...s, image: "" })} />
              {isGradient && (
                <button type="button" aria-label={tr("editSheet.gradRemoveStop")}
                  onClick={() => writeLayers(layers.filter((_, j) => j !== i))}
                  className="w-7 h-7 flex items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:text-destructive">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              {/* The + box: press to grow into a gradient (their spec —
                  "a box with a plus sign in it"). */}
              {i === layers.length - 1 && (
                <button type="button" aria-label={tr("editSheet.gradAddStop")} title={tr("editSheet.gradAddStop")}
                  onClick={() => writeLayers([...layers, { color: "#888888", image: "" }])}
                  className="w-8 h-8 rounded-lg border border-dashed border-border/70 text-muted-foreground hover:text-foreground flex items-center justify-center ml-auto">
                  <Plus className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {isGradient && (
        <div className="space-y-1 py-1">
          <PillRow label={tr("editSheet.gradShape")} value={bg.gradient.shape}
            onChange={(v) => patchGrad({ shape: v })}
            options={[{ v: "linear", label: tr("editSheet.gradLinear") }, { v: "radial", label: tr("editSheet.gradRadial") }]} />
          {bg.gradient.shape === "linear" && (
            <SliderRow label={tr("editSheet.gradAngle")} value={bg.gradient.angle} fallback={135} min={0} max={360} step={15} unit="°"
              onChange={(v) => patchGrad({ angle: Math.round(v) })} />
          )}
          <SliderRow label={tr("editSheet.gradStrength")} value={bg.gradient.strength} fallback={100} min={0} max={100} step={5} unit="%"
            onChange={(v) => patchGrad({ strength: Math.round(v) })} />
        </div>
      )}

      {singleImage && (
        <div className="space-y-1 py-1">
          <PillRow stacked label={tr("editSheet.bgPosition")} value={imageCfg.position || "cover"}
            onChange={(v) => patch({ type: "image", image: { ...imageCfg, position: v } })}
            options={POSITIONS.map((p) => ({ v: p, label: tr(`editSheet.pos.${p}`) }))} />
          {assetFolders.length > 0 && (
            <Row label={tr("editSheet.wallFolder")} align="start">
              <span className="block w-[11.5rem] max-w-full">
                <SearchableSelect
                  value={imageCfg.folder || null}
                  onChange={(folder) => patch({ type: "image", image: { ...imageCfg, folder: folder || "" } })}
                  options={assetFolders.map((f) => ({ id: f, label: f }))}
                  placeholder={tr("editSheet.wallFolderNone")}
                  searchPlaceholder={tr("editSheet.wallFolderNone")}
                  allowClear
                />
              </span>
            </Row>
          )}
          {imageCfg.folder && (
            <PillRow label={tr("editSheet.wallMode")} value={imageCfg.mode === "sequential" ? "sequential" : "random"}
              onChange={(v) => patch({ type: "image", image: { ...imageCfg, mode: v } })}
              options={[
                { v: "random", label: tr("editSheet.wallShuffle") },
                { v: "sequential", label: tr("editSheet.wallInOrder") },
              ]} />
          )}
        </div>
      )}

      {/* Audio background = the page song (same controls as profile music). */}
      <StackedRow label={tr("editSheet.pageSong")}>
        <ProfileSongPicker value={bg.audio} onChange={(song) => patch({ audio: song })} subjectLabel="page" />
      </StackedRow>
    </Group>
  );
}

// ── PRESETS section ────────────────────────────────────────────────────
// Rides the theme-preset store — the store that already applies a linked
// preset when an alter starts fronting.
const SIZE_TOKEN_IDS = ["contentW", "radius", "borderW", "density", "stripH", "cmdSize", "railW", "statusH", "alignX", "alignY", "headerScale", "bodyStyle", "headerStyle"];

function StylesTab({ v2 }) {
  const tr = useT();
  const terms = useTerms();
  const formatAlter = useAlterLabel();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const {
    themeMode, selectedTheme, customColors, allPresets,
    userCustomPresets, saveCustomPreset, deleteUserPreset,
    alterThemeLinks, linkAlterTheme, unlinkAlterTheme,
    clearCustomColors, setSelectedTheme, setThemeMode, updateCustomColorsFull,
  } = useTheme();
  const { data: alters = [] } = useQuery({ queryKey: ["alters"], queryFn: () => base44.entities.Alter.list() });
  const { data: settingsRows = [] } = useQuery({ queryKey: ["systemSettings"], queryFn: () => base44.entities.SystemSettings.list() });
  const settingsRow = pickPrimarySystemSettings(settingsRows) || null;
  // The board this sheet was opened on — the home screen or the widget
  // board (v0.277.0: this was always the widget board, so a change made
  // while editing the home screen landed somewhere else).
  const homeField = useBoardField();
  const currentStyleMode = settingsRow?.[homeField]?.styleMode || "current";

  // ONE list, TWO tabs (the user's call — "one thing, maybe two: style
  // vs layout/size"). Style = colours + widget look; Layout = UI size,
  // size tokens, home-board arrangement. Every source (built-in themes,
  // your saved presets, widget styles) lives in the same list, told apart
  // by a small tag — no more four stacked sub-lists.
  const [tab, setTab] = useState("style");
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  // Every part a preset can capture — the union of the old Appearance
  // form's eleven and this sheet's four, since both wrote the same store.
  // Terms, navigation and banner are off by default so a colour theme
  // doesn't quietly rearrange the app when it loads.
  const [parts, setParts] = useState({
    colors: true, fonts: true, size: false, widgets: false, layout: false,
    wave: false, corner: false, navigation: false, terms: false, banner: false,
  });
  const [linkAlterId, setLinkAlterId] = useState("");
  const [renaming, setRenaming] = useState(null); // { from, to }
  const [notesFor, setNotesFor] = useState(null);
  const [linkingFor, setLinkingFor] = useState(null); // preset name
  // Applying a THEME also restyles the widgets to match it (persisted;
  // off = a theme only changes colours and your widget style stays put).
  const [themeRestylesWidgets, setThemeRestylesWidgets] = useState(() => {
    try { return localStorage.getItem("symphony_presets_theme_restyles_widgets") === "1"; } catch { return false; }
  });
  const toggleThemeRestyles = () => {
    const next = !themeRestylesWidgets;
    setThemeRestylesWidgets(next);
    try { localStorage.setItem("symphony_presets_theme_restyles_widgets", next ? "1" : "0"); } catch { /* fine */ }
  };

  const isDark = themeMode === "dark" ||
    (themeMode === "system" && typeof document !== "undefined" && document.documentElement.classList.contains("dark"));

  // Setup packs saved from previous imports (SystemSettings.ui_v2_setup_packs).
  const savedPacks = Array.isArray(settingsRow?.ui_v2_setup_packs) ? settingsRow.ui_v2_setup_packs : [];
  const openPackSheet = (packTab) => {
    if (location.pathname === "/") {
      window.dispatchEvent(new CustomEvent("os-v2-pack-sheet", { detail: { tab: packTab } }));
    } else {
      try { sessionStorage.setItem("symphony_v2_pack-sheet", packTab); } catch { /* storage off */ }
      navigate("/");
    }
  };
  const applySavedPack = async (pk) => {
    if (!settingsRow?.id) return;
    try {
      const patch = buildApplyPatch({ pack: pk, which: { layout: true, widgetStyles: true, uiTheme: true }, settingsRow, homeField });
      await writeSettingsWithBoards(settingsRow, patch);
      qc.invalidateQueries({ queryKey: ["systemSettings"] });
      applyAppTheme(pk.types?.uiTheme?.appTheme);
      toast.success(`${pk.title || "Pack"} applied`);
    } catch (e) { toast.error(e?.message || "Couldn't apply the pack"); }
  };
  const downloadSavedPack = async (pk) => {
    const blob = new Blob([packToJson(pk)], { type: "application/json" });
    const filename = `${(pk.title || "symphony-setup").replace(/[^\w-]+/g, "-").toLowerCase()}.symphony-pack.json`;
    const res = await savePackFile(blob, filename);
    if (res?.result === "failed") toast.error("Couldn't save the file");
    else if (res?.result === "downloaded" && res.location) toast.success(`Saved to ${res.location}`);
  };
  const deleteSavedPack = async (pk) => {
    if (!settingsRow?.id) return;
    try {
      await writeSettingsRow((fresh) => ({
        ui_v2_setup_packs: (Array.isArray(fresh.ui_v2_setup_packs) ? fresh.ui_v2_setup_packs : savedPacks).filter((x) => x?.id !== pk.id),
      }), { queryClient: qc });
    } catch (e) { toast.error(e?.message || "Couldn't delete"); }
  };

  const snapshotColors = () => {
    const src = customColors || allPresets[selectedTheme] || userCustomPresets[selectedTheme] || {};
    const readAll = () => {
      const out = {};
      for (const [k] of COLOR_ROLES) {
        try { out[k] = getComputedStyle(document.documentElement).getPropertyValue(`--color-${k}`).trim() || "#888888"; }
        catch { out[k] = "#888888"; }
      }
      return out;
    };
    const live = readAll();
    return {
      light: { ...(src.light || (isDark ? {} : live)) },
      dark: { ...(src.dark || (isDark ? live : {})) },
    };
  };

  const anyPart = Object.values(parts).some(Boolean);

  // ── Undo history ────────────────────────────────────────────────
  // Everything an apply can touch, captured as a preset payload BEFORE
  // each apply — one tap brings the whole previous look back.
  const captureCurrentLook = () => {
    const snap = snapshotColors();
    return {
      light: snap.light, dark: snap.dark, themeMode,
      fontSize: getAccessibilitySettings().fontSize || "default",
      font: getAccessibilitySettings().fontFamily || "",
      headingFont: getAccessibilitySettings().headingFont || "",
      uiV2Tokens: Object.fromEntries(SIZE_TOKEN_IDS.filter((id) => v2.uiV2.tokens[id] !== undefined).map((id) => [id, v2.uiV2.tokens[id]])),
      uiV2HomeLook: captureHomeLook(settingsRow?.[homeField]),
      uiV2HomeLayout: captureHomeLayout(settingsRow?.[homeField]),
    };
  };
  const [history, setHistory] = useState(() => listLookHistory());
  useEffect(() => {
    const on = () => setHistory(listLookHistory());
    window.addEventListener("symphony-look-history", on);
    return () => window.removeEventListener("symphony-look-history", on);
  }, []);
  const [historyOpen, setHistoryOpen] = useState(false);
  const restoreEntry = async (entry) => {
    // Restoring is itself undoable.
    pushLookHistory("Before restore", captureCurrentLook());
    await applyPayload(entry.payload);
    toast.success(`Restored “${entry.label}”`);
  };
  const snapshotThen = (label) => {
    const entry = pushLookHistory(label, captureCurrentLook());
    if (entry) {
      toast.success(`Applied ${label}`, { action: { label: "Undo", onClick: () => restoreEntry(entry) } });
    }
  };
  const doSave = (label) => {
    const trimmed = (label || "").trim();
    if (!trimmed || !anyPart) return;
    const payload = {};
    if (parts.colors) {
      const snap = snapshotColors();
      payload.light = snap.light;
      payload.dark = snap.dark;
      payload.themeMode = themeMode;
    }
    if (parts.fonts) {
      payload.font = getAccessibilitySettings().fontFamily || "";
      payload.headingFont = getAccessibilitySettings().headingFont || "default";
      // Label mode rides with the typography identity, as it always did.
      if (settingsRow?.alter_label_mode) payload.alterLabelMode = settingsRow.alter_label_mode;
    }
    if (parts.size) {
      payload.fontSize = getAccessibilitySettings().fontSize || "default";
      payload.uiV2Tokens = Object.fromEntries(
        SIZE_TOKEN_IDS.filter((id) => v2.uiV2.tokens[id] !== undefined).map((id) => [id, v2.uiV2.tokens[id]])
      );
    }
    if (parts.wave) {
      payload.waveColorKey = readWaveColorKey(settingsRow);
      if (typeof settingsRow?.wave_color_custom === "string") payload.waveColorCustom = settingsRow.wave_color_custom;
    }
    if (parts.corner && settingsRow?.corner_mode) payload.cornerMode = settingsRow.corner_mode;
    if (parts.navigation && settingsRow?.navigation_config) payload.navigationConfig = settingsRow.navigation_config;
    if (parts.terms) payload.terms = { system: terms.system, alter: terms.alter, switch: terms.switch, front: terms.front };
    if (parts.banner) {
      payload.banner = {
        system_banner_url: settingsRow?.system_banner_url ?? null,
        system_banner_height: settingsRow?.system_banner_height,
        system_banner_position: settingsRow?.system_banner_position,
        system_banner_framing: settingsRow?.system_banner_framing,
        system_banner_scope: settingsRow?.system_banner_scope,
      };
    }
    // Widget look + board layout use the SAME parts the Settings →
    // Appearance preset form saves, so a preset saved here and one saved
    // there are the same kind of thing (and both apply through the shared
    // applyHomePresetToBoard helper).
    if (parts.widgets) {
      payload.uiV2HomeLook = captureHomeLook(settingsRow?.[homeField]);
    }
    if (parts.layout) {
      payload.uiV2HomeLayout = captureHomeLayout(settingsRow?.[homeField]);
    }
    // Which board the home parts came from, so applying the preset when
    // someone starts fronting lands them on the same board.
    if (parts.widgets || parts.layout) payload.homeField = homeField;
    saveCustomPreset(trimmed, payload);
    if (linkAlterId) linkAlterTheme(linkAlterId, trimmed);
    setName(""); setLinkAlterId("");
  };

  // Widget-look entries write the board's default style (styleMode).
  const applyWidgetStyle = async (st, { skipSnapshot = false } = {}) => {
    if (!settingsRow?.id) return;
    if (!skipSnapshot) snapshotThen(st.label || "widget style");
    const patch = {};
    if (st.themeName) {
      const styleId = `theme-${st.themeName}`;
      const others = resolveUserStyles(settingsRow.ui_v2_styles).filter((x) => x.id !== styleId);
      patch.ui_v2_styles = [...others, { id: styleId, label: st.label, look: st.look }];
    }
    await writeBoard(settingsRow, homeField, (cur) => ({ ...(cur || {}), styleMode: st.id }), { extra: patch });
    qc.invalidateQueries({ queryKey: ["systemSettings"] });
  };

  // `presetName`: set when the payload came from a NAMED preset (theme
  // selection tracks it, and the restyle-widgets checkbox applies); a
  // history snapshot has none.
  const applyPayload = async (preset, presetName = "") => {
    if (!preset) return;
    if (preset.light || preset.dark) {
      clearCustomColors();
      if (presetName) setSelectedTheme(presetName);
      else updateCustomColorsFull(preset.light || {}, preset.dark || {});
    }
    if (preset.themeMode) setThemeMode(preset.themeMode);
    if (preset.fontSize) setAccessibilityFontSize(preset.fontSize);
    if (preset.font !== undefined) setAccessibilityFontFamily(preset.font);
    if (preset.headingFont !== undefined) setAccessibilityHeadingFont(preset.headingFont);
    const patch = {};
    // The preset's display tokens go onto the FRESH ui_v2 (below), so a
    // change made a moment ago isn't undone.
    const tokens = preset.uiV2Tokens && typeof preset.uiV2Tokens === "object" ? preset.uiV2Tokens : null;
    // The parts the old Appearance form saved — only the keys the preset
    // carries are touched, so a colours-only preset leaves the rest alone.
    if (preset.terms) {
      patch.term_system = preset.terms.system || "system";
      patch.term_alter = preset.terms.alter || "alter";
      patch.term_switch = preset.terms.switch || "switch";
      patch.term_front = preset.terms.front || "front";
    }
    if (preset.waveColorKey && WAVE_COLOR_KEYS.includes(preset.waveColorKey)) {
      patch.wave_color_key = preset.waveColorKey;
      patch.wave_color_custom = preset.waveColorCustom || null;
    } else if (preset.waveColorCustom) {
      patch.wave_color_custom = preset.waveColorCustom;
    }
    if (preset.cornerMode) patch.corner_mode = preset.cornerMode;
    if (preset.alterLabelMode) patch.alter_label_mode = preset.alterLabelMode;
    if (preset.navigationConfig) patch.navigation_config = preset.navigationConfig;
    if (Array.isArray(preset.dashboardLayout)) patch.dashboard_layout = preset.dashboardLayout;
    if (preset.experimentalHome && typeof preset.experimentalHome === "object") patch.experimental_home = preset.experimentalHome;
    if (preset.banner && typeof preset.banner === "object") {
      for (const k of ["system_banner_url", "system_banner_height", "system_banner_position", "system_banner_framing", "system_banner_scope"]) {
        if (preset.banner[k] !== undefined) patch[k] = preset.banner[k];
      }
    }
    if (settingsRow?.id && (tokens || Object.keys(patch).length)) {
      await writeSettingsRow((fresh) => {
        if (!tokens) return patch;
        const ui = fresh.ui_v2 && typeof fresh.ui_v2 === "object" ? fresh.ui_v2 : {};
        return { ...patch, ui_v2: { ...ui, tokens: { ...(ui.tokens || {}), ...tokens } } };
      }, { queryClient: qc });
    }
    // The board part goes through the shared writer: applied to the board
    // as it is now and stamped, so the next sync can't quietly undo it.
    if (settingsRow?.id && applyHomePresetToBoard(preset, settingsRow?.[homeField])) {
      await writeBoard(settingsRow, homeField, (cur) => applyHomePresetToBoard(preset, cur));
      qc.invalidateQueries({ queryKey: ["systemSettings"] });
    }
    // A theme brings its widget look along only when the user asked for it.
    if (presetName && themeRestylesWidgets && allPresets[presetName] && (preset.light || preset.dark)) {
      await applyWidgetStyle({
        themeName: presetName, id: `${USER_STYLE_PREFIX}theme-${presetName}`, label: presetName, look: themeToLook(preset, isDark),
      }, { skipSnapshot: true });
    }
  };
  const applyPreset = async (presetName) => {
    const preset = allPresets[presetName] || userCustomPresets[presetName];
    if (!preset) return;
    snapshotThen(presetName);
    await applyPayload(preset, presetName);
  };

  const renamePreset = (from, to) => {
    const trimmed = (to || "").trim();
    if (!trimmed || trimmed === from || !userCustomPresets[from]) return;
    saveCustomPreset(trimmed, userCustomPresets[from]);
    for (const [alterId, linked] of Object.entries(alterThemeLinks || {})) {
      if (linked === from) linkAlterTheme(alterId, trimmed);
    }
    deleteUserPreset(from);
    setRenaming(null);
  };
  const duplicatePreset = (from) => {
    if (!userCustomPresets[from]) return;
    let copy = `${from} 2`;
    let n = 2;
    while (userCustomPresets[copy]) copy = `${from} ${++n}`;
    saveCustomPreset(copy, JSON.parse(JSON.stringify(userCustomPresets[from])));
  };
  const removePreset = (pname) => {
    for (const [alterId, l] of Object.entries(alterThemeLinks || {})) {
      if (l === pname) unlinkAlterTheme(alterId);
    }
    deleteUserPreset(pname);
  };

  const alterOptions = useMemo(
    () => alters.filter((a) => !a.is_archived).map((a) => ({ id: a.id, label: formatAlter(a), color: a.color })),
    [alters, formatAlter]
  );
  const linkedAlterNames = (presetName) => Object.entries(alterThemeLinks || {})
    .filter(([, linked]) => linked === presetName)
    .map(([alterId]) => alterOptions.find((o) => o.id === alterId)?.label)
    .filter(Boolean);

  // What a saved preset touches, as short tags — the one honest way to
  // tell "colours only" from "everything" in a single mixed list.
  const coverageOf = (preset) => {
    const covers = [];
    if (preset.light || preset.dark) covers.push({ id: "colors", label: tr("editSheet.partColor") });
    if (preset.uiV2HomeLook || preset.uiV2HomeDesktopLook || preset.uiV2Home) covers.push({ id: "widgets", label: tr("editSheet.partWidgets") });
    if (preset.fontSize || preset.uiV2Tokens || preset.font) covers.push({ id: "size", label: tr("editSheet.partSize") });
    if (preset.uiV2HomeLayout || preset.uiV2HomeDesktopLayout || preset.uiV2Home || preset.dashboardLayout) covers.push({ id: "layout", label: tr("editSheet.partLayout") });
    if (preset.terms || preset.navigationConfig || preset.banner || preset.waveColorKey || preset.waveColorCustom || preset.cornerMode) covers.push({ id: "other", label: tr("editSheet.partOther") });
    // A preset that saved none of the above (only terms, navigation,
    // banner, wave or corner) used to show on NEITHER tab — the user's
    // own preset just vanished from the list. List it under Style.
    if (!covers.length) covers.push({ id: "colors", label: tr("editSheet.partOther") });
    return covers;
  };
  const isStylePreset = (c) => c.some((x) => x.id === "colors" || x.id === "widgets");
  const isLayoutPreset = (c) => c.some((x) => x.id === "size" || x.id === "layout");

  // The merged list.
  const userWidgetStyles = resolveUserStyles(settingsRow?.ui_v2_styles).filter((st) => !String(st.id).startsWith("theme-"));
  const rows = [];
  // Each built-in theme is TWO rows — its light and its dark version —
  // because the new UI has no separate mode toggle (the user's call:
  // split them instead of linking them).
  for (const pname of Object.keys(allPresets)) {
    const preset = allPresets[pname];
    for (const mode of ["light", "dark"]) {
      if (!preset[mode]) continue;
      rows.push({
        key: `theme:${pname}:${mode}`, kind: "theme", name: `${pname} · ${mode}`, source: tr("editSheet.srcBuiltIn"),
        preset, previewMode: mode, covers: coverageOf(preset),
        active: selectedTheme === pname && !customColors && themeMode === mode,
        apply: async () => { snapshotThen(`${pname} (${mode})`); setThemeMode(mode); await applyPayload(preset, pname); },
      });
    }
  }
  for (const [pname, preset] of Object.entries(userCustomPresets)) {
    const covers = coverageOf(preset);
    rows.push({ key: `user:${pname}`, kind: "user", name: pname, source: tr("editSheet.srcYours"),
      preset, covers, active: selectedTheme === pname && !customColors, apply: () => applyPreset(pname), linked: linkedAlterNames(pname) });
  }
  for (const st of HOME_STYLES) {
    const look = getStyleLook(st.id);
    rows.push({ key: `style:${st.id}`, kind: "widget", name: st.label, source: tr("editSheet.srcWidgetStyle"), description: st.description,
      look, covers: [{ id: "widgets", label: tr("editSheet.partWidgets") }], active: currentStyleMode === st.id, apply: () => applyWidgetStyle({ id: st.id, label: st.label, look }) });
  }
  for (const st of userWidgetStyles) {
    const id = `${USER_STYLE_PREFIX}${st.id}`;
    rows.push({ key: `ustyle:${st.id}`, kind: "widget", name: st.label, source: tr("editSheet.srcYours"),
      look: st.look || {}, covers: [{ id: "widgets", label: tr("editSheet.partWidgets") }], active: currentStyleMode === id, apply: () => applyWidgetStyle({ id, label: st.label, look: st.look || {} }) });
  }
  const q = query.trim().toLowerCase();
  const visible = rows.filter((r) => {
    if (tab === "style" ? !isStylePreset(r.covers) : !isLayoutPreset(r.covers)) return false;
    if (q && !`${r.name} ${r.source} ${r.description || ""}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const swatchFor = (r) => {
    if (r.look) return <span aria-hidden="true" className="w-8 h-8 flex-shrink-0" style={{ ...lookToStyle(r.look), ...boxStyle() }} />;
    const c = (r.previewMode ? r.preset?.[r.previewMode] : (isDark ? r.preset?.dark : r.preset?.light)) || r.preset?.light || r.preset?.dark || {};
    const dots = ["primary", "accent", "background"].map((k) => c[k]).filter(Boolean);
    return (
      <span aria-hidden="true" className="w-8 h-8 flex-shrink-0 rounded-lg border border-border/40 flex items-center justify-center gap-0.5"
        style={{ background: c.bg || "var(--color-muted)" }}>
        {dots.length ? dots.map((hex, i) => <span key={i} className="w-2 h-2 rounded-full" style={{ background: hex }} />)
          : <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />}
      </span>
    );
  };

  const PART_TOGGLES = [
    ["colors", tr("editSheet.partColor")], ["fonts", tr("editSheet.partFonts")],
    ["size", tr("editSheet.partSize")], ["widgets", tr("editSheet.partWidgets")],
    ["layout", tr("editSheet.partLayout")], ["wave", tr("editSheet.partWave")],
    ["corner", tr("editSheet.partCorner")], ["navigation", tr("editSheet.partNavigation")],
    ["terms", tr("editSheet.partTerms")], ["banner", applyTerms(tr("editSheet.partBanner"), terms)],
  ];

  return (
    <div className="space-y-2">
      {/* Style | Layout + search — one list underneath. */}
      <div className="flex items-center gap-2">
        <div className="flex rounded-lg border border-border/50 overflow-hidden flex-shrink-0" role="tablist">
          {[["style", tr("editSheet.tabStyle")], ["layout", tr("editSheet.tabLayout")]].map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
              className={`text-xs px-2.5 py-1.5 ${tab === id ? "bg-primary/15 text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>
              {label}
            </button>
          ))}
        </div>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tr("editSheet.presetSearch")}
          className="flex-1 min-w-0 h-8 px-2 rounded-lg border border-input bg-background text-xs" />
      </div>
      {tab === "style" && (
        <label className="flex items-center gap-1.5 text-[0.6875rem] text-muted-foreground cursor-pointer">
          <input type="checkbox" checked={themeRestylesWidgets} onChange={toggleThemeRestyles} className="w-3.5 h-3.5 rounded accent-primary" />
          {tr("editSheet.themeRestylesWidgets")}
        </label>
      )}

      {/* Capped + scrolling — 16 built-in themes alone made the sheet
          endless. */}
      <div className="space-y-1 max-h-72 overflow-y-auto overscroll-contain pr-0.5">
        {visible.length === 0 && (
          <p className="text-xs text-muted-foreground py-2">{tr("editSheet.presetsNone")}</p>
        )}
        {visible.map((r) => {
          const cov = r.look ? lookCoverage(r.look) : null;
          const partialTags = r.covers.map((c) => c.label).join(" · ");
          return (
            <React.Fragment key={r.key}>
            <div
              className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${r.active ? "border-primary/60 bg-primary/10" : "border-border/30"}`}>
              {swatchFor(r)}
              {renaming?.from === r.name && r.kind === "user" ? (
                <input autoFocus value={renaming.to} onChange={(e) => setRenaming({ from: r.name, to: e.target.value })}
                  onKeyDown={(e) => { if (e.key === "Enter") renamePreset(r.name, renaming.to); if (e.key === "Escape") setRenaming(null); }}
                  onBlur={() => renamePreset(r.name, renaming.to)}
                  className="flex-1 h-8 px-2 rounded-lg border border-input bg-background text-sm" />
              ) : (
                <button type="button" onClick={r.apply} className="flex-1 min-w-0 text-left" title={tr("editSheet.presetApply")}>
                  <span className={`text-sm truncate block ${r.kind === "theme" ? "capitalize" : ""}`}>{r.name}</span>
                  <span className="text-[0.625rem] text-muted-foreground block truncate">
                    {notesFor === r.key && cov
                      ? `${tr("editSheet.styleChanges")} ${cov.covers.map((g) => g.label.toLowerCase()).join(", ") || "—"} · ${tr("editSheet.styleLeaves")} ${cov.leaves.map((g) => g.label.toLowerCase()).join(", ")}`
                      : [r.source, partialTags, r.linked?.length ? `⛓ ${r.linked.join(", ")}` : null].filter(Boolean).join(" · ")}
                  </span>
                </button>
              )}
              {cov && !cov.complete && (
                <button type="button" aria-label={`${r.name} — partial style details`}
                  onClick={() => setNotesFor(notesFor === r.key ? null : r.key)}
                  className={`p-1 flex-shrink-0 ${notesFor === r.key ? "text-amber-500" : "text-muted-foreground hover:text-foreground"}`}>
                  <StarIcon className="w-3.5 h-3.5" />
                </button>
              )}
              {r.kind === "user" && (
                <>
                  <button type="button" aria-label={tr("editSheet.presetLink", { alter: terms.alter })}
                    title={tr("editSheet.presetLink", { alter: terms.alter })}
                    onClick={() => setLinkingFor(linkingFor === r.name ? null : r.name)}
                    className={`w-7 h-7 flex items-center justify-center rounded-lg border flex-shrink-0 ${linkingFor === r.name || r.linked?.length ? "border-primary/60 text-primary" : "border-border/50 text-muted-foreground hover:text-foreground"}`}>
                    <Link2 className="w-3 h-3" />
                  </button>
                  <button type="button" aria-label={tr("editSheet.presetRename")} onClick={() => setRenaming({ from: r.name, to: r.name })}
                    className="w-7 h-7 flex items-center justify-center rounded-lg border border-border/50 text-muted-foreground hover:text-foreground flex-shrink-0">
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button type="button" aria-label={tr("editSheet.presetDuplicate")} onClick={() => duplicatePreset(r.name)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg border border-border/50 text-muted-foreground hover:text-foreground flex-shrink-0">
                    <Copy className="w-3 h-3" />
                  </button>
                  <button type="button" aria-label={tr("editSheet.presetDelete")} onClick={() => removePreset(r.name)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg border border-border/50 text-muted-foreground hover:text-destructive flex-shrink-0">
                    <X className="w-3 h-3" />
                  </button>
                </>
              )}
            </div>
            {/* Link this preset to {alters}: applying happens automatically
                when they start fronting (same store the classic UI uses). */}
            {r.kind === "user" && linkingFor === r.name && (
              <div className="ml-3 pl-2 border-l border-border/40 space-y-1.5 py-1">
                {(Object.entries(alterThemeLinks || {}).filter(([, n]) => n === r.name)).map(([alterId]) => {
                  const a = alterOptions.find((o) => o.id === alterId);
                  return (
                    <span key={alterId} className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border border-border/50 mr-1">
                      {a?.label || "?"}
                      <button type="button" aria-label={`Unlink ${a?.label || ""}`} onClick={() => unlinkAlterTheme(alterId)}
                        className="text-muted-foreground hover:text-destructive"><X className="w-3 h-3" /></button>
                    </span>
                  );
                })}
                <SearchableSelect value="" onChange={(id) => { if (id) linkAlterTheme(id, r.name); }}
                  options={alterOptions.filter((o) => alterThemeLinks?.[o.id] !== r.name)}
                  placeholder={tr("editSheet.linkAlter", { alter: terms.alter })} zIndex={80} />
              </div>
            )}
            </React.Fragment>
          );
        })}
      </div>
      {/* Undo — the last looks, newest first; restoring is undoable too. */}
      {history.length > 0 && (
        <div className="pt-1">
          <button type="button" onClick={() => setHistoryOpen((v) => !v)} aria-expanded={historyOpen}
            className="w-full flex items-center justify-between text-xs px-2 py-1.5 rounded-lg border border-border/40 text-muted-foreground hover:text-foreground">
            <span className="flex items-center gap-1.5"><Undo2 className="w-3.5 h-3.5" /> {tr("editSheet.undoHistory")}</span>
            <span className="tabular-nums">{history.length}</span>
          </button>
          {historyOpen && (
            <div className="mt-1 space-y-1 max-h-48 overflow-y-auto overscroll-contain">
              {history.map((h) => (
                <button key={h.ts} type="button" onClick={() => restoreEntry(h)}
                  className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg border border-border/30 text-left text-xs hover:bg-muted/30">
                  <span className="truncate">{tr("editSheet.beforeLabel", { name: h.label })}</span>
                  <span className="text-muted-foreground flex-shrink-0">{new Date(h.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", ...clockOpts() })}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {tab === "style" && typeof window !== "undefined" && window.location.pathname === "/" && (
        <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("os-open-board-style-picker"))}
          className="text-[0.6875rem] text-muted-foreground hover:text-foreground underline underline-offset-2">
          {tr("editSheet.customiseWidgetLook")}
        </button>
      )}

      {/* Save the current look — pick which parts it captures. */}
      <div className="space-y-1.5 pt-2 border-t border-border/30">
        <div className="flex items-center gap-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={tr("editSheet.presetName")}
            className="flex-1 h-9 px-2 rounded-lg border border-input bg-background text-sm" />
          <button type="button" disabled={!name.trim() || !anyPart} onClick={() => doSave(name)}
            className="text-xs px-3 h-9 rounded-lg border border-primary/60 text-primary disabled:opacity-40">
            {tr("editSheet.presetSave")}
          </button>
        </div>
        <StackedRow label={tr("editSheet.presetParts")}>
          <Chips multiple label={tr("editSheet.presetParts")}
            options={PART_TOGGLES.map(([id, label]) => ({ value: id, label }))}
            value={PART_TOGGLES.map(([id]) => id).filter((id) => !!parts[id])}
            onChange={(ids) => setParts(Object.fromEntries(PART_TOGGLES.map(([id]) => [id, ids.includes(id)])))} />
        </StackedRow>
        <SearchableSelect value={linkAlterId} onChange={(id) => setLinkAlterId(id || "")}
          options={alterOptions} allowClear placeholder={tr("editSheet.linkAlter", { alter: terms.alter })} />
      </div>

      {/* ── Setup packs — whole-setup share/import (the "texture pack"
          flow), plus the packs saved from previous imports. The sheet
          itself lives on the home board, so off-home these navigate
          there first (same pattern as the bar-options deep link). */}
      <div className="pt-2 mt-2 border-t border-border/40 space-y-1.5">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-muted-foreground">Setup packs</p>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => openPackSheet("export")}
            className="text-xs px-2.5 py-1.5 rounded-full border border-border/60 text-muted-foreground hover:text-foreground flex items-center gap-1">
            <Download className="w-3 h-3" /> Share as a pack…
          </button>
          <button type="button" onClick={() => openPackSheet("import")}
            className="text-xs px-2.5 py-1.5 rounded-full border border-border/60 text-muted-foreground hover:text-foreground flex items-center gap-1">
            <Upload className="w-3 h-3" /> Import a pack…
          </button>
        </div>
        {savedPacks.length > 0 && (
          <div className="space-y-1">
            {savedPacks.map((pk) => (
              <div key={pk.id} className="flex items-center gap-1.5 rounded-lg border border-border/40 px-2 py-1.5">
                <span className="flex-1 min-w-0">
                  <span className="text-xs font-medium truncate block">{pk.title || "Untitled pack"}</span>
                  <span className="text-[0.625rem] text-muted-foreground">
                    {["layout", "widgetStyles", "uiTheme"].filter((k) => pk.types?.[k]).map((k) => (
                      { layout: "layout", widgetStyles: "widget styles", uiTheme: "UI theme" }[k]
                    )).join(" · ") || "empty"}
                  </span>
                </span>
                <button type="button" onClick={() => applySavedPack(pk)}
                  className="text-[0.6875rem] px-2 py-1 rounded-full border border-[var(--v2-accent)] text-[var(--v2-accent)] flex-shrink-0">
                  Apply
                </button>
                <button type="button" onClick={() => downloadSavedPack(pk)} aria-label={`Download ${pk.title || "pack"}`} title="Download"
                  className="w-6 h-6 rounded-full border border-border/50 text-muted-foreground hover:text-foreground flex items-center justify-center flex-shrink-0">
                  <Download className="w-3 h-3" />
                </button>
                <button type="button" onClick={() => deleteSavedPack(pk)} aria-label={`Delete ${pk.title || "pack"}`} title="Delete"
                  className="w-6 h-6 rounded-full border border-border/50 text-muted-foreground hover:text-destructive flex items-center justify-center flex-shrink-0">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── The popup body ─────────────────────────────────────────────────────
// ── The scope row (v0.310.0) ──────────────────────────────────────────
// Everywhere · This page · New <alter> profiles. "This page" is the page
// the sheet was opened on (its own background and song, pageLooks.js). The
// home page is the board, whose background is already the Everywhere one,
// so it has no page scope. A profile page has its own sheet (Profile
// style, ProfileLookSheet) for ITS look; here it offers the defaults every
// new or empty profile of that kind starts with (profileLookDefaults.js,
// v0.313.0) — the same tabs, written to SystemSettings.
function PageLookTab({ settingsRow, page }) {
  const tr = useT();
  const qc = useQueryClient();
  const look = readPageLook(settingsRow, page.id);
  const background = resolveBackground(look?.background);
  const write = async (next) => {
    if (!settingsRow?.id) return;
    await writePageLook(settingsRow, page.id, (cur) => ({ ...(cur || {}), background: next }));
    qc.invalidateQueries({ queryKey: ["systemSettings"] });
  };
  const reset = async () => {
    if (!settingsRow?.id) return;
    await writePageLook(settingsRow, page.id, null);
    qc.invalidateQueries({ queryKey: ["systemSettings"] });
  };
  return (
    <div>
      <p className="text-[0.6875rem] text-muted-foreground pt-2">{tr("editSheet.scopePageHint", { page: page.label })}</p>
      <BackgroundBlock background={background} onChange={write} wallpaper={{}} />
      <div className="pt-4 pb-2">
        <button type="button" onClick={reset}
          className="w-full h-9 rounded-xl border border-border/60 text-xs text-muted-foreground hover:text-foreground">
          {tr("editSheet.scopePageReset")}
        </button>
      </div>
    </div>
  );
}

// `renderTabs` (optional): the new house's Settings room draws the tab strip
// itself (board 10's file tabs) with `({ tabs, value, onChange })`. Without
// it (everywhere else) the strip is the shared TabBar, exactly as before.
// `tab` (optional): the house's Display options page owns the tab (its own
// strip has a Look tab this sheet doesn't), so the body shows that one tab,
// never the stacked view. `scopeless`: only the app-wide look (the house
// page offers the rest through "Open the full options").
export default function UiEditSheet({ renderTabs, tab: tabProp = null, scopeless = false } = {}) {
  const v2 = useV2Display();
  const qc = useQueryClient();
  const { data: settingsRows = [] } = useQuery({ queryKey: ["systemSettings"], queryFn: () => base44.entities.SystemSettings.list() });
  const settingsRow = pickPrimarySystemSettings(settingsRows) || null;

  // The board this sheet was opened on (home screen or widget board).
  const homeField = useBoardField();
  const background = resolveBackground(settingsRow?.[homeField]?.background);
  const writeBackground = async (next) => {
    if (!settingsRow?.id) return;
    await writeBoard(settingsRow, homeField, (cur) => ({ ...(cur || {}), background: next }));
    qc.invalidateQueries({ queryKey: ["systemSettings"] });
  };
  const wallpaper = settingsRow?.[homeField]?.wallpaper || {};

  const alignX = (v2.uiV2.tokens.alignX ?? "center") === "right" ? "right" : "left";
  const tr = useT();
  const terms = useTerms();

  // Where the sheet is: a page of the app with a look of its own, or a
  // profile (whose KIND has defaults to edit here).
  const location = useLocation();
  const page = useMemo(() => pageForPath(location.pathname), [location.pathname]);
  const subject = useLookSubject();
  const defaultsType = subject?.type || (location.pathname === "/Home" ? "alter" : null);
  const defaultsLabel = defaultsType ? ({
    alter: `New ${terms.alter} profiles`, group: "New group profiles", location: "New location profiles",
  }[defaultsType]) : "";
  const defaultsSubject = useMemo(() => (defaultsType ? {
    type: defaultsType, id: LOOK_DEFAULTS_ID, label: defaultsLabel,
    customFields: readLookDefaults(settingsRow, defaultsType),
    hint: `The look every ${defaultsType === "alter" ? terms.alter : defaultsType} profile starts with, and what empty ones show. A profile's own Profile style always wins, setting by setting.`,
  } : null), [defaultsType, defaultsLabel, settingsRow, terms.alter]);
  const pageTitle = page ? pageLabel(page, terms) : "";
  const scopes = scopeless ? [{ value: "app", label: tr("editSheet.scopeApp") }] : [
    { value: "app", label: tr("editSheet.scopeApp") },
    ...(page ? [{ value: "page", label: pageTitle }] : []),
    ...(defaultsSubject ? [{ value: "defaults", label: defaultsLabel }] : []),
  ];
  // Opened for one bar (openBarsEditor) → land on Bars; opened for this
  // page's look (openPageLook) → land on the page.
  const [scope, setScope] = useState(() => {
    const focus = takeLookFocus();
    if (focus === "page" && page) return "page";
    return "app";
  });
  const effectiveScope = scopes.some((s) => s.value === scope) ? scope : "app";
  const [tabState, setTab] = useState(() => {
    try { return sessionStorage.getItem("os_bars_focus") ? "bars" : "text"; } catch { return "text"; }
  });
  const tab = tabProp || tabState;
  const tabs = [
    { id: "text", label: tr("editSheet.tabText"), icon: Type },
    { id: "shape", label: tr("editSheet.tabShape"), icon: Square },
    { id: "bars", label: tr("editSheet.bars"), icon: PanelTop },
    { id: "colour", label: tr("editSheet.tabColour"), icon: Palette },
    { id: "styles", label: tr("editSheet.tabStyles"), icon: StarIcon },
  ];
  const ownPages = useInspectorPages(tabs, tab);
  const { stacked, show, head } = tabProp ? inspectorPages(tabs, tab, false) : ownPages;
  // A tab change starts at the top of the panel — the host scrolls, so
  // this scrolls the nearest scrolling ancestor.
  const panelRef = useRef(null);
  const scrollTop = () => {
    let el = panelRef.current?.parentElement;
    while (el && el !== document.body) {
      const ov = getComputedStyle(el).overflowY;
      if (ov === "auto" || ov === "scroll") { el.scrollTop = 0; break; }
      el = el.parentElement;
    }
  };
  const pickTab = (id) => { setTab(id); scrollTop(); };
  const pickScope = (id) => { setScope(id); scrollTop(); };
  const [defaultsTab, setDefaultsTab] = useState("colour");
  const pickDefaultsTab = (id) => { setDefaultsTab(id); scrollTop(); };
  useEdgeSafeSliders(true, [tab, effectiveScope, defaultsTab]);

  return (
    <div ref={panelRef}>
      {scopes.length > 1 && (
        <div className="pb-1.5" data-display-scope={effectiveScope}>
          <Segmented label={tr("editSheet.scope")} value={effectiveScope} onChange={pickScope} options={scopes} />
        </div>
      )}
      {effectiveScope === "defaults" && defaultsSubject ? (
        <ProfileLookTabs subject={defaultsSubject} tab={defaultsTab} onTab={pickDefaultsTab} />
      ) : effectiveScope === "page" && page ? (
        <>
          <div className="sticky -top-1 z-10 -mx-4 bg-background">
            <TabBar tabs={[{ id: "colour", label: tr("editSheet.tabColour"), icon: Palette, dot: hasPageLook(settingsRow, page.id) }]} value="colour" onChange={() => {}} />
          </div>
          <div role="tabpanel" aria-labelledby="inspector-tab-colour" className="pt-2">
            <PageLookTab settingsRow={settingsRow} page={page} />
          </div>
        </>
      ) : (
        <>
          {/* The tab strip stays put while the panel scrolls (the hosts give it
              a scrolling container with 16px side padding, hence the -mx-4). */}
          {!stacked && (renderTabs ? renderTabs({ tabs, value: tab, onChange: pickTab }) : (
            <div className="sticky -top-1 z-10 -mx-4 bg-background">
              <TabBar tabs={tabs} value={tab} onChange={pickTab} />
            </div>
          ))}
          <div role={stacked || tabProp ? undefined : "tabpanel"} aria-labelledby={stacked || tabProp ? undefined : `inspector-tab-${tab}`} className="pt-2">
            {head("text")}{show("text") && <TextTab v2={v2} />}
            {head("shape")}{show("shape") && <ShapeTab v2={v2} />}
            {head("bars")}{show("bars") && <BarsTab v2={v2} alignX={alignX} />}
            {head("colour")}{show("colour") && (
              <ColourTab v2={v2} onResetBackground={() => writeBackground(null)}>
                <BackgroundBlock background={background} onChange={writeBackground} wallpaper={wallpaper} />
              </ColourTab>
            )}
            {head("styles")}{show("styles") && <StylesTab v2={v2} />}
          </div>
        </>
      )}
    </div>
  );
}
