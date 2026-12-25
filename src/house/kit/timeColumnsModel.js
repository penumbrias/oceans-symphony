// The time columns' drag maths (TimeColumns.jsx), pure so it can be tested.
// Minutes from a midnight; 15-minute grain. With several columns the minutes
// simply carry on: 10 AM on the third column is 2 × 1440 + 600, so a plan
// can run across days. `max` says where the last minute is.

export const TC_DAY_MINUTES = 24 * 60;
export const TC_SNAP = 15;

export const tcSnap = (m, grain = TC_SNAP, max = TC_DAY_MINUTES, min = 0) => Math.max(min, Math.min(max, Math.round(m / grain) * grain));

/** A press-and-drag on empty time, as a snapped { fromMin, toMin } (15 minutes at least). */
export function dragRange(aMin, bMin, max = TC_DAY_MINUTES) {
  const lo = tcSnap(Math.min(aMin, bMin), TC_SNAP, max), hi = tcSnap(Math.max(aMin, bMin), TC_SNAP, max);
  const from = Math.min(lo, max - TC_SNAP);
  return { fromMin: from, toMin: Math.max(from + TC_SNAP, hi) };
}

/**
 * A block dragged by `deltaMin`: moved whole ("move") or by its end
 * ("resize"); snapped, kept between 0 and `max`. With `spill` a moved block
 * may run past the end (over midnight, out of the week), and one that began
 * before the first column can stay there; only its start is held.
 */
export function dragBlock({ startMin, endMin }, deltaMin, mode = "move", { max = TC_DAY_MINUTES, spill = false } = {}) {
  const len = Math.max(TC_SNAP, endMin - startMin);
  if (mode === "resize") return { startMin, endMin: Math.max(startMin + TC_SNAP, tcSnap(endMin + deltaMin, TC_SNAP, max)) };
  if (spill) {
    const s = tcSnap(startMin + deltaMin, TC_SNAP, max - TC_SNAP, Math.min(0, startMin));
    return { startMin: s, endMin: s + len };
  }
  const s = Math.max(0, Math.min(max - len, tcSnap(startMin + deltaMin, TC_SNAP, max)));
  return { startMin: s, endMin: s + len };
}

/** The part of a { fromMin, toMin } stretch that falls on column `i`, in that column's minutes, or null. */
export function pieceOn(fromMin, toMin, i) {
  const a = Math.max(0, fromMin - i * TC_DAY_MINUTES), b = Math.min(TC_DAY_MINUTES, toMin - i * TC_DAY_MINUTES);
  return b > a ? { startMin: a, endMin: b } : null;
}
