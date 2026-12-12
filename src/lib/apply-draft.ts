/**
 * An application being typed, kept on this device so a dropped connection or
 * a closed tab costs nobody their answers. Only what was typed: never the
 * screenshots, never the consent box. It is removed once the application is
 * sent or the applicant erases it, and ignored and removed after DRAFT_DAYS,
 * because the device may be shared.
 *
 * Listed in the privacy note's storage table; keep the two in step.
 */
export const DRAFT_KEY = "4tun.apply";
export const DRAFT_DAYS = 14;
export const DRAFT_FIELDS = ["name", "email", "whatsapp", "sw", "why"] as const;
export type Draft = Partial<Record<(typeof DRAFT_FIELDS)[number], string>>;

/** A stored draft, or null when it is damaged, empty or too old. */
export function parseDraft(raw: string | null, now: number): Draft | null {
  if (!raw) return null;
  try {
    const { at, values } = JSON.parse(raw) ?? {};
    if (typeof at !== "number" || now - at > DRAFT_DAYS * 86_400_000) return null;
    const draft: Draft = {};
    for (const field of DRAFT_FIELDS) {
      const value = values?.[field];
      if (typeof value === "string" && value.trim()) draft[field] = value;
    }
    return Object.keys(draft).length ? draft : null;
  } catch {
    return null;
  }
}

export function readDraft(): Draft | null {
  try {
    const draft = parseDraft(localStorage.getItem(DRAFT_KEY), Date.now());
    if (!draft) clearDraft();
    return draft;
  } catch {
    return null;
  }
}

export function saveDraft(data: FormData) {
  const values = Object.fromEntries(DRAFT_FIELDS.map((field) => [field, data.get(field)]));
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ at: Date.now(), values }));
  } catch {
    // A private window or a full disk: the form works as it did before drafts.
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing was stored either.
  }
}
