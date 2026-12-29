"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SHOTS, type ShotName } from "@/lib/play/shots";
import { pictureSrc } from "./draw";

/**
 * One picture made of several renders of the same part, one shown at a time.
 * A render takes the place of the one before only once the browser has it
 * ready, so a slow connection shows the old one a little longer and never a
 * hole.
 */
export function Picture({
  names,
  on,
  alt,
  size,
  children,
}: {
  names: readonly ShotName[];
  on: ShotName;
  alt: string;
  size?: "scale" | "wide" | "tall";
  children?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(on);
  const [w, h] = SHOTS[names[0]].wh;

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
