// The tick of a to-do (round, it's on the To-Do list) or a checkbox (square,
// it stays on the page). On the line itself, and on the section a line was
// made into, so the two can never tick differently.
import React from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { setTaskCompleted } from "@/lib/linkedCompletion";
import { stepState } from "@/lib/goals";
import { updateItem } from "@/lib/goalTree";
import { useWorkspace } from "./WorkspaceContext";

export default function LineTick({ item, className = "" }) {
  const { ctx, busy, run } = useWorkspace();
  const state = stepState(item, ctx);
  const round = item.kind === "todo" && !state.missing;
  const toggle = () => run(async () => {
    if (round) await setTaskCompleted(state.linked.id, !state.linked.completed);
    else await updateItem(item.id, { done_at: state.done ? null : new Date().toISOString() });
  });
  return (
    <button type="button" role="checkbox" aria-checked={state.done} aria-label={item.title || "Line"} disabled={busy}
      onClick={toggle}
      className={`relative before:absolute before:-inset-2 before:content-[''] w-5 h-5 border flex items-center justify-center flex-shrink-0 disabled:opacity-60 ${round ? "rounded-full" : "rounded"} ${
        state.done ? "bg-primary border-primary text-primary-foreground" : "border-border hover:border-primary"} ${className}`}>
      {state.done && <Check className="w-3 h-3" />}
    </button>
  );
}

// The day its to-do is due; opens the to-do.
export function LineDue({ item, className = "" }) {
  const { ctx } = useWorkspace();
  const navigate = useNavigate();
  const task = item?.kind === "todo" ? stepState(item, ctx).linked : null;
  if (!task?.due_date) return null;
  return (
    <button type="button" className={`block text-xs text-muted-foreground hover:text-foreground ${className}`}
      onClick={() => navigate(`/todo?highlight=${task.id}`)}>
      Due {new Date(`${task.due_date}T12:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short" })}
    </button>
  );
}
