"use client";

import { dateOf, dayNumber } from "@/lib/xp-streak";

/** This week, Monday first, with the days on which something was finished. */
export function Week({ days, today, letters, label }: { days: readonly string[]; today: string; letters: string; label: string }) {
  const now = dayNumber(today);
  if (now === null) return null;
  // 1970-01-01 was a Thursday, three days after a Monday.
  const monday = now - ((now + 3) % 7);
  return (
    <div className="week" role="img" aria-label={label}>
      {Array.from(letters, (letter, i) => {
        const on = days.includes(dateOf(monday + i));
        return (
          <div key={i} className={[on && "is-on", monday + i === now && "is-today"].filter(Boolean).join(" ") || undefined}>
            <span>{letter}</span>
            <i>{on && <Tick />}</i>
          </div>
        );
      })}
    </div>
  );
}

export const Tick = () => (
  <svg viewBox="0 0 24 24" className="tick" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
