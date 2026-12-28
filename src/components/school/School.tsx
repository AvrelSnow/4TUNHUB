"use client";

import { useEffect, useRef, useState } from "react";

export type SchoolLinks = { academy: string; basics: string; practice: string; language: string };

/**
 * Mounts the machine school (engine.js). `children` is what the server sent:
 * the first screen, readable before any script has run. It stays until the
 * school is ready to take its place.
 */
export function School({ lang, links, children }: { lang: string; links: SchoolLinks; children: React.ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    void Promise.all([import("./engine"), lang === "fr" ? import("@/lib/school/fr") : null]).then(([engine, fr]) => {
      if (gone || !host.current) return;
      stop = engine.mount(host.current, { fr, links });
      setReady(true);
    });
    return () => {
      gone = true;
      stop?.();
      setReady(false);
    };
    // The links are strings made from the language: they change only with it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <div id="school">
      {!ready && children}
      <div ref={host} className="host" hidden={!ready} />
    </div>
  );
}
