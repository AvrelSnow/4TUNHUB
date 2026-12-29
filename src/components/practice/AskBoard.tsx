"use client";

import { Link } from "@/components/ui/Link";
import { useState } from "react";
import { useProgress } from "@/lib/path-progress";
import { usePractice } from "@/lib/practice/progress";
import { hasStarted, resume, type PathPages } from "@/lib/resume";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { Keep } from "@/components/ui/Keep";
import { ACTION, TryBox, type Question } from "./TryBox";
import { Place } from "./Place";

/**
 * The first screen of the Academy: one question to answer at once, or, for
 * someone who already started on this device, the way back to their place.
 * The server sends the question, so the page is complete without waiting.
 */
export function AskBoard({
  pages,
  question,
  trailHref,
  lang,
  t,
  board,
  check,
  children,
}: {
  pages: PathPages;
  question: Question;
  trailHref: string;
  lang: string;
  t: Pick<Dictionary["academy"], "kick" | "lead" | "skip" | "back" | "cont" | "all">;
  board: Dictionary["board"];
  check: Dictionary["path"]["check"];
  /** The hanging motor, drawn on the server. */
  children: React.ReactNode;
}) {
  const progress = useProgress();
  const practice = usePractice();
  const [tried, setTried] = useState(false);
  const known = hasStarted(progress, practice);
  const back = known && !tried;
  const to = back ? resume(progress, practice, pages) : null;

  return (
    <div className="ask" data-ok={known || undefined}>
      <div>
        <p className="mb-4 font-semibold">{t.kick}</p>
        {back ? (
          <>
            <h1 className="text-display-sm lg:text-6xl">
              {t.back}
              <br />
              {to?.title ?? board.allRead}
            </h1>
            <Place to={to} count={pages.lessons.length} t={board} />
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link href={to?.href ?? trailHref} className={ACTION}>
                {to?.lesson ? t.cont : board.continue}
              </Link>
              {to && (
                <Link
                  href={trailHref}
                  className="inline-flex min-h-11 items-center font-semibold underline decoration-brand-500 decoration-2 underline-offset-4"
                >
                  {t.all}
                </Link>
              )}
            </div>
          </>
        ) : (
          <>
            <h1 className="text-display-sm lg:text-6xl">
              <Keep>{board.question}</Keep>
            </h1>
            <p className="mt-5 max-w-lg text-lead text-muted">{t.lead}</p>
            <TryBox
              question={question}
              first={pages.lessons[0].href}
              skip={{ href: trailHref, label: t.skip }}
              lang={lang}
              t={board}
              check={check}
              onRight={() => setTried(true)}
            />
          </>
        )}
      </div>
      {children}
    </div>
  );
}
