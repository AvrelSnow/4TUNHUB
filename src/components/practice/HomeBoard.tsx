"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { earned, marks, type Level, type MarkCard } from "@/lib/marks";
import {
  readNumber,
  readProgress,
  updateProgress,
  useProgress,
  withToday,
  type Progress,
} from "@/lib/path-progress";
import { usePractice, type Practice } from "@/lib/practice/progress";
import { screenAt } from "@/lib/lesson-screens";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/**
 * The board at the top of Engineering Thinking. A first visit gets one
 * question to answer at once. A return gets what changed, one button back to
 * the exact place, and how far the next stamp is.
 */

export type BoardLesson = { id: string; title: string; href: string; parts: number };
export type BoardPage = { title: string; href: string };

export type BoardProps = {
  /** The path's lessons, in order. */
  lessons: BoardLesson[];
  warmups: Record<string, BoardPage & { parts: number }>;
  challenges: Record<string, BoardPage>;
  cards: MarkCard[];
  bracketId: string;
  /** Where "every lesson is read" sends the learner: the trail. */
  allReadHref: string;
  /** The bracket drawing, one piece per card. */
  assembly: string;
  /** The first-visit question: a check of the first lesson, with its band. */
  taster: { id: string; lo: number; hi: number };
  lang: string;
  t: Dictionary["board"];
  check: Dictionary["path"]["check"];
};

const fmt = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] != null ? String(vars[k]) : m));

const ACTION =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-2 text-center font-semibold text-primary-foreground transition-colors hover:bg-primary-hover";

const never = () => () => {};

export function HomeBoard(props: BoardProps) {
  // The server cannot know what this device remembers: draw nothing of it
  // until the page is in the browser.
  const mounted = useSyncExternalStore(never, () => true, () => false);
  const progress = useProgress();
  const practice = usePractice();
  const [tried, setTried] = useState(false);

  if (!mounted) return <div aria-hidden="true" className="min-h-72 rounded-3xl bg-ink-900" />;

  const started =
    Object.keys(progress.seen).length > 0 ||
    Object.keys(progress.passed).length > 0 ||
    Object.values(progress.parts).some((n) => n > 1) ||
    Object.values(practice).some((e) => e.cleared || Object.keys(e.run?.results ?? {}).length > 0);

  return (
    <div className="min-h-72 on-dark rounded-3xl bg-ink-900 p-6 text-white sm:p-8">
      {started && !tried ? (
        <Welcome {...props} progress={progress} practice={practice} />
      ) : (
        <Taster
          {...props}
          progress={progress}
          // False again after starting over.
          done={tried && !!progress.passed[props.taster.id]}
          onRight={() => setTried(true)}
        />
      )}
    </div>
  );
}

const checksOf = (card: MarkCard) => card.lessons.reduce((n, l) => n + l.checks.length, 0);

/**
 * How far the exercises of one card are. The first-visit question is one of
 * them, so whoever answers it starts the course with a real step done: the
 * bar counts passed checks and nothing else.
 */
function CardBar({ card, left, t }: { card: MarkCard; left: number; t: BoardProps["t"] }) {
  const all = checksOf(card);
  return (
    <div className="mt-5">
      <p className="text-sm text-white/70">{fmt(t.cardBar, { c: card.number, n: all - left, t: all })}</p>
      <div aria-hidden="true" className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
        <div className="h-full rounded-full bg-brand-500" style={{ width: `${(100 * (all - left)) / all}%` }} />
      </div>
    </div>
  );
}

function Taster({
  taster,
  cards,
  progress,
  lessons,
  lang,
  t,
  check,
  done,
  onRight,
}: BoardProps & { progress: Progress; done: boolean; onRight: () => void }) {
  const [text, setText] = useState("");
  const [said, setSaid] = useState<"" | "miss">("");
  const [unread, setUnread] = useState("");

  const mine = marks(cards, progress.seen, progress.passed, {}).find((m) =>
    m.card.lessons.some((l) => l.checks.includes(taster.id)),
  );

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const read = readNumber(text, lang);
    if ("error" in read) return setUnread(check[read.error]);
    setUnread("");
    const v = Math.abs(read.value);
    if (v < taster.lo - 1e-9 || v > taster.hi + 1e-9) return setSaid("miss");
    onRight();
    updateProgress((p) => withToday({ ...p, passed: { ...p.passed, [taster.id]: true } }));
  };

  return (
    <>
      <p className="text-sm font-semibold text-brand-500">{t.tryNow}</p>
      <h2 className="mt-1 text-headline">{t.question}</h2>
      <p className="mt-2 text-sm text-white/70">{t.given}</p>
      {done ? (
        <div role="status" className="mt-5">
          <p className="font-semibold">✓ {t.right}</p>
          <p className="mt-1 text-sm text-white/70">{t.rightBody}</p>
          {mine && <CardBar card={mine.card} left={mine.checksLeft} t={t} />}
          <Link href={lessons[0].href} className={`${ACTION} mt-5`}>
            {t.start}
          </Link>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-5">
          <div className="flex flex-wrap gap-3">
            <label className="on-light flex min-w-48 flex-1 items-center gap-2 rounded-full bg-white px-5 text-ink-900">
              <span className="sr-only">{t.answer}</span>
              <input
                inputMode="decimal"
                autoComplete="off"
                placeholder={t.answer}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setSaid("");
                  setUnread("");
                }}
                className="h-12 w-full min-w-0 bg-transparent tabular-nums"
              />
              <span aria-hidden="true">N</span>
            </label>
            <button type="submit" className={ACTION}>
              {t.check}
            </button>
          </div>
          <p aria-live="polite" className="mt-3 min-h-5 text-sm text-white/80">
            {unread || (said === "miss" ? t.miss : "")}
          </p>
          <Link href={lessons[0].href} className="mt-2 inline-block text-sm text-white/70 underline underline-offset-4">
            {t.skip}
          </Link>
        </form>
      )}
    </>
  );
}

/** Where to go back to: the last page if unfinished, else the next lesson. */
function resume(p: Progress, practice: Practice, { lessons, warmups, challenges, allReadHref, t }: BoardProps) {
  const at = (id: string, parts: number) => fmt(t.part, { n: Math.min(screenAt(id, p.parts[id] ?? 1), parts), t: parts });
  const { last } = p;
  if (last?.kind === "challenge" && challenges[last.id] && !practice[last.id]?.cleared) {
    return { ...challenges[last.id], detail: t.challenge };
  }
  if (last?.kind === "warmup" && warmups[last.id] && !p.seen[last.id]) {
    return { ...warmups[last.id], detail: at(last.id, warmups[last.id].parts) };
  }
  const current = last?.kind === "lesson" ? lessons.find((l) => l.id === last.id && !p.seen[l.id]) : undefined;
  const lesson = current ?? lessons.find((l) => !p.seen[l.id]);
  if (lesson) return { title: lesson.title, href: lesson.href, detail: at(lesson.id, lesson.parts) };
  return { title: t.allRead, href: allReadHref, detail: t.allReadBody };
}

function Welcome(props: BoardProps & { progress: Progress; practice: Practice }) {
  const { progress, practice, cards, bracketId, t } = props;
  const all = marks(cards, progress.seen, progress.passed, practice[bracketId]?.proved ?? {});
  const stamps = earned(all);
  const name = (stamp: string) => {
    const [id, level] = stamp.split(":");
    return fmt(t.stampName, {
      c: cards.find((c) => c.id === id)?.number ?? "",
      level: t.levels[level as Level],
    });
  };

  // Stamps earned since the board was last open, announced once.
  const [fresh] = useState(() => {
    const noted = new Set(readProgress().noted);
    return stamps.filter((s) => !noted.has(s));
  });
  useEffect(() => {
    if (fresh.length) updateProgress((p) => ({ ...p, noted: [...new Set([...p.noted, ...fresh])] }));
  }, [fresh]);

  const to = resume(progress, practice, props);

  // The nearest stamp: lessons to Seen, then checks to Practised.
  const next = all.find((m) => !m.practised);
  const distance = !next
    ? ""
    : next.seen
      ? fmt(next.checksLeft === 1 ? t.oneCheck : t.checks, { n: next.checksLeft, c: next.card.number })
      : fmt(next.card.lessons.length - next.lessonsDone === 1 ? t.oneLesson : t.lessons, {
          n: next.card.lessons.length - next.lessonsDone,
          c: next.card.number,
        });

  // The highest stamp among the new ones is the one pressed.
  const rank = (s: string) => ["seen", "practised", "proven"].indexOf(s.split(":")[1]);
  const newest = [...fresh].sort((a, b) => rank(b) - rank(a))[0];
  // A card's piece lands on the bracket when the card is Practised.
  const lit = all.filter((m) => m.practised).map((m) => m.card.id);
  const landed = fresh.filter((s) => s.endsWith(":practised")).map((s) => s.split(":")[0]);
  // The drawing is made once: a new object would restart its animation.
  const drawing = useMemo(() => ({ __html: props.assembly }), [props.assembly]);

  return (
    <>
      <p className="text-sm font-semibold text-brand-500">{t.welcome}</p>
      <h2 className="mt-1 text-headline">{to.title}</h2>
      <p className="mt-2 text-sm text-white/70">{to.detail}</p>
      <figure className="mt-5">
        <div
          role="img"
          aria-label={fmt(t.assembly, { n: lit.length, t: cards.length })}
          className="assembly"
          data-lit={lit.join(" ")}
          data-new={landed.join(" ")}
          dangerouslySetInnerHTML={drawing}
        />
        <figcaption className="mt-2 text-center text-2xs text-white/60">
          {fmt(t.assembly, { n: lit.length, t: cards.length })}
        </figcaption>
      </figure>
      {newest && (
        <p role="status" className="mt-4 text-center">
          <span className="stamp-new inline-block rounded-md border-4 border-double border-brand-500 px-4 py-1 font-extrabold text-brand-500">
            {fmt(t.newStamp, { s: name(newest) })}
          </span>
        </p>
      )}
      {next && next.checksLeft < checksOf(next.card) && <CardBar card={next.card} left={next.checksLeft} t={t} />}
      <Link href={to.href} className={`${ACTION} mt-5`}>
        {t.continue}
      </Link>
      <dl className="mt-6 grid gap-3 border-t border-white/15 pt-5 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-white/60">{t.nextStamp}</dt>
          <dd className="font-semibold">{distance || t.allStamps}</dd>
        </div>
        <div>
          <dt className="text-white/60">{t.stampsEarned}</dt>
          <dd className="font-semibold tabular-nums">
            {fmt(t.of, { n: stamps.length, t: all.reduce((n, m) => n + (m.provable ? 3 : 2), 0) })}
          </dd>
        </div>
        <div>
          <dt className="text-white/60">{t.days}</dt>
          <dd className="font-semibold tabular-nums">{progress.days.length}</dd>
        </div>
      </dl>
    </>
  );
}
