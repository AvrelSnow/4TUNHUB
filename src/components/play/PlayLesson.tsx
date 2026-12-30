"use client";

import { Link } from "@/components/ui/Link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { fmt } from "@/lib/fmt";
import { labPartsAt, screenAt } from "@/lib/lesson-screens";
import { readProgress, updateProgress, useProgress } from "@/lib/path-progress";
import { judge } from "@/lib/play/judge";
import type { PlayLesson as Lesson, PlayStep } from "@/lib/play/types";
import { chime, low } from "@/lib/sound";
import { XP, localDate, streak, xpOf } from "@/lib/xp-streak";
import { MODELS } from "./models";
import { Week } from "./Week";

/**
 * A lesson that opens on a working part: change one thing, see the numbers
 * answer, then two questions on the same idea. One step at a time, and
 * Continue opens when the step is right. A wrong answer costs nothing: it
 * says what to look at, and the learner tries again.
 *
 * The server draws the first step, so the question is there before any
 * script. Progress and XP are saved as for every lesson of the path
 * (lib/lesson-screens.ts maps a step to the Lab's parts).
 */

type Words = Dictionary["path"]["play"] & {
  close: string;
  progress: string;
  xpNow: string;
  part: string;
  review: string;
  toPath: string;
  check: Dictionary["path"]["check"];
};

type Said = { right: boolean; text: string } | null;

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export function PlayLesson({
  id,
  lesson,
  figures,
  labParts,
  nextHref,
  nextLabel,
  pathHref,
  fullHref,
  lang,
  glyph,
  t,
}: {
  id: string;
  lesson: Lesson;
  /** The part each question is about, drawn on the server. */
  figures: ReactNode[];
  /** How many parts the Lab's lesson has: progress is saved in those. */
  labParts: number;
  nextHref?: string;
  nextLabel: string;
  pathHref: string;
  /** The Lab's whole lesson, to read. */
  fullHref: string;
  lang: Locale;
  glyph: ReactNode;
  t: Words;
}) {
  const total = lesson.steps.length;
  const progress = useProgress();
  const root = useRef<HTMLDivElement>(null);
  const go = useRef<HTMLButtonElement>(null);

  const [at, setAt] = useState(1);
  const [ok, setOk] = useState(false);
  const [said, setSaid] = useState<Said>(null);
  const [moved, setMoved] = useState(false);
  // Set once the page is in the browser, from what this device remembers.
  const [before, setBefore] = useState<string[] | null>(null);
  const [review, setReview] = useState(false);

  useEffect(() => {
    const p = readProgress();
    const seen = p.seen[id] === true;
    const start = seen ? 1 : Math.min(screenAt(id, Math.max(1, p.parts[id] ?? 1)), total);
    /* eslint-disable react-hooks/set-state-in-effect -- device storage is only readable after hydration */
    setAt(start);
    setReview(seen);
    setBefore(Object.keys(p.xp));
    /* eslint-enable react-hooks/set-state-in-effect */
    updateProgress((q) => ({
      ...q,
      last: { kind: "lesson", id },
      parts: seen ? q.parts : { ...q.parts, [id]: Math.max(q.parts[id] ?? 0, labPartsAt(id, start, labParts)) },
    }));
  }, [id, total, labParts]);

  // A new step starts at its top, and its question is what a screen reader reads next.
  useEffect(() => {
    if (!moved) return;
    window.scrollTo(0, 0);
    root.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [at, moved]);

  const done = at > total;
  const mine = (key: string) => key.startsWith(`part:${id}:`) || key === `lesson:${id}`;
  const saved = before ? Object.keys(progress.xp).filter((k) => !before.includes(k) && mine(k)) : [];
  // The step just answered counts at once; it is saved with Continue.
  const pending = ok && before && !review && !(`part:${id}:${at}` in progress.xp) ? XP.part : 0;
  const gained = saved.reduce((n, k) => n + xpOf(k), 0) + pending;

  const right = (text: string) => {
    if (ok) return;
    setOk(true);
    setSaid({ right: true, text });
    chime();
    // Continue has just opened: bring it into view on a phone.
    requestAnimationFrame(() => {
      const b = go.current;
      if (b && b.getBoundingClientRect().bottom > window.innerHeight) {
        b.scrollIntoView({ block: "end", behavior: reduced() ? "auto" : "smooth" });
      }
    });
  };
  const wrong = (text: string) => {
    setSaid({ right: false, text });
    low();
  };

  const next = () => {
    const n = at + 1;
    setOk(false);
    setSaid(null);
    setMoved(true);
    setAt(n);
    if (review) return;
    updateProgress((q) => ({
      ...q,
      parts: { ...q.parts, [id]: Math.max(q.parts[id] ?? 0, labPartsAt(id, n, labParts)) },
      seen: n > total ? { ...q.seen, [id]: true as const } : q.seen,
      last: { kind: "lesson", id },
    }));
  };

  if (done) {
    const today = localDate();
    const run = streak(progress.days, today);
    const days = run.current === 1 ? t.oneDay : fmt(t.days, { n: run.current });
    return (
      <div ref={root} className="play is-end">
        <div className="end-grid">
          <div>
            <p className="quiet">{t.finished}</p>
            <h1 tabIndex={-1}>{lesson.can}</h1>
            <div className="working is-big">
              <div>
                <span>{lesson.keep.sum}</span>
                <b>{lesson.keep.gives}</b>
              </div>
              <p>{lesson.keep.says}</p>
            </div>
            <div className="end-go">
              <Link href={nextHref ?? pathHref} className="press">
                {nextHref ? nextLabel : t.toPath}
              </Link>
              {nextHref && (
                <Link href={pathHref} className="under">
                  {t.toPath}
                </Link>
              )}
            </div>
          </div>
          <div className="record">
            {review ? (
              <p className="quiet">{t.review}</p>
            ) : (
              <p className="earned">
                <b>+{gained}</b> XP
              </p>
            )}
            <hr />
            <p className="strong">{days}</p>
            <Week days={progress.days} today={today} letters={t.week} label={days} />
            <hr />
            <Link href={fullHref} className="under">
              {t.full}
            </Link>
            <p className="quiet is-small">{t.fullBody}</p>
          </div>
        </div>
      </div>
    );
  }

  const step = lesson.steps[at - 1];
  const feedback = (
    <div className="says" aria-live="polite">
      {said && (
        <div className={said.right ? "is-ok" : "is-no"}>
          <b>{said.right ? t.right : t.notYet}</b> {said.text}
        </div>
      )}
    </div>
  );
  const forward = (
    <button ref={go} type="button" className="press is-wide" disabled={!ok} onClick={next}>
      {t.continue}
    </button>
  );
  const head = (
    <>
      <h1 tabIndex={-1}>{step.q}</h1>
      {step.p && <p className="quiet given">{step.p}</p>}
    </>
  );
  // On a question the learner is done with the box: Enter goes on.
  const answered = (text: string) => {
    right(text);
    setTimeout(() => go.current?.focus({ preventScroll: true }), 0);
  };

  let body: ReactNode;
  if (step.kind === "model") {
    const Model = MODELS[step.model];
    body = (
      <Model lang={lang} t={step.t} onWin={() => right(step.right)}>
        {(panel, working) => (
          <div className="step">
            <div className="side">
              {head}
              {working}
              {feedback}
              {forward}
            </div>
            <div className="panel">{panel}</div>
          </div>
        )}
      </Model>
    );
  } else {
    body = (
      <div className="step is-question">
        <div className="side">
          {head}
          {step.kind === "choice" ? (
            <Choice step={step} closed={ok} right={answered} wrong={wrong} />
          ) : (
            <NumberBox
              step={step}
              lang={lang}
              closed={ok}
              right={answered}
              wrong={wrong}
              note={(text) => setSaid({ right: false, text })}
              t={t}
            />
          )}
          {feedback}
          {forward}
        </div>
        <div className="panel">{figures[at - 1]}</div>
      </div>
    );
  }

  return (
    <div ref={root} className="play">
      <div className="play-top">
        <Link href={pathHref} className="play-x" aria-label={t.close}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </Link>
        <div
          className="play-bar"
          role="progressbar"
          aria-label={t.progress}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={at - 1 + (ok ? 1 : 0)}
          aria-valuetext={fmt(t.part, { n: at, t: total })}
        >
          {lesson.steps.map((_, i) => (
            <i key={i} className={i < at - 1 || (i === at - 1 && ok) ? "is-on" : undefined} />
          ))}
        </div>
        <span className="play-xp" title={t.xpNow}>
          {glyph}
          <b key={gained} className={gained ? "is-up" : undefined}>
            +{gained}
          </b>
          <span className="sr-only">{t.xpNow}</span>
        </span>
      </div>
      <div key={at}>{body}</div>
    </div>
  );
}

type Answers = { closed: boolean; right: (text: string) => void; wrong: (text: string) => void };

function Choice({ step, closed, right, wrong }: Answers & { step: Extract<PlayStep, { kind: "choice" }> }) {
  const [tried, setTried] = useState<number[]>([]);
  return (
    <div className="options">
      {step.options.map((option, i) => {
        const good = i === step.answer;
        const mark = tried.includes(i) ? (good ? "is-good" : "is-bad") : undefined;
        return (
          <button
            key={i}
            type="button"
            className={mark}
            disabled={closed}
            // Off, but still there: a button that is disabled under a keyboard drops its place on the page.
            aria-disabled={tried.includes(i) || undefined}
            onClick={() => {
              if (tried.includes(i)) return;
              setTried([...tried, i]);
              if (good) right(step.right);
              else wrong(step.wrong[i]);
            }}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function NumberBox({
  step,
  lang,
  closed,
  right,
  wrong,
  note,
  t,
}: Answers & { step: Extract<PlayStep, { kind: "number" }>; lang: Locale; note: (text: string) => void; t: Words }) {
  const input = useRef<HTMLInputElement>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (closed || !input.current) return;
    const verdict = judge(input.current.value, step, lang);
    if ("error" in verdict) note(t.check[verdict.error]);
    else if (verdict.right) return right(step.right);
    else wrong(verdict.says);
    input.current.select();
  };
  return (
    <form className="typed" onSubmit={submit} noValidate>
      <label htmlFor="play-answer">{t.answer}</label>
      <div>
        <span>
          <input ref={input} id="play-answer" inputMode="decimal" autoComplete="off" readOnly={closed} />
          <b>{step.unit}</b>
        </span>
        <button type="submit" className="press is-dark" disabled={closed}>
          {t.checkLabel}
        </button>
      </div>
    </form>
  );
}
