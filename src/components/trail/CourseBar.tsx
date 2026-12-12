"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { useProgress } from "@/lib/path-progress";
import { localDate, streak, xpByDay, xpTotal } from "@/lib/xp-streak";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/**
 * The top of the Academy path: one chip per course (Engineering Thinking
 * now; GD&T and SOLIDWORKS still being written) and this device's streak
 * and XP. A tap on any of them says what it means, in a line below.
 */

type Words = Dictionary["path"]["courses"];
type Course = { id: "et" | "gdt" | "sw"; icon: ReactNode; open: boolean };
type Note = "streak" | "xp" | Course["id"] | null;

const fmt = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] != null ? String(vars[k]) : m));

const never = () => () => {};

export function CourseBar({
  courses,
  glyph,
  t,
}: {
  courses: Course[];
  glyph: Record<"flame" | "bolt", ReactNode>;
  t: Words;
}) {
  // The server cannot know this device's days or XP, nor the learner's date.
  const mounted = useSyncExternalStore(never, () => true, () => false);
  const progress = useProgress();
  const [note, setNote] = useState<Note>(null);
  const today = mounted ? localDate() : "";
  const s = mounted ? streak(progress.days, today) : null;
  const xp = xpTotal(progress.xp);
  const toggle = (n: Note) => setNote(note === n ? null : n);

  const said =
    note === "streak" && s
      ? [
          fmt(t.streak, { n: s.current }),
          t.streakBody,
          s.today ? t.streakToday : t.streakOpen,
          s.best > s.current ? fmt(t.streakBest, { n: s.best }) : "",
        ]
      : note === "xp"
        ? [fmt(t.xp, { n: xp }), t.xpBody, fmt(t.xpToday, { n: xpByDay(progress.xp)[today] ?? 0 })]
        : note === "gdt" || note === "sw"
          ? [fmt(t.soonNote, { c: t[note] })]
          : [];

  return (
    <div className="course-bar">
      <div className="course-stats">
        <button
          type="button"
          className={s?.today ? "pill is-lit" : "pill"}
          aria-expanded={note === "streak"}
          aria-controls="course-note"
          aria-label={fmt(t.streak, { n: s ? s.current : "–" })}
          onClick={() => toggle("streak")}
        >
          {glyph.flame}
          <span aria-hidden="true">{s ? s.current : "–"}</span>
        </button>
        <button
          type="button"
          className="pill is-xp"
          aria-expanded={note === "xp"}
          aria-controls="course-note"
          aria-label={fmt(t.xp, { n: mounted ? xp : 0 })}
          onClick={() => toggle("xp")}
        >
          {glyph.bolt}
          <span aria-hidden="true">{mounted ? xp : "–"}</span>
        </button>
      </div>
      <nav aria-label={t.label} className="course-seg">
        {courses.map((c) =>
          c.open ? (
            <span key={c.id} aria-current="page" className="is-here">
              {c.icon}
              {t[c.id]}
            </span>
          ) : (
            <button
              key={c.id}
              type="button"
              aria-expanded={note === c.id}
              aria-controls="course-note"
              onClick={() => toggle(c.id)}
            >
              {c.icon}
              {t[c.id]}
              <small>{t.soon}</small>
            </button>
          ),
        )}
      </nav>
      <div id="course-note" aria-live="polite" className="course-note">
        {said.filter(Boolean).map((line, i) => (
          <p key={i} className={i === 0 ? "font-semibold text-foreground" : undefined}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
