// The Settings catalogue (v0.320.0): every settings page, in the group it
// belongs to, with the words people search for. Settings.jsx renders the
// flat home list from it and opens one page at a time (`/settings#<id>`).
//
// A page is `{ id, label, hint, icon, keywords, render }`; a row that opens
// something else instead (a sheet, a modal, another route) has `action`.
// `tour` is the data-tour anchor on the row. `when` hides a page on the
// platforms it doesn't apply to. Legacy hashes (the old accordion section
// ids and deep links) are mapped in LEGACY_HASHES so old links still land.
import React from "react";
import {
  IdCard, MessageSquareText, Boxes, Languages, Clock, FlaskConical, Palette, Accessibility,
  ListPlus, GitBranch, LayoutTemplate, Music, ArrowUpDown, Archive, Contact, Copy, Heart, Smile, Zap, Layers,
  Sparkles, BarChart2, BellRing, Bell, PanelTop, MessageSquare, Wrench, Server, ShieldCheck, Upload, Download,
  RefreshCw, Eraser, Lock, Table2, LifeBuoy, EyeOff, Megaphone, Map, Eye, Bug, Stethoscope,
  MessageSquareHeart, ClipboardList, Package, FileStack, Smartphone,
  PanelsTopLeft,
} from "lucide-react";
import { isNative, getNativePlatform } from "@/lib/platform";
import { openExternalUrl } from "@/lib/openExternalUrl";

// Public TestFlight group for the iPhone / iPad beta.
export const IOS_TESTFLIGHT_URL = "https://testflight.apple.com/join/vW1DKFfN";
import ProfileSettings from "@/components/settings/ProfileSettings";
import TermsSettings from "@/components/settings/TermsSettings";
import SystemSwitcherPanel from "@/components/systems/SystemSwitcherPanel";
import LanguageSettings from "@/components/settings/LanguageSettings";
import TimezoneSettings from "@/components/settings/TimezoneSettings";
import ClockFormatRow from "@/components/settings/ClockFormatRow";
import AlterLabelSettings from "@/components/settings/AlterLabelSettings";
import ExperimentalFeaturesSettings from "@/components/settings/ExperimentalFeaturesSettings";
import { openDisplayOptions } from "@/components/settings/AppearanceSection";
import AccessibilitySettings from "@/components/settings/AccessibilitySettings";
import NewHouseSettings from "@/components/settings/NewHouseSettings";
import CustomFieldsManager from "@/components/settings/CustomFieldsManager";
import TextTemplatesSettings from "@/components/settings/TextTemplatesSettings";
import RelationshipTypesManager from "@/components/settings/RelationshipTypesManager";
import ProfileLayoutSettings from "@/components/settings/ProfileLayoutSettings";
import ProfileSongsSettings from "@/components/settings/ProfileSongsSettings";
import AlterOrderSettings from "@/components/settings/AlterOrderSettings";
import ArchivedAltersManager from "@/components/settings/ArchivedAltersManager";
import ArchivedContactsManager from "@/components/settings/ArchivedContactsManager";
import DuplicateAltersManager from "@/components/settings/DuplicateAltersManager";
import CustomEmotionsManager from "@/components/settings/CustomEmotionsManager";
import CustomTriggerTypesManager from "@/components/settings/CustomTriggerTypesManager";
import FrontLevelsSettings from "@/components/settings/FrontLevelsSettings";
import QuickActionsConfig from "@/components/settings/QuickActionsConfig";
import AnalyticsAttributionSettings from "@/components/settings/AnalyticsAttributionSettings";
import NotificationStatusCard from "@/components/shared/NotificationStatusCard";
import RemindersSettings from "@/components/settings/RemindersSettings";
import RelayServerSettings from "@/components/settings/RelayServerSettings";
import { PopupMessagesSection, PersistentNotificationsSection, ServerDeliverySection, NotificationTests } from "@/components/settings/NotificationSettings";
import PrivacyNotice from "@/components/settings/PrivacyNotice";
import ImportDataSection from "@/components/settings/ImportDataSection";
import DataBackupRestore from "@/components/settings/DataBackupRestore";
import AutoBackupSettings from "@/components/settings/AutoBackupSettings";
import OpenPluralExport from "@/components/settings/OpenPluralExport";
import DeviceSyncSettings from "@/components/settings/DeviceSyncSettings";
import ChatCleanupSettings from "@/components/settings/ChatCleanupSettings";
import StorageModeSettings from "@/components/settings/StorageModeSettings";
import DataInspector from "@/components/settings/DataInspector";
import QuickJumpSettings from "@/components/settings/QuickJumpSettings";
import RecentUpdates from "@/components/settings/RecentUpdates";
import PreviewModeSection from "@/components/settings/PreviewModeSection";
import MedicalDisclaimer from "@/components/shared/MedicalDisclaimer";
import { Group, LinkRow } from "@/components/shared/SettingRows";
import SetupSettings from "@/components/settings/SetupSettings";
import ActivityPackPicker from "@/components/activities/ActivityPackPicker";

// Cross-app export FORMAT chips (alongside Plain .json / Compact), shared by
// the Export page and the header's Backup → Export popup so they match.
export const EXPORT_FORMAT_EXTRAS = [
  { key: "openplural", label: "OpenPlural", node: <OpenPluralExport /> },
];

// Old accordion section ids and deep links → where they live now. A group
// id opens the home list scrolled to that group.
export const LEGACY_HASHES = {
  system: "profile",
  "alter-entries": "custom-fields",
  // v0.353.1: the list-label choice lives on "Order your {alters}".
  "alter-labels": "alter-order",
  "about-updates": "whats-new",
  // v0.369.0: the setup checklist became Settings → Setup.
  "setup-guide": "setup",
  onboarding: "setup",
  "recent-updates": "whats-new",
  appearance: "group:look",
  notifications: "group:notifications",
  alters: "group:alters",
  checkin: "group:tracking",
  data: "group:data",
  about: "group:about",
};

// `ctx`: { terms, navigate, settings, refetch, queryClient, openBackup(kind),
//          openRescue(), openBugReport(), openFeedbackSurvey() }
export function buildSettingsGroups(ctx) {
  const { terms: t, navigate } = ctx;
  const onChanged = () => {
    ctx.refetch?.();
    ctx.queryClient?.invalidateQueries({ queryKey: ["alters"] });
  };
  const groups = [
    {
      id: "you", label: "You", tour: "settings-you",
      pages: [
        { id: "setup", label: "Setup", hint: "What's set up so far, and the next small thing", icon: ClipboardList, tour: "settings-setup",
          keywords: "setup set up onboarding getting started welcome guide checklist start over first run progress",
          render: () => <SetupSettings /> },
        { id: "profile", label: "Profile", hint: `${t.System} name, picture, banner and bio`, icon: IdCard, tour: "settings-system",
          keywords: `${t.system} name identity banner bio picture avatar description`, render: () => <ProfileSettings /> },
        { id: "terms", label: "Terminology", hint: `The words the app uses for your ${t.system}`, icon: MessageSquareText,
          keywords: `terms words ${t.alter} ${t.alters} ${t.fronting} ${t.switch} headmates parts collective pronouns language`,
          render: () => <TermsSettings embedded /> },
        { id: "systems", label: t.Systems, hint: `More than one ${t.system} on this device`, icon: Boxes, tour: "settings-systems",
          keywords: `multiple ${t.systems} switch between ${t.systems} add ${t.system}`, render: () => <SystemSwitcherPanel /> },
      ],
    },
    {
      id: "general", label: "General",
      pages: [
        { id: "language", label: "Language", hint: "Experimental: other languages are in progress", icon: Languages,
          keywords: "language locale translation english translate experimental", render: () => <LanguageSettings /> },
        { id: "timezone", label: "Time & clock", hint: "12 or 24-hour clock, and which timezone days follow", icon: Clock,
          keywords: "timezone time zone clock travel 12 24 hour military am pm",
          render: () => (<div className="space-y-4"><ClockFormatRow /><TimezoneSettings /></div>) },
        { id: "experimental", label: "Experimental features", hint: "Things still being built", icon: FlaskConical, tour: "settings-experimental",
          keywords: "experimental beta labs features flags", render: () => <ExperimentalFeaturesSettings /> },
      ],
    },
    {
      id: "look", label: "Look", tour: "settings-appearance",
      pages: [
        { id: "display", label: "Display options", hint: "Fonts and text size, shape, bars, colours, themes and presets", icon: Palette, tour: "settings-display-options",
          keywords: "appearance theme colours colors fonts font size text size wallpaper background presets dark light corners bars navigation top bar bottom bar sidebar wave icons",
          action: () => openDisplayOptions() },
        { id: "accessibility", label: "Accessibility", hint: "Low-vision layout, reduce motion, high contrast", icon: Accessibility, tour: "settings-accessibility",
          keywords: "accessibility low vision contrast motion animations screen reader tap targets text size bar height grounding bubble",
          render: () => <AccessibilitySettings /> },
        { id: "new-house", label: "Try the new house", hint: "A new desktop and tablet layout, on this device only", icon: PanelsTopLeft,
          keywords: "new house layout desktop tablet frame studio menus panels dock status bar old house switch back beta",
          render: () => <NewHouseSettings /> },
      ],
    },
    {
      id: "alters", label: t.Alters, tour: "settings-alters",
      pages: [
        { id: "custom-fields", label: "Custom fields", hint: `Fields every ${t.alter} can fill in`, icon: ListPlus,
          keywords: `custom fields entries schema ${t.alter} info text number yes no list date`,
          render: () => (
            <>
              <CustomFieldsManager embedded />
              <Group title="Text templates">
                <LinkRow label="Text templates" hint="Saved text you can paste into any box" icon={FileStack}
                  onClick={() => navigate("/Settings#text-templates")} />
              </Group>
            </>
          ) },
        { id: "text-templates", label: "Text templates", hint: "Saved text you can paste into any box", icon: FileStack, tour: "settings-text-templates",
          keywords: "templates text template snippets saved text paste reuse canned replies folders boilerplate", render: () => <TextTemplatesSettings /> },
        { id: "relationship-types", label: "Relationship types", hint: "The catalogue of relationships", icon: GitBranch,
          keywords: "relationship types lineage inverse catalogue", render: () => <RelationshipTypesManager /> },
        { id: "profile-layouts", label: "Profile layouts", hint: "Hold to edit, the classic edit form, default layouts", icon: LayoutTemplate,
          keywords: "profile layouts default board pages widgets new profile old profile hold to edit drag lock classic edit form old editor", render: () => <ProfileLayoutSettings /> },
        { id: "profile-songs", label: "Profile songs", hint: "Every song, volumes, quiet hours, times of day", icon: Music, tour: "settings-profile-songs",
          keywords: "profile songs music audio theme song sound manager volume default volume quiet hours time of day morning night schedule library", render: () => <ProfileSongsSettings /> },
        { id: "alter-order", label: `Order your ${t.alters}`, hint: "How they're sorted and labelled in lists", icon: ArrowUpDown,
          keywords: `order sort arrange ${t.alters} directory ${t.alter} label labels name alias lists pickers dropdowns`,
          render: () => (
            <div className="space-y-6">
              <AlterOrderSettings />
              <Group title={`${t.Alter} labels in lists`} first><AlterLabelSettings embedded /></Group>
            </div>
          ) },
        { id: "archived-alters", label: `Archived ${t.alters}`, hint: "Bring one back", icon: Archive,
          keywords: `archived ${t.alters} restore unarchive dormant`, render: () => <ArchivedAltersManager /> },
        { id: "archived-contacts", label: "Archived contacts", hint: "Bring one back", icon: Contact,
          keywords: "archived contacts restore unarchive", render: () => <ArchivedContactsManager /> },
        { id: "duplicates", label: "Find & remove duplicates", hint: `${t.Alters} that were imported twice`, icon: Copy,
          keywords: `duplicates merge imported twice ${t.alters}`, render: () => <DuplicateAltersManager /> },
      ],
    },
    {
      id: "tracking", label: "Tracking", tour: "settings-checkin",
      pages: [
        { id: "checkin-manager", label: "Check-in manager", hint: "The fields in the quick check-in", icon: Heart,
          keywords: `check-in checkin fields symptoms diary card templates quick check in manage entries belong to attribution ${t.front} tracking track ${t.front} signing`, action: () => navigate("/manage-checkin") },
        { id: "emotions", label: "Custom emotions", hint: "Your own entries on the emotion wheel", icon: Smile,
          keywords: "custom emotions feelings wheel", render: () => <CustomEmotionsManager /> },
        { id: "activity-packs", label: "Activity packs", hint: "Ready-made activity categories for the planner", icon: Package, tour: "settings-activity-packs",
          keywords: "activity packs categories presets planner starter templates hobbies chores self-care",
          render: () => (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">Pick whole packs or single activities to add to the planner. Anything already there is left as it is; edit them or add your own in the planner.</p>
              <ActivityPackPicker />
            </div>
          ) },
        { id: "triggers", label: "Custom triggers", hint: `${t.Switch} trigger categories`, icon: Zap,
          keywords: `custom triggers ${t.switch} categories`, render: () => <CustomTriggerTypesManager /> },
        { id: "front-levels", label: `${t.Fronting} levels`, hint: "Levels and what they mean", icon: Layers,
          keywords: `${t.fronting} levels co-front co-con ${t.front}`, render: () => <FrontLevelsSettings /> },
        { id: "shortcuts", label: "Shortcuts", hint: "The buttons on the hold-menu and quick actions", icon: Sparkles, tour: "settings-quick-actions",
          keywords: "shortcuts quick actions hold menu buttons took meds", render: () => <QuickActionsConfig /> },
        { id: "analytics", label: "Analytics & attribution", hint: "Grouping, inferred presence, insight spotlight", icon: BarChart2,
          keywords: `analytics grouping group attribution presence infer spotlight insight patterns ${t.alter}`, render: () => <AnalyticsAttributionSettings /> },
      ],
    },
    {
      id: "notifications", label: "Notifications", tour: "settings-notifications",
      pages: [
        { id: "notif-status", label: "Status", hint: "What's stopping notifications right now", icon: BellRing,
          keywords: "notifications status allow notifications off battery permission push",
          render: () => <NotificationStatusCard includeBattery /> },
        { id: "reminders", label: "Reminders", hint: "Timezone, quiet hours, snooze, pre-plan banner", icon: Bell,
          keywords: "reminders quiet hours snooze pause timezone plan banner alerts",
          render: () => <RemindersSettings /> },
        { id: "status-bar", label: "Status bar", hint: "The persistent notification", icon: PanelTop, when: () => isNative(),
          keywords: "status bar persistent notification ongoing", render: () => <PersistentNotificationsSection /> },
        { id: "popups", label: "Pop-up messages", hint: "In-app toasts and alerts", icon: MessageSquare,
          keywords: "pop-up popup messages toasts alerts mentions", render: () => <PopupMessagesSection /> },
        { id: "notif-advanced", label: "Advanced", hint: "Server delivery and tests", icon: Wrench,
          keywords: "push test notification server delivery diagnostics vapid",
          render: () => (<div className="space-y-4"><ServerDeliverySection /><NotificationTests /></div>) },
        { id: "relay", label: "Friends & sync server", hint: "The relay that powers Friends, reminders and push", icon: Server,
          keywords: "relay server friends self-hosted sync server url", render: () => <RelayServerSettings /> },
      ],
    },
    {
      id: "data", label: "Data & privacy", tour: "settings-data",
      pages: [
        { id: "privacy-notice", label: "Privacy & Data Notice", hint: "Where your data lives and what can leave", icon: ShieldCheck, tour: "settings-privacy-notice",
          keywords: "privacy notice data local storage encryption what leaves device transparency", render: () => <PrivacyNotice /> },
        { id: "import", label: "Import", hint: "A backup, or another app's export", icon: Upload,
          keywords: "import restore backup file simply plural pluralkit octocon pluralspace openplural ampersand florality plural star",
          render: () => <ImportDataSection settings={ctx.settings} onChanged={onChanged} /> },
        { id: "export", label: "Export & automatic backups", hint: "Save your data as a file, on a schedule too", icon: Download,
          keywords: "export backup save download share copy paste zip automatic auto-backup schedule password lock",
          render: () => (
            <div className="space-y-4">
              <DataBackupRestore section="export" exportExtras={EXPORT_FORMAT_EXTRAS} />
              <Group title="Automatic backups"><AutoBackupSettings /></Group>
            </div>
          ) },
        { id: "device-sync", label: "Sync between devices", hint: "Files only, no server", icon: RefreshCw, tour: "settings-device-sync",
          keywords: "sync devices folder desktop phone snapshot", render: () => <DeviceSyncSettings /> },
        { id: "chat-cleanup", label: "Clean up deleted chat messages", hint: "Free the space they still take", icon: Eraser,
          keywords: "chat cleanup deleted messages purge", render: () => <ChatCleanupSettings /> },
        { id: "storage", label: "Storage & encryption", hint: "Password lock, offline images, delete everything", icon: Lock, tour: "settings-storage",
          keywords: "storage encryption password passphrase lock unlock delete all local data cache images offline",
          render: () => (<div className="space-y-4"><StorageModeSettings /><DataBackupRestore section="storage" /></div>) },
        { id: "data-inspector", label: "See your data", hint: "Every category, its size, export or delete one", icon: Table2, tour: "settings-data-inspector",
          keywords: "see your data inspector records counts sizes categories trash deleted items recent changes",
          render: () => <DataInspector /> },
        { id: "find-my-data", label: "Find my data", hint: "Opened to an empty app? Lists every copy on this device and only re-points the app, never deletes", icon: LifeBuoy,
          keywords: "find my data recovery rescue empty wrong system lost data", action: () => ctx.openRescue?.() },
        { id: "privacy-cover", label: "Quick jump", hint: "Privacy screen: quick taps open a page, a picture or your lists, with an optional lock", icon: EyeOff,
          keywords: "quick jump quick tap taps access privacy screen cover panic hide grocery list notes triple tap shortcut lock picture page", render: () => <QuickJumpSettings /> },
      ],
    },
    {
      id: "about", label: "About", tour: "settings-about",
      pages: [
        { id: "whats-new", label: "What's new", hint: "Recent updates", icon: Megaphone,
          keywords: "what's new changelog updates version release notes", render: () => <RecentUpdates /> },
        { id: "tour", label: "Tour", hint: "The whole-app tour and page walk-throughs", icon: Map,
          keywords: "tour onboarding tutorials setup guide re-run replay welcome", render: () => ctx.renderTour?.() },
        { id: "preview", label: "Preview mode", hint: "Explore an example or the wiki walkthrough", icon: Eye, tour: "settings-preview",
          keywords: "preview mode example wiki walkthrough demo", render: () => <PreviewModeSection /> },
        { id: "feedback-survey", label: "Share feedback", hint: "A few questions from the app's creator", icon: MessageSquareHeart,
          keywords: "feedback survey questions creator usability suggestions email", action: () => ctx.openFeedbackSurvey?.() },
        { id: "ios-beta", label: "Get it on iPhone or iPad", hint: "Join the TestFlight beta", icon: Smartphone,
          keywords: "iphone ipad ios apple testflight beta download install app store",
          when: () => getNativePlatform() !== "ios",
          action: () => openExternalUrl(IOS_TESTFLIGHT_URL) },
        { id: "bug-report", label: "Found a bug?", hint: "Open a report with your build info attached", icon: Bug,
          keywords: "bug report issue feedback github", action: () => ctx.openBugReport?.() },
        { id: "disclaimer", label: "Medical disclaimer", hint: "Not a medical product", icon: Stethoscope,
          keywords: "medical disclaimer not medical advice", render: () => <MedicalDisclaimer /> },
      ],
    },
  ];
  return groups.map((g) => ({ ...g, pages: g.pages.filter((p) => !p.when || p.when()) }));
}

export function findSettingsPage(groups, id) {
  for (const g of groups) for (const p of g.pages) if (p.id === id) return { page: p, group: g };
  return null;
}

// Search: label, hint and keywords, case-insensitive, every word must hit.
export function filterSettingsGroups(groups, query) {
  const words = String(query || "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return groups;
  return groups
    .map((g) => ({
      ...g,
      pages: g.pages.filter((p) => {
        const hay = `${p.label} ${p.hint || ""} ${p.keywords || ""} ${g.label}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      }),
    }))
    .filter((g) => g.pages.length);
}
