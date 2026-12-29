"use client";

import { Link } from "@/components/ui/Link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { fmt } from "@/lib/fmt";
import { earned, marks, type Level, type MarkCard } from "@/lib/marks";
import { readProgress, updateProgress, useProgress, type Progress } from "@/lib/path-progress";
import { usePractice, type Practice } from "@/lib/practice/progress";
import { hasStarted, resume, type PathPages } from "@/lib/resume";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { Keep } from "@/components/ui/Keep";
import { Place } from "./Place";
import { ACTION, TryBox, type Question } from "./TryBox";

/**
 * The black box of the lessons page. A first visit gets one question to
 * answer at once. A return gets one button back to the exact place; the
 * bracket and the stamps are folded under it, and open by themselves when
 * something new was earned.
 */

export type BoardProps = {
  pages: PathPages;
  cards: MarkCard[];
  bracketId: string;
  /** Where "every lesson is read" sends the learner: the trail. */
  allReadHref: string;
  /** The bracket drawing, one piece per card. */
  assembly: string;
  question: Question;
  lang: string;
  t: Dictionary["board"];
  check: Dictionary["path"]["check"];
};

const never = () => () => {};

export function HomeBoard(props: BoardProps) {
  // The server cannot know what this device remembers: draw nothing of it
  // until the page is in the browser.
  const mounted = useSyncExternalStore(never, () => true, () => false);
  const progress = useProgress();
  const practice = usePractice();
  const [tried, setTried] = useState(false);
  const { pages, t } = props;

  if (!mounted) return <div aria-hidden="true" className="min-h-80 rounded-3xl bg-ink-900" />;

  return (
    <div className="on-dark min-h-80 rounded-3xl bg-ink-900 p-6 text-white sm:p-7">
      {hasStarted(progress, practice) && !tried ? (
        <Welcome {...props} progress={progress} practice={practice} />
      ) : (
        <>
          <h2 className="text-headline">
            <Keep>{t.question}</Keep>
          </h2>
          <TryBox
            dark
            question={props.question}
            first={pages.lessons[0].href}
            skip={{ href: pages.lessons[0].href, label: t.skip }}
            lang={props.lang}
            t={t}
            check={props.check}
            onRight={() => setTried(true)}
          />
        </>
      )}
    </div>
  );
}

const checksOf = (card: MarkCard) => card.lessons.reduce((n, l) => n + l.checks.length, 0);

/**
 * How far the exercises of one card are: passed checks and nothing else.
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

  const to = resume(progress, practice, props.pages);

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
      <p className="font-semibold text-brand-500">{t.welcome}</p>
      <h2 className="mt-1 text-headline">{to?.title ?? t.allRead}</h2>
      <Place dark to={to} count={props.pages.lessons.length} t={t} />
      <Link href={to?.href ?? props.allReadHref} className={`${ACTION} mt-5 w-full`}>
        {t.continue}
      </Link>
      <details className="fold on-dark mt-4" open={fresh.length > 0}>
        <summary>{t.details}</summary>
      <figure className="mt-3">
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
      </details>
    </>
  );
}
