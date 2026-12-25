// The presets of the edit menu: the app's ready-made looks and the person's
// own saved ones. Saved looks are the widget styles (ui_v2_styles), so one
// made on a widget fits a bar or a panel, and the other way round.

import { useMemo } from "react";
import { HOME_STYLES } from "@/lib/homeStyles";
import { newStyleId, resolveUserStyles } from "@/lib/widgetLook";
import { writeSettings } from "@/lib/settingsWriter";
import { useSettingsRow } from "@/house/frame/useFrameData";
import { showToast } from "@/house/kit/Toast";

const READY = HOME_STYLES.filter((s) => s.look && Object.keys(s.look).length);

export default function useLookPresets() {
  const row = useSettingsRow();
  const stored = row?.ui_v2_styles;
  return useMemo(() => {
    const change = async (fn, ok) => {
      try {
        const r = await writeSettings((fresh) => ({ ui_v2_styles: fn(resolveUserStyles(fresh?.ui_v2_styles)) }));
        if (!r) throw new Error("the settings couldn't be reached");
        showToast({ message: ok });
      } catch (e) { showToast({ tone: "failed", message: "That preset isn't saved yet.", detail: e?.message }); }
    };
    return {
      ready: READY,
      mine: resolveUserStyles(stored),
      save: (label, look) => change((list) => [...list, { id: newStyleId(), label, look }], `Saved the preset ${label}`),
      remove: (id) => change((list) => list.filter((s) => s.id !== id), "Preset deleted"),
    };
  }, [stored]);
}
