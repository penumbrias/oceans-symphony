// The vertical timeline's layout maths (TimeLanesDown.jsx), pure so it can
// be tested. Rows come with their items already placed in the window
// ({ pos: { left, width } } in %, the same as the lanes that run across);
// here they become columns with a top and a height in px.

/** Smallest height an item is drawn at: a bar, and a moment's two short lines. */
export const DOWN_BAR_MIN = 20;
export const DOWN_DOT = 32;

/**
 * One row as a column: its items with { top, height, lane, lanes }. Items
 * that would sit on each other share the column's width side by side;
 * a crowd that ends frees the width again for what comes later.
 */
export function placeDown(items = [], heightPx = 1000) {
  const placed = items.filter((it) => it?.pos).map((it) => {
    const top = (it.pos.left / 100) * heightPx;
    const height = it.kind === "bar" ? Math.max(DOWN_BAR_MIN, (it.pos.width / 100) * heightPx) : DOWN_DOT;
    return { ...it, top: Math.max(0, Math.min(top, heightPx - Math.min(height, heightPx))), height };
  }).sort((a, b) => a.top - b.top || b.height - a.height);
  const out = [];
  let crowd = [], ends = [], until = -1;
  const close = () => { for (const it of crowd) out.push({ ...it, lanes: ends.length }); crowd = []; ends = []; };
  for (const it of placed) {
    if (it.top >= until - 0.5) close();
    let lane = ends.findIndex((e) => e <= it.top + 0.5);
    if (lane < 0) { lane = ends.length; ends.push(0); }
    ends[lane] = it.top + it.height;
    until = Math.max(until, ends[lane]);
    if (!crowd.length) until = ends[lane];
    crowd.push({ ...it, lane });
  }
  close();
  return out;
}

/** The columns to draw: rows that hold something, with how many items sit side by side at most. */
export function downColumns(groups = [], heightPx = 1000) {
  return groups.flatMap((g) => g.rows.map((r) => ({ ...r, group: g.id, color: r.color || g.color, items: placeDown(r.items, heightPx) })))
    .filter((c) => c.items.length)
    .map((c) => ({ ...c, lanes: Math.max(...c.items.map((it) => it.lanes)) }));
}

/** The moment a press at `y` px stands for, on the quarter hour (local clock), inside the window. */
export function momentAt(win, y, heightPx, grainMin = 15) {
  const t = win.start + Math.max(0, Math.min(1, y / heightPx)) * (win.end - win.start);
  const g = grainMin * 60000;
  return Math.max(win.start, Math.min(win.end - g, win.start + Math.floor((t - win.start) / g) * g));
}
