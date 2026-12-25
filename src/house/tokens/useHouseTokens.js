// The person's paint, as house tokens, live (step 1.1).
//
// Reads the settings row (the shared ["systemSettings"] cache) and this
// device's look preferences, runs them through the paint translator and
// houseTokens(), and re-runs when the old house's appliers change <html>
// (dark, high contrast, reduce motion, text size) or another tab changes a
// preference. READS ONLY: it never writes a setting, a record or storage.

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { pickPrimarySystemSettings } from "@/lib/systemSettingsSingleton";
import { translatePaint, readDevicePaint, HOUSE_DEFAULT_THEME } from "@/house/paint/translate";
import { houseTokens, houseLookFromRow } from "@/house/tokens/roles";

// Fired (on window) after a same-tab change to the look prefs in localStorage.
export const HOUSE_PAINT_CHANGED = "house-paint-changed";
export function announcePaintChanged() {
  if (typeof window === "undefined") return;
  // After React has run ThemeContext's effect (which writes localStorage).
  setTimeout(() => { try { window.dispatchEvent(new Event(HOUSE_PAINT_CHANGED)); } catch { /* no window */ } }, 60);
}

function rootScale(root) {
  try { return (parseFloat(getComputedStyle(root).fontSize) || 16) / 16; } catch { return 1; }
}

function readEnv() {
  const root = typeof document !== "undefined" ? document.documentElement : null;
  let isDarkOS = true;
  try { isDarkOS = window.matchMedia("(prefers-color-scheme: dark)").matches; } catch { /* no window */ }
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  return {
    device: readDevicePaint(get, { isDarkOS }),
    highContrast: !!root?.classList.contains("a11y-high-contrast"),
    // How many screen pixels a CSS pixel is, and the text size: the pixel
    // buttons are always drawn on whole screen pixels (src/lib/pixelButton.js).
    screen: { dpr: (typeof window !== "undefined" && window.devicePixelRatio) || 1, textScale: Math.min(1.3, rootScale(root)) },
    // The class list itself, so any change the old appliers make re-runs.
    stamp: root ? `${root.className}|${root.getAttribute("style") || ""}` : "",
  };
}

export function useHouseTokens() {
  const { data: list = [] } = useQuery({
    queryKey: ["systemSettings"],
    queryFn: () => base44.entities.SystemSettings.list(),
  });
  const row = pickPrimarySystemSettings(list);
  const [env, setEnv] = useState(readEnv);

  useEffect(() => {
    const refresh = () => setEnv((prev) => {
      const next = readEnv();
      return JSON.stringify(next) === JSON.stringify(prev) ? prev : next;
    });
    let mo;
    try {
      mo = new MutationObserver(refresh);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-ui-look"] });
    } catch { /* no DOM */ }
    let mq;
    try { mq = window.matchMedia("(prefers-color-scheme: dark)"); mq.addEventListener?.("change", refresh); } catch { /* no window */ }
    window.addEventListener("storage", refresh);
    window.addEventListener("resize", refresh); // zoom, or another screen
    // A look change made in this tab that may not touch <html> (Display
    // options → Look's Reset puts the theme back): re-read on request.
    window.addEventListener(HOUSE_PAINT_CHANGED, refresh);
    return () => {
      window.removeEventListener(HOUSE_PAINT_CHANGED, refresh);
      mo?.disconnect();
      mq?.removeEventListener?.("change", refresh);
      window.removeEventListener("storage", refresh);
      window.removeEventListener("resize", refresh);
    };
  }, []);

  return useMemo(() => {
    // The house's defaults: the pixel look, Night (the owner's drawing) and
    // Pixelify Sans under VT323 labels; the person's own picks win.
    const paint = translatePaint(row, { device: env.device, houseDefault: HOUSE_DEFAULT_THEME });
    const tokens = houseTokens(paint, { look: houseLookFromRow(row), highContrast: env.highContrast, screen: env.screen });
    return { paint, ...tokens };
  }, [row, env]);
}
