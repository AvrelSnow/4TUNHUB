"use client";

import { useEffect, useRef, useState } from "react";
import { Length } from "@/components/ui/Length";
import { Media } from "@/components/ui/Media";
import { VideoPlayer } from "@/components/VideoPlayer";
import { cn } from "@/lib/cn";
import type { Talk } from "@/lib/talks";

/**
 * A session we hosted, shown the way it deserves: a picture of it, who gave
 * it and when, and a pop-up that plays its recording right
 * here, with what it covers and its chapters. No trip to YouTube.
 *
 * The poster is our own file. The video costs nothing until it is wanted:
 * the dialog's contents are mounted only when it opens, and the player
 * inside loads from YouTube's no-cookie domain (VideoPlayer). A session
 * without a recording renders nothing.
 */

export type SessionLabels = {
  with: string;
  watch: string;
  eventPage: string;
  onYoutube: string;
  close: string;
  learnTitle: string;
  length: string;
};

type PlayerLabels = {
  play: string;
  playerNote: string;
  chaptersTitle: string;
  chaptersHint: string;
};

export function SessionCard({
  talk,
  labels,
  playerLabels,
  row = false,
}: {
  talk: Talk;
  labels: SessionLabels;
  playerLabels: PlayerLabels;
  /** A small picture beside its title, for a list. */
  row?: boolean;
}) {
  const rec = talk.recording;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // The page behind must not scroll while the pop-up is open.
  useEffect(() => {
    if (!open) return;
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = before;
    };
  }, [open]);

  if (!rec) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          dialogRef.current?.showModal();
        }}
        aria-label={`${labels.watch}: ${talk.title}`}
        className={
          row
            ? "group grid w-full grid-cols-[7.4rem_minmax(0,1fr)] items-center gap-4 py-3.5 text-left sm:grid-cols-[8.6rem_minmax(0,1fr)]"
            : "group block w-full text-left"
        }
      >
        <span className="relative block">
          <Media src={rec.poster} alt="" className={row ? "aspect-video rounded-lg" : "aspect-video rounded-2xl"} />
          {!row && (
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-18 w-18 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 ease-out group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8" fill="currentColor">
                  <path d="M8 5.5v13a.75.75 0 0 0 1.14.64l10.5-6.5a.75.75 0 0 0 0-1.28l-10.5-6.5A.75.75 0 0 0 8 5.5Z" />
                </svg>
              </span>
            </span>
          )}
          <Length small={row}>{rec.length}</Length>
        </span>
        <span className={row ? "block" : "mt-5 block"}>
          <span
            className={cn(
              "block text-foreground decoration-brand-500 decoration-2 underline-offset-4 group-hover:underline",
              row ? "leading-snug font-semibold" : "text-headline",
            )}
          >
            {talk.title}
          </span>
          <span className={cn("mt-1 block text-muted", row && "text-sm")}>
            {talk.speaker && `${labels.with} ${talk.speaker}`}
            {talk.speaker && talk.date && ". "}
            {talk.date}
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the dimmed backdrop is a click on the dialog itself.
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-label={talk.title}
        className="m-auto max-h-[92vh] w-[min(56rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-3xl bg-background p-5 text-foreground backdrop:bg-foreground/60 sm:p-8"
      >
        {open && (
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-2xs font-semibold tracking-wide text-accent">
                  {talk.org}
                  {talk.date ? ` · ${talk.date}` : ""} · {rec.length}
                </p>
                <h2 className="mt-2 text-2xl leading-tight font-bold tracking-tight">{talk.title}</h2>
                {talk.speaker && (
                  <p className="mt-2 text-sm text-muted">
                    {labels.with} {talk.speaker}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label={labels.close}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-lg text-foreground hover:bg-border"
              >
                ×
              </button>
            </div>

            <div className="mt-6">
              <VideoPlayer
                videoId={rec.videoId}
                title={talk.title}
                chapters={rec.chapters}
                autoStart
                t={playerLabels}
              />
            </div>

            <div className="mt-8">
              <h2 className="text-headline text-foreground">{labels.learnTitle}</h2>
              <ul className="mt-4 grid gap-2 text-muted">
                {rec.learn.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span aria-hidden="true" className="text-accent">
                      ✓
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-5 text-sm">
              <a
                href={`https://www.youtube.com/watch?v=${rec.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {labels.onYoutube} ↗
              </a>
              <a
                href={talk.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {labels.eventPage} ↗
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
