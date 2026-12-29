"use client";

import { Link } from "@/components/ui/Link";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { readNumber, readProgress, updateProgress, useProgress } from "@/lib/path-progress";
import { labPartsAt, screenAt } from "@/lib/lesson-screens";
import { localDate, streak, xpOf } from "@/lib/xp-streak";
import { chime, low } from "@/lib/sound";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/**
 * The lesson player: a Lab lesson as short screens, one at a time, with the
 * one next action under the thumb (Check, then Continue), a sheet that says
 * right or not yet, and a "Lesson complete" screen with the XP it earned.
 *
 * The screens are the Lab's own markup (lib/lesson-screens.ts says which
 * parts go together), rendered once and left alone, like LessonRunner: it
 * compares what the learner typed with the band each check carries
 * (data-lo / data-hi) or the right choice (data-answer), and never computes.
 * The working shown after an answer is the Lab's own (.reveal), in the card.
 *
 * After two misses the working appears and the learner still types the
 * answer; that check then no longer counts toward the Practised stamp.
 */

type Words = Dictionary["path"]["player"] & {
  check: Dictionary["path"]["check"];
  part: string;
  toPath: string;
  next: string;
};

type Sheet = { good: boolean; title: string; note: string };

const fmt = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] != null ? String(vars[k]) : m));

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/** A check answered right: locked, its working shown, stamped (quietly when restored). */
function markRight(b: HTMLElement, quiet: boolean, stamp: string) {
  b.classList.add("is-right");
  b.querySelector<HTMLInputElement>(".answer")?.setAttribute("readonly", "readonly");
  b.querySelectorAll<HTMLInputElement>("input[type=radio]").forEach((r) => (r.disabled = true));
  b.querySelector<HTMLElement>(".reveal")?.removeAttribute("hidden");
  if (b.querySelector(".stamp")) return;
  const s = document.createElement("div");
  s.className = "stamp" + (quiet || reduced() ? " is-quiet" : "");
  s.setAttribute("aria-hidden", "true");
  s.textContent = stamp;
  b.appendChild(s);
}

export function LessonPlayer({
  id,
  steps,
  ends,
  nextHref,
  nextLabel,
  teaser,
  pathHref,
  lang,
  glyph,
  t,
}: {
  id: string;
  steps: string[];
  /** The last Lab part of each screen, from lib/lesson-screens.ts. */
  ends: readonly number[];
  nextHref?: string;
  nextLabel: string;
  /** A question the next lesson answers; none when a warm-up comes first. */
  teaser?: string;
  pathHref: string;
  lang: string;
  glyph: Record<"bolt" | "flame", ReactNode>;
  t: Words;
}) {
  const total = ends.length;
  const screens = useMemo(
    () => ends.map((end, i) => ({ __html: steps.slice(i ? ends[i - 1] : 0, end).join("\n") })),
    [steps, ends],
  );
  const closing = useMemo(() => ({ __html: steps.slice(ends.at(-1)).join("\n") }), [steps, ends]);
  const checkOf = useMemo(() => screens.map((s) => /data-check="([^"]+)"/.exec(s.__html)?.[1] ?? null), [screens]);

  const root = useRef<HTMLDivElement>(null);
  const misses = useRef(new Map<string, number>());
  const progress = useProgress();
  const stamp = t.check.stamp;

  // Set once the page is in the browser, from what this device remembers.
  const [ready, setReady] = useState(false);
  const [at, setAt] = useState(1);
  const [review, setReview] = useState(false);
  const [before, setBefore] = useState<string[]>([]);
  const [hadToday, setHadToday] = useState(true);
  const [startedAt, setStartedAt] = useState(0);
  const [took, setTook] = useState(0);
  // This visit.
  const [solved, setSolved] = useState<Record<string, true>>({});
  const [first, setFirst] = useState(0);
  const [filled, setFilled] = useState(false);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [streakShown, setStreakShown] = useState(false);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const p = readProgress();
    const seen = p.seen[id] === true;
    const start = seen ? 1 : Math.min(screenAt(id, Math.max(1, p.parts[id] ?? 1)), total);
    /* eslint-disable react-hooks/set-state-in-effect -- device storage is only readable after hydration */
    setAt(start);
    setReview(seen);
    setBefore(Object.keys(p.xp));
    setHadToday(p.days.includes(localDate()));
    setStartedAt(Date.now());
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    updateProgress((q) => ({
      ...q,
      last: { kind: "lesson", id },
      parts: seen ? q.parts : { ...q.parts, [id]: Math.max(q.parts[id] ?? 0, labPartsAt(id, start, steps.length)) },
    }));
    // Checks passed on an earlier visit open already stamped, quietly.
    root.current?.querySelectorAll<HTMLElement>(".check").forEach((box) => {
      if (p.passed[box.dataset.check ?? ""]) markRight(box, true, stamp);
    });
    root.current?.querySelectorAll(".sym").forEach((s) => s.setAttribute("aria-pressed", "false"));
  }, [id, total, steps.length, stamp]);

  // A new screen: back to its top, and its content is what a screen reader reads next.
  useEffect(() => {
    if (!moved) return;
    const top = root.current?.closest<HTMLElement>(".pl")?.getBoundingClientRect().top;
    // Under the site's header (about 80 px), never past the screen's own top.
    if (top !== undefined && top < 80) {
      window.scrollTo({ top: window.scrollY + top - 80, behavior: reduced() ? "auto" : "smooth" });
    }
    document.getElementById(`pl-screen-${at}`)?.focus({ preventScroll: true });
  }, [at, moved, streakShown]);

  // The answer takes the focus (scrolled into view if needed), so Enter or Space answers it.
  useEffect(() => {
    if (sheet) document.getElementById("pl-sheet-go")?.focus();
  }, [sheet]);

  const done = at > total;
  const check = done ? null : checkOf[at - 1];
  const open = check !== null && !progress.passed[check] && !solved[check];

  const gained = ready
    ? Object.keys(progress.xp)
        .filter((k) => !before.includes(k) && (k.startsWith(`part:${id}:`) || k === `lesson:${id}`))
        .reduce((n, k) => n + xpOf(k), 0)
    : 0;

  // -------------------------------------------------------------- moves --
  const go = (n: number) => {
    setSheet(null);
    setFilled(false);
    setMoved(true);
    setAt(n);
    if (n > total) setTook(Date.now() - startedAt);
    if (review) return;
    updateProgress((q) => ({
      ...q,
      parts: { ...q.parts, [id]: Math.max(q.parts[id] ?? 0, labPartsAt(id, n, steps.length)) },
      seen: n > total ? { ...q.seen, [id]: true as const } : q.seen,
      last: { kind: "lesson", id },
    }));
  };

  const box = () => root.current?.querySelector<HTMLElement>(`#pl-screen-${at} .check`) ?? null;

  const say = (b: HTMLElement, text: string) => {
    const fb = b.querySelector<HTMLElement>(".feedback");
    if (fb) {
      fb.textContent = text;
      fb.className = "feedback" + (text ? " is-miss" : "");
    }
  };
  const shake = (b: HTMLElement) => {
    b.classList.remove("shake");
    void b.offsetWidth;
    b.classList.add("shake");
  };

  const run = () => {
    const b = box();
    if (!b || !open || !check) return;
    let right: boolean;
    const answer = b.dataset.answer;
    if (answer !== undefined) {
      const picked = b.querySelector<HTMLInputElement>("input[type=radio]:checked");
      if (!picked) return say(b, t.check.choose);
      right = picked.value === answer;
    } else {
      const raw = (b.querySelector<HTMLInputElement>(".answer")?.value ?? "").trim();
      // A unit typed after the number: the box already names the unit.
      if (/[a-zA-Zµ·]/.test(raw.replace(/e[-+]?\d+$/i, ""))) return (say(b, t.check.numberOnly), shake(b));
      const read = readNumber(raw, lang);
      if ("error" in read) return (say(b, t.check[read.error]), shake(b));
      const v = Math.abs(read.value); // a sign is a convention
      const lo = Number(b.dataset.lo);
      const hi = Number(b.dataset.hi);
      const eps = 1e-9 * Math.max(1, Math.abs(hi));
      right = v >= lo - eps && v <= hi + eps;
    }
    say(b, "");
    const tries = misses.current.get(check) ?? 0;

    if (right) {
      // Seeing the working first means the check no longer counts.
      if (!b.classList.contains("is-revealed")) {
        updateProgress((q) => (q.passed[check] ? q : { ...q, passed: { ...q.passed, [check]: true } }));
      }
      if (tries === 0) setFirst((f) => f + 1);
      setSolved((s) => ({ ...s, [check]: true }));
      markRight(b, false, t.check.stamp);
      chime();
      setSheet({ good: true, title: t.praise[Object.keys(solved).length % t.praise.length], note: "" });
      return;
    }

    misses.current.set(check, tries + 1);
    low();
    shake(b);
    if (tries + 1 >= 2) {
      b.classList.add("is-revealed");
      b.querySelector<HTMLElement>(".reveal")?.removeAttribute("hidden");
      if (answer !== undefined) {
        b.querySelector(`input[type=radio][value="${CSS.escape(answer)}"]`)?.closest(".option")?.classList.add("is-hint");
      }
      setSheet({ good: false, title: t.workTitle, note: answer !== undefined ? t.pickNote : t.workNote });
    } else {
      setSheet({ good: false, title: t.notYet, note: t.notYetBody });
    }
  };

  const retry = () => {
    setSheet(null);
    const b = box();
    const input = b?.querySelector<HTMLInputElement>(".answer");
    if (input) {
      input.select();
      input.focus();
    } else b?.querySelector<HTMLInputElement>("input[type=radio]:not(:disabled)")?.focus();
  };

  // ------------------------------------------------------- page events --
  const onClick = (e: React.MouseEvent) => {
    // The living formula: tap a symbol, it lights in the drawing.
    const sym = (e.target as HTMLElement).closest<HTMLButtonElement>(".sym");
    const formula = sym?.closest<HTMLElement>(".formula");
    if (!sym || !formula) return;
    const name = sym.dataset.sym ?? "";
    const on = !sym.classList.contains("lit");
    formula.querySelectorAll(".lit").forEach((x) => x.classList.remove("lit"));
    formula.querySelectorAll(".sym").forEach((x) => x.setAttribute("aria-pressed", "false"));
    if (!on) return;
    formula.querySelectorAll(`[data-sym="${CSS.escape(name)}"]`).forEach((x) => x.classList.add("lit"));
    sym.setAttribute("aria-pressed", "true");
  };
  const onInput = () => {
    const b = box();
    if (!b) return;
    const typed = (b.querySelector<HTMLInputElement>(".answer")?.value ?? "").trim() !== "";
    setFilled(typed || !!b.querySelector("input[type=radio]:checked"));
    say(b, "");
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.target as HTMLElement).closest(".answer")) {
      e.preventDefault();
      if (filled) run();
    }
  };

  // ------------------------------------------------------------ screen --
  const s = streak(progress.days, ready ? localDate() : "2000-01-01");
  const newDay = ready && !review && !hadToday && progress.days.includes(localDate());
  const checks = checkOf.filter(Boolean).length;
  const secs = Math.max(1, Math.round(took / 1000));
  const next = nextHref ?? pathHref;
  const nextText = nextHref ? nextLabel : t.toPath;

  return (
    <div className="pl">
      <div className="pl-top">
        <Link href={pathHref} className="pl-x" aria-label={t.close}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <div
          className="pl-bar"
          role="progressbar"
          aria-label={t.progress}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={Math.min(at - 1, total)}
          aria-valuetext={fmt(t.part, { n: Math.min(at, total), t: total })}
        >
          <i key={at} style={{ width: `${(100 * Math.min(at - 1, total)) / total}%` }} />
        </div>
        <span className="pl-xp" title={t.xpNow}>
          {glyph.bolt}
          <span key={gained} className={gained ? "is-up" : undefined}>
            +{gained}
          </span>
          <span className="sr-only">{t.xpNow}</span>
        </span>
      </div>
      {review && <p className="pl-review">{t.review}</p>}

      <div ref={root} className="lab pl-body" onClick={onClick} onInput={onInput} onChange={onInput} onKeyDown={onKey}>
        {screens.map((html, i) => (
          <section
            key={i}
            id={`pl-screen-${i + 1}`}
            className="pl-screen"
            hidden={!ready || i !== at - 1}
            tabIndex={-1}
            aria-label={fmt(t.part, { n: i + 1, t: total })}
            dangerouslySetInnerHTML={html}
          />
        ))}
      </div>

      {/* The answer and the next step stay with the exercise, in the page:
          nothing is pinned over the screen, so the rest of the site stays
          usable while the learner scrolls. */}
      {ready && !done && !sheet && (
        <div className="pl-foot">
          {open ? (
            <button type="button" className="pl-btn" disabled={!filled} onClick={run}>
              {t.checkLabel}
            </button>
          ) : (
            <button type="button" className="pl-btn" onClick={() => go(at + 1)}>
              {t.continue}
            </button>
          )}
        </div>
      )}

      {sheet && (
        <div className={sheet.good ? "pl-sheet is-good" : "pl-sheet is-bad"} role="status">
          <p id="pl-sheet-t" className="pl-sheet-t">
            <span aria-hidden="true">{sheet.good ? "✓" : "✕"}</span>
            {sheet.title}
          </p>
          {sheet.note && <p id="pl-sheet-n" className="pl-note">{sheet.note}</p>}
          <button
            id="pl-sheet-go"
            type="button"
            // The focus lands here, so the verdict is read with the button.
            aria-describedby="pl-sheet-t pl-sheet-n"
            className="pl-btn"
            onClick={sheet.good ? () => go(at + 1) : retry}
          >
            {sheet.good ? t.continue : t.tryAgain}
          </button>
        </div>
      )}

      {done && !streakShown && (
        <section id={`pl-screen-${total + 1}`} tabIndex={-1} className="pl-end" aria-labelledby="pl-done">
          <span className="pl-medal" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <path d="M38 6h16l8 26H46zM82 6H66l-8 26h16z" className="ribbon" />
              <circle cx="60" cy="70" r="44" className="rim" />
              <circle cx="60" cy="66" r="44" className="face" />
              <circle cx="60" cy="66" r="34" className="ring" />
              <path d="M44 66l11 11 22-24" className="tick" />
            </svg>
          </span>
          <h2 id="pl-done" className="pl-rise" style={{ "--d": ".3s" } as CSSProperties}>
            {t.complete}
          </h2>
          <div className="pl-tiles">
            <div className="pl-tile is-xp pl-rise" style={{ "--d": ".45s" } as CSSProperties}>
              <small>{t.xp}</small>
              <b>
                {glyph.bolt}+{gained}
              </b>
            </div>
            {checks > 0 && (
              <div className="pl-tile is-ok pl-rise" style={{ "--d": ".55s" } as CSSProperties}>
                <small>{t.firstTry}</small>
                <b>
                  {first}/{checks}
                </b>
              </div>
            )}
            <div className="pl-tile pl-rise" style={{ "--d": ".65s" } as CSSProperties}>
              <small>{t.time}</small>
              <b>
                {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
              </b>
            </div>
          </div>
          {review ? (
            <p className="pl-tally pl-rise" style={{ "--d": ".75s" } as CSSProperties}>
              {t.review}
            </p>
          ) : (
            <dl className="pl-tally pl-rise" style={{ "--d": ".75s" } as CSSProperties}>
              <dt>{fmt(t.tally, { n: total })}</dt>
              <dd>{total * 10}</dd>
              <dt>{t.bonus}</dt>
              <dd>+20</dd>
              <dt className="tot">{t.total}</dt>
              <dd className="tot">{total * 10 + 20} XP</dd>
            </dl>
          )}
          {closing.__html && <div className="lab pl-closing" dangerouslySetInnerHTML={closing} />}
          {teaser && (
            <p className="pl-teaser pl-rise" style={{ "--d": ".85s" } as CSSProperties}>
              <small>{t.teaserLabel}</small>
              {teaser}
            </p>
          )}
          <div className="pl-end-go">
            {newDay ? (
              <button type="button" className="pl-btn" onClick={() => (setStreakShown(true), setMoved(true))}>
                {t.continue}
              </button>
            ) : (
              <Link href={next} className="pl-btn">
                {nextText}
              </Link>
            )}
            <Link href={pathHref} className="pl-link">
              {t.toPath}
            </Link>
          </div>
        </section>
      )}

      {done && streakShown && (
        <section id={`pl-screen-${total + 1}`} tabIndex={-1} className="pl-streak" aria-labelledby="pl-streak">
          <span className="pl-flame" aria-hidden="true">
            {glyph.flame}
          </span>
          <p id="pl-streak">
            <span className="pl-roll" aria-hidden="true">
              <span>
                <b>{Math.max(0, s.current - 1)}</b>
                <b>{s.current}</b>
              </span>
            </span>
            <span className="sr-only">{s.current} </span>
            {s.current > 1 ? t.streakMany : t.streak}
          </p>
          <p className="pl-rise" style={{ "--d": "1s" } as CSSProperties}>
            {fmt(t.streakBody, { n: s.current + 1 })}
          </p>
          <Link href={next} className="pl-btn pl-rise" style={{ "--d": "1.2s" } as CSSProperties}>
            {nextText}
          </Link>
        </section>
      )}

    </div>
  );
}
