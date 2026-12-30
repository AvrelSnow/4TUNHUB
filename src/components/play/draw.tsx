import type { ReactNode } from "react";
import { asset } from "@/lib/assets";
import type { Point, ShotName } from "@/lib/play/shots";

/**
 * What is written on top of a rendered part: a dimension line, a label, the
 * number on a scale. Positions are percentages of the picture. No state and
 * no browser code, so the server can draw a figure and the working models can
 * redraw one.
 */

export type Tone = "amber" | "hot" | undefined;

export const Lines = ({ tone, dashed, d }: { tone?: Tone; dashed?: boolean; d: [Point, Point][] }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
    <path
      className={[tone && `is-${tone}`, dashed && "is-dashed"].filter(Boolean).join(" ") || undefined}
      d={d.map(([p, q]) => `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`).join("")}
    />
  </svg>
);

export const Tag = ({ at, tone, children }: { at: Point; tone?: Tone; children: ReactNode }) => (
  <b className={tone ? `shot-tag is-${tone}` : "shot-tag"} style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>
    {children}
  </b>
);

/** A label with a line from it to what it names. */
export const Pointer = ({ from, to, tone, children }: { from: Point; to: Point; tone?: Tone; children: ReactNode }) => (
  <>
    <Lines tone={tone} d={[[from, to]]} />
    <Tag at={from} tone={tone}>
      {children}
    </Tag>
  </>
);

/** A dimension between two points at the same height, `off` percent above (-) or below (+) them. */
export function DimH({ a, b, off, tone, nudge = 0, children }: { a: Point; b: Point; off: number; tone?: Tone; nudge?: number; children: ReactNode }) {
  const p: Point = [a[0], a[1] + off];
  const q: Point = [b[0], b[1] + off];
  return (
    <>
      <Lines
        tone={tone}
        d={[
          [p, q],
          [[p[0], p[1] - 1.6], [p[0], p[1] + 1.6]],
          [[q[0], q[1] - 1.6], [q[0], q[1] + 1.6]],
        ]}
      />
      <Tag at={[(p[0] + q[0]) / 2, Math.max(p[1], q[1]) + (off > 0 ? 5.5 : -5.5) + nudge]} tone={tone}>
        {children}
      </Tag>
    </>
  );
}

/** A dimension between two points one above the other, `off` percent to the left (-) or right (+). */
export function DimV({ a, b, off, tone, children }: { a: Point; b: Point; off: number; tone?: Tone; children?: ReactNode }) {
  const p: Point = [a[0] + off, a[1]];
  const q: Point = [b[0] + off, b[1]];
  return (
    <>
      <Lines
        tone={tone}
        d={[
          [p, q],
          [[p[0] - 1.2, p[1]], [p[0] + 1.2, p[1]]],
          [[q[0] - 1.2, q[1]], [q[0] + 1.2, q[1]]],
        ]}
      />
      {children && (
        <Tag at={[(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]} tone={tone}>
          {children}
        </Tag>
      )}
    </>
  );
}

export const pictureSrc = (name: ShotName) => asset(`/images/play/${name}.webp`);
