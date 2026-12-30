/**
 * ============================================================
 * CONSENT — what is allowed to run on a visitor's machine.
 * ============================================================
 *
 * Two questions, asked together when someone arrives (owner, 2026-12-30,
 * version 2; it replaces the bar that only asked about counting visits):
 *
 *   1. `info`: may we use what you send us? Without a yes the forms stay
 *      closed, and the server refuses them (`agreed`). Reading and learning
 *      stay open: agreeing is only free if refusing is possible.
 *   2. `analytics`: may we count visits anonymously? Its own box, not ticked,
 *      because a yes to one is not a yes to the other.
 *
 * The site still sets NO cookies.
 *
 * WHY A REAL GATE AND NOT A DECORATIVE BANNER
 * A banner that says "Accept" and loads the script either way is worse
 * than no banner: it is a claim that is false, on a site whose entire
 * argument is that its engineering is honest. So `Accept` and `Decline`
 * both do exactly what they say, and nothing in a non-essential category
 * runs before one of them is pressed.
 *
 * WHY OPT-IN, WHEN COOKIELESS ANALYTICS IS ARGUABLY EXEMPT
 * Cookieless audience measurement can qualify for an exemption from prior
 * consent, so counting visits before an answer would probably be lawful
 * today. It stops being lawful the day the first YouTube replay, payment
 * form or chat widget lands — and that day is January, not next year.
 * Opt-in is the one rule that does not need revisiting when the site
 * grows, and the cost is a fraction of the visit count, which is a price
 * worth paying once rather than a legal question worth reopening twice.
 *
 * WHAT IS *NOT* ASKED ABOUT, AND WHY
 * The record of this very choice (`4tun.consent`) is strictly necessary
 * for something the visitor asked for: not being asked the same question
 * on every page. Asking permission to remember that
 * permission was refused is the kind of theatre that makes people stop
 * reading banners.
 *
 * ADDING A CATEGORY LATER
 * Turn its `active` flag on here, give it a name and a description in the
 * dictionaries, and **bump CONSENT_VERSION**. Everyone who answered the
 * old question is asked the new one, because consent to count visits is
 * not consent to load a video player.
 */

/** Bump when the question changes. Old answers stop counting. */
export const CONSENT_VERSION = 2;

/** localStorage key. Namespaced (`4tun.`) so it cannot collide. */
export const CONSENT_STORAGE_KEY = "4tun.consent";

/** Fired on the window when the choice changes in this tab. */
export const CONSENT_EVENT = "4tun:consent";

/** Anchor for the preferences block on the privacy page. */
export const CONSENT_ANCHOR = "storage";

export type ConsentCategory = "info" | "analytics" | "embeds";

/** What the visitor allowed, category by category. */
export type ConsentState = Record<ConsentCategory, boolean>;

/** The stored answer: the state, the version it answered, and when. */
export type ConsentRecord = ConsentState & {
  v: number;
  /** ISO date. Kept so we can say "you chose this on …" and prove it. */
  at: string;
};

/**
 * The categories, in the order they are shown.
 *
 * `active` is what keeps this honest: a category nobody uses yet is not
 * offered, because a switch labelled "Embedded media" on a site with no
 * embedded media teaches the visitor that the controls are decorative.
 */
export const CONSENT_CATEGORIES: readonly {
  id: ConsentCategory;
  active: boolean;
}[] = [
  { id: "info", active: true },
  { id: "analytics", active: true },
  // The LS-DYNA library's YouTube player (youtube-nocookie) loads only on
  // an explicit press of play, behind a placeholder that says so. That click
  // is the request, so it is not gated here. Turn this on with the first
  // embed that loads without one (Bevy widget, payment form).
  { id: "embeds", active: false },
];

/** Nothing non-essential runs until it is asked for. */
export const CONSENT_DENIED: ConsentState = { info: false, analytics: false, embeds: false };

export function activeCategories(): ConsentCategory[] {
  return CONSENT_CATEGORIES.filter((c) => c.active).map((c) => c.id);
}

/** Is this a record we still recognise, answering the current question? */
export function isCurrentRecord(value: unknown): value is ConsentRecord {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Partial<ConsentRecord>;
  return (
    r.v === CONSENT_VERSION &&
    typeof r.at === "string" &&
    typeof r.info === "boolean" &&
    typeof r.analytics === "boolean" &&
    typeof r.embeds === "boolean"
  );
}

export function recordFrom(state: ConsentState): ConsentRecord {
  return { ...state, v: CONSENT_VERSION, at: new Date().toISOString() };
}

/** Sent with every form by someone who agreed: the version they agreed to. */
export const AGREED_FIELD = "agreed";

/** Server side: did the sender agree to the message as it reads today? */
export const agreed = (data: FormData): boolean => data.get(AGREED_FIELD) === String(CONSENT_VERSION);
