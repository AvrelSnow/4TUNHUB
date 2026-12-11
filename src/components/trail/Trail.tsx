"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useProgress } from "@/lib/path-progress";
import { usePractice } from "@/lib/practice/progress";
import { TRAIL_W, partsDone, route, trailStates, type Layout, type NodeState, type TrailNode } from "@/lib/trail";
import { XP } from "@/lib/xp-streak";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/**
 * The path as a winding trail of round nodes, one unit after another, each
 * under a banner that stays at the top while its unit is on screen. Every
 * position comes from the server (lib/trail.ts layout); this part only
 * reads what the device remembers and opens a node's panel.
 *
 * Motion is CSS only (trail.css) and stops under reduced motion. The nodes
 * are buttons in path order, so the keyboard walks the path as drawn.
 */

type Words = Dictionary["path"]["trail"];

export type TrailUnitView = {
  id: string;
  /** "Unit 1 · 4 lessons", or "Final challenge". */
  label: string;
  title: string;
  dark: boolean;
  nodes: (TrailNode & { icon: ReactNode })[];
};

export type ExtraGroup = {
  title: string;
  body: string;
  items: { id: string; title: string; href: string; steps: number }[];
};

const fmt = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] != null ? String(vars[k]) : m));

const RING = 2 * Math.PI * 44;
const POP_W = 272;

export function Trail({
  units,
  layout,
  full,
  extras,
  bossBody,
  glyph,
  t,
}: {
  units: TrailUnitView[];
  layout: Layout;
  /** The whole route, as an SVG path. */
  full: string;
  extras: ExtraGroup[];
  bossBody: string;
  glyph: Record<"check" | "lock" | "wrench" | "bracket", ReactNode>;
  t: Words;
}) {
  const progress = useProgress();
  const practice = usePractice();
  const flat = units.flatMap((u) => u.nodes);
  const { states, current } = trailStates(flat, progress, practice);
  const [open, setOpen] = useState<string | null>(null);

  // A panel closes on Escape (focus back on its node) or a tap elsewhere.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      document.getElementById(`nd-${open}`)?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.(`[data-node="${open}"]`)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // The amber part of the route reaches the node to do next.
  const reached = current < 0 ? full : current > 0 ? route(layout.nodes.slice(0, current + 1)) : "";

  const label = (n: TrailNode, s: NodeState) => {
    const where = s === "current" && n.kind !== "boss" && partsDone(n, progress) > 0
      ? fmt(t.part, { n: partsDone(n, progress) + 1, t: n.parts })
      : t.states[s];
    return fmt(t.node, { k: t.kinds[n.kind], t: n.title, s: where });
  };

  const xpLeft = (n: TrailNode) =>
    n.kind === "boss" ? XP.boss : n.kind === "warmup" ? XP.practice : (n.parts - partsDone(n, progress)) * XP.part + XP.lesson;

  // Where each unit's nodes start in the path order.
  const starts = units.map((_, ui) => units.slice(0, ui).reduce((n, u) => n + u.nodes.length, 0));

  return (
    <>
      <div id="trail" className="trail" style={{ height: layout.height, width: TRAIL_W }}>
        <svg className="trail-route" width={TRAIL_W} height={layout.height} aria-hidden="true">
          <path className="base" d={full} />
          {reached && <path key={current} className="reached" pathLength={1} d={reached} />}
        </svg>
        {units.map((u, ui) => {
          const box = layout.units[ui];
          const first = starts[ui];
          const doneHere = states.slice(first, first + u.nodes.length).filter((s) => s === "done").length;
          return (
            <section key={u.id} className="trail-unit" style={{ top: box.top, height: box.height }} aria-labelledby={`unit-${u.id}`}>
              <div className={u.dark ? "trail-banner is-dark" : "trail-banner"}>
                <small>{u.label}</small>
                <h2 id={`unit-${u.id}`}>{u.title}</h2>
                <span className="trail-meter" aria-hidden="true">
                  <i style={{ width: `${Math.round((100 * doneHere) / u.nodes.length)}%` }} />
                </span>
                <span className="sr-only">{fmt(t.progress, { n: doneHere, t: u.nodes.length })}</span>
              </div>
              <ol>
                {u.nodes.map((n, k) => {
                  const i = first + k;
                  const s = states[i];
                  const x = layout.nodes[i].x;
                  const y = layout.nodes[i].y - box.top;
                  const boss = n.kind === "boss";
                  const finished = partsDone(n, progress);
                  const left = Math.max(8, Math.min(TRAIL_W - POP_W - 8, x - POP_W / 2));
                  return (
                    <li key={n.id} data-node={n.id}>
                      {boss && (
                        <span className="trail-boss" style={{ left: x, top: y - 88 }} aria-hidden="true">
                          {t.boss}
                        </span>
                      )}
                      <button
                        type="button"
                        id={`nd-${n.id}`}
                        className={`nd k-${n.kind} s-${s}`}
                        style={{ left: x, top: y, "--d": `${0.1 + i * 0.05}s` } as CSSProperties}
                        aria-label={label(n, s)}
                        aria-expanded={open === n.id}
                        aria-controls={`pop-${n.id}`}
                        onClick={() => setOpen(open === n.id ? null : n.id)}
                      >
                        {s === "current" && !boss && (
                          <>
                            <svg className="ring" viewBox="0 0 102 102" aria-hidden="true">
                              <circle className="tr" cx="51" cy="51" r="44" />
                              <circle
                                className="pr"
                                cx="51"
                                cy="51"
                                r="44"
                                style={{ "--len": RING, "--to": RING * (1 - finished / Math.max(1, n.parts)) } as CSSProperties}
                              />
                            </svg>
                            <span className="go" aria-hidden="true">
                              {finished > 0 ? t.continue : t.start}
                            </span>
                          </>
                        )}
                        <span className="nc">
                          {s === "done" && !boss ? glyph.check : boss ? glyph.bracket : n.kind === "warmup" ? glyph.wrench : n.icon}
                        </span>
                        {s === "locked" && boss && <span className="lockb">{glyph.lock}</span>}
                      </button>
                      {open === n.id && (
                        <div
                          id={`pop-${n.id}`}
                          className={`pop ${s === "locked" ? "is-grey" : boss ? "is-ink" : n.kind === "warmup" ? "is-violet" : ""}`}
                          style={{ left, top: y + (boss ? 56 : 46), "--ox": `${x - left}px` } as CSSProperties}
                        >
                          <h3>{n.title}</h3>
                          <p className="pop-meta">
                            {t.kinds[n.kind]} · {fmt(t.minutes, { m: n.minutes })}
                            {!boss && finished > 0 && s !== "done" && <> · {fmt(t.part, { n: finished + 1, t: n.parts })}</>}
                          </p>
                          <p>
                            {s === "done"
                              ? t.doneBody
                              : s === "locked"
                                ? boss
                                  ? t.bossLocked
                                  : t.lockedBody
                                : boss
                                  ? bossBody
                                  : n.kind === "warmup"
                                    ? t.warmupBody
                                    : null}
                          </p>
                          {s !== "locked" && (
                            <Link href={n.href} className="pop-go">
                              {s === "done" ? t.review : finished > 0 ? t.continue : t.start}
                              {s !== "done" && <span className="pop-xp">{fmt(t.xp, { n: xpLeft(n) })}</span>}
                            </Link>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>

      <section className="mt-16" aria-labelledby="more-practice">
        <h2 id="more-practice" className="text-headline text-foreground">
          {t.more}
        </h2>
        <p className="mt-2 text-muted">{t.moreBody}</p>
        {extras.map((g) => (
          <div key={g.title} className="mt-8">
            <h3 className="font-semibold text-foreground">{g.title}</h3>
            <p className="mt-1 text-sm text-muted">{g.body}</p>
            <ul className="mt-4 grid gap-3">
              {g.items.map((c) => {
                const cleared = practice[c.id]?.cleared === true;
                return (
                  <li key={c.id}>
                    <Link href={c.href} className="trail-extra">
                      <span className={cleared ? "xn is-done" : "xn"}>{cleared ? glyph.check : glyph.wrench}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-foreground">{c.title}</span>
                        <span className="readout">{fmt(t.steps, { n: c.steps })}</span>
                      </span>
                      <span className="readout whitespace-nowrap">
                        {cleared ? `✓ ${t.cleared}` : fmt(t.xp, { n: XP.practice })}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
