"use client";

import { Link } from "@/components/ui/Link";
import { useEffect, useId } from "react";
import { FormClosed, useFormsClosed } from "@/components/Agreement";
import { BotCheck } from "@/components/BotCheck";
import { SubmitButton, Tick, useFormAnswer } from "@/components/ui/FormParts";
import { markJoined } from "@/components/joined-store";
import { submitWaitlist } from "@/lib/waitlist-action";
import { initialWaitlistState, waitlistLost, WAITLIST_LIMITS, type TrackValue } from "@/lib/waitlist";
import { ANALYTICS_EVENTS, useTrackOnce } from "@/lib/track";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/**
 * One field, one track, one promise — the waitlist where the reader
 * already is.
 *
 * It posts to the same server action as the full form on /waitlist, so
 * there is no second list and no second pipeline; the difference is that
 * the track isn't chosen from four checkboxes, it is fixed by the page
 * and *named in the copy above the field*. That is what keeps the
 * consent honest: nobody can end up subscribed to something the block
 * they typed into didn't say out loud.
 */
export function EmailCapture({
  t,
  track,
  privacyHref,
  moreHref,
  tone = "band",
  className,
}: {
  t: Dictionary["waitlist"];
  /** What this block subscribes the visitor to. The copy must say it. */
  track: TrackValue;
  privacyHref: string;
  /** /waitlist, for someone who wants the other tracks too. */
  moreHref?: string;
  /** `dark` is the KeepPosted card: field and button share one capsule. */
  tone?: "band" | "dark";
  className?: string;
}) {
  const [state, formAction, pending, form] = useFormAnswer(submitWaitlist, initialWaitlistState, waitlistLost);
  const done = state.status === "success";
  useTrackOnce(done, ANALYTICS_EVENTS.waitlist, { track, form: tone });
  // The thank-you shows, then every email block leaves (UntilJoined).
  useEffect(() => {
    if (done) markJoined();
  }, [done]);

  const closed = useFormsClosed();
  const f = t.inline;
  const id = useId();
  const dark = tone === "dark";
  const link = cn(
    "underline decoration-brand-500 decoration-2 underline-offset-4 transition-colors",
    dark ? "text-white hover:decoration-white" : "text-accent hover:decoration-foreground",
  );
  const fieldError = state.fieldErrors?.email ? t.form.errors[state.fieldErrors.email] : undefined;
  const formError = state.formError ? t.form.errors[state.formError] : undefined;
  const lost = state.formError && state.formError !== "rateLimited";

  if (done) {
    return (
      <p
        role="status"
        className={cn(
          "flex items-center gap-2.5 text-base font-medium",
          dark ? "text-white" : "text-foreground",
          className,
        )}
      >
        <Tick small />
        {f.done}
      </p>
    );
  }

  if (closed) {
    return (
      <div className={cn("w-full", className)}>
        <FormClosed t={t.form.closed} dark={dark} />
      </div>
    );
  }

  return (
    <form ref={form} action={formAction} noValidate className={cn("w-full", className)}>
      {/* The track is the consent. It is fixed here and stated in the copy
          this block renders under; it is never taken from the URL. */}
      <input type="hidden" name="tracks" value={track} />

      <label htmlFor={id} className={cn("mb-2 block text-sm font-medium", dark ? "text-white" : "text-foreground")}>
        {f.label}
      </label>
      <div className={cn(
          "flex flex-col gap-3 sm:flex-row",
          dark
            ? "sm:gap-1 sm:rounded-full sm:bg-white sm:p-1.5 sm:transition-shadow sm:focus-within:ring-4 sm:focus-within:ring-brand-500/60"
            : "sm:max-w-xl",
        )}>
        <input
          id={id}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={WAITLIST_LIMITS.emailMax}
          placeholder={f.placeholder}
          defaultValue={state.values?.email}
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={fieldError || formError ? `${id}-error` : undefined}
          className={cn(
            "h-12 w-full min-w-0 rounded-full border bg-surface-2 px-5 text-base sm:flex-1 text-foreground placeholder:text-muted",
            "transition-[border-color,box-shadow] duration-200 focus:outline-none",
            dark
              ? "border-transparent max-sm:focus:ring-4 max-sm:focus:ring-brand-500/60"
              : "border-field hover:border-muted focus:border-accent focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-danger",
          )}
        />
        <SubmitButton
          pending={pending}
          label={f.submit}
          busy={f.submitting}
          size="lg"
          className="shrink-0"
        />
      </div>

      {/* Honeypot — off-screen, ignored by real users, filled by naive bots. */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <BotCheck action="waitlist" answer={state} />

      {(fieldError || formError) && (
        <p id={`${id}-error`} role="alert" className={cn("mt-3 text-sm font-medium", dark ? "text-brand-300" : "text-danger")}>
          {fieldError ?? formError}{" "}
          {lost && (
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[Waitlist] Sign me up")}`}
              className={cn("font-medium", link)}
            >
              {t.form.emailInstead}
            </a>
          )}
        </p>
      )}

      <p className={cn("mt-4 text-2xs leading-5", dark ? "text-white/75" : "text-muted")}>
        {f.promise}{" "}
        <Link href={privacyHref} className={link}>
          {f.privacy}
        </Link>
        {moreHref && (
          <>
            {" · "}
            <Link href={moreHref} className={link}>
              {f.more}
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
