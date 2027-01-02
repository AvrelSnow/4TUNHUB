# 10 — The security gate

Run this before every merge to `main`, and again in full whenever a big step
lands (accounts, payments, uploads, an AI feature). A step is not done until
its gate passes. Findings stay out of this repo: it is public.

## Gate A: every release

1. Compare the installed `next` version with the
   [Next.js advisories](https://github.com/vercel/next.js/security/advisories)
   **by hand**. On 2026-12-22 `npm audit` and OSV reported 0 problems for a
   version with eight published advisories: a clean scanner proves nothing in
   the first days.
2. `npm audit`, `npm audit signatures`, and all checks green on the pull request.
3. No secret in the browser files: search `.next/static` for key names.
4. New form or endpoint: server-side validation, rate limit, size limit,
   generic errors. Test with a hand-made request, not only the page.
5. New heavy file: under `/3d` or `/videos`, the two paths with a download limit. Once pictures and 3D
   come from Cloudflare, run `node scripts/assets-site.mjs check https://files.4tunhub.com` after the merge.
6. New stored data or outside company: `/privacy` says so, EN and FR, with how
   long it is kept.
7. New image, model, font or text: we own it or have the licence in writing.
8. Preview check: `/.git/config` and `/.env` answer 404; security headers present.

## Gate B: accounts (Supabase)

1. Row Level Security on for **every** table, with a policy per action. Test:
   signed out, and signed in as user A asking for user B's rows.
2. The `service_role` / secret key exists only on the server.
3. Role and ownership come from the database, never from the form or the URL.
   Try to sign up as admin; try changing an id in the address.
4. Permission checked in the page or action itself, not only in `src/proxy.ts`.
5. Limits on sign-in, sign-up, reset and one-time codes; codes expire and work once.
6. Private files in private storage, short-lived signed links.
7. Consent, age rule, export and deletion working before the first sign-up.
8. Backups exist and one restore has been tried.

## Gate C: payments

1. Price and quantity come from the server. Send a changed price, 0 and -1.
2. Paid means the provider confirmed it to **our server**: amount, currency,
   reference and status all match. Reaching a "success" page proves nothing.
3. A repeated or forged notification changes nothing; one payment unlocks once.
4. Paid files are never in `public/`.
5. Live keys in production only, test keys on previews.
6. Seller identity, price, licence and refund terms shown before paying.
7. One real small payment and one refund done end to end.

## Gate D: an AI feature

1. A hard monthly spending cap, and a limit per person.
2. The key stays on the server; the model can reach nothing the visitor cannot.
3. Try to make it ignore its instructions, reveal them, or promise a refund.
4. Say that it is an AI, and what is sent to which company.

## Gate E: monthly, by hand

1. Two-step sign-in still on for GitHub, Netlify, the domain registrar, the
   inbox, Resend and the payment provider; recovery codes stored offline.
2. Domain: auto-renew and transfer lock on; no DNS record pointing at a service
   we no longer use.
3. Delete old previews: they keep running the old code.
4. Hosting credits left, and who used them.
