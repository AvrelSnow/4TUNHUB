"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Starts the 3D viewer in `root` and gives its memory back on leaving. The 3D
 * engine is loaded here, so a page pays for it only when a model is shown.
 * Options must keep their identity between renders, or the model restarts.
 */
export function useViewer(root: RefObject<HTMLElement | null>, options: Record<string, unknown>) {
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  useEffect(() => {
    let gone = false;
    let dispose: (() => void) | undefined;
    import("./viewer.js")
      .then(({ mount }) => (gone || !root.current ? undefined : mount(root.current, options as Parameters<typeof mount>[1])))
      .then((view) => {
        if (!view) return;
        if (gone) return view.dispose();
        dispose = view.dispose;
        setState("ready");
      })
      .catch((error) => {
        console.error(error);
        if (!gone) setState("failed");
      });
    return () => {
      gone = true;
      dispose?.();
    };
  }, [root, options]);
  return state;
}
