/**
 * The bot check on the forms: Cloudflare Turnstile.
 *
 * Configure on the host, then **redeploy** (the site key is written into the
 * pages when they are built):
 *
 *   NEXT_PUBLIC_TURNSTILE_SITE_KEY  public, sent to the browser.
 *   TURNSTILE_SECRET_KEY            secret, server only.
 *
 * With either one missing the check is off: no script, no Cloudflare origin
 * in the Content-Security-Policy, and the forms work as they did before.
 *
 * No import belongs in this file: `next.config.ts` and the browser read it.
 */
export const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
export const BOT_CHECK_ORIGIN = "https://challenges.cloudflare.com";
/** The hidden field Turnstile adds to the form it is rendered in. */
export const TOKEN_FIELD = "cf-turnstile-response";

const TOKEN_MAX = 2048;
const VERIFY_TIMEOUT_MS = 4000;

export type FormAction = "contact" | "waitlist";

/** Server only: true when both keys are set. */
export const botCheckOn = (): boolean => Boolean(SITE_KEY && process.env.TURNSTILE_SECRET_KEY);

/**
 * Server only: asks Cloudflare whether this token is real, unused and made
 * for this form. False for every other answer, an outage included. The
 * visitor's address is not sent: Cloudflare does not require it.
 */
export async function verifyToken(token: unknown, action: FormAction): Promise<boolean> {
  if (typeof token !== "string" || !token || token.length > TOKEN_MAX) return false;
  try {
    const res = await fetch(`${BOT_CHECK_ORIGIN}/turnstile/v0/siteverify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: process.env.TURNSTILE_SECRET_KEY, response: token }),
      cache: "no-store",
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
    });
    const answer = (await res.json()) as { success?: boolean; action?: string; "error-codes"?: string[] };
    if (answer.success !== true) {
      // Cloudflare's own codes only: a wrong secret must be visible in the log.
      console.warn(`[bot-check] refused: ${(answer["error-codes"] ?? []).join(", ") || res.status}`);
      return false;
    }
    // Cloudflare's test keys answer without an action.
    return !answer.action || answer.action === action;
  } catch (err) {
    console.error(`[bot-check] Cloudflare did not answer (${err instanceof Error ? err.name : "unknown"})`);
    return false;
  }
}
