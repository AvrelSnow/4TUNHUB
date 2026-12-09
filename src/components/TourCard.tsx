"use client";

import { useEffect, useRef, useState } from "react";
import { useConsent } from "./consent-store";
import { Button } from "./ui/Button";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { Locale } from "@/lib/i18n/config";

/**
 * The narrated tour, offered as a question in the page's language: a small
 * card that slides into a corner a few seconds after the home page opens and
 * asks whether the visitor wants a free walkthrough. It asks on every visit
 * to the home page until the visitor has said no MAX_NOS times.
 *
 * It asks and never plays by itself. The video (several megabytes, on what
 * may be a phone plan) is requested only when the card is pressed, and then
 * plays with its sound. It waits for the privacy bar to be answered, so the
 * two never sit on top of each other. Only the number of noes is remembered,
 * on this device, under TOUR_KEY (listed in the privacy note's storage
 * table; keep the two in step).
 */

const TOUR_KEY = "4tun.tour";
/**
 * The tour's YouTube IDs. Empty = the copy in public/videos, which costs
 * Netlify credits on every view; fill both in, then delete those two files
 * and the "about 6 MB" note in the dictionaries.
 */
const TOUR_YOUTUBE: Record<Locale, string> = { en: "", fr: "" };
const DELAY_MS = 3000;
const MAX_NOS = 5;

/** Where the count lives when storage refuses it (private windows). */
let inMemory = 0;

function readNos(): number {
  try {
    // Anything that is not a number (the older "seen" mark) counts as none.
    return Math.max(inMemory, Number(localStorage.getItem(TOUR_KEY)) || 0);
  } catch {
    return inMemory;
  }
}

function countNo() {
  inMemory = readNos() + 1;
  try {
    localStorage.setItem(TOUR_KEY, String(inMemory));
  } catch {
    // Kept for this visit only.
  }
}

export function TourCard({ locale, t }: { locale: Locale; t: Dictionary["tour"] }) {
  const { answered } = useConsent();
  const [due, setDue] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const poster = `/images/previews/tour-${locale}.webp`;

  useEffect(() => {
    const timer = window.setTimeout(() => setDue(readNos() < MAX_NOS), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // The page behind must not scroll while the pop-up is open.
  useEffect(() => {
    if (!open) return;
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = before;
    };
  }, [open]);

  return (
    <>
      {due && answered && (
        <aside
          aria-label={t.label}
          className="fixed inset-x-3 bottom-3 z-30 animate-fade-up rounded-2xl border border-border bg-surface-2 p-5 shadow-e2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96"
        >
          <p className="text-lg font-semibold tracking-tight text-foreground">{t.question}</p>
          <p className="mt-1.5 text-sm text-muted text-pretty">{t.body}</p>
          <p className="readout mt-2">{t.note}</p>
          {/* Saying no is as easy as saying yes: side by side, one press. */}
          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              onClick={() => {
                setDue(false);
                setOpen(true);
                dialogRef.current?.showModal();
              }}
            >
              {t.yes}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                countNo();
                setDue(false);
              }}
            >
              {t.no}
            </Button>
          </div>
        </aside>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the dimmed backdrop is a click on the dialog itself.
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-label={t.label}
        className="m-auto max-h-[92vh] w-[min(56rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-3xl bg-background p-4 text-foreground backdrop:bg-foreground/60 sm:p-6"
      >
        {open && (
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold tracking-tight">{t.label}</h2>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label={t.close}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-lg text-foreground hover:bg-border"
              >
                ×
              </button>
            </div>
            {/* The captions are drawn into the picture itself. */}
            {TOUR_YOUTUBE[locale] ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${TOUR_YOUTUBE[locale]}?autoplay=1&rel=0`}
                title={t.label}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="mt-4 aspect-video w-full rounded-2xl bg-foreground"
              />
            ) : (
              <video
                src={`/videos/tour-${locale}.mp4`}
                poster={poster}
                controls
                autoPlay
                playsInline
                className="mt-4 aspect-video w-full rounded-2xl bg-foreground"
              />
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
