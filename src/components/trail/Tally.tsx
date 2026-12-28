"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { fmt } from "@/lib/fmt";
import { useProgress } from "@/lib/path-progress";
import { localDate, streak, xpByDay, xpTotal } from "@/lib/xp-streak";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/**
 * This device's streak and XP, under the title of the lessons page. A tap on
 * either says what it means, in a line below.
 */

type Words = Dictionary["path"]["courses"];
type Note = "streak" | "xp" | null;

const never = () => () => {};

export function Tally({
  glyph,
  t,
}: {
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
        : [];

  return (
    <div className="mt-4">
      <div className="tally">
        <button
          type="button"
          className={s?.today ? "pill is-lit" : "pill"}
          aria-expanded={note === "streak"}
          aria-controls="tally-note"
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
          aria-controls="tally-note"
          aria-label={fmt(t.xp, { n: mounted ? xp : 0 })}
          onClick={() => toggle("xp")}
        >
          {glyph.bolt}
          <span aria-hidden="true">{mounted ? xp : "–"}</span>
        </button>
      </div>
      <div id="tally-note" aria-live="polite" className="tally-note">
        {said.filter(Boolean).map((line, i) => (
          <p key={i} className={i === 0 ? "font-semibold text-foreground" : undefined}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
