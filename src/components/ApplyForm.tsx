"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { InputField, SelectField, TextareaField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { SubmitButton, Thanks, useFormAnswer } from "@/components/ui/FormParts";
import { submitApplication } from "@/lib/apply-action";
import { DRAFT_FIELDS, clearDraft, readDraft, saveDraft, type Draft } from "@/lib/apply-draft";
import { ProofUpload } from "@/components/ProofUpload";
import {
  APPLY_LIMITS,
  PROOF_SLOTS,
  SW_VERSIONS,
  initialApplyState,
  proofField,
  type ApplyError,
  type ApplyState,
  type ProofSlot,
} from "@/lib/cohort";
import type { Locale } from "@/lib/i18n/config";
import { ANALYTICS_EVENTS, useTrackOnce } from "@/lib/track";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type CohortCopy = Dictionary["cohort"];

/** The connection dropped: the answers stay in the form, to send again. */
const lost = (data: FormData): ApplyState => ({
  status: "error",
  formError: "offline",
  values: Object.fromEntries(DRAFT_FIELDS.map((field) => [field, String(data.get(field) ?? "")])),
});

/**
 * Cohort 0 application. The server action is the gate; this is the
 * presentation. If the host has no mail provider yet, the server says so
 * ("unavailable") and the visitor gets a ready-written email instead, so an
 * application can never vanish silently. What is typed is also kept on the
 * device until it is sent (apply-draft.ts).
 */
export function ApplyForm({
  t,
  locale,
  privacyHref,
  screenshotsHref,
}: {
  t: CohortCopy;
  /** Sent with the application so the receipt goes out in the same language. */
  locale: Locale;
  privacyHref: string;
  /** What counts as a screenshot, shown with the four upload slots. */
  screenshotsHref: string;
}) {
  const [state, formAction, pending, form] = useFormAnswer(submitApplication, initialApplyState, lost);
  // Counted, never identified: the event carries no field of the form.
  useTrackOnce(state.status === "success", ANALYTICS_EVENTS.application);
  const f = t.form;
  const err = (code?: string) => (code ? f.errors[code] : undefined);
  const v = state.values ?? {};
  const consentId = useId();
  const [draft, setDraft] = useState<"none" | "kept" | "restored">("none");

  /** Write answers into the form: the fields are the browser's, not React's. */
  const fill = (values: Draft) => {
    for (const field of DRAFT_FIELDS) {
      const input = form.current?.elements.namedItem(field) as HTMLInputElement | null;
      if (input) input.value = values[field] ?? "";
    }
  };
  useEffect(() => {
    const saved = readDraft();
    if (!saved) return;
    fill(saved);
    // The server cannot know what this device kept.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraft("restored");
    // Once, when the form first appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (state.status === "success") clearDraft();
  }, [state.status]);

  if (state.status === "success") {
    return (
      <Thanks title={t.success.title} body={t.success.body}>
        {/* The reference is what ties any later email to this application:
            it is in the inbox subject and in the receipt. */}
        {state.reference && (
          <div className="mx-auto mt-8 max-w-md rounded-2xl bg-surface-2 p-6">
            <p className="text-2xs font-medium text-muted">{t.success.reference}</p>
            <p className="figure mt-1 text-2xl font-semibold tracking-tight text-foreground">{state.reference}</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              {state.receipt ? t.success.receipt : t.success.noReceipt}
            </p>
          </div>
        )}
      </Thanks>
    );
  }

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[Cohort 0] ${v.name ?? ""}`,
  )}&body=${encodeURIComponent(
    [
      `${f.name.label}: ${v.name ?? ""}`,
      `${f.email.label}: ${v.email ?? ""}`,
      `${f.whatsapp.label}: ${v.whatsapp ?? ""}`,
      `${f.sw.label}: ${v.sw ? f.sw.options[v.sw] ?? v.sw : ""}`,
      "",
      `${f.why.label}`,
      v.why ?? "",
      "",
      `${f.proof.legend}:`,
      ...PROOF_SLOTS.map((slot, i) => `${i + 1}. ${t.screenshots.shots[slot].title}`),
    ].join("\n"),
  )}`;

  const proofErrors = Object.fromEntries(
    PROOF_SLOTS.map((slot) => [slot, state.fieldErrors?.[proofField(slot)]]),
  ) as Partial<Record<ProofSlot, ApplyError>>;

  const canMail = state.formError !== "rateLimited" && state.formError !== "closed";
  const consentError = err(state.fieldErrors?.consent);

  return (
    <form
      ref={form}
      action={formAction}
      noValidate
      onInput={(e) => {
        saveDraft(new FormData(e.currentTarget));
        if (draft === "none") setDraft("kept");
      }}
      className="flex flex-col gap-6"
    >
      <p className="text-sm leading-6 text-muted">
        <span role="status">{draft === "restored" ? f.draft.restored : f.draft.kept}</span>{" "}
        {draft !== "none" && (
          <button
            type="button"
            onClick={() => {
              clearDraft();
              fill({});
              setDraft("none");
            }}
            className="py-1 font-medium text-accent underline decoration-brand-500 decoration-2 underline-offset-4"
          >
            {f.draft.erase}
          </button>
        )}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <InputField
          label={f.name.label}
          name="name"
          type="text"
          autoComplete="name"
          maxLength={APPLY_LIMITS.nameMax}
          placeholder={f.name.placeholder}
          defaultValue={v.name}
          error={err(state.fieldErrors?.name)}
          required
        />
        <InputField
          label={f.email.label}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={APPLY_LIMITS.emailMax}
          placeholder={f.email.placeholder}
          defaultValue={v.email}
          error={err(state.fieldErrors?.email)}
          required
        />
        <InputField
          label={f.whatsapp.label}
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          maxLength={APPLY_LIMITS.whatsappMax}
          placeholder={f.whatsapp.placeholder}
          hint={f.whatsapp.hint}
          defaultValue={v.whatsapp}
          error={err(state.fieldErrors?.whatsapp)}
          required
        />
      </div>

      <SelectField
        label={f.sw.label}
        name="sw"
        placeholder={f.sw.placeholder}
        defaultValue=""
        error={err(state.fieldErrors?.sw)}
        required
      >
        {SW_VERSIONS.map((value) => (
          <option key={value} value={value}>
            {f.sw.options[value]}
          </option>
        ))}
      </SelectField>

      <TextareaField
        label={f.why.label}
        name="why"
        rows={5}
        maxLength={APPLY_LIMITS.whyMax}
        placeholder={f.why.placeholder}
        hint={f.why.hint}
        defaultValue={v.why}
        error={err(state.fieldErrors?.why)}
        required
      />

      <ProofUpload
        copy={f.proof}
        shots={t.screenshots.shots}
        errors={proofErrors}
        errorText={err}
        guideHref={screenshotsHref}
        answer={state}
      />

      <input type="hidden" name="locale" value={locale} />

      <div className="flex flex-col gap-2">
        <label htmlFor={consentId} className="flex cursor-pointer items-start gap-3 text-sm text-foreground">
          <input
            id={consentId}
            type="checkbox"
            name="consent"
            value="yes"
            required
            aria-invalid={consentError ? true : undefined}
            aria-describedby={consentError ? `${consentId}-error` : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[var(--color-primary)]"
          />
          <span>
            {f.consent}{" "}
            <Link href={privacyHref} className="text-accent underline decoration-brand-500 decoration-2 underline-offset-4 transition-colors hover:decoration-foreground">
              {f.privacy}
            </Link>
          </span>
        </label>
        {consentError && (
          <p id={`${consentId}-error`} className="text-sm font-medium text-danger">
            {consentError}
          </p>
        )}
      </div>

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
            canMail ? "bg-surface-2 text-foreground" : "text-danger",
          )}
        >
          <p className="font-medium">{err(state.formError)}</p>
          {canMail && (
            <Button as="a" href={mailto} size="md" className="mt-4">
              {f.emailInstead}
            </Button>
          )}
        </div>
      )}

      <div>
        <SubmitButton pending={pending} label={f.submit} busy={f.submitting} className="w-full sm:w-auto" />
      </div>
    </form>
  );
}
