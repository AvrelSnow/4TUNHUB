"use client";

import { useMemo, useRef, useState } from "react";
import { TurnFilm } from "@/components/machine3d/TurnFilm";
import { useViewer } from "@/components/machine3d/useViewer";
import { cn } from "@/lib/cn";
import type { ProductModel } from "@/lib/catalog";

type Words = Record<"turn3d" | "help" | "loading" | "failed" | "open" | "close" | "stop" | "turn" | "zoomIn" | "zoomOut" | "playFilm" | "stopFilm" | "model" | "film" | "views", string>;
type Picture = { src: string; alt: string };

const small = (src: string) => src.replace(/\.webp$/, "-sm.webp");
const light = "inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-border bg-background text-sm font-semibold text-foreground transition-colors hover:bg-surface disabled:opacity-50";

/**
 * Everything there is to see of a product, in one place: the 3D model first,
 * then the film, then the pictures. The model is loaded only when someone asks
 * for it, so the page stays light on mobile data.
 */
export function ProductGallery({ title, model, film, pictures, names, words }: { title: string; model: ProductModel; film?: { src: string; poster: string }; pictures: Picture[]; names: Record<string, string>; words: Words }) {
  const [at, setAt] = useState(0);
  const [live, setLive] = useState(false);
  const views = [
    { src: model.poster, label: words.model, mark: "3D" },
    ...(film ? [{ src: film.poster, label: words.film, mark: "play" }] : []),
    ...pictures.map((p) => ({ src: p.src, label: p.alt, mark: "" })),
  ];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-background sm:aspect-[4/3]">
        {at === 0 && live && <Model title={title} model={model} names={names} words={words} />}
        {at === 0 && !live && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={model.poster} srcSet={`${small(model.poster)} 720w, ${model.poster} 1600w`} sizes="(min-width: 1024px) 58vw, 100vw" alt={title} fetchPriority="high" className="absolute inset-0 h-full w-full object-contain" />
            <button type="button" onClick={() => setLive(true)} className="absolute bottom-4 left-4 inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-secondary px-6 font-semibold text-secondary-foreground transition-[opacity,scale] hover:opacity-90 active:scale-[0.97]">
              <TurnMark />
              {words.turn3d}
            </button>
          </>
        )}
        {views[at].mark === "play" && film && <TurnFilm src={film.src} poster={film.poster} alt={words.film} play={words.playFilm} pause={words.stopFilm} className="absolute inset-0 [&>video]:object-contain" />}
        {views[at].mark === "" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={at} src={views[at].src} srcSet={`${small(views[at].src)} 720w, ${views[at].src} 1600w`} sizes="(min-width: 1024px) 58vw, 100vw" alt={views[at].label} className="absolute inset-0 h-full w-full object-contain" />
        )}
      </div>

      <div role="group" aria-label={words.views} className={cn("mt-3 grid gap-2 sm:gap-3", views.length > 5 ? "grid-cols-6" : "grid-cols-5")}>
        {views.map((v, i) => (
          <button
            key={v.label}
            type="button"
            aria-label={v.label}
            aria-pressed={at === i}
            onClick={() => setAt(i)}
            className={cn("relative aspect-square overflow-hidden rounded-xl border bg-background transition-colors sm:aspect-[4/3]", at === i ? "border-foreground" : "border-border hover:border-field")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={small(v.src)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
            {v.mark && (
              <span aria-hidden="true" className="absolute inset-0 m-auto flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-2xs font-bold text-secondary-foreground">
                {v.mark === "play" ? (
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M6.5 4.5v11l9-5.5z" /></svg>
                ) : (
                  v.mark
                )}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/** The live model. Its buttons are found by the viewer through `data-*`. */
function Model({ title, model, names, words }: { title: string; model: ProductModel; names: Record<string, string>; words: Words }) {
  const root = useRef<HTMLDivElement>(null);
  const options = useMemo(() => ({ glb: model.glb, wood: model.wood, view: model.view, explode: model.explode, motion: model.motion, light: true, wheel: false, names, words }), [model, names, words]);
  const state = useViewer(root, options);
  const ready = state === "ready";

  return (
    <div ref={root} role="group" aria-label={title} className="absolute inset-0">
      <p role="status" className="pointer-events-none absolute left-5 right-20 top-5 text-sm text-muted">
        {ready ? words.help : words[state]}
      </p>
      <div className="absolute right-4 top-4 flex flex-col gap-2">
        <button type="button" data-zin="" disabled={!ready} aria-label={words.zoomIn} className={light}>+</button>
        <button type="button" data-zout="" disabled={!ready} aria-label={words.zoomOut} className={light}>−</button>
      </div>
      <div className="absolute bottom-4 left-4 flex gap-2">
        <button type="button" data-open="" disabled={!ready} className="inline-flex h-11 items-center rounded-full bg-secondary px-6 text-sm font-semibold text-secondary-foreground transition-opacity hover:opacity-90 disabled:opacity-50">
          {words.open}
        </button>
        <button type="button" data-turn="" disabled={!ready} className={cn(light, "px-5")}>{words.stop}</button>
      </div>
      <div data-tip="" hidden className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-lg bg-secondary px-2.5 py-1 text-sm text-secondary-foreground" />
    </div>
  );
}

function TurnMark() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16.5 10c0 1.9-2.9 3.5-6.5 3.5S3.5 11.9 3.5 10 6.4 6.5 10 6.5c1.5 0 2.9.3 4 .7" />
      <path d="M14.5 4.2v3.2h-3.2" />
    </svg>
  );
}
