/**
 * Contact form — shared contract between the server action and the client UI.
 *
 * The server action (contact-action.ts) is the security gate (R12): it
 * validates every field, checks a honeypot, and rate-limits per IP. It returns
 * error *codes* — never localized strings — so the server stays locale-agnostic
 * and the client maps codes → copy via the dictionary.
 */

/** Canonical topic values — the server allow-list and the four choices of the form. */
export const TOPIC_VALUES = [
  "services",
  "simulation",
  "training",
  "other",
] as const;
export type TopicValue = (typeof TOPIC_VALUES)[number];

export type FieldName = "name" | "email" | "topic" | "message";

/** Error codes — resolved to copy by dict.contact.form.errors on the client. */
export type ErrorCode =
  | "required"
  | "emailInvalid"
  | "topicRequired"
  | "messageTooShort"
  | "messageTooLong"
  | "rateLimited"
  /** The sender has not agreed to the message shown on arrival (lib/consent.ts). */
  | "consent"
  /** The bot check did not pass: try again, or write by email. */
  | "botCheck"
  | "failed"
  /** The connection dropped before an answer came back. */
  | "offline"
  /** No mail provider on this host: the client offers email instead. */
  | "unavailable";

export type ContactState = {
  status: "idle" | "success" | "error";
  /** Per-field validation errors, as codes. */
  fieldErrors?: Partial<Record<FieldName, ErrorCode>>;
  /** Form-level error (rate limit / delivery failure), as a code. */
  formError?: ErrorCode;
  /** Submitted values, echoed back so the client can repopulate on error. */
  values?: Record<FieldName, string>;
};

export const initialContactState: ContactState = { status: "idle" };

/** Field bounds — enforced server-side; mirrored as UX hints client-side. */
export const LIMITS = {
  nameMax: 120,
  emailMax: 200,
  messageMin: 10,
  messageMax: 3000,
} as const;
