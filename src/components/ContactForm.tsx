"use client";

import { useState } from "react";
import { InputField, TextareaField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { FormClosed, useFormsClosed } from "@/components/Agreement";
import { BotCheck } from "@/components/BotCheck";
import { SubmitButton, Thanks, useFormAnswer } from "@/components/ui/FormParts";
import { submitContact } from "@/lib/contact-action";
import { initialContactState, TOPIC_VALUES, type ContactState } from "@/lib/contact";
import { ANALYTICS_EVENTS, useTrackOnce } from "@/lib/track";
import { CONTACT_EMAIL } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type ContactCopy = Dictionary["contact"];

/**
 * The visitor taps what they need, then writes (owner, 2026-12-25). The
 * choices are plain radio buttons, so they need no code of their own.
 * `aside`: the other ways to reach us, beside the form or under it on a phone.
 */
export function ContactForm({ t, aside }: { t: ContactCopy; aside: React.ReactNode }) {
  // Remounting on reset clears useActionState back to idle.
  const [resetKey, setResetKey] = useState(0);
  return <ContactFormFields key={resetKey} t={t} aside={aside} onReset={() => setResetKey((k) => k + 1)} />;
}

/** The connection dropped: the message stays in the form, to send again. */
const lost = (data: FormData): ContactState => ({
  status: "error",
  formError: "offline",
  values: Object.fromEntries(data) as ContactState["values"],
});

function ContactFormFields({ t, aside, onReset }: { t: ContactCopy; aside: React.ReactNode; onReset: () => void }) {
  const [state, formAction, pending, form] = useFormAnswer(submitContact, initialContactState, lost);
  useTrackOnce(state.status === "success", ANALYTICS_EVENTS.contact);
  const closed = useFormsClosed();
  const f = t.form;
  const err = (code?: string) => (code ? f.errors[code] : undefined);

  if (state.status === "success") {
    return (
      <div className="rounded-3xl bg-surface p-6 sm:p-10">
        <Thanks as="h2" title={t.success.title} body={t.success.body}>
          <button
            type="button"
            onClick={onReset}
            className="mt-6 font-medium text-accent underline decoration-brand-500 decoration-2 underline-offset-4"
          >
            {t.success.again}
          </button>
        </Thanks>
      </div>
    );
  }

  if (closed) {
    return (
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
        <div className="rounded-3xl bg-surface p-6 sm:p-10">
          <FormClosed t={f.closed} />
        </div>
        <div>{aside}</div>
      </div>
    );
  }

  return (
    <form ref={form} action={formAction} noValidate>
      <fieldset aria-labelledby="contact-title" className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
        {TOPIC_VALUES.map((value) => (
          <label
            key={value}
            className="cursor-pointer rounded-2xl bg-surface p-4 ring-1 ring-inset ring-border transition-[background-color,box-shadow] duration-200 hover:ring-field has-[:checked]:bg-background has-[:checked]:ring-3 has-[:checked]:ring-foreground has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-foreground sm:p-6"
          >
            <input
              type="radio"
              name="topic"
              value={value}
              defaultChecked={value === (state.values?.topic || TOPIC_VALUES[0])}
              className="sr-only"
            />
            <span className="block text-lg font-semibold leading-tight tracking-tight text-foreground">
              {f.topics[value].title}
            </span>
            <span className="mt-2 block text-sm text-muted">{f.topics[value].body}</span>
          </label>
        ))}
      </fieldset>

      <div className="mt-12 grid gap-x-16 gap-y-8 sm:mt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr]">
        <div>
          <h2 className="text-display-sm text-foreground">{t.write}</h2>
          <p className="mt-4 font-semibold text-foreground">{t.sla}</p>
        </div>
        <div className="flex flex-col gap-6 rounded-3xl bg-surface p-5 sm:p-10 lg:row-span-2">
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
        </div>
        <div>{aside}</div>
      </div>
    </form>
  );
}
