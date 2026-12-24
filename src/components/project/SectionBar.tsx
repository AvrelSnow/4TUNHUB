"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Glides to a section. The link itself does the work (address, focus, Back
 * button); this only makes that one jump smooth. With reduced motion, the
 * global rule in globals.css wins and the jump is instant.
 */
function glide() {
  const root = document.documentElement;
  root.style.scrollBehavior = "smooth";
  setTimeout(() => root.style.removeProperty("scroll-behavior"), 100);
}

/**
 * The sections of a machine page, kept in reach under the site's bar (after
 * the section bar of Rivian's R1T). The amber entry is the way to the files.
 */
export function SectionBar({
  label,
  sections,
  action,
}: {
  label: string;
  sections: { id: string; name: string }[];
  action: { id: string; name: string };
}) {
  const [current, setCurrent] = useState("");
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The section that crosses a line just above the middle of the screen.
    const watcher = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          const { id } = entry.target;
          if (entry.isIntersecting) setCurrent(id);
          else setCurrent((now) => (now === id ? "" : now));
        }),
      { rootMargin: "-40% 0px -59%" },
    );
    sections.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) watcher.observe(section);
    });
    return () => watcher.disconnect();
  }, [sections]);

  // On a phone the row is longer than the screen: bring the current name in.
  useEffect(() => {
    const el = row.current;
    const link = el?.querySelector<HTMLElement>("[aria-current]");
    if (el && link) el.scrollTo({ left: link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [current]);

  const entry = "flex h-11 shrink-0 items-center rounded-full px-4 text-base transition-colors";

  return (
    <nav aria-label={label} className="pointer-events-none sticky top-19 z-10 flex justify-center px-3">
      <div ref={row} className="glass rail bg-background/95 pointer-events-auto relative flex max-w-full overflow-x-auto rounded-full border border-border p-1 shadow-e2">
        {sections.map(({ id, name }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={glide}
            aria-current={current === id ? "true" : undefined}
            className={cn(entry, current === id ? "font-semibold text-foreground" : "text-muted hover:text-foreground")}
          >
            {name}
          </a>
        ))}
        <a href={`#${action.id}`} onClick={glide} className={cn(entry, "bg-primary font-semibold text-primary-foreground hover:bg-primary-hover")}>
          {action.name}
        </a>
      </div>
    </nav>
  );
}

/** Goes down to the film and starts it. Without script it is a plain link. */
export function WatchFilm({ target, className, children }: { target: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={`#${target}`}
      className={className}
      onClick={() => {
        glide();
        // Refused by the browser: the film's own play button is right there.
        document.querySelector<HTMLVideoElement>(`#${target} video`)?.play().catch(() => {});
      }}
    >
      {children}
    </a>
  );
}
