"use client";

import { useActionState, useEffect, useRef, useSyncExternalStore } from "react";
import { addToken } from "@/components/BotCheck";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * What every form on the site shares: an answer that survives a dropped
 * connection, the button that says it is working, and the thank-you.
 */

const never = () => () => {};
const CALM = "(prefers-reduced-motion: reduce)";

type Answer = { status: "idle" | "success" | "error" };

/**
 * useActionState, plus the three things it leaves to the form:
 *
 * - A dropped connection makes the call reject, which would replace the page
 *   with the error screen and take the typed answers with it. `lost` turns
 *   that into an ordinary error instead.
 * - After an error the first field to fix is brought into view and focused,
 *   and each affected field shakes once (not under reduced motion).
 * - React resets the form when the action answers and a <select> falls back
 *   to its placeholder, so each choice is put back.
 *
 * Until the page is in the browser the form posts to the server action
 * itself, so it still works where the script never arrives.
 */
export function useFormAnswer<S extends Answer>(
  action: (prev: S, data: FormData) => Promise<S>,
  initial: Awaited<S>,
  lost: (data: FormData) => S,
) {
  const form = useRef<HTMLFormElement>(null);
  const sent = useRef<FormData>(null);
  const live = useSyncExternalStore(never, () => true, () => false);
  const [posted, post] = useActionState<S, FormData>(action, initial);
  const [answered, send, pending] = useActionState<S, FormData>(async (prev, data) => {
    sent.current = data;
    try {
      await addToken(form.current, data);
      return await action(prev, data);
    } catch {
      return lost(data);
    }
  }, initial);
  const state = answered.status === "idle" ? posted : answered;

  useEffect(() => {
    if (state.status !== "error" || !form.current) return;
    for (const select of form.current.querySelectorAll("select")) {
      const choice = sent.current?.get(select.name);
      if (typeof choice === "string") select.value = choice;
    }
    const wrong = [...form.current.querySelectorAll<HTMLElement>('[aria-invalid="true"], [data-invalid]')];
    if (!wrong.length) return;
    const first = wrong[0].matches("[data-invalid]") ? wrong[0].querySelector("input") : wrong[0];
    first?.focus({ preventScroll: true });
    first?.scrollIntoView({ block: "center" });
    if (matchMedia(CALM).matches) return;
    for (const field of wrong) {
      (field.closest("[data-shake]") ?? field).animate?.(
        { translate: ["0", "-5px", "5px", "-3px", "3px", "0"] },
        { duration: 320, easing: "ease-out" },
      );
    }
  }, [state]);

  return [state, live ? send : post, pending, form] as const;
}

/**
 * Both labels share one grid cell, so the button is as wide as the longer
 * one and never changes size when the words swap.
 */
export function SubmitButton({
  pending,
  label,
  busy,
  size = "lg",
  className,
}: {
  pending: boolean;
  label: string;
  busy: string;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <Button type="submit" size={size} disabled={pending} className={className}>
      <span className="label-swap" data-busy={pending || undefined}>
        <span aria-hidden={pending}>{label}</span>
        <span aria-hidden={!pending}>{busy}</span>
      </span>
    </Button>
  );
}

/** The check that draws itself once something is done. */
export function Tick({ small = false }: { small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-success text-white",
        small ? "h-6 w-6" : "mx-auto h-14 w-14",
      )}
    >
      <svg
        viewBox="0 0 20 20"
        className={small ? "h-3.5 w-3.5" : "h-6 w-6"}
        fill="none"
        stroke="currentColor"
        strokeWidth={small ? 2.6 : 2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path className="tick" pathLength={1} d="M4.5 10.5 8 14l7.5-8" />
      </svg>
    </span>
  );
}

/**
 * The thank-you that replaces a sent form. It is far shorter than the form,
 * so on a phone it would land above the screen: it brings itself into view.
 */
export function Thanks({
  title,
  body,
  as: Heading = "h3",
  children,
}: {
  title: string;
  body: string;
  as?: "h2" | "h3";
  children?: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.scrollIntoView({ block: "center" }), []);
  return (
    <div ref={box} role="status" className="py-10 text-center">
      <Tick />
      <Heading className="mt-6 text-display-sm text-foreground">{title}</Heading>
      <p className="mx-auto mt-3 max-w-md text-muted">{body}</p>
      {children}
    </div>
  );
}
