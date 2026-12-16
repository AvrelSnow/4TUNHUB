"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The machine on its turntable, as a short silent film: it costs a page far
 * less than the live 3D model. It plays only while on screen, waits for a
 * press under reduced motion or data saving, and can always be stopped.
 */
export function TurnFilm({ src, poster, alt, play, pause, className }: { src: string; poster: string; alt: string; play: string; pause: string; className?: string }) {
  const film = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = film.current;
    if (!el) return;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    stopped.current = Boolean(saving) || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.pause();
      else if (!stopped.current) el.play().catch(() => {});
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const el = film.current;
    if (!el) return;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className={className}>
      <video
        ref={film}
        src={src}
        poster={poster}
        aria-label={alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setOn(true)}
        onPause={() => setOn(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={on ? pause : play}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-ink-900/60 text-white transition-colors hover:bg-ink-700"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="currentColor">
          {on ? <path d="M6 4.5h2.5v11H6zM11.5 4.5H14v11h-2.5z" /> : <path d="M6.5 4.5v11l9-5.5z" />}
        </svg>
      </button>
    </div>
  );
}
