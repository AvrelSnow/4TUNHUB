"use client";

import { Link } from "@/components/ui/Link";
import { useId, useState } from "react";
import { readNumber, updateProgress, useProgress, withToday } from "@/lib/path-progress";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/**
 * The first-visit question, answered on the spot. It is a real check of the
 * first lesson: a right answer is saved as passed, like any other, so
 * whoever answers it starts the course with a step done.
 */

export type Question = { id: string; lo: number; hi: number };

export const ACTION =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-2 text-center font-semibold text-primary-foreground transition-[background-color,transform] duration-200 ease-out hover:bg-primary-hover active:scale-[0.97]";

export function TryBox({
  question,
  first,
  skip,
  lang,
  t,
  check,
  dark = false,
  onRight,
}: {
  question: Question;
  /** The first lesson, and the way past the question. */
  first: string;
  skip: { href: string; label: string };
  lang: string;
  t: Dictionary["board"];
  check: Dictionary["path"]["check"];
  dark?: boolean;
  onRight: () => void;
}) {
  const id = useId();
  const [text, setText] = useState("");
  const [said, setSaid] = useState<"" | "miss" | "right">("");
  const [unread, setUnread] = useState("");
  const { passed } = useProgress();
  // False again after starting over.
  const right = said === "right" && !!passed[question.id];

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const read = readNumber(text, lang);
    if ("error" in read) return setUnread(check[read.error]);
    setUnread("");
    const v = Math.abs(read.value);
    if (v < question.lo - 1e-9 || v > question.hi + 1e-9) return setSaid("miss");
    setSaid("right");
    onRight();
    updateProgress((p) => withToday({ ...p, passed: { ...p.passed, [question.id]: true } }));
  };

  const soft = dark ? "text-white/75" : "text-muted";
  return (
    <form onSubmit={submit} noValidate className="mt-6 max-w-lg">
      <label htmlFor={id} className="block font-semibold">
        {t.answer}
      </label>
      <div className="mt-2 flex gap-2.5">
        <span className="on-light relative min-w-0 flex-1">
          <input
            id={id}
            inputMode="decimal"
            autoComplete="off"
            aria-describedby={`${id}-said`}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setSaid("");
              setUnread("");
            }}
            className={cn(
              "h-14 w-full rounded-full border-[1.5px] bg-background pr-12 pl-5 text-lg font-semibold text-foreground tabular-nums",
              dark ? "border-background" : "border-field",
            )}
          />
          <span aria-hidden="true" className="absolute inset-y-0 right-5 flex items-center font-semibold text-foreground">
            N
          </span>
        </span>
        <button type="submit" className={cn(ACTION, "min-h-14")}>
          {t.check}
        </button>
      </div>
      <div id={`${id}-said`} role="status" className="mt-3 min-h-13">
        {unread || (said === "miss" && !right) || right ? (
          <>
            <b className="block font-semibold">{unread || (right ? t.right : t.miss)}</b>
            {!unread && <span className={soft}>{right ? t.rightBody : t.missBody}</span>}
          </>
        ) : (
          <span className={soft}>{t.given}</span>
        )}
      </div>
      {right ? (
        <Link href={first} className={cn(ACTION, "mt-3")}>
          {t.start}
        </Link>
      ) : (
        <Link
          href={skip.href}
          className="inline-flex min-h-11 items-center font-semibold underline decoration-brand-500 decoration-2 underline-offset-4"
        >
          {skip.label}
        </Link>
      )}
    </form>
  );
}
