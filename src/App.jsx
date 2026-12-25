import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import { toast } from "sonner";
import { isNative, isDesktop, hasPrivateFileCopy } from "@/lib/platform";
import { ConfirmRoot } from "@/components/shared/ConfirmDialog"
import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { whenIdle } from '@/lib/lazyNamed';
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { ThemeProvider } from '@/lib/ThemeContext';
import AppLayout from '@/components/layout/AppLayout';
import Privacy from '@/pages/Privacy';
import Dashboard from '@/pages/Dashboard';
import { Navigate } from 'react-router-dom';
import { HouseRoomGate } from '@/lib/houseSwitch';

// Route-level code splitting (v0.184.0). Every page except the landing
// (Dashboard), Settings (reached from every header) and Privacy is loaded
// on first navigation — the single entry chunk had every page eagerly and
// cost low-end phones 1–2 s of parse before first paint. The Suspense
// fallback below sits INSIDE AppLayout so header/nav stay put while a
// page chunk arrives (no full-screen flash).
// Settings and the first-run setup joined them in v0.357.0: Settings pulls
// in backup, import and every connector screen (~200 KB), and first-run
// setup is seen once in an install's life. Settings is fetched in the
// background once the app is idle, so opening it stays instant.
const loadSettings = () => import('@/pages/Settings');
const Settings = lazy(loadSettings);
const StorageModeSetup = lazy(() => import('@/components/onboarding/StorageModeSetup'));
const Home = lazy(() => import('@/pages/Home'));
const AlterProfile = lazy(() => import('@/pages/AlterProfile'));
const Contacts = lazy(() => import('@/pages/Contacts'));
const ContactProfile = lazy(() => import('@/pages/ContactProfile'));
const Analytics = lazy(() => import('@/pages/Analytics'));
const Journals = lazy(() => import('@/pages/Journals'));
const DailyTasks = lazy(() => import('@/pages/DailyTasks'));
const GroupsManager = lazy(() => import('@/pages/GroupsManager'));
const GroupProfile = lazy(() => import('@/pages/GroupProfile'));
const LocationProfile = lazy(() => import('@/pages/LocationProfile'));
const AssetsLibrary = lazy(() => import('@/pages/AssetsLibrary'));
const SystemCheckIn = lazy(() => import('@/pages/SystemCheckIn'));
const SleepTracker = lazy(() => import('@/pages/SleepTracker'));
const ToDoList = lazy(() => import('@/pages/ToDoList'));
const Timeline = lazy(() => import('@/pages/Timeline'));
const SystemMapPage = lazy(() => import('@/pages/SystemMap'));
const NewPresencesPage = lazy(() => import('@/pages/NewPresences'));
const Grounding = lazy(() => import('@/pages/Grounding'));
const SafetyPlan = lazy(() => import('@/pages/SafetyPlan'));
const BulletinPage = lazy(() => import('@/pages/BulletinPage'));
const BulletinsPage = lazy(() => import('@/pages/BulletinsPage'));
const HelpMeUnblend = lazy(() => import('@/pages/HelpMeUnblend'));
const GetToKnowMe = lazy(() => import('@/pages/GetToKnowMe'));
const Chat = lazy(() => import('@/pages/Chat'));
const UnblendQuestionsManager = lazy(() => import('@/pages/UnblendQuestionsManager'));
const ManageCheckIn = lazy(() => import('@/pages/ManageCheckIn'));
const TherapyReport = lazy(() => import('@/pages/TherapyReport'));
const Reminders = lazy(() => import('@/pages/Reminders'));
const Polls = lazy(() => import('@/pages/Polls'));
const CheckInLog = lazy(() => import('@/pages/CheckInLog'));
const SystemHistory = lazy(() => import('@/pages/SystemHistory'));
const HistoryArchive = lazy(() => import('@/pages/HistoryArchive'));
const LocationHistory = lazy(() => import('@/pages/LocationHistory'));
const FriendsPage = lazy(() => import('@/pages/Friends'));
const PlannerPage = lazy(() => import('@/pages/Planner'));
const GoalsPage = lazy(() => import('@/pages/Goals'));
const NotesPage = lazy(() => import('@/pages/Notes'));
const NeedsPage = lazy(() => import('@/pages/Needs'));
const MedicationsPage = lazy(() => import('@/pages/Medications'));
const EmergencyPage = lazy(() => import('@/pages/Emergency'));
const ActivitiesPage = lazy(() => import('@/pages/Activities'));
const ModsPage = lazy(() => import('@/pages/Mods'));
const ModPage = lazy(() => import('@/pages/ModPage'));
// The new house's step 1.1 sample (docs/house/building-code.md): unlinked,
// lazy, reached only by typing /house/kit. It reads the look, writes nothing.
const HouseKitSample = lazy(() => import('@/house/sample/KitSample'));
// Step 1.2's story sheet: every kit control in every state (/house/kit/controls).
const HouseKitControls = lazy(() => import('@/house/sample/ControlsSample'));
// Step 1.3's story sheet: panels, content and sheets (/house/kit/panels).
const HouseKitPanels = lazy(() => import('@/house/sample/PanelsSample'));
// The new setup as a clickable draft (/house/setup-preview). Unlinked; writes nothing.
const HouseSetupPreview = lazy(() => import('@/house/setup/SetupPreview'));


import { setEncryptionEnabled, setEncSalt, getSessionPassword, clearSessionPassword } from '@/lib/storageMode';
import AccessibilityFab from '@/components/accessibility/AccessibilityFab';

// First run: the welcome intro and the storage-setup screen are now a single
// combined screen (StorageModeSetup renders the welcome copy above the storage
// choice in "setup" mode).
import { initAccessibility } from '@/lib/useAccessibility';
import { initPlayInsideOnly } from '@/lib/playInsideOnly';
import { ReduceMotionConfig, installReducedMotionScroll } from '@/lib/motionPrefs';

// Apply saved accessibility settings before first render
initAccessibility();
// Reduce motion also stops smooth scrolls (page swipes, "jump to").
installReducedMotionScroll();
// "Play inside the app only": stop sound when the app is left (if turned on).
initPlayInsideOnly();
// …and again if the on-device preferences mirror restores keys that a
// localStorage wipe took (fires from initLocalDb once the DB is readable).
// ThemeContext listens for its own re-read event from the same restore.
if (typeof window !== "undefined") {
  window.addEventListener("symphony-local-settings-restored", () => { try { initAccessibility(); } catch { /* non-fatal */ } });
}
import {
  isDbInitialized,
  initLocalDb,
  migrateBase64AvatarsToLocal,
  migrateLocalImageUrlScheme,
  peekStoredData,
  EncryptedDataWithoutKeyError,
} from '@/lib/localDb';
import { requestPersistentStorage, runAutoBackupIfDue } from '@/lib/autoBackup';
import { refreshCustomFontFaces } from '@/lib/customFontFaces';
import { reconcileDistressStore } from '@/lib/emotionDistress';
import { initSystemsRegistry } from '@/lib/systems';
import { scanForOrphanedData, scanForUnregisteredData, withoutDismissedUnregistered, isEffectivelyEmpty } from '@/lib/dataRecovery';
import { initNativeShell, subscribeToNativeTap, pendingNativeTap, subscribeToNativeRoute, pendingNativeRoute } from '@/lib/nativeBootstrap';
import { useNativeReminderSync } from '@/lib/nativeReminderScheduler';
import { useServerReminderSync } from '@/lib/serverReminderSync';
import { usePlanReminderSync } from '@/lib/planReminderScheduler';
import { useEventReminderSync } from '@/lib/eventReminderScheduler';
import { useMedicationReminderSync } from '@/lib/medicationReminderScheduler';
import { useEmergencyLockCopySync } from '@/lib/useEmergencyCard';
import { useNativeQuickActionsSync } from '@/lib/nativeQuickActions';
import { useFriendsFrontChangeNotifications } from '@/lib/useFriendsFrontNotifications';
import { useNavigate, useLocation } from 'react-router-dom';
import ErrorBoundary from '@/components/shared/ErrorBoundary';
import ExperimentalGate from '@/components/shared/ExperimentalGate';
import { recordCrash } from '@/lib/lastCrash';
import { restorePreviewIfActive, isPreviewActive } from '@/lib/previewMode';
import { cleanupBrokenSessionsOnce } from '@/lib/frontingUtils';
import { pruneDanglingGroupEntries } from '@/lib/groupMembership';
import { cleanupLegacyCardEntryOnce } from '@/lib/dailyTaskSystem';
import { base44 } from '@/api/base44Client';
import { useTimezoneSync } from '@/lib/useTimezoneSync';
import UnlockScreen from '@/components/onboarding/UnlockScreen';
import RecoveryScreen from '@/components/onboarding/RecoveryScreen';
import OrphanRecoveryScreen from '@/components/onboarding/OrphanRecoveryScreen';
import GroceryListPanel from '@/components/grocery/GroceryListPanel';
import { CornerModeApplier } from '@/lib/useCornerMode';
import { UiLookApplier } from '@/lib/uiLook';
import { unifyHomeBoards } from "@/lib/homeBoardUnify";
import SaveHealthBanner from "@/components/shared/SaveHealthBanner";
import { hideLaunchCover, watchForFirstScreen } from "@/lib/launchCover";
import { dataSaverOn, setupIsDone, warmOfflineCache } from '@/lib/setupDeferrals';

// Shown while a lazily-loaded page chunk downloads. Sits in the page slot
// (inside AppLayout's <Outlet/> position via Suspense above Routes), so
// only the content area shows it.
function RouteFallback() {
  return (
    <div className="flex items-center justify-center py-24" role="status" aria-live="polite" data-launch-pending="">
      <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" aria-label="Loading page" />
    </div>
  );
}

// Lifts the launch cover as soon as it mounts — for screens that are ready
// the moment they render (privacy page).
function LaunchCoverRelease() {
  useEffect(() => { hideLaunchCover(); }, []);
  return null;
}

const AuthenticatedApp = () => {
  const { isLoadingAuth } = useAuth();
  useTimezoneSync();
  // Re-syncs the native pre-scheduled reminder queue whenever reminders
  // or settings change. No-op on web/TWA.
  useNativeReminderSync();
  // Mirrors upcoming Activity plans onto the OS notification queue
  // (native) or a best-effort setTimeout queue (web) so the user gets
  // an alert before each plan starts. Guarded by the user-facing
  // "Remind me before upcoming plans" toggle in Settings → Reminders.
  usePlanReminderSync();
  // Reminders for planner events (payday, birthdays) the person turned on.
  useEventReminderSync();
  useMedicationReminderSync();
  useEmergencyLockCopySync();
  // Mirrors the user's QuickAction list onto the OS launcher's
  // long-press shortcut menu via ShortcutManager. No-op on web/TWA.
  useNativeQuickActionsSync();
  // Native-only fallback for friend-front-change push notifications —
  // the Web Push pipeline doesn't reach a Capacitor WebView, so we
  // poll client-side and fire LocalNotifications on change. No-op
  // on web/TWA (Web Push handles it there).
  useFriendsFrontChangeNotifications();
  // Mirror upcoming reminder fire-times to the relay so a per-minute cron
  // can push them via FCM / Web Push even when the app is fully closed /
  // swiped away (OS alarms get cancelled on force-stop). Runs on all
  // platforms; no-ops without a Friends identity + push enabled.
  useServerReminderSync();
  // When the user taps a native OS notification we route to the
  // reminders inbox; the actual ReminderInstance was already recorded
  // by the bootstrap listener.
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    const consume = () => {
      if (!pendingNativeTap.reminderId) return;
      pendingNativeTap.reminderId = null;
      pendingNativeTap.scheduledFor = null;
      navigate('/reminders');
    };
    consume();
    return subscribeToNativeTap(consume);
  }, [navigate]);

  // When the user taps an OS launcher shortcut while the app is warm
  // (already running), nativeBootstrap captures the appUrlOpen event
  // and stashes the in-app route here. Drain on subscribe so a tap
  // that landed before the listener mounted still navigates.
  useEffect(() => {
    const consume = () => {
      const target = pendingNativeRoute.target;
      if (!target) return;
      pendingNativeRoute.target = null;
      navigate(target);
    };
    consume();
    return subscribeToNativeRoute(consume);
  }, [navigate]);

  // Keep the launch cover up until the first page and its data have
  // settled (src/lib/launchCover.js).
  useEffect(() => {
    if (isLoadingAuth) return undefined;
    return watchForFirstScreen(queryClientInstance);
  }, [isLoadingAuth]);

  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 bg-background flex flex-col items-center justify-center gap-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-muted border-t-primary rounded-full animate-spin"></div>
          <p className="text-muted-foreground text-sm font-medium">Loading Symphony...</p>
        </div>
      </div>
    );
  }

  return (
    <ReduceMotionConfig>
      <CornerModeApplier />
      <UiLookApplier />
      <ErrorBoundary
        resetKeys={[location.pathname]}
        // Stash the trace so the bug-report form can carry it. By the time
        // someone opens that form they've navigated away and the details
        // behind "Show error details" are gone, so reports arrived with no
        // way to locate the crash.
        onError={(error, info) => recordCrash(error, info, location.pathname)}
        fallback={(error, reset) => (
          <div className="fixed inset-0 z-[100] bg-background overflow-y-auto flex items-center justify-center p-5">
            <div className="max-w-md w-full text-center space-y-4">
              <div className="text-4xl">🌊</div>
              <h1 className="text-lg font-semibold">Something went wrong on this screen</h1>
              <p className="text-sm text-muted-foreground">
                Your data is safe — it's all stored on your device. This is just a display hiccup. Try going back to the home screen, or reload the app.
              </p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => { reset(); navigate("/"); }}
                  className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-medium"
                >
                  Go to home screen
                </button>
                {location.pathname !== "/settings" && (
                  <button
                    type="button"
                    onClick={() => { reset(); navigate("/settings"); }}
                    className="w-full py-2.5 rounded-xl border border-border text-foreground"
                  >
                    Open Settings (backups, bug report)
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="w-full py-2.5 rounded-xl border border-border text-foreground"
                >
                  Reload the app
                </button>
              </div>
              <details className="text-left">
                <summary className="text-xs text-muted-foreground cursor-pointer">Show error details (for a bug report)</summary>
                <pre className="mt-2 text-[0.625rem] whitespace-pre-wrap break-words bg-muted/40 rounded-lg p-2 max-h-48 overflow-y-auto text-muted-foreground">
                  {String(error?.stack || error?.message || error)}
                </pre>
              </details>
            </div>
          </div>
        )}
      >
      <Suspense fallback={<RouteFallback />}>
      <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/Dashboard" element={<Navigate to="/" replace />} />
        <Route path="/Home" element={<HouseRoomGate><Home /></HouseRoomGate>} />
        <Route path="/alter/:id" element={<HouseRoomGate><AlterProfile /></HouseRoomGate>} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/contacts/:id" element={<ContactProfile />} />
        <Route path="/settings" element={<HouseRoomGate><Settings /></HouseRoomGate>} />

        <Route path="/analytics" element={<HouseRoomGate><Analytics /></HouseRoomGate>} />
        <Route path="/journals" element={<HouseRoomGate><Journals /></HouseRoomGate>} />
        {/* /diary (Daily Log) is deprecated — redirect to the Check-In Log */}
        <Route path="/diary" element={<Navigate to="/checkin-log" replace />} />
        <Route path="/tasks" element={<DailyTasks />} />
        <Route path="/todo" element={<ToDoList />} />
        <Route path="/groups" element={<HouseRoomGate><GroupsManager /></HouseRoomGate>} />
        <Route path="/group/:id" element={<HouseRoomGate><GroupProfile /></HouseRoomGate>} />
        <Route path="/location/:id" element={<LocationProfile />} />
        <Route path="/assets" element={<AssetsLibrary />} />
        <Route path="/system-checkin" element={<SystemCheckIn />} />
        {/* Managing activities. Logging/planning is the Planner; old
            entry links (?activityId= etc.) are forwarded there. */}
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/sleep" element={<SleepTracker />} />
        <Route path="/timeline" element={<HouseRoomGate><Timeline /></HouseRoomGate>} />
        <Route path="/system-map" element={<HouseRoomGate><SystemMapPage /></HouseRoomGate>} />
        <Route path="/presences" element={<NewPresencesPage />} />
        <Route path="/bulletin/:id" element={<BulletinPage />} />
        <Route path="/bulletins" element={<BulletinsPage />} />
        <Route path="/unblend" element={<HouseRoomGate><HelpMeUnblend /></HouseRoomGate>} />
        <Route path="/get-to-know-me" element={<GetToKnowMe />} />
        <Route path="/chat" element={<HouseRoomGate><Chat /></HouseRoomGate>} />
        <Route path="/unblend/questions" element={<UnblendQuestionsManager />} />
        <Route path="/manage-checkin" element={<ManageCheckIn />} />
        <Route path="/grounding" element={<HouseRoomGate><Grounding /></HouseRoomGate>} />
        <Route path="/safety-plan" element={<HouseRoomGate><SafetyPlan /></HouseRoomGate>} />
        <Route path="/therapy-report" element={<TherapyReport />} />
        <Route path="/reminders" element={<HouseRoomGate><Reminders /></HouseRoomGate>} />
        <Route path="/polls" element={<HouseRoomGate><Polls /></HouseRoomGate>} />
        <Route path="/checkin-log" element={<CheckInLog />} />
        <Route path="/system-history" element={<SystemHistory />} />
        <Route path="/history" element={<HistoryArchive />} />
        <Route path="/location-history" element={<LocationHistory />} />
        <Route path="/friends" element={<HouseRoomGate><FriendsPage /></HouseRoomGate>} />
        {/* New planner — lives alongside the old tracker until it replaces it. */}
        <Route path="/planner" element={<HouseRoomGate><PlannerPage /></HouseRoomGate>} />
        <Route path="/goals" element={<HouseRoomGate><GoalsPage /></HouseRoomGate>} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/needs" element={<NeedsPage />} />
        <Route path="/medications" element={<MedicationsPage />} />
        <Route path="/emergency" element={<HouseRoomGate><EmergencyPage /></HouseRoomGate>} />
        {/* Mods other people made (docs/mods.md). Each mod page runs in a sandboxed frame. */}
        <Route path="/mods" element={<ExperimentalGate name="Mods"><ModsPage /></ExperimentalGate>} />
        <Route path="/mod/:modId/:pageId" element={<ExperimentalGate name="Mods"><ModPage /></ExperimentalGate>} />
        {/* Opened from inside the app (Settings → About): the same page the
            outside link shows, here inside the frame instead of a dead end. */}
        <Route path="/privacy" element={<Privacy />} />
      </Route>
      {/* New house, step 1.1: its own root, outside the old frame. Unlinked. */}
      <Route path="/house/kit" element={<HouseKitSample />} />
      <Route path="/house/kit/controls" element={<HouseKitControls />} />
      <Route path="/house/kit/panels" element={<HouseKitPanels />} />
      <Route path="/house/setup-preview" element={<HouseSetupPreview />} />
      <Route path="*" element={<PageNotFound />} />
      </Routes>
      </Suspense>
      </ErrorBoundary>
    </ReduceMotionConfig>
  );
};


function App() {
  // Privacy page is always accessible — bypass all setup/unlock state.
  // QueryClientProvider is required because <Privacy> uses useTerms() → useQuery().
  // Split from MainApp so this early return doesn't sit ABOVE the boot
  // hooks (a rules-of-hooks violation that only worked because the path
  // never changes during a page's life).
  if (window.location.pathname === '/privacy') {
    return (
      <ThemeProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <LaunchCoverRelease />
            <Routes>
              <Route path="/privacy" element={<Privacy />} />
            </Routes>
          </Router>
        </QueryClientProvider>
      </ThemeProvider>
    );
  }
  return <MainApp />;
}

function MainApp() {
  // Boot states:
  //   'booting'  → initial: peek storage, decide route
  //   'firstrun' → no data anywhere; show setup
  //   'unlock'   → encrypted data exists; prompt for password
  //   'recovery' → data exists but unreadable (corrupted, IDB error,
  //                missing salt, etc.) → show RecoveryScreen instead of
  //                silently wiping or treating the user as new
  //   null       → DB ready
  const [setupState, setSetupState] = useState('booting');
  const [recoveryReason, setRecoveryReason] = useState(null);
  // Data blobs found under a non-active key when the active slot was empty —
  // populated in the 'recover-orphan' boot branch (see dataRecovery.js).
  const [orphanCandidates, setOrphanCandidates] = useState([]);
  // True when recovery was offered over a system that EXISTS but is empty
  // (rather than a missing slot). Declining there must carry on into that
  // system, NOT into setup — setup refuses to run over an existing slot and
  // would bounce the user round the same screen forever.
  const [orphanOverEmpty, setOrphanOverEmpty] = useState(false);
  // True when the candidates are blobs the systems registry doesn't list,
  // found while the active system is fine — offered as "add back to the
  // list", not "switch to this".
  const [orphanReadd, setOrphanReadd] = useState(false);
  // Set when the user has declined recovery this session, so the empty-slot
  // scan doesn't re-offer it on the very next pass through boot.
  const orphanDeclined = useRef(false);

  // Boot sequence: persist storage FIRST (so the browser stops marking us
  // for eviction before any further work), then peek at IndexedDB to
  // decide whether the user is new, needs unlock, needs recovery, or has
  // plain data ready to load. NEVER trust localStorage alone to decide
  // "first run" — Android cleaners can wipe it while IDB survives, and
  // re-running setup against existing IDB data was the path that wiped
  // user data overnight.
  useEffect(() => {
    if (setupState !== 'booting') return;
    let cancelled = false;
    (async () => {
      // No-op on web/TWA. On native, pushes the WebView below the status
      // bar so the app header doesn't overlap the system clock/icons.
      try { await initNativeShell(); } catch { /* non-fatal */ }

      // Best-effort, but call it before anything that depends on storage.
      let persisted = null;
      try { persisted = await requestPersistentStorage(); } catch { /* non-fatal */ }
      // A browser tab the browser won't protect from storage cleanup has no
      // second copy anywhere — say so (at most monthly), instead of only in
      // a Settings readout nobody opens (audit 2026-10-01, durability M5).
      if (persisted === false && !isNative() && !isDesktop()) {
        try {
          const last = Number(localStorage.getItem("symphony_persist_nudge_at") || 0);
          if (Date.now() - last > 30 * 86400000) {
            setTimeout(() => {
              // Not on top of the first-run guide (it sat over every step's
              // title, UI critique C1) — the guide already asks about
              // backups; this waits for the next launch after it.
              try {
                const setUp = Object.keys(localStorage).some((k) => k === "tour_seen" || k.includes("symphony_onboarding_done_v1"));
                if (!setUp) return;
              } catch { /* storage off — show it anyway */ }
              localStorage.setItem("symphony_persist_nudge_at", String(Date.now()));
              toast.warning("This browser may clear the app's data when space runs low", {
                description: "Installing the app keeps it safer. Either way, keep a recent backup — Settings → Data & privacy.",
                duration: 15000,
              });
            }, 4000);
          }
        } catch { /* storage off */ }
      }

      // Installed app: if the web view's storage was wiped while the app was
      // closed (the "woke up and everything was gone" report), put the
      // private-file copy back BEFORE anything reads storage — including the
      // registry below, which would otherwise be recreated empty. Only ever
      // writes into an EMPTY store; never overwrites. See nativeMirror.js.
      // The desktop app keeps the same copy since v0.248.3.
      if (hasPrivateFileCopy()) {
        try {
          const { restoreFromMirrorIfWiped } = await import('@/lib/nativeMirrorRestore');
          // Bounded: this is a best-effort repair, and boot must never wait
          // on it forever (0.247.0 hung here — see nativeMirrorRestore.js).
          // It only ever writes into an empty store, so carrying on past it
          // can't race it into overwriting anything.
          await Promise.race([
            restoreFromMirrorIfWiped(),
            new Promise((resolve) => setTimeout(resolve, 5000)),
          ]);
        } catch { /* non-fatal — the normal boot + recovery paths still run */ }
      }

      // Resolve which system (data slot) is active BEFORE any storage read, so
      // peek/init read the active system's blob. For existing users this is
      // "System 1" → the legacy key, i.e. exactly the data they already have.
      //
      // A failure here means the registry could not be READ (see
      // RegistryReadError in systems.js) — the list of systems is unknown,
      // not absent. Carrying on with the legacy key used to boot a
      // multi-system user into "System 1" with the rest missing, so it goes
      // to the recovery screen (which offers "Try again") instead.
      try {
        await initSystemsRegistry();
      } catch (e) {
        if (cancelled) return;
        setRecoveryReason({ kind: 'registry_read_error', error: e });
        setSetupState('recovery');
        return;
      }

      let peek;
      try {
        peek = await peekStoredData();
      } catch (e) {
        if (cancelled) return;
        setRecoveryReason({ kind: 'read_error', error: e });
        setSetupState('recovery');
        return;
      }
      if (cancelled) return;

      if (!peek.exists) {
        // The ACTIVE system slot is empty — but before treating this as a
        // brand-new user, scan the whole IndexedDB scope for a real data blob
        // under another key (a mis-pointed / drifted registry can leave a user
        // with hundreds of alters staring at the empty Welcome screen while
        // every byte is still on the device). If we find data, offer recovery
        // instead of setup. Non-fatal: a scan failure just proceeds to firstrun.
        let orphans = [];
        try { orphans = await scanForOrphanedData(); } catch { orphans = []; }
        if (cancelled) return;
        if (orphans.length > 0) {
          setOrphanCandidates(orphans);
          setSetupState('recover-orphan');
          return;
        }
        setSetupState('firstrun');
        return;
      }

      if (peek.corrupted) {
        setRecoveryReason({ kind: 'corrupted' });
        setSetupState('recovery');
        return;
      }

      // The slot EXISTS but holds nothing the user made — a wiped or drifted
      // active system. `peek.exists` was true, so the scan above was skipped,
      // and this is exactly where a "my whole system got wiped, I can't get it
      // back" user landed: an empty app that thinks it's fine, with their real
      // blob still sitting under another key in the same database. Scan for
      // UNREGISTERED data (a sibling system's blob is excluded, so a genuinely
      // empty second system is left alone) and offer it back.
      //
      // Plaintext only: an encrypted blob can't be inspected without the key,
      // and the encrypted branch below owns that case.
      if (!peek.encrypted && !orphanDeclined.current) {
        let emptyActive = false;
        try { emptyActive = isEffectivelyEmpty(peek.parsed || JSON.parse(peek.raw)); } catch { emptyActive = false; }
        if (emptyActive) {
          let orphans = [];
          try { orphans = await scanForOrphanedData(); } catch { orphans = []; }
          if (cancelled) return;
          if (orphans.length > 0) {
            setOrphanCandidates(orphans);
            setOrphanOverEmpty(true);
            setSetupState('recover-orphan');
            return;
          }
        }
      }

      // The active system is fine — but are there systems on disk the
      // registry doesn't list? A registry that was lost from both stores is
      // re-created with just "System 1", and the empty-slot scans above never
      // run for a user whose active system loads, so every other system's
      // blob used to sit on the device with no way back. Offer to re-add them
      // (without switching). Skipped once the user has answered this session.
      if (!orphanDeclined.current) {
        let unregistered = [];
        try { unregistered = withoutDismissedUnregistered(await scanForUnregisteredData()); } catch { unregistered = []; }
        if (cancelled) return;
        if (unregistered.length > 0) {
          setOrphanCandidates(unregistered);
          setOrphanReadd(true);
          setSetupState('recover-orphan');
          return;
        }
      }

      if (peek.encrypted) {
        // Restore localStorage flags so the rest of the app and the
        // unlock screen behave consistently — these were the bits that
        // Android cleaners had wiped, sending users into the firstrun
        // wipe path.
        setEncryptionEnabled(true);
        if (peek.salt) setEncSalt(peek.salt);
        // One password for the whole app: if we already unlocked earlier this
        // app session, reuse it so switching between encrypted systems doesn't
        // re-prompt. A wrong/stale session password falls through to the
        // unlock screen.
        const sessionPw = getSessionPassword();
        if (sessionPw) {
          try {
            await initLocalDb(sessionPw);
            await restorePreviewIfActive();
            if (cancelled) return;
            if (!isPreviewActive()) {
              cleanupBrokenSessionsOnce(base44.entities);
              cleanupLegacyCardEntryOnce(base44.entities);
            }
            setSetupState(null);
            return;
          } catch {
            clearSessionPassword();
          }
        }
        if (cancelled) return;
        setSetupState('unlock');
        return;
      }

      // Plain data exists — load it.
      try {
        await initLocalDb(null);
        await restorePreviewIfActive();
        if (cancelled) return;
        if (!isPreviewActive()) {
          cleanupBrokenSessionsOnce(base44.entities);
          cleanupLegacyCardEntryOnce(base44.entities);
        }
        setSetupState(null);
      } catch (e) {
        if (cancelled) return;
        // Surface init failures instead of swallowing them and letting
        // the app render against a half-initialised DB.
        if (e instanceof EncryptedDataWithoutKeyError) {
          setEncryptionEnabled(true);
          setSetupState('unlock');
        } else {
          setRecoveryReason({ kind: 'init_failed', error: e });
          setSetupState('recovery');
        }
      }
    })();
    return () => { cancelled = true; };
  }, [setupState]);

  // Signal the index.html white-screen watchdog that boot got somewhere real
  // (dashboard, firstrun, unlock, or a recovery screen all count — the
  // watchdog only rescues a boot that never leaves the spinner).
  useEffect(() => {
    if (setupState !== 'booting') window.__OS_ALIVE = true;
    // Unlock and recovery screens are ready the moment they show; the
    // first-run screen is lazy, so it lifts the cover itself once its code
    // has arrived (LaunchCoverRelease inside its Suspense) instead of
    // leaving a blank page in between. The main app (null) lifts the
    // cover once its first page settles.
    if (setupState && setupState !== 'booting' && setupState !== 'firstrun') hideLaunchCover();
  }, [setupState]);

  // Installed app: keep the private-file copy complete (first copy for
  // existing users, pictures / fonts the web view lost are put back) and
  // say so if boot restored the data from it. Runs at the unlock screen
  // too — it copies the stored (still-locked) blobs, no password needed.
  useEffect(() => {
    if (!hasPrivateFileCopy() || (setupState !== null && setupState !== 'unlock')) return;
    import('@/lib/nativeMirrorRestore').then((m) => {
      m.runMirrorMaintenance();
      if (setupState !== null) return;
      let notice = null;
      try { notice = JSON.parse(localStorage.getItem(m.RESTORED_NOTICE_KEY) || 'null'); } catch { notice = null; }
      if (!notice) return;
      try { localStorage.removeItem(m.RESTORED_NOTICE_KEY); } catch { /* ok */ }
      setTimeout(() => {
        toast.success("Your data was restored from the app's own saved copy.", {
          description: "The app's storage had been cleared while it was closed. Nothing was lost — you might want to export a backup now.",
          duration: 12000,
        });
      }, 1500);
    }).catch(() => {});
  }, [setupState]);

  useEffect(() => {
    if (setupState === null && isDbInitialized()) {
      // Best-effort; may pop in a beat after first paint, same as the
      // extra Google Fonts <link> loader.
      refreshCustomFontFaces().catch(() => {});
      // Sync the distress-emotion set between localStorage (fast cache) and
      // SystemSettings (backed-up copy) — adopts a restored backup's set on
      // a fresh device, migrates pre-B2 device-local customisations up.
      reconcileDistressStore().catch(() => {});
      // One home board per device (v0.248.0): fold a separate desktop
      // board in, keeping the one this device doesn't show as a preset.
      // Also catches one brought back by an import (imports reload).
      if (!isPreviewActive()) unifyHomeBoards().catch(() => {});
      // Everything below changes nothing on screen, so it waits until the
      // first screen is up and the app is idle (v0.357.0) instead of
      // competing with it — on a big database each of these walks every
      // record, and the backup serialises all of it.
      return whenIdle(() => {
        migrateBase64AvatarsToLocal().catch(() => {});
        // Rewrite legacy local-image:// URLs to /local-image/ so the SW can serve them
        migrateLocalImageUrlScheme().catch(() => {});
        // Skip auto-backup while preview mode is active — preview's
        // in-memory snapshot is not the user's real data, exporting it
        // would overwrite their last real backup file with junk.
        if (!isPreviewActive()) {
          runAutoBackupIfDue().catch(() => {});
          // Scrub membership entries pointing at groups deleted before
          // deleteGroupCascade existed — they rendered as chips leading to
          // "Group not found". Best-effort, writes only when stale refs exist.
          pruneDanglingGroupEntries().catch(() => {});
        }
        // Settings is its own chunk, and the web app can keep every page
        // for offline use. Both downloads wait until setup is done, and
        // never run on Data Saver (setupDeferrals.js).
        if (!dataSaverOn()) {
          setupIsDone().then((done) => {
            if (!done) return;
            loadSettings().catch(() => {});
            warmOfflineCache();
          });
        }
      }, { delay: 2500 });
    }
  }, [setupState]);

  if (setupState === 'booting') {
    return (
      <div className="fixed inset-0 bg-background flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-muted border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (setupState === 'recover-orphan') {
    return (
      <ThemeProvider>
        <QueryClientProvider client={queryClientInstance}>
          <OrphanRecoveryScreen
            candidates={orphanCandidates}
            overExistingSystem={orphanOverEmpty}
            readdMode={orphanReadd}
            onSetupNew={() => {
              setOrphanCandidates([]);
              if (orphanReadd) {
                // Not now / done re-adding — carry on booting the active
                // system without asking again this session.
                orphanDeclined.current = true;
                setOrphanReadd(false);
                setSetupState('booting');
              } else if (orphanOverEmpty) {
                // There IS a system here, it's just empty — carry on into it
                // instead of into setup, which would refuse to overwrite it.
                orphanDeclined.current = true;
                setOrphanOverEmpty(false);
                setSetupState('booting');
              } else {
                // Remember the decline so first-run setup doesn't refuse
                // to run because the same orphan blobs are still there.
                orphanDeclined.current = true;
                setSetupState('firstrun');
              }
            }}
          />
          <AccessibilityFab zIndex={110} />
        </QueryClientProvider>
      </ThemeProvider>
    );
  }

  if (setupState === 'firstrun') {
    return (
      <ThemeProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Suspense fallback={null}>
            <StorageModeSetup mode="setup" allowOrphans={orphanDeclined.current} onComplete={() => setSetupState(null)} />
            <LaunchCoverRelease />
          </Suspense>
          {/* Accessibility quick-access available from the very first screen,
              before Settings is reachable. Writes localStorage-backed prefs
              that apply instantly. zIndex must clear the welcome overlay
              (the StorageModeSetup backdrop is z-100) so it isn't covered. */}
          <AccessibilityFab zIndex={110} />
        </QueryClientProvider>
      </ThemeProvider>
    );
  }

  if (setupState === 'unlock') {
    return (
      <ThemeProvider>
        <QueryClientProvider client={queryClientInstance}>
          <UnlockScreen
            onUnlock={() => setSetupState(null)}
            onNeedRecovery={(reason) => {
              setRecoveryReason(reason || { kind: 'unlock_failed' });
              setSetupState('recovery');
            }}
          />
          {/* Mount the panel here so the user can pop their always-
              unlocked grocery lists without going through the unlock
              challenge. lockedMode hides every encrypted list.
              GroceryListPanel uses react-query — so it (and any future
              tenant of these early-boot branches) needs the provider
              wrapped here, not just on the main-app return below. */}
          <GroceryListPanel lockedMode />
        </QueryClientProvider>
      </ThemeProvider>
    );
  }

  if (setupState === 'recovery') {
    return (
      <ThemeProvider>
        <QueryClientProvider client={queryClientInstance}>
          <RecoveryScreen
            reason={recoveryReason}
            onResolved={() => {
              setRecoveryReason(null);
              setSetupState('booting');
            }}
          />
        </QueryClientProvider>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClientInstance}>
        <AuthProvider>
          <Router>
            <AuthenticatedApp />
            <SaveHealthBanner />
          </Router>
          <SonnerToaster richColors closeButton />
          <ConfirmRoot />
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App
