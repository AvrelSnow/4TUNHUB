"use client";

import { useMemo, useRef } from "react";
import { useViewer } from "./useViewer";

type Words = Record<"light" | "dark" | "help" | "loading" | "failed" | "open" | "close" | "stop" | "turn" | "zoomIn" | "zoomOut" | "reset" | "inside" | "outside" | "gearsStop" | "gearsRun", string>;

/** How a machine opens, stands and works: see `mount` in viewer.js. */
export type Setup = { explode: Record<string, unknown>; motion?: Record<string, unknown>; view?: Record<string, unknown>; lit?: boolean };

const round =
  "inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-white/30 bg-ink-900/80 text-sm font-semibold text-white transition-colors hover:bg-white/10 group-data-[lit]:border-ink-900/30 group-data-[lit]:bg-white/80 group-data-[lit]:text-ink-900";
const pill = `${round} px-5`;

/**
 * The machine on a turntable: it turns by itself, follows a finger, and opens
 * into its parts. The 3D engine loads on this page only, after the page shows.
 */
export function Turntable({
  title,
  glb,
  wood,
  setup,
  names,
  words,
  note,
  children,
}: {
  title: string;
  glb: string;
  wood?: string;
  setup: Setup;
  names: Record<string, string>;
  words: Words;
  note?: string;
  children?: React.ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const options = useMemo(() => ({ glb, wood, explode: setup.explode, motion: setup.motion, view: setup.view, light: setup.lit, names, words }), [glb, wood, setup, names, words]);
  const state = useViewer(root, options);

  return (
    <section
      ref={root}
      aria-label={title}
      data-lit={setup.lit ? "" : undefined}
      className="group relative -mt-[4.25rem] h-[100svh] min-h-[34rem] overflow-hidden bg-ink-900 text-white data-[lit]:bg-white data-[lit]:text-ink-900"
    >
      <div className="pointer-events-none absolute inset-x-5 top-24 max-w-md sm:left-10 sm:top-28">
        <h1 className="text-display-sm">{title}</h1>
        <p role="status" className="mt-3 text-white/75 group-data-[lit]:text-ink-900/75">
          {state === "ready" ? words.help : words[state]}
        </p>
        {note && <p className="mt-2 text-sm text-white/75 group-data-[lit]:text-ink-900/75">{note}</p>}
      </div>

      <div className="absolute inset-x-5 bottom-6 flex flex-wrap items-center gap-2.5 sm:inset-x-10 sm:bottom-10">
        <button type="button" data-open="" disabled={state !== "ready"} className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-50">
          {words.open}
        </button>
        <button type="button" data-turn="" disabled={state !== "ready"} className={pill}>{words.stop}</button>
        {setup.motion && (
          <>
            <button type="button" data-inside="" disabled={state !== "ready"} className={pill}>{words.inside}</button>
            <button type="button" data-work="" disabled className={`${pill} disabled:opacity-50`}>{words.gearsStop}</button>
          </>
        )}
        <button type="button" data-light="" disabled={state !== "ready"} className={pill}>{setup.lit ? words.dark : words.light}</button>
        {children}
        <div className="flex gap-2.5 sm:ml-auto">
          <button type="button" data-zin="" aria-label={words.zoomIn} className={round}>+</button>
          <button type="button" data-zout="" aria-label={words.zoomOut} className={round}>−</button>
          <button type="button" data-home="" className={pill}>{words.reset}</button>
        </div>
      </div>
      <div data-tip="" hidden className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-lg bg-white px-2.5 py-1 text-sm text-ink-900" />
    </section>
  );
}
