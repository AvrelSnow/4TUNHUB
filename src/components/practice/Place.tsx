import { cn } from "@/lib/cn";
import { fmt } from "@/lib/fmt";
import type { Resume } from "@/lib/resume";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/** "Lesson 3 of 13. You stopped at part 3 of 8.", with a bar for the parts already done. */
export function Place({
  to,
  count,
  t,
  dark = false,
}: {
  to: Resume | null;
  /** How many lessons the path has. */
  count: number;
  t: Dictionary["board"];
  dark?: boolean;
}) {
  const part = to?.at && to.of ? { n: to.at, t: to.of } : null;
  const said = !to
    ? t.allReadBody
    : to.challenge
      ? t.challenge
      : to.lesson
        ? fmt(part ? t.lessonPart : t.lessonNext, { i: to.lesson, l: count, ...part })
        : part
          ? fmt(t.part, part)
          : "";
  return (
    <>
      {part && (
        <div aria-hidden="true" className={cn("mt-6 h-2.5 max-w-md overflow-hidden rounded-full", dark ? "bg-white/20" : "bg-ink-100")}>
          <div className="h-full rounded-full bg-brand-500" style={{ width: `${(100 * (part.n - 1)) / part.t}%` }} />
        </div>
      )}
      <p className={cn("mt-3", dark ? "text-white/75" : "text-lead text-muted")}>{said}</p>
    </>
  );
}
