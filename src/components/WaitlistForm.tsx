"use client";

import Link from "next/link";
import { useEffect, useId } from "react";
import { InputField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { BotCheck } from "@/components/BotCheck";
import { SubmitButton, Thanks, useFormAnswer } from "@/components/ui/FormParts";
import { markJoined } from "@/components/joined-store";
import { submitWaitlist } from "@/lib/waitlist-action";
import { TRACK_VALUES, WAITLIST_LIMITS, initialWaitlistState, waitlistLost } from "@/lib/waitlist";
import { ANALYTICS_EVENTS, useTrackOnce } from "@/lib/track";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type WaitlistCopy = Dictionary["waitlist"];

/**
 * The waitlist form. The server action is the gate; this is presentation.
 *
 * The tracks are the heart of it: each one says what is coming and when,
 * so the same control that signs a person up also tells them what they
 * are signing up for. Ticking a box is the consent — we never email
 * anyone about a track they did not choose.
 */
export function WaitlistForm({
  t,
  privacyHref,
  defaultTrack,
}: {
  t: WaitlistCopy;
  privacyHref: string;
  /** Pre-ticked when the visitor arrived from that pillar's page. */
  defaultTrack?: string;
}) {
  const [state, formAction, pending, form] = useFormAnswer(submitWaitlist, initialWaitlistState, waitlistLost);
  // `form: "page"` separates this from the one-field blocks, so we can
  // see which of the two actually brings addresses in.
  useTrackOnce(state.status === "success", ANALYTICS_EVENTS.waitlist, { form: "page" });
  useEffect(() => {
    if (state.status === "success") markJoined();
  }, [state.status]);
  const f = t.form;
  const err = (code?: string) => (code ? f.errors[code] : undefined);
  const v = state.values ?? {};
  const groupId = useId();

  if (state.status === "success") {
    return <Thanks as="h2" title={t.success.title} body={t.success.body} />;
  }

  // Delivery can fail — no key on the host, a provider outage. When it
  // does, the address is handed back as a ready-written email rather than
  // lost.
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    "[Waitlist] Sign me up",
  )}&body=${encodeURIComponent(
    [`Email: ${v.email ?? ""}`, `Tracks: ${(v.tracks ?? []).join(", ")}`].join("\n"),
  )}`;

  const tracksError = err(state.fieldErrors?.tracks);
  // First render has no submitted values, so the pillar the visitor came
  // from decides. After an error, their own choices win.
  const ticked = (key: string) =>
    state.status === "idle" ? key === defaultTrack : (v.tracks ?? []).includes(key as never);

  return (
    <form ref={form} action={formAction} noValidate className="flex flex-col gap-8">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-lg font-semibold tracking-tight text-foreground">{f.tracksLabel}</legend>
        <div
          className="divide-y divide-border border-y border-border"
          data-invalid={tracksError ? "" : undefined}
          aria-describedby={tracksError ? `${groupId}-error` : undefined}
        >
          {TRACK_VALUES.map((key) => {
            const copy = f.tracks[key];
            return (
              <label key={key} className="flex cursor-pointer flex-wrap items-center gap-x-4 py-4">
                <input
                  type="checkbox"
                  name="tracks"
                  value={key}
                  defaultChecked={ticked(key)}
                  className="h-5.5 w-5.5 shrink-0 cursor-pointer accent-[var(--color-foreground)]"
                />
                <span className="min-w-0 flex-1 basis-3/5">
                  <span className="block font-semibold text-foreground">{copy.title}</span>
                  <span className="block text-sm text-muted">{copy.desc}</span>
                </span>
                <span className="text-sm text-muted max-sm:ml-9.5 max-sm:basis-full">{copy.when}</span>
              </label>
            );
          })}
        </div>
        {tracksError && (
          <p id={`${groupId}-error`} className="text-sm font-medium text-danger">
            {tracksError}
          </p>
        )}
      </fieldset>

      <InputField
        label={f.email.label}
        name="email"
        type="email"
        autoComplete="email"
        maxLength={WAITLIST_LIMITS.emailMax}
        placeholder={f.email.placeholder}
        defaultValue={v.email}
        error={err(state.fieldErrors?.email)}
        required
      />

      {/* Honeypot — off-screen, ignored by real users, filled by naive bots. */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.formError && (
        <div
          role="alert"
          className={cn(
            "rounded-2xl p-5 text-sm",
            state.formError === "rateLimited" ? "text-danger" : "bg-surface-2 text-foreground",
          )}
        >
          <p className="font-medium">{err(state.formError)}</p>
          {state.formError !== "rateLimited" && (
            <Button as="a" href={mailto} size="md" className="mt-4">
              {f.emailInstead}
            </Button>
          )}
        </div>
      )}

      {/* A block, not a flex column: a stretched flex child would widen the
          pill to the whole form. */}
      <div>
        <BotCheck action="waitlist" answer={state} />
        <SubmitButton pending={pending} label={f.submit} busy={f.submitting} className="w-full sm:w-auto" />
        <p className="mt-5 max-w-lg text-2xs leading-5 text-muted">
          {f.promise}{" "}
          <Link href={privacyHref} className="text-accent underline decoration-brand-500 decoration-2 underline-offset-4 transition-colors hover:decoration-foreground">
            {f.privacy}
          </Link>
        </p>
      </div>
    </form>
  );
}
