// The new house's desktop and tablet frame (step 2.1, plan §3 "Floor plan").
//
// Loaded ONLY when the person turned on "Try the new house" on this device
// and the window is studio-sized (src/lib/houseSwitch.js); AppLayout imports
// this file lazily, so with the switch off none of src/house is downloaded.
//
//   ┌ header: the sprite wave · logo = File · area menus · Search ───────┐
//   ├ tool row: quick tools · page tools ··········· Do ─────────────────┤
//   ├ open-page tabs ────────────────────────────────────────────────────┤
//   │rail│ left panel │        the page (old room)       │ right dock     │
//   │plac│  (Browse)  │                                  │ Info Layers    │
//   │es  │            │                                  │ History Help   │
//   └ status bar: Edit page · Saved · Synced · Next reminder · Example ──┘
//
// The Resprite format (owner, 2026-11-28: the same structure on every
// screen): the phone frame's header, tool row, rail of places (Support on
// it) and status bar, with the desktop's extras kept: the area menus, the
// open-page tabs and the docks.
//
// Full studio (≥ 1024 effective px): everything. Compact (640–1023): the
// rail, the left panel and the page; Info and the other dock tabs open as a
// sheet from the right; one side panel at a time. Docks show, hide and
// resize within the building code's limits and are kept per device and per
// page through dockPrefs.js (the one writer). Drag-to-dock is Phase 4.
//
// A room that isn't rebuilt is the OLD page, rendered as `children` (the
// route outlet) in the middle. Same records, same save paths: the frame
// writes nothing but its own docks and tabs.
//
// Paint: every piece of chrome is a HouseScope sharing one reading of the
// person's paint (useHouseTokens), so the chrome is drawn with house tokens
// only. The page in the middle is NOT inside a house root, so the old room
// keeps its own fonts and colours, and its wallpaper (page looks, the home
// board) shows as it always did.

import React, { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  Search, PanelLeft, PanelRight, SlidersHorizontal, PanelsTopLeft,
  PlayCircle, Map as MapIcon, ShoppingCart, Boxes, LogOut, Eye, Compass, LayoutGrid, Pencil,
} from "lucide-react";
import { useTerms } from "@/lib/useTerms";
import { useAlterLabel } from "@/lib/useAlterLabel";
import { useFrontPresence } from "@/lib/useFrontPresence";
import { useBoardsOnScreen } from "@/lib/boardPresence";
import { ALL_PAGES, navAreaGroups } from "@/utils/navigationConfig";
import { openPageTour, openFullTour } from "@/lib/pageTutorials";
import { openSystemSwitcher } from "@/components/systems/SystemSwitcherSheet";
import { exitPreview } from "@/lib/previewMode";
import { retrySave } from "@/lib/localDb";
import { clockOpts } from "@/lib/timeFormat";
import { setHouseSwitch, useHouseSizeClass, announceSupportJump, isHouseHomeRoom, houseSupportRoom, houseTimelineRoom, housePlannerRoom, houseAltersRoom, houseWriteRoom, houseNotebookRoom, houseSettingsRoom, houseMapRoom, houseAnalyticsRoom, houseRemindersRoom, houseGroupsRoom, houseFriendsRoom, housePollsRoom } from "@/lib/houseSwitch";
import { APP_VERSION } from "@/lib/appVersion";
import { isSupportRoute, resolvePlaces, placeIsCurrent } from "@/house/phone/phonePlaces";
import { lazyWhenOpen } from "@/lib/lazyWhenOpen";
import { useHouseTokens } from "@/house/tokens/useHouseTokens";
import { HouseScope } from "@/house/tokens/HouseRoot";
import { oldRoomFontStyle } from "@/house/tokens/roles";
import HousePixelStyle from "@/house/kit/frame/HousePixelStyle";
import HouseSheets from "@/house/checkin/HouseSheets";
import { Button } from "@/house/kit/Button";
import { Sheet } from "@/house/kit/Sheet";
import { ToastHost } from "@/house/kit/Toast";
import { TreeView, RowText } from "@/house/kit/TreeList";
import { KitPopover } from "@/house/kit/KitLayer";
import OpenTabs from "@/house/kit/frame/OpenTabs";
import DockResizer from "@/house/kit/frame/DockResizer";
import AreaMenus from "@/house/kit/frame/AreaMenus";
import HeaderWave from "@/house/kit/frame/HeaderWave";
import {
  PixelHeart, PixelSwitch, PixelCalendar, PixelPerson, PixelPen, PixelBubble, PixelPlus, PixelGear, PixelSupport, PixelHome, PixelAlters, PixelTimeline,
} from "@/house/tokens/PixelGlyphs";
import { SpriteWave } from "@/house/kit/frame/Sprites";
import { frameGlyph } from "@/house/kit/frame/TileIcons";
import useFrameEdit from "@/house/frame/useFrameEdit";
import { ToolRow, ToolButton, ToolSep, ToolPush, ToolCorner, Rail, FileButton } from "@/house/kit/frame/RespriteChrome";
import FileMenu from "@/house/frame/FileMenu";
import DoSheet from "@/house/frame/DoSheet";
import { QuickNoteSheet } from "@/components/v2/V2Frame";
import { StatusBar, StatusItem, StatusLink, StatusButton, StatusSpacer } from "@/house/kit/frame/StatusBar";
import DockPanels, { useFreshPageHelp } from "@/house/frame/DockPanels";
import { signingWords } from "@/house/frame/signing";
import { DOCK_LIMITS, HOUSE_LAYOUT_EVENT, dockFor, layoutPageKey, loadLayout, saveDock, clampDockSize } from "@/house/frame/dockPrefs";
import { documentTitleFor, resolvePageTitle, APP_NAME } from "@/house/frame/pageTitle";
import { HOUSE_TABS_KEY, readTabs, followTo, openTab, selectTab, closeTab } from "@/house/frame/openTabs";
import { useSaveHealth, useLastSync, usePreviewOn, useNextReminder, useAttributionPolicy, usePageTitle } from "@/house/frame/useFrameData";
import "@/house/kit/kit.css";
import "@/house/kit/panels.css";
import "@/house/kit/frame/frameKit.css";
import "@/house/frame/frame.css";

const FrameEditor = React.lazy(() => import("@/house/frame/FrameEditor"));
const GlobalSearch = React.lazy(() => import("@/components/dashboard/GlobalSearch"));
// The house's own Home room (boards 01-Main and 08-Phone), its own chunk.
const HouseHome = React.lazy(() => import("@/house/home/HouseHome"));
const HouseSupport = React.lazy(() => import("@/house/support/HouseSupport"));
const HouseTimeline = React.lazy(() => import("@/house/timeline/HouseTimeline"));
const HousePlanner = React.lazy(() => import("@/house/planner/HousePlanner"));
const HouseAlters = React.lazy(() => import("@/house/alters/HouseAlters"));
const HouseAlterProfile = React.lazy(() => import("@/house/alters/HouseAlterProfile"));
const HouseJournals = React.lazy(() => import("@/house/write/HouseJournals"));
const HouseChat = React.lazy(() => import("@/house/write/HouseChat"));
const HouseNotebook = React.lazy(() => import("@/house/notebook/HouseNotebook"));
const HouseSettings = React.lazy(() => import("@/house/settings/HouseSettings"));
const HouseMap = React.lazy(() => import("@/house/map/HouseMap"));
const HouseAnalytics = React.lazy(() => import("@/house/analytics/HouseAnalytics"));
const HouseReminders = React.lazy(() => import("@/house/reminders/HouseReminders"));
const HouseGroups = React.lazy(() => import("@/house/groups/HouseGroups"));
const HouseFriends = React.lazy(() => import("@/house/friends/HouseFriends"));
const HousePolls = React.lazy(() => import("@/house/polls/HousePolls"));
const SetFrontSheet = lazyWhenOpen(() => import("@/components/fronting/SetFrontSheet"), (p) => p.open);

const CANVAS_MIN = { full: 30, compact: 20 };
const timeOf = (d) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", ...clockOpts() });
const remPx = () => { try { return parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; } catch { return 16; } };

function useViewportRem() {
  const read = () => (typeof window === "undefined" ? { w: 80, h: 50 } : { w: window.innerWidth / remPx(), h: window.innerHeight / remPx() });
  const [v, setV] = useState(read);
  useEffect(() => {
    // Only a real change re-renders the frame: <html> also changes class
    // and style for things that have nothing to do with its size (the
    // phone frame's bar height, themes), and a new object each time would
    // redraw the whole frame for nothing.
    const on = () => setV((prev) => {
      const next = read();
      return Math.abs(next.w - prev.w) < 0.01 && Math.abs(next.h - prev.h) < 0.01 ? prev : next;
    });
    window.addEventListener("resize", on);
    const mo = new MutationObserver(on);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => { window.removeEventListener("resize", on); mo.disconnect(); };
  }, []);
  return v;
}

// The docks' saved state, live (this tab's writes and other tabs').
function useLayout() {
  const [layout, setLayout] = useState(() => loadLayout());
  useEffect(() => {
    const on = () => setLayout(loadLayout());
    window.addEventListener(HOUSE_LAYOUT_EVENT, on);
    const onStorage = (e) => { if (!e.key || e.key.startsWith("symphony_house_layout")) on(); };
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener(HOUSE_LAYOUT_EVENT, on); window.removeEventListener("storage", onStorage); };
  }, []);
  return layout;
}

function useOpenTabState(here) {
  const [state, setState] = useState(() => {
    let raw = null;
    try { raw = localStorage.getItem(HOUSE_TABS_KEY); } catch { /* blocked */ }
    return readTabs(raw, here);
  });
  const write = (next) => { try { localStorage.setItem(HOUSE_TABS_KEY, JSON.stringify(next)); } catch { /* runtime state only */ } return next; };
  useEffect(() => { setState((s) => write(followTo(s, here))); }, [here]);
  return [state, (fn) => setState((s) => write(fn(s)))];
}

// ── Header: the sprite wave · logo = File · area menus · Search ──────
function TopBar({ size, groups, currentPath, onGo, onNewTab, onPages, pagesOpen, searchOpen, setSearchOpen, wave, fileOpen, setFileOpen, fileMenu, waveLook }) {
  const areasRef = useRef(null);
  const searchRef = useRef(null);
  const fileRef = useRef(null);
  const needRef = useRef(0);
  const [collapsed, setCollapsed] = useState(size === "compact");
  // Area menus while they fit; one "Pages" button (the Browse panel) when
  // they don't, so long custom words never push Search off the bar.
  useLayoutEffect(() => {
    if (size === "compact") { setCollapsed(true); return undefined; }
    const el = areasRef.current;
    if (!el) return undefined;
    const check = () => {
      if (!collapsed) {
        if (el.scrollWidth > el.clientWidth + 1) { needRef.current = el.scrollWidth; setCollapsed(true); }
      } else if (needRef.current && el.clientWidth >= needRef.current) {
        setCollapsed(false);
      } else if (!needRef.current) {
        setCollapsed(false);
      }
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [size, collapsed, groups]);

  const mac = typeof navigator !== "undefined" && /Mac/i.test(navigator.platform || "");
  return (
    <div className="hf-topbar" data-bar="head" data-wave={wave}>
      {wave === "sprite" ? <SpriteWave colours={waveLook} /> : wave === "smooth" ? <HeaderWave /> : null}
      {/* The logo is the File menu: search everything, open recently, every page. */}
      <span ref={fileRef} className="hf-file-anchor">
        <FileButton label={`File: every page and search (${APP_NAME})`} expanded={fileOpen} onClick={() => setFileOpen((o) => !o)}>
          {wave === "sprite" ? null : <img src="/logo.png" alt="" className="hf-logo" />}
        </FileButton>
      </span>
      <KitPopover open={fileOpen} anchorRef={fileRef} onClose={() => setFileOpen(false)} label="File" className="hf-search-pop hf-file-pop">
        {fileMenu}
      </KitPopover>
      <div ref={areasRef} className="hf-areas" data-collapsed={collapsed || undefined}>
        {collapsed ? (
          <Button rank="quiet" icon={Compass} aria-expanded={pagesOpen} onClick={onPages}>Pages</Button>
        ) : (
          <AreaMenus groups={groups} currentPath={currentPath} onGo={onGo} onNewTab={onNewTab} />
        )}
      </div>
      <Button ref={searchRef} rank="secondary" aria-expanded={searchOpen} aria-haspopup="dialog"
        onClick={() => setSearchOpen((o) => !o)} className="hf-search-btn" icon={size === "compact" ? Search : undefined}>
        <span>{size === "compact" ? "Search" : "Search everything"}</span>
        <span className="hf-kbd" aria-hidden="true">{mac ? "⌘K" : "Ctrl K"}</span>
      </Button>
      <KitPopover open={searchOpen} anchorRef={searchRef} onClose={() => setSearchOpen(false)} label="Search everything" className="hf-search-pop">
        <Suspense fallback={<p className="hf-muted">Loading search…</p>}>
          <GlobalSearch autoFocus onNavigate={() => setSearchOpen(false)} />
        </Suspense>
      </KitPopover>
    </div>
  );
}

// ── Browse (the left panel for an old room): every page by area ────────
function BrowsePanel({ groups, currentId }) {
  const navigate = useNavigate();
  const nodes = useMemo(() => {
    const out = [];
    for (const g of groups) {
      out.push({ id: `area:${g.id}`, parent: null, label: g.label, area: true });
      for (const p of g.items) out.push({ id: p.id, parent: `area:${g.id}`, label: p.label, path: p.path });
    }
    return out;
  }, [groups]);
  return (
    <div className="hf-browse">
      <h2 className="house-label hf-panel-title">Pages</h2>
      <TreeView label="Every page, by area" nodes={nodes} getParentId={(n) => n.parent} value={currentId}
        onSelect={(n) => { if (n.path) navigate(n.path); }}
        renderRow={(n) => <RowText title={n.label} />} />
    </div>
  );
}

// ── Status bar (board 01-Main): Saved · Synced · Next reminder · … · Look · version ──
function FrameStatus({ size, look, edit, glyph }) {
  const terms = useTerms();
  const health = useSaveHealth();
  const lastSync = useLastSync();
  const next = useNextReminder();
  const preview = usePreviewOn();
  const [retrying, setRetrying] = useState(false);
  return (
    <StatusBar label="Status" tall={!health.ok}>
      <StatusButton icon={glyph("pencil", Pencil)} label="Edit page: the bars, the buttons and this page" className="hk-status-edit" tour="house-edit-page"
        pressed={edit.editing} onClick={() => edit.start()}>Edit page</StatusButton>
      {health.ok
        ? <StatusItem>Saved</StatusItem>
        : (
          <StatusButton tone="warn" label="Not saved. Try again" onClick={async () => { setRetrying(true); try { await retrySave(); } finally { setRetrying(false); } }}>
            {retrying ? "Saving…" : "Not saved yet · Try again"}
          </StatusButton>
        )}
      {lastSync ? <StatusLink to="/settings#device-sync" title="Sync between devices">Synced {timeOf(new Date(lastSync))}</StatusLink> : null}
      {next ? <StatusLink to="/reminders" title="Your next reminder">Next reminder: {next.title} {timeOf(new Date(next.at))}</StatusLink> : null}
      <StatusSpacer />
      {preview ? <span data-house-example=""><StatusItem tone="label" title="Preview Mode: example data, not yours. Leave it from the More menu.">{`Example ${terms.system}`}</StatusItem></span> : null}
      <StatusButton label="Look: change it in Display options" onClick={() => window.dispatchEvent(new CustomEvent("os-open-display-options"))}>
        {`Look: ${look === "pixel" ? "Pixel" : "Smooth"}${size === "compact" ? " · compact" : ""}`}
      </StatusButton>
      {edit.look.status?.version === false ? null : <StatusItem className="hk-status-version" title="The app's version">{`v${APP_VERSION}`}</StatusItem>}
    </StatusBar>
  );
}

// ── The frame ──────────────────────────────────────────────────────────
export default function HouseFrame({ children, mainRef, tail = null }) {
  // The bars' sizes, sides and look, and the edit mode that changes them.
  const edit = useFrameEdit(useHouseTokens(), "studio");
  const tokens = edit.tokens;
  const frameRef = useRef(null);
  const sizeClass = useHouseSizeClass();
  const size = sizeClass === "compact" ? "compact" : "full";
  const location = useLocation();
  const navigate = useNavigate();
  const terms = useTerms();
  const formatAlter = useAlterLabel();
  const vp = useViewportRem();
  const here = location.pathname + location.search;

  const page = usePageTitle(location.pathname, location.search, { terms, formatAlter });
  const homeRoom = isHouseHomeRoom(location.pathname, location.search);
  const supportRoom = houseSupportRoom(location.pathname);
  // The Timeline room draws its own Info and Layers too (board 01's right dock).
  const timelineRoom = houseTimelineRoom(location.pathname);
  // The Planner room draws its own side columns (board 04).
  const plannerRoom = housePlannerRoom(location.pathname);
  // The Alters room draws Groups and Info itself (board 03) and the profile's own columns.
  const altersRoom = houseAltersRoom(location.pathname);
  // The Write room (boards 05 and 14): Journals and System chat.
  const writeRoom = houseWriteRoom(location.pathname);
  // The Notebook room (boards 18, 19 and 20): pages, notes & lists, flash cards.
  const notebookRoom = houseNotebookRoom(location.pathname);
  // The Settings room (board 07): the section list, the page, the Preview.
  const settingsRoom = houseSettingsRoom(location.pathname);
  // The System map room (board 02): tools, the maps over the canvas, Layers and Info.
  const mapRoom = houseMapRoom(location.pathname);
  // The Analytics room (board 06): the range toolbar, the board, the old views.
  const analyticsRoom = houseAnalyticsRoom(location.pathname);
  // The Reminders room (boards 23 and 24): Due now, Your reminders, the editor, the status line.
  const remindersRoom = houseRemindersRoom(location.pathname);
  // The Groups room (board 26): the tree, the group's page and its panels.
  const groupsRoom = houseGroupsRoom(location.pathname);
  // The Friends room (board 22): Friends, the open friend, the sharing column.
  const friendsRoom = houseFriendsRoom(location.pathname);
  // The Polls room (board 25): poll cards voted on in place, the poll's sheet.
  const pollsRoom = housePollsRoom(location.pathname);
  const ownDocks = homeRoom || timelineRoom || plannerRoom || !!altersRoom || !!writeRoom || notebookRoom || settingsRoom || mapRoom || analyticsRoom || remindersRoom || !!groupsRoom || pollsRoom || friendsRoom;
  const preview = usePreviewOn();

  // Real names in the browser title (and back to the app's name on leaving).
  useEffect(() => { document.title = documentTitleFor(page.title); }, [page.title]);
  useEffect(() => () => { document.title = APP_NAME; }, []);

  // ── Docks ──
  const layout = useLayout();
  const pageKey = layoutPageKey(location.pathname);
  const left = dockFor(layout, pageKey, "left", size, { pageHeightRem: vp.h });
  const right = dockFor(layout, pageKey, "right", size, { pageHeightRem: vp.h });
  const [live, setLive] = useState({}); // sizes while a resizer is being dragged
  useEffect(() => setLive({}), [pageKey, size]);
  const leftW = live.left ?? left.size;
  const rightW = live.right ?? right.size;
  const keep = useCallback((dock, patch) => saveDock(pageKey, dock, patch, { sizeClass: size, pageHeightRem: vp.h }), [pageKey, size, vp.h]);

  // Collapse order (building code §4): the right dock becomes a sheet
  // first, then the left panel folds; the page never drops under its minimum.
  // The house's Home room draws its own docks (Info, Layers, the timeline),
  // as board 01-Main does, so the frame's side panels stay away from it.
  const minCanvas = CANVAS_MIN[size];
  const room = vp.w - Math.min(edit.railRem, vp.w / 4);
  const rightDocked = !ownDocks && size === "full" && right.shown && room - (left.shown ? leftW : 0) - rightW >= minCanvas;
  const [sheetOpen, setSheetOpen] = useState(false);
  useEffect(() => { setSheetOpen(false); }, [pageKey]);
  const leftFits = room - leftW - (rightDocked ? rightW : 0) >= minCanvas;
  // Compact: one side panel at a time.
  const [pagesOverHome, setPagesOverHome] = useState(false);
  useEffect(() => { setPagesOverHome(false); }, [here]);
  const leftDocked = homeRoom ? pagesOverHome : (left.shown && leftFits && !(size === "compact" && sheetOpen));
  const dockAsSheet = !rightDocked;

  const toggleLeft = () => {
    if (homeRoom) { setPagesOverHome((o) => !o); return; }
    if (leftDocked) { keep("left", { shown: false }); return; }
    setSheetOpen(false);
    keep("left", { shown: true });
  };
  const toggleRight = () => {
    if (dockAsSheet) { setSheetOpen((o) => !o); return; }
    keep("right", { shown: !right.shown });
  };
  const setTab = (tab) => keep("right", { tab });

  const fresh = useFreshPageHelp(location.pathname);

  // ── Search (Ctrl/Cmd+K) ──
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); setSearchOpen((o) => !o); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const [fileOpen, setFileOpen] = useState(false);
  useEffect(() => { setSearchOpen(false); setFileOpen(false); }, [here]);
  // Support one tap away over the OLD dialogs too (§14): the rail's Support
  // button sits above their scrim (frame.css), and arriving at Support
  // closes any still open the way their own close would, so a draft they
  // keep is kept.
  useEffect(() => { if (isSupportRoute(location.pathname)) announceSupportJump(); }, [location.pathname]);

  // ── Open-page tabs ──
  const [tabs, setTabs] = useOpenTabState(here);
  const tabTitle = (path) => (path === here ? page.title : null);
  const tabNames = useTabNames(tabs.tabs, { terms, formatAlter });
  const tabList = tabs.tabs.map((t) => ({ id: t.id, path: t.path, title: tabTitle(t.path) || tabNames[t.id] || "Page" }));
  const openInTab = (path) => { setTabs((s) => openTab(s, path)); navigate(path); };

  // ── Who is in front, for the rail's Switch tool: what the person's
  // "Entries belong to" setting does with them (signing.js). ──
  const { fronters } = useFrontPresence();
  const policy = useAttributionPolicy();
  const [frontOpen, setFrontOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [doOpen, setDoOpen] = useState(false);
  useEffect(() => { setFrontOpen(false); setDoOpen(false); }, [location.pathname]);
  const signLabel = signingWords({ names: fronters.map(({ alter }) => formatAlter(alter)), policy, terms }).label;

  // ── The page tools: the existing Edit page where there is one ──
  const boards = useBoardsOnScreen();
  const editTarget = location.pathname === "/"
    ? (homeRoom ? null : (boards.includes("os-classic") || !boards.includes("os-v2") ? "os-classic-edit-home" : "os-v2-edit-home"))
    : boards.includes("os-profile") ? "os-profile-edit-home" : null;
  const displayOptions = () => window.dispatchEvent(new CustomEvent("os-open-display-options"));
  const checkIn = () => {
    if (location.pathname === "/") window.dispatchEvent(new CustomEvent("open-quick-checkin"));
    else navigate("/?action=quick-checkin");
  };

  // The area menus (board 01-Main): every area, and the More area also
  // carries the frame's own tools (rows without a path run their action).
  const groups = useMemo(() => {
    const all = navAreaGroups(terms, { omit: [] });
    const tools = [
      ...(editTarget ? [{ id: "t-edit-page", label: `Edit ${page.title}`, icon: Pencil, onSelect: () => window.dispatchEvent(new CustomEvent(editTarget)) }] : []),
      { id: "t-edit-frame", label: "Edit the bars and buttons", icon: PanelsTopLeft, onSelect: () => edit.start() },
      { id: "t-display", label: "Display options", icon: SlidersHorizontal, onSelect: displayOptions },
      { id: "t-pages", label: leftDocked ? "Hide the pages panel" : "Show the pages panel", icon: PanelLeft, onSelect: toggleLeft },
      ...(ownDocks ? [] : [{ id: "t-side", label: (rightDocked || sheetOpen) ? "Hide the side panel" : "Show the side panel", icon: PanelRight, onSelect: toggleRight }]),
      { id: "t-around", label: "Show me around this page", icon: PlayCircle, onSelect: () => openPageTour(location.pathname) },
      { id: "t-tour", label: "Take the tour", icon: MapIcon, onSelect: openFullTour },
      { id: "t-systems", label: `Switch ${terms.system}`, icon: Boxes, onSelect: () => openSystemSwitcher() },
      { id: "t-cover", label: "Grocery list (privacy cover)", icon: ShoppingCart, onSelect: () => window.dispatchEvent(new CustomEvent("open-grocery-list")) },
      ...(preview ? [{ id: "t-leave", label: `Leave the example ${terms.system}`, icon: Eye, onSelect: () => exitPreview() }] : []),
      { id: "t-old", label: "Use the old house", icon: LogOut, onSelect: () => setHouseSwitch(false) },
    ];
    const hasMore = all.some((g) => g.id === "more");
    const out = all.map((g) => (g.id === "more" ? { ...g, items: [...g.items, ...tools] } : g));
    return hasMore ? out : [...out, { id: "more", label: "More", items: tools }];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [terms, preview, homeRoom, ownDocks, leftDocked, rightDocked, sheetOpen, location.pathname, editTarget, page.title, edit.start]);
  const browseGroups = useMemo(() => groups.map((g) => ({ ...g, items: g.items.filter((it) => it.path) })).filter((g) => g.items.length), [groups]);

  const scope = (extra = {}) => ({ tokens, "data-house-size": size, ...edit.attrs, ...extra });
  const dockBody = <DockPanels tab={right.tab} onTab={setTab} page={page} fresh={fresh} />;
  const limL = DOCK_LIMITS[size].left;
  const limR = DOCK_LIMITS[size].right;
  // ── Resprite chrome: Penumbra's sprites, or the classic icons ──
  const waveOff = !!tokens?.paint?.tokens?.waveOff;
  const wave = waveOff ? "off" : tokens?.paint?.tokens?.waveShape === "smooth" ? "smooth" : "sprite";
  // The icon set (Display options → Look → Icons): Tiles, Pixel or Classic.
  const iconSet = tokens?.paint?.tokens?.icons;
  const glyph = (key, fallback) => frameGlyph(iconSet, key, fallback);
  const PLACE_GLYPHS = { home: PixelHome, alters: PixelAlters, day: PixelTimeline, write: PixelPen, support: PixelSupport };
  const PLACE_KEY = { home: "home", alters: "person", day: "chart", write: "write", support: "support" };
  const places = useMemo(() => resolvePlaces(null, ALL_PAGES, terms).filter((p) => !p.sheet), [terms]);
  const placeTool = (p) => (
    <ToolButton key={p.id} icon={glyph(PLACE_KEY[p.id], PLACE_GLYPHS[p.id] || p.icon)} label={p.full || p.name} name={p.label}
      to={p.path} current={placeIsCurrent(p, location.pathname)}
      className={p.id === "support" ? "hf-rail-support" : ""} />
  );
  // Home sits in the corner where the tools meet the side bar (owner's
  // drawing, 2026-12-21); the rest of the places are on the side bar.
  const homePlace = places.find((p) => p.id === "home");
  const railPlaces = places.filter((p) => p.id !== "home");
  const fileMenu = (
    <FileMenu groups={browseGroups} recent={[...tabs.tabs].reverse()} terms={terms} formatAlter={formatAlter} here={here}
      onNavigate={() => setFileOpen(false)} autoFocus />
  );

  const toolRow = (
    <ToolRow label="Quick tools" side={edit.toolsSide}>
      {homePlace ? <ToolCorner>{placeTool(homePlace)}</ToolCorner> : null}
      <ToolButton icon={glyph("heart", PixelHeart)} label="Check in" onClick={checkIn} />
      <ToolButton icon={glyph("swap", PixelSwitch)} label={`${terms.Switch}: ${signLabel}`} name={terms.Switch} onClick={() => setFrontOpen(true)} className="hf-tool-front" />
      <ToolButton icon={glyph("calendar", PixelCalendar)} label="Plan or to-do" name="Plan" onClick={() => navigate("/?action=quick-thing")} />
      <ToolButton icon={glyph("play", PixelPerson)} label="Start an activity" name="Start" onClick={() => navigate("/?action=start-activity")} />
      <ToolButton icon={glyph("pencil", PixelPen)} label="Write" onClick={() => navigate("/journals?compose=1")} />
      <ToolButton icon={glyph("list", PixelBubble)} label="Status or note" name="Status" onClick={() => setNoteOpen(true)} />
      <ToolSep />
      <ToolButton icon={glyph("panel", PanelLeft)} name="Pages" label={leftDocked ? "Hide the pages panel" : "Show the pages panel"} pressed={leftDocked} onClick={toggleLeft} />
      {ownDocks ? null : (
        <ToolButton icon={glyph("side", PanelRight)} name="Side" label={(rightDocked || sheetOpen) ? "Hide the side panel" : "Show the side panel"} pressed={rightDocked || sheetOpen} onClick={toggleRight} />
      )}
      <ToolButton icon={glyph("gear", PixelGear)} label="Display options" name="Look" onClick={displayOptions} />
      <ToolButton icon={glyph("around", PlayCircle)} label="Show me around this page" name="Help" onClick={() => openPageTour(location.pathname)} />
      <ToolPush />
      <ToolButton icon={glyph("plus", PixelPlus)} label="Do: quick tools" name="Do" expanded={doOpen} haspopup="dialog" onClick={() => setDoOpen(true)} />
    </ToolRow>
  );

  return (
    <HouseSheets tokens={tokens} size={size}>
    <div ref={frameRef} onClickCapture={edit.capture} className="hf" data-house-frame="" data-editing={edit.editing || undefined} data-size={size} data-home-room={homeRoom || undefined} style={oldRoomFontStyle(tokens?.fonts)}>
      <HousePixelStyle tokens={tokens} />
      <HouseScope {...scope()} className="hf-skips">
        <a href="#main-content" className="hf-skip">Skip to the page</a>
      </HouseScope>
      <div aria-live="polite" role="status" className="hf-sr">{page.title}</div>

      <HouseScope {...scope()} as="header" className="hf-top">
        <TopBar waveLook={tokens?.highContrast ? null : edit.look.head} size={size} groups={groups} currentPath={location.pathname} onGo={(p) => navigate(p)} onNewTab={openInTab}
          onPages={toggleLeft} pagesOpen={leftDocked} searchOpen={searchOpen} setSearchOpen={setSearchOpen}
          wave={wave} fileOpen={fileOpen} setFileOpen={setFileOpen} fileMenu={fileMenu} />
        {/* The tool row (the Resprite format): the quick tools, then this
            page's tools, then Do at the far end. */}
        {edit.toolsSide === "top" ? toolRow : null}
        <OpenTabs tabs={tabList} current={tabs.active}
          onSelect={(t) => { setTabs((s) => selectTab(s, t.id)); if (t.path !== here) navigate(t.path); }}
          onClose={(t) => {
            let goTo = null;
            setTabs((s) => { const r = closeTab(s, t.id); goTo = r.goTo; return r.state; });
            setTimeout(() => { if (goTo && goTo !== here) navigate(goTo); }, 0);
          }}
          onNew={() => openInTab("/")}
          max={size === "compact" ? 4 : 8} />
      </HouseScope>

      <div className="hf-body" data-rail={edit.railSide}>
        {/* The rail (the Resprite format): the places, Support on it (one
            tap away, building code §14), and Every page at the foot. */}
        <HouseScope {...scope({ "data-side": edit.railSide })} className="hf-rail">
          <Rail label="Places">
            {railPlaces.map(placeTool)}
            <ToolPush />
            <ToolSep />
            <ToolButton icon={glyph("menu", LayoutGrid)} label="Every page" name="Pages" expanded={fileOpen} haspopup="dialog"
              onClick={() => setFileOpen((o) => !o)} />
          </Rail>
        </HouseScope>

        {leftDocked ? (
          <HouseScope {...scope()} as="aside" className="hf-left" aria-label="Pages panel" style={{ width: `${leftW}rem` }}>
            <div className="hf-dock-scroll"><BrowsePanel groups={browseGroups} currentId={page.pageId} /></div>
            <DockResizer label="the pages panel" side="left" value={leftW} min={limL.min} max={limL.max} def={limL.def}
              onChange={(v) => setLive((l) => ({ ...l, left: v }))} onCommit={(v) => { keep("left", { size: v }); setLive((l) => ({ ...l, left: undefined })); }} />
          </HouseScope>
        ) : null}

        <main ref={mainRef} id="main-content" tabIndex={-1} role="main" aria-label={page.title}
          className={ownDocks
            ? "app-content-main hf-canvas hf-canvas--room focus:outline-none relative isolate flex-1 min-w-0 overflow-hidden"
            : "app-content-main hf-canvas focus:outline-none relative isolate flex-1 min-w-0 px-4 lg:px-6 py-4 lg:py-8 overflow-y-auto overflow-x-hidden"}>
          {children}
          {supportRoom ? (
            <Suspense fallback={null}>
              <HouseSupport room={supportRoom} size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {timelineRoom ? (
            <Suspense fallback={null}>
              <HouseTimeline size={size} tokens={tokens} onSetFront={() => setFrontOpen(true)} />
            </Suspense>
          ) : null}
          {plannerRoom ? (
            <Suspense fallback={null}>
              <HousePlanner size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {altersRoom === "directory" ? (
            <Suspense fallback={null}>
              <HouseAlters size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {altersRoom === "profile" ? (
            <Suspense fallback={null}>
              <HouseAlterProfile size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {writeRoom === "journals" ? (
            <Suspense fallback={null}>
              <HouseJournals size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {writeRoom === "chat" ? (
            <Suspense fallback={null}>
              <HouseChat size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {notebookRoom ? (
            <Suspense fallback={null}>
              <HouseNotebook size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {settingsRoom ? (
            <Suspense fallback={null}>
              <HouseSettings size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {mapRoom ? (
            <Suspense fallback={null}>
              <HouseMap size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {analyticsRoom ? (
            <Suspense fallback={null}>
              <HouseAnalytics size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {remindersRoom ? (
            <Suspense fallback={null}>
              <HouseReminders size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {groupsRoom ? (
            <Suspense fallback={null}>
              <HouseGroups size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {pollsRoom ? (
            <Suspense fallback={null}>
              <HousePolls size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {friendsRoom ? (
            <Suspense fallback={null}>
              <HouseFriends size={size} tokens={tokens} />
            </Suspense>
          ) : null}
          {homeRoom ? (
            <Suspense fallback={null}>
              <HouseHome size={size} tokens={tokens} onSetFront={() => setFrontOpen(true)} />
            </Suspense>
          ) : null}
        </main>

        {rightDocked ? (
          <HouseScope {...scope()} as="aside" className="hf-right" aria-label={`Side panel for ${page.title}`} style={{ width: `${rightW}rem` }}>
            <DockResizer label="the side panel" side="right" value={rightW} min={limR.min} max={limR.max} def={limR.def}
              onChange={(v) => setLive((l) => ({ ...l, right: v }))} onCommit={(v) => { keep("right", { size: clampDockSize("right", v, size) }); setLive((l) => ({ ...l, right: undefined })); }} />
            <div className="hf-dock-scroll">{dockBody}</div>
          </HouseScope>
        ) : null}
      </div>

      {edit.toolsSide === "bottom" ? <HouseScope {...scope()} className="hf-tools-low">{toolRow}</HouseScope> : null}

      <HouseScope {...scope()} className="hf-foot">
        <FrameStatus size={size} look={tokens?.look} edit={edit} glyph={glyph} />
      </HouseScope>

      {/* Compact studio (and a full studio too narrow to dock it): the
          dock opens as a sheet from the right. */}
      <HouseScope {...scope({ "data-side": edit.railSide })} className="hf-sheet-host">
        <Sheet open={!ownDocks && dockAsSheet && sheetOpen} onClose={() => setSheetOpen(false)} side="right" title={page.title}
          tools={size === "full" ? <Button rank="quiet" onClick={() => { setSheetOpen(false); keep("right", { shown: true }); }}>Dock it</Button> : null}>
          {dockBody}
        </Sheet>
        <DoSheet open={doOpen} onClose={() => setDoOpen(false)} onSetFront={() => setFrontOpen(true)} onNote={() => setNoteOpen(true)} />
        {/* The kit's toasts (Undo after a change), as the phone frame has. */}
        <ToastHost />
      </HouseScope>

      {edit.editing ? (
        <HouseScope {...scope()} className="fe-host">
          <Suspense fallback={null}>
            <FrameEditor edit={edit} rootRef={frameRef} wave={wave} page={editTarget ? { title: page.title, open: () => window.dispatchEvent(new CustomEvent(editTarget)) } : null} />
          </Suspense>
        </HouseScope>
      ) : null}

      {frontOpen ? <SetFrontSheet open onClose={() => setFrontOpen(false)} /> : null}
      {noteOpen ? <QuickNoteSheet open onClose={() => setNoteOpen(false)} /> : null}
    </div>
    {/* The app-wide hosts (reminder toasts, quick actions…) sit inside the
        house's sheet look too, so a check-in they open is drawn as board 16. */}
    {tail}
    </HouseSheets>
  );
}

// Names for the tabs that aren't on screen, from the same resolver as the
// page title. Profiles are named from the shared caches when they're loaded;
// otherwise by their kind (tabs are bookmarks, not live pages).
function useTabNames(tabs, { terms, formatAlter }) {
  const qc = useQueryClient();
  return useMemo(() => {
    const records = {
      alters: qc.getQueryData(["alters"]) || [],
      groups: qc.getQueryData(["groups"]) || [],
      contacts: qc.getQueryData(["contacts"]) || [],
      innerWorldLocations: qc.getQueryData(["innerWorldLocations"]) || [],
    };
    const out = {};
    for (const t of tabs) {
      const at = String(t.path).indexOf("?");
      const p = at < 0 ? t.path : t.path.slice(0, at);
      const q = at < 0 ? "" : t.path.slice(at);
      out[t.id] = resolvePageTitle(p, { search: q, terms, formatAlter, records }).title;
    }
    return out;
  }, [tabs, terms, formatAlter, qc]);
}
