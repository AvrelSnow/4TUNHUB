"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/cn";

type Item = { key: string; label: string; href: string; external: boolean };

/**
 * Résumé download menu: offers the three CV tracks. A mouse opens it on
 * hover; a tap, Enter or Space toggles it. Escape (focus returns to the
 * button), a press outside and focus leaving all close it; the trigger
 * reports its state via aria-expanded.
 *
 * It grows out of its button, quickly, and not at all from the keyboard.
 */
export function ResumeMenu({ label, items }: { label: string; items: Item[] }) {
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  /** Set by a mouse press: hover has already opened the menu. */
  const byMouse = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        setInstant(false);
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setOpen(false);
      }}
      onBlur={(e) => {
        // Only when focus moves elsewhere on the page, not when it is dropped.
        if (e.relatedTarget && !ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onPointerDown={(e) => {
          byMouse.current = e.pointerType === "mouse";
        }}
        onClick={(e) => {
          // `detail` counts pointer clicks; Enter and Space report 0.
          const keyboard = e.detail === 0;
          setInstant(keyboard);
          setOpen((v) => (!keyboard && byMouse.current ? true : !v));
        }}
        className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-surface px-7 text-base font-medium tracking-tight text-foreground transition-colors duration-200 hover:bg-border"
      >
        {label}
        <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M3 4.5 L6 7.5 L9 4.5" />
        </svg>
      </button>

      {open && (
        // The padding bridges the gap, so the pointer can cross it.
        <div className="absolute left-0 top-full z-10 w-64 pt-2">
          <div
            className={cn(
              "origin-top-left overflow-hidden rounded-2xl border border-border bg-surface-2 p-1.5 shadow-e2",
              !instant && "animate-grow",
            )}
          >
            {items.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                {...(item.external ? {} : { download: "" })}
                className="flex items-center justify-between gap-3 rounded-[calc(var(--radius-2xl)-7px)] px-3.5 py-3 text-sm text-foreground transition-colors hover:bg-surface"
              >
                <span className="font-medium">{item.label}</span>
                <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {item.external ? (
                    <path d="M6 3h7v7 M13 3 L6.5 9.5 M11 9v4H3V5h4" />
                  ) : (
                    <path d="M8 2v9 M4.5 7.5 L8 11l3.5-3.5 M3 13h10" />
                  )}
                </svg>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
