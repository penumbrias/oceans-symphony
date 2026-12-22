// The person's activities as a nested pick list, for trackers.
import React, { useMemo } from "react";
import { flattenCategoryTree } from "@/lib/categoryTreeUtils";
import { useWorkspace } from "./WorkspaceContext";

export function useCategoryOptions() {
  const { ctx } = useWorkspace();
  return useMemo(
    () => flattenCategoryTree(ctx.categories || []).map((c) => ({ id: c.id, label: c.name, color: c.color, _depth: c._depth })),
    [ctx.categories],
  );
}

export const indentOption = (o) => (
  <span className="flex items-center gap-2 min-w-0">
    {o._depth > 0 && <span style={{ width: o._depth * 12 }} className="flex-shrink-0 text-muted-foreground text-xs text-right">↳</span>}
    {o.color && <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: o.color }} />}
    <span className="truncate text-sm">{o.label}</span>
  </span>
);
