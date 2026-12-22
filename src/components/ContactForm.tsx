"use client";

import { useState } from "react";
import { InputField, SelectField, TextareaField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { BotCheck } from "@/components/BotCheck";
import { SubmitButton, Thanks, useFormAnswer } from "@/components/ui/FormParts";
import { submitContact } from "@/lib/contact-action";
import { initialContactState, TOPIC_VALUES, type ContactState } from "@/lib/contact";
import { ANALYTICS_EVENTS, useTrackOnce } from "@/lib/track";
import { CONTACT_EMAIL } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type ContactCopy = Dictionary["contact"];

export function ContactForm({ t }: { t: ContactCopy }) {
  // Remounting on reset clears useActionState back to idle.
  const [resetKey, setResetKey] = useState(0);
  return (
    <ContactFormFields
      key={resetKey}
      t={t}
      onReset={() => setResetKey((k) => k + 1)}
    />
  );
}

/** The connection dropped: the message stays in the form, to send again. */
const lost = (data: FormData): ContactState => ({
  status: "error",
  formError: "offline",
  values: Object.fromEntries(data) as ContactState["values"],
});

function ContactFormFields({ t, onReset }: { t: ContactCopy; onReset: () => void }) {
  const [state, formAction, pending, form] = useFormAnswer(submitContact, initialContactState, lost);
  useTrackOnce(state.status === "success", ANALYTICS_EVENTS.contact);
  const f = t.form;
  const err = (code?: string) => (code ? f.errors[code] : undefined);

  if (state.status === "success") {
    return (
      <Thanks title={t.success.title} body={t.success.body}>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 font-medium text-accent underline decoration-brand-500 decoration-2 underline-offset-4"
        >
          {t.success.again}
        </button>
      </Thanks>
    );
  }

  return (
    <form ref={form} action={formAction} noValidate className="flex flex-col gap-6">
      <h2 className="text-headline text-foreground">{f.heading}</h2>

      <div className="grid gap-6 sm:grid-cols-2">
        <InputField
          label={f.name.label}
          name="name"
          type="text"
          autoComplete="name"
          maxLength={120}
          placeholder={f.name.placeholder}
          defaultValue={state.values?.name}
          error={err(state.fieldErrors?.name)}
          required
        />
        <InputField
          label={f.email.label}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          placeholder={f.email.placeholder}
          defaultValue={state.values?.email}
          error={err(state.fieldErrors?.email)}
          required
        />
      </div>

      <SelectField
        label={f.topic.label}
        name="topic"
        placeholder={f.topic.placeholder}
        defaultValue={state.values?.topic ?? ""}
        error={err(state.fieldErrors?.topic)}
        required
      >
        {TOPIC_VALUES.map((value) => (
          <option key={value} value={value}>
            {f.topic.options[value]}
          </option>
        ))}
      </SelectField>

      <TextareaField
        label={f.message.label}
        name="message"
        rows={6}
        maxLength={3000}
        placeholder={f.message.placeholder}
        hint={f.message.hint}
        defaultValue={state.values?.message}
        error={err(state.fieldErrors?.message)}
        required
      />

      {/* Honeypot — off-screen, ignored by real users, filled by naive bots. */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.formError &&
        (state.formError !== "rateLimited" ? (
          // Delivery failed: hand the visitor a ready-written email so the
          // message can't be lost.
          <div role="alert" className="rounded-2xl bg-surface-2 p-5 text-sm text-foreground">
            <p className="font-medium">{err(state.formError)}</p>
            <Button
              as="a"
              size="md"
              className="mt-4"
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                `[4TUNHub] ${state.values?.topic ?? ""}: ${state.values?.name ?? ""}`,
              )}&body=${encodeURIComponent(state.values?.message ?? "")}`}
            >
              {f.emailInstead}
            </Button>
          </div>
        ) : (
          <p role="alert" className="text-sm font-medium text-danger">
            {err(state.formError)}
          </p>
        ))}

      <div>
        <BotCheck action="contact" answer={state} />
        <SubmitButton pending={pending} label={f.submit} busy={f.submitting} className="w-full sm:w-auto" />
      </div>
    </form>
  );
}
