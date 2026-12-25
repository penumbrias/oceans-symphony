// The new-day welcome's live side: the remembered day (SystemSettings
// `new_day`, through the settings writer) and opening by itself, once, the
// first time Home is looked at on a new day.
//
// It opens only when nothing is in the way: Home's first page with nothing
// else asked for in the address, setup done, not the example system, no
// dialog open, and before the person has touched anything. It never pulls
// someone out of what they are doing.

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { pickPrimarySystemSettings } from "@/lib/systemSettingsSingleton";
import { writeSettings } from "@/lib/settingsWriter";
import { isOnboardingDone } from "@/lib/onboardingState";
import { isPreviewActive } from "@/lib/previewMode";
import { NEW_DAY_FIELD, readNewDay, dayKeyAt, lastSavedAt, shouldOpen } from "@/house/newday/newDayModel";

const ARMED_MS = 10000;
// The day it already opened on in this window: if the note of it can't be
// saved, it still doesn't open twice.
let shownDay = null;

/** { state, settings, ready } — the remembered day, once settings are read. */
export function useNewDayState() {
  const { data, isSuccess } = useQuery({ queryKey: ["systemSettings"], queryFn: () => base44.entities.SystemSettings.list() });
  const settings = useMemo(() => pickPrimarySystemSettings(data || []), [data]);
  const state = useMemo(() => readNewDay(settings), [settings]);
  return { state, settings, ready: isSuccess };
}

/** Change parts of what is remembered (auto, starts_at, day…), keeping the rest. */
export function patchNewDay(patch) {
  return writeSettings((fresh) => ({ [NEW_DAY_FIELD]: { ...(fresh?.[NEW_DAY_FIELD] || {}), ...patch } }));
}

/** Note that today's welcome was opened (once a day). */
export function useMarkNewDay({ state, ready, now }) {
  const today = dayKeyAt(now, state.startsAt);
  useEffect(() => {
    if (!ready || state.day === today || shownDay === today) return;
    shownDay = today;
    patchNewDay({ day: today, opened_at: new Date().toISOString() }).catch(() => { /* it only means it may offer again */ });
  }, [ready, state.day, today]);
}

/** Opens the welcome by itself from Home's first page. */
export function useOpenOnNewDay(src) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { state, settings, ready } = useNewDayState();
  const [armed, setArmed] = useState(true);
  const timer = useRef(null);
  useEffect(() => {
    const arm = () => {
      setArmed(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setArmed(false), ARMED_MS);
    };
    const off = () => setArmed(false);
    const seen = () => { if (document.visibilityState === "visible") arm(); };
    arm();
    document.addEventListener("visibilitychange", seen);
    window.addEventListener("pointerdown", off, true);
    window.addEventListener("keydown", off, true);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("visibilitychange", seen);
      window.removeEventListener("pointerdown", off, true);
      window.removeEventListener("keydown", off, true);
    };
  }, []);
  useEffect(() => {
    if (!armed || !ready || pathname !== "/" || search || isPreviewActive() || !isOnboardingDone(settings)) return;
    const now = new Date();
    if (shownDay === dayKeyAt(now, state.startsAt)) return;
    if (!shouldOpen({ state, lastSaved: lastSavedAt(src, { now, startsAt: state.startsAt }), now })) return;
    if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
    navigate("/?page=newday");
  }, [armed, ready, pathname, search, settings, state, src, navigate]);
}
