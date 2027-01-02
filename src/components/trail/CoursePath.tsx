"use client";

import { Link } from "@/components/ui/Link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { DimH, Lines, Tag } from "@/components/play/draw";
import { Picture } from "@/components/play/Picture";
import { Tick } from "@/components/play/Week";
import { Place } from "@/components/practice/Place";
import { fmt } from "@/lib/fmt";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { useProgress } from "@/lib/path-progress";
import type { Point, SHOTS } from "@/lib/play/shots";
import { usePractice } from "@/lib/practice/progress";
import { hasStarted, resume, type PathPages } from "@/lib/resume";
import { trailStates, type TrailNode } from "@/lib/trail";

/**
 * The page of the course: what to do next, one unit at a time on a winding
 * path, and the practice bracket, which gets one more piece with each
 * finished unit. The server sends every word and address; these parts only
 * read what the device remembers.
 */

type Words = Dictionary["path"]["trail"];

export type UnitView = {
  id: string;
  /** "Unit 1", or "Final challenge". */
  label: string;
  title: string;
  /** What the learner can do after it. */
  able: string;
  nodes: (TrailNode & { icon: ReactNode; note: string })[];
};

const never = () => () => {};
/** False on the server and for the first paint, which cannot know this device. */
const useMounted = () => useSyncExternalStore(never, () => true, () => false);

const ACTION = "course-go";

/** The next lesson and one button; on a first visit, what the course is. */
export function NextUp({ pages, lead, needs, start, allReadHref, board }: { pages: PathPages; lead: string; needs: string; start: string; allReadHref: string; board: Dictionary["board"] }) {
  const progress = useProgress();
  const practice = usePractice();
  if (!hasStarted(progress, practice)) {
    return (
      <div>
        <p className="text-lead text-muted">{lead}</p>
        <p className="mt-3 text-sm text-muted">{needs}</p>
        <Link href={pages.lessons[0].href} className={ACTION}>
          {start}
        </Link>
      </div>
    );
  }
  const to = resume(progress, practice, pages);
  return (
    <div>
      <p className="course-next">{to?.title ?? board.allRead}</p>
      <Place to={to} count={pages.lessons.length} t={board} />
      <Link href={to?.href ?? allReadHref} className={ACTION}>
        {board.continue}
      </Link>
    </div>
  );
}

/** Six tabs, and the path of the open one. */
export function UnitPath({ units, glyph, t }: { units: UnitView[]; glyph: Record<"wrench" | "bracket", ReactNode>; t: Words }) {
  const progress = useProgress();
  const practice = usePractice();
  const flat = units.flatMap((u) => u.nodes);
  const { states, current } = trailStates(flat, progress, practice);
  const starts = units.map((_, i) => units.slice(0, i).reduce((n, u) => n + u.nodes.length, 0));
  const doneIn = (i: number) => states.slice(starts[i], starts[i] + units[i].nodes.length).filter((s) => s === "done").length;

  // The unit to do next, until the learner opens another, or came for one
  // ("#trail-card-3", from the Academy page).
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (current < 0 ? units.length - 1 : units.findIndex((_, i) => current < starts[i] + units[i].nodes.length));
  const [asked, setAsked] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const open = () => {
      const i = units.findIndex((u) => location.hash === `#trail-${u.id}`);
      if (i < 0) return;
      setPicked(i);
      box.current?.scrollIntoView();
    };
    open();
    addEventListener("hashchange", open);
    return () => removeEventListener("hashchange", open);
  }, [units]);

  // On a phone the tabs scroll sideways: the open one is brought into view.
  useEffect(() => {
    const tab = box.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    const row = tab?.parentElement;
    if (row) row.scrollTo({ left: tab.offsetLeft - 20 });
  }, [at]);

  const unit = units[at];
  return (
    <div id="trail" ref={box} className="course-units">
      <div className="course-tabs" role="group" aria-label={t.units}>
        {units.map((u, i) => (
          <button
            key={u.id}
            type="button"
            aria-pressed={i === at}
            onClick={() => {
              setPicked(i);
              setAsked(null);
            }}
          >
            <span>
              <small>{u.label}</small>
              <b>{u.title}</b>
            </span>
            <span className="meter" role="img" aria-label={fmt(t.progress, { n: doneIn(i), t: u.nodes.length })}>
              <i style={{ width: `${(100 * doneIn(i)) / u.nodes.length}%` }} />
            </span>
          </button>
        ))}
      </div>
      <div className="course-stage" key={unit.id}>
        <div className="course-stage-head">
          <h2>{unit.title}</h2>
          <p>{unit.able}</p>
        </div>
        <ol className="course-way">
          {unit.nodes.map((n, k) => {
            const s = states[starts[at] + k];
            const locked = s === "locked";
            const kind = n.kind === "boss" ? "is-final" : n.kind === "warmup" && s !== "locked" ? "is-practice" : "";
            const inside = (
              <>
                <span className={["coin", kind, locked && n.kind !== "boss" && "is-locked"].filter(Boolean).join(" ")}>
                  {n.kind === "warmup" ? glyph.wrench : n.kind === "boss" ? glyph.bracket : n.icon}
                  {s === "done" && (
                    <span className="coin-done">
                      <Tick />
                    </span>
                  )}
                </span>
                <span className="name">
                  {s === "current" && <span className="bubble">{(progress.parts[n.id] ?? 0) > 0 ? t.continue : t.start}</span>}
                  {n.title}
                  <em>
                    {n.note}
                    <span className="sr-only">{`. ${t.states[s]}`}</span>
                  </em>
                  {asked === n.id && <em className="why">{n.kind === "boss" ? t.bossLocked : t.lockedBody}</em>}
                </span>
              </>
            );
            return (
              <li key={n.id} className={`is-${s}`} style={{ "--i": k } as CSSProperties}>
                {locked ? (
                  <button type="button" onClick={() => setAsked(asked === n.id ? null : n.id)}>
                    {inside}
                  </button>
                ) : (
                  <Link href={n.href}>{inside}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

const STAGES = ["br0", "br1", "br2", "br3", "br4", "br5"] as const;

/** Units finished one after the other from the first. */
function useUnitsDone(lessons: string[][]) {
  const { seen } = useProgress();
  const i = lessons.findIndex((ids) => !ids.every((id) => seen[id]));
  return i < 0 ? lessons.length : i;
}

/**
 * The bracket of the lessons. It starts white, and each finished unit makes
 * one more piece real and leaves its value on it. When it comes into view it
 * is built up to where the learner is.
 */
export function Bracket({
  shot: p,
  lessons,
  values,
  facts,
  t,
}: {
  /** Where the labels point on the finished bracket. */
  shot: (typeof SHOTS)["br5"];
  /** The lesson ids of each unit. */
  lessons: string[][];
  /** Per unit: its value, the same with the number still to find, and what the unit after it makes of it. */
  values: [found: string, open: string, revised?: string][];
  /** Per unit: the question it answers, and the answer. */
  facts: [question: string, answer: string][];
  t: Words["bracket"];
}) {
  const done = useUnitsDone(lessons);
  const mounted = useMounted();
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [built, setBuilt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near || built === done) return;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => setBuilt(still || built > done ? done : built + 1), still ? 0 : 420);
    return () => clearTimeout(id);
  }, [near, built, done]);

  const lit = picked ?? done;
  // Where each value is written, and the point of the part it names.
  const marks: [Point, Point][] = [
    [[p.load[0] - 17, p.load[1]], [p.load[0] - 9, p.load[1]]],
    [[p.root[0] + 15, p.root[1] - 9], [p.bolt[0] + 7, p.mid[1] + 0.5]],
    [[p.midb[0], p.midb[1] + 12], [p.midb[0], p.midb[1]]],
    [[p.tip[0] + 2, p.tip[1] - 14], [p.tip[0] - 0.6, p.tip[1] - 3]],
  ];
  const tone = (k: number) => (k === lit ? "amber" : undefined);
  const shown = (k: number) => mounted && built === done && (k < done || k === lit);
  const word = (k: number) => (k + 1 < done && values[k][2]) || values[k][k < done ? 0 : 1];

  return (
    <div className="course-bracket">
      <div ref={box} className="studio course-studio">
        <Picture wh={p.wh} names={STAGES.slice(0, done + 1)} on={STAGES[Math.min(built, done)]} alt={t.alt}>
          {marks.map(
            ([from, to], k) =>
              shown(k) && (
                <span key={k}>
                  <Lines tone={tone(k)} d={[[from, to]]} />
                  <Tag at={from} tone={tone(k)}>
                    {word(k)}
                  </Tag>
                </span>
              ),
          )}
          {shown(4) && (
            <DimH a={[p.bolt[0], p.root[1] - 1]} b={[p.arm[0], p.arm[1] - 1]} off={-14} tone={tone(4)}>
              {word(4)}
            </DimH>
          )}
        </Picture>
      </div>
      <div>
        <h2 className="text-display-sm text-foreground">{done ? t.title : t.titleFirst}</h2>
        <p className="mt-3 text-muted">{t.body}</p>
        <ol className="course-facts">
          {facts.map(([question, answer], k) => (
            <li key={k} className={k < done ? "is-done" : k === done ? "is-now" : undefined}>
              <button type="button" aria-pressed={k === picked} onClick={() => setPicked(k === picked ? null : k)}>
                <i>{k < done ? <Tick /> : k + 1}</i>
                <span>{k < done ? answer : question}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Opens the wall bracket when it is the learner's turn, and says so before. */
export function FinalLink({ nodes, id, href, t }: { nodes: Pick<TrailNode, "id" | "kind">[]; id: string; href: string; t: Pick<Words, "openBracket" | "bossLocked"> }) {
  const { states } = trailStates(nodes, useProgress(), usePractice());
  const locked = states[nodes.findIndex((n) => n.id === id)] === "locked";
  return locked ? (
    <p className="mt-6 font-semibold">{t.bossLocked}</p>
  ) : (
    <Link href={href} className={ACTION}>
      {t.openBracket}
    </Link>
  );
}
