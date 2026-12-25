// Words typed into a box and not saved yet, kept while the app is open so
// leaving the page (another tab of the profile, a tap on the bar) never
// loses them (building code §5). In memory only, per system.
import { useCallback, useState } from "react";
import { getActiveSystemId } from "@/lib/systems";

const kept = new Map();

export function useKeptText(name) {
  const key = `${getActiveSystemId() || ""}|${name}`;
  const [state, setState] = useState(() => ({ key, text: kept.get(key) || "" }));
  // Another alter's box: show what was typed there, not here.
  const text = state.key === key ? state.text : kept.get(key) || "";
  const setText = useCallback((next) => {
    if (next) kept.set(key, next); else kept.delete(key);
    setState({ key, text: next });
  }, [key]);
  return [text, setText];
}
