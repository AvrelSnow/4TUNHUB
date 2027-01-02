"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Shot, ShotName } from "@/lib/play/shots";
import { pictureSrc } from "./draw";

/**
 * One picture made of several renders of the same part, one shown at a time.
 * A render takes the place of the one before only once the browser has it
 * ready, so a slow connection shows the old one a little longer and never a
 * hole.
 *
 * It is given its size, so a page that shows one part does not download the
 * table of all of them.
 */
export function Picture({
  names,
  wh: [w, h],
  on,
  alt,
  size,
  children,
}: {
  names: readonly ShotName[];
  wh: Shot["wh"];
  on: ShotName;
  alt: string;
  size?: "scale" | "wide" | "tall";
  children?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(on);

  useEffect(() => {
    if (shown === on) return;
    let wanted = true;
    const show = () => {
      if (wanted) setShown(on);
    };
    box.current?.querySelector<HTMLImageElement>(`[data-shot="${on}"]`)?.decode().then(show, show);
    return () => {
      wanted = false;
    };
  }, [on, shown]);

  return (
    <div ref={box} role="img" aria-label={alt} className={size ? `shot is-${size}` : "shot"} style={{ aspectRatio: `${w}/${h}` }}>
      {names.map((n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={n}
          data-shot={n}
          src={pictureSrc(n)}
          alt=""
          width={w}
          height={h}
          decoding="async"
          fetchPriority={n === names[0] ? "high" : "low"}
          className={n === shown ? "is-on" : undefined}
        />
      ))}
      <div className="shot-over" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
