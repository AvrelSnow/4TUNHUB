"use client";

import { useJoinedPhase } from "./joined-store";
import { cn } from "@/lib/cn";

/**
 * Holds an email block until this visitor has joined the list, then folds
 * it away so the page closes up around the space. A visitor who joined
 * earlier never sees it. Reduced motion: it leaves without the fold.
 */
export function UntilJoined({ children }: { children: React.ReactNode }) {
  const phase = useJoinedPhase();
  if (phase === "gone") return null;
  const folding = phase === "folding";
  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows,opacity] duration-300 ease-out-quart",
        folding ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr]",
      )}
    >
      {/* `clip`, not `hidden`: a hidden box is a scroll container, and the
          scroll-driven reveal inside would follow it instead of the page. */}
      <div className={cn("min-h-0", folding && "overflow-clip")}>{children}</div>
    </div>
  );
}
