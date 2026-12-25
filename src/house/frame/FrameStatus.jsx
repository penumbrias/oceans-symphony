// The bottom bar, shared by both frames: Edit page, Saved, Synced, the next
// reminder, the look, the version. Which of them show, and in which order,
// is the person's (Edit page → Bottom bar → Content). A save that failed
// always shows, with Try again, whatever is hidden (RULE ZERO).

import React, { useState } from "react";
import { Pencil } from "lucide-react";
import { useTerms } from "@/lib/useTerms";
import { retrySave } from "@/lib/localDb";
import { clockOpts } from "@/lib/timeFormat";
import { APP_VERSION } from "@/lib/appVersion";
import { shownItems } from "@/lib/frameItems";
import { StatusBar, StatusItem, StatusLink, StatusButton, StatusSpacer } from "@/house/kit/frame/StatusBar";
import { ToolSep } from "@/house/kit/frame/RespriteChrome";
import { useSaveHealth, useLastSync, usePreviewOn, useNextReminder } from "@/house/frame/useFrameData";

const timeOf = (d) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", ...clockOpts() });
export const STATUS_WORDS = {
  edit: "Edit page", saved: "Saved", synced: "Last sync", next: "Next reminder", example: "Example data", look: "The look", version: "Version number",
};

export default function FrameStatus({ size, look, edit, glyph }) {
  const terms = useTerms();
  const health = useSaveHealth();
  const lastSync = useLastSync();
  const next = useNextReminder();
  const preview = usePreviewOn();
  const [retrying, setRetrying] = useState(false);
  const draw = {
    edit: (it) => (
      <StatusButton key="edit" icon={glyph("pencil", Pencil)} label="Edit page: the bars, the buttons and this page" className="hk-status-edit" tour="house-edit-page"
        pressed={edit.editing} onClick={() => edit.start()}>{it.name || "Edit page"}</StatusButton>
    ),
    saved: (it) => (health.ok ? <StatusItem key="saved">{it.name || "Saved"}</StatusItem> : null),
    synced: () => (lastSync ? <StatusLink key="synced" to="/settings#device-sync" title="Sync between devices">Synced {timeOf(new Date(lastSync))}</StatusLink> : null),
    next: () => (next ? <StatusLink key="next" to="/reminders" title="Your next reminder">Next reminder: {next.title} {timeOf(new Date(next.at))}</StatusLink> : null),
    example: () => (preview ? <span key="example" data-house-example=""><StatusItem tone="label" title={`Preview Mode: example data, not yours. Leave it from the ${edit.kind === "phone" ? "⋯" : "More"} menu.`}>{`Example ${terms.system}`}</StatusItem></span> : null),
    look: () => (
      <StatusButton key="look" label="Look: change it in Display options" onClick={() => window.dispatchEvent(new CustomEvent("os-open-display-options"))}>
        {`Look: ${look === "pixel" ? "Pixel" : "Smooth"}${size === "compact" ? " · compact" : ""}`}
      </StatusButton>
    ),
    version: () => <StatusItem key="version" className="hk-status-version" title="The app's version">{`v${APP_VERSION}`}</StatusItem>,
  };
  const items = shownItems(edit.look.status, "status", edit.kind);
  const failed = health.ok ? null : (
    <StatusButton key="failed" tone="warn" label="Not saved. Try again" onClick={async () => { setRetrying(true); try { await retrySave(); } finally { setRetrying(false); } }}>
      {retrying ? "Saving…" : "Not saved yet · Try again"}
    </StatusButton>
  );
  return (
    <StatusBar label="Status" tall={!health.ok}>
      {failed}
      {items.map((it) => (it.id.startsWith("push") ? <StatusSpacer key={it.id} /> : it.id.startsWith("sep") ? <ToolSep key={it.id} /> : draw[it.id]?.(it)))}
    </StatusBar>
  );
}
