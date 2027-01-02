"use client";

import { useSyncExternalStore } from "react";
import { Link } from "@/components/ui/Link";
import { Chevron } from "@/components/ui/ArrowLink";
import { Media } from "@/components/ui/Media";
import { cn } from "@/lib/cn";
import { ArLink } from "./ArLink";
import { TurnFilm } from "./TurnFilm";

export type ShownMachine = {
  slug: string;
  name: string;
  src: string;
  /** The colour the picture fades into, so no edge shows. */
  ground: string;
  dark: boolean;
  /** Show the whole machine instead of filling the frame. */
  whole?: boolean;
  href: string;
  /** The machine turning, when there is a film of it; `src` is its first picture. */
  film?: string;
  note?: string;
  /** Only for a machine that has its 3D model. */
  model?: { href: string; ar?: { glb: string; usdz: string } };
};

/**
 * Which machine is up. Chosen once per visit to the home page: leaving the
 * page clears it, and the next visit takes the machine after the last one.
 */
const KEY = "4tun.machine";
let current: number | null = null;

function pick(): number {
  if (current !== null) return current;
  let last = -1;
  try {
    last = Number(sessionStorage.getItem(KEY) ?? -1);
  } catch {
    // Private window: start again from the first machine.
  }
  current = Number.isInteger(last) ? last + 1 : 0;
  try {
    sessionStorage.setItem(KEY, String(current));
  } catch {
    // Nothing to remember it in.
  }
  return current;
}
const first = () => 0;
const leave = () => () => {
  current = null;
};

export function MachineShow({
  machines,
  words,
}: {
  machines: ShownMachine[];
  words: { open3d: string; ar: string; learnMore: string; play: string; pause: string };
}) {
  const turn = useSyncExternalStore(leave, machines.length > 1 ? pick : first, first);
  const m = machines[turn % machines.length];
  const line = m.dark ? "border-white/60 text-white hover:bg-white/10" : "border-foreground/40 text-foreground hover:bg-foreground/5";

  return (
    <div className={cn("flex h-full flex-col", m.dark ? "text-white" : "text-foreground")} style={{ background: m.ground }}>
      {m.film ? (
        <TurnFilm key={m.slug} src={m.film} poster={m.src} alt={m.name} play={words.play} pause={words.pause} className="relative aspect-[4/3] flex-1 overflow-hidden" />
      ) : (
        <Media
          key={m.slug}
          src={m.src}
          alt={m.name}
          position="50% 60%"
          className="aspect-[4/3] flex-1 bg-transparent"
          imgClassName={m.whole ? "object-contain" : undefined}
        />
      )}
      <div className="px-8 pb-8 pt-4 sm:px-10">
        <p className="text-headline">{m.name}</p>
        {m.note && <p className={cn("mt-1 text-sm", m.dark ? "text-white/75" : "text-muted")}>{m.note}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-3">
          {m.model && (
            <>
              {/* A full page load: the 3D page has its own security rules. */}
              <a href={m.model.href} className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover">
                {words.open3d}
              </a>
              {m.model.ar && <ArLink glb={m.model.ar.glb} usdz={m.model.ar.usdz} title={m.name} fallback={`${m.model.href}#room`} className={cn("inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors", line)}>
                {words.ar}
              </ArLink>}
            </>
          )}
          <Link href={m.href} className="group inline-flex min-h-11 items-center gap-1 px-1 font-semibold underline decoration-brand-500 decoration-2 underline-offset-4">
            {words.learnMore}
            <Chevron />
          </Link>
        </div>
      </div>
    </div>
  );
}
