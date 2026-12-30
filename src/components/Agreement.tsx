"use client";

import { Link } from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Button } from "./ui/Button";
import { answer, askAgain, useConsent } from "./consent-store";

export type AgreementStrings = {
  title: string;
  intro: string;
  points: string[];
  /** About the machine packs: information, kept apart from the question. */
  packs: string;
  terms: string;
  /** The visit count: its own question, never ticked for the visitor. */
  count: string;
  refuse: string;
  accept: string;
  decline: string;
  more: string;
};

const linkStyle =
  "text-accent underline decoration-brand-500 decoration-2 underline-offset-4 hover:decoration-foreground";

/**
 * What we do with a visitor's information, asked before anything else on the
 * site (owner, 2026-12-30). Agreeing opens the forms; not agreeing leaves the
 * site readable and the forms closed (FormClosed below, and `agreed` on the
 * server).
 *
 * - It waits for an answer: Escape does not close it, and there is no cross,
 *   because closing it would have to mean yes or no.
 * - Both answers are always in sight, even when the words need scrolling.
 * - Refusing is exactly as easy as agreeing: same size, same colour.
 * - It is not shown on the privacy page or the terms, so both can be read first.
 * - The page is already there behind it, for search engines and for anyone
 *   whose script never arrives. The server still refuses a form without a yes.
 */
export function Agreement({ strings, privacyHref, termsHref }: { strings: AgreementStrings; privacyHref: string; termsHref: string }) {
  const { answered, asking, gpc, ready } = useConsent();
  const path = usePathname();
  const reading = path === termsHref || path === privacyHref.split("#")[0];
  const open = ready && (asking || !answered) && !reading;
  const box = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const count = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const dialog = box.current;
    dialog?.showModal();
    // The words first: a screen reader starts here, not on a button.
    title.current?.focus();
    return () => dialog?.close();
  }, [open]);

  if (!open) return null;
  const say = (yes: boolean) => answer(yes, Boolean(count.current?.checked));

  return (
    <dialog
      ref={box}
      data-agreement
      aria-labelledby="agreement-title"
      onCancel={(e) => e.preventDefault()}
      // A browser may close it on a second Escape: it was not answered, so it stays.
      onClose={() => box.current?.isConnected && box.current.showModal()}
      className="mx-auto mb-3 mt-auto max-h-[calc(100dvh-1.5rem)] w-[min(36rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl bg-background text-foreground backdrop:bg-foreground/60 open:flex sm:my-auto"
    >
      {/* Only the words scroll: on a small phone both answers stay in sight. */}
      <div className="min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-8 sm:pb-6">
        <h2 ref={title} id="agreement-title" tabIndex={-1} className="text-headline outline-none">
          {strings.title}
        </h2>
        <p className="mt-2 text-muted">{strings.intro}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm marker:text-brand-500">
          {strings.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {!gpc && (
          <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 rounded-xl bg-surface px-4 py-2.5 text-sm">
            <input ref={count} type="checkbox" className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--color-foreground)]" />
            {strings.count}
          </label>
        )}
        <p className="mt-4 text-sm text-muted">
          {strings.refuse}{" "}
          <Link href={privacyHref} className={linkStyle}>
            {strings.more}
          </Link>
        </p>
        <p className="mt-4 border-t border-border pt-4 text-sm text-muted">
          {strings.packs}{" "}
          <Link href={termsHref} className={linkStyle}>
            {strings.terms}
          </Link>
        </p>
      </div>
      <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-border p-4 sm:px-8 sm:py-5">
        <Button variant="secondary" size="lg" onClick={() => say(true)}>
          {strings.accept}
        </Button>
        <Button variant="secondary" size="lg" onClick={() => say(false)}>
          {strings.decline}
        </Button>
      </div>
    </dialog>
  );
}

/** True once someone has refused: the forms give their place to FormClosed. */
export function useFormsClosed(): boolean {
  const { answered, state } = useConsent();
  return answered && !state.info;
}

export function FormClosed({ t, dark = false }: { t: { body: string; button: string }; dark?: boolean }) {
  return (
    <div data-form-closed className={dark ? "text-white" : "text-foreground"}>
      <p className="font-medium text-pretty">{t.body}</p>
      <Button variant="raised" className="mt-4" onClick={askAgain}>
        {t.button}
      </Button>
    </div>
  );
}
