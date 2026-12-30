import type { ReactNode } from "react";
import { SHOTS, type ShotName } from "@/lib/play/shots";
import { pictureSrc } from "./draw";

/**
 * What needs the table of every rendered part. Apart from draw.tsx, so a page
 * that only writes on a picture does not download the table.
 */

/** The number on the display of a scale or a wrench. */
export function Display({ on, children }: { on: "w1" | "motor" | "motor50" | "torq" | "cell" | "sg200" | "sg450" | "lt6" | "cal"; children: ReactNode }) {
  const { d0, d1 } = SHOTS[on];
  return (
    <b
      className="shot-lcd"
      style={{ left: `${d0[0]}%`, top: `${d0[1]}%`, width: `${d1[0] - d0[0]}%`, height: `${d1[1] - d0[1]}%` }}
    >
      {children}
    </b>
  );
}

/** One rendered part that does not change, with its labels. */
export function Figure({ name, alt, size, children }: { name: ShotName; alt: string; size?: "scale"; children?: ReactNode }) {
  const [w, h] = SHOTS[name].wh;
  return (
    <div role="img" aria-label={alt} className={size ? `shot is-${size}` : "shot"} style={{ aspectRatio: `${w}/${h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={pictureSrc(name)} alt="" width={w} height={h} className="is-on" decoding="async" />
      <div className="shot-over" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
