# Scaling and security plan: ready for 10,000 users on free tools

_Written 2026-12-29. Prices and limits change: re-check the linked pages before relying on a figure.
The security checks themselves are in `docs/security/10-security-gate.md`._

## 1. The principle

Keep every public page static. A content delivery network (CDN) serves static files without running
code, so visitor numbers cost bandwidth, not server capacity. Only sign-in, saving progress, orders
and forms can "break" under load. Those are what we test.

## 2. Free limits that matter

| Service | Free limit | What it means for us |
|---|---|---|
| [Netlify](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work/) | 300 credits/month, hard stop: sites pause. 20 per GB, 2 per 10,000 requests, 15 per production deploy | Bandwidth is the first ceiling. Plan where heavy files live before traffic grows |
| [Cloudflare Workers](https://developers.cloudflare.com/workers/platform/limits/) | Static asset requests free; Worker code 100,000 requests/day, 10 ms CPU | First choice for pictures and 3D. Not for video: see section 7 |
| [Supabase](https://supabase.com/pricing) | 50,000 monthly users, 500 MB database, 5 GB egress, pauses after 1 idle week, no backups | User count is fine. We must make our own backups and keep answers small |
| [Supabase Auth](https://supabase.com/docs/guides/auth/rate-limits) | Built-in email: 2 per hour. Per IP address: 30 sign-ups per 5 minutes by default | Own email sender required. Many phone users share one IP address: test it |
| [Resend](https://resend.com/pricing) | 100 emails/day, 3,000/month | Offer Google sign-in; keep email for reset and receipts |

When a free limit is really reached, the first things worth paying for are Supabase Pro
($25/month: no pause, daily backups) and more hosting credits.

## 3. Coding rules for everything we add

1. No session or cookie reading in the root layout or `src/proxy.ts` for public pages: it turns
   static pages into server-rendered ones. Account parts get their own routes.
2. Progress is saved on the device first, then synced in batches (end of a lesson, not each click).
   A repeated sync must change nothing. Carry over `4tun.path` and `4tun.practice`.
3. If the database is down, pages and lessons still work.
4. Every table: Row Level Security, an index on the user id, a test that user B cannot read user A.
   Every list is paginated. Every schema change is a migration file.
5. Price, role and ownership come from the server. A payment has a unique transaction id, and its
   status is re-checked with the provider from our server.
6. Every write endpoint has validation, a size limit and a rate limit.
7. No card data on our host ([Netlify policy](https://www.netlify.com/legal/acceptable-use-policy/),
   item 13). Paid files are private, with short-lived signed links.
8. Each outside provider sits behind one small module, so it can be replaced.

## 4. Testing with no users

**Never load-test 4tunhub.com or a Netlify preview.** Netlify forbids benchmark tests without its
written permission (same policy, item 06), and a test spends the credits that keep the site online.

Test on the computer: `npm run build`, `npm start`, a local Supabase (`supabase start`, needs
Docker), and [k6](https://grafana.com/docs/k6/latest/testing-guides/test-types/), free and open
source. Use arrival-rate executors: real visitors keep arriving even when the site is slow
([Brady and Gunther](https://arxiv.org/abs/1607.05356)). Model real journeys, not one URL
([Vögele et al.](https://doi.org/10.1007/s10270-016-0566-5)).

**Assumed load (replace with analytics once there are users).** 10,000 accounts, 20 % active on a
busy day (2,000), 20 % of those in the peak hour (400), 5 minutes each. Little's law, L = λW:
(400 / 3600 s) × 300 s ≈ 33 people at once. A campaign spike of 1,000 arrivals in 10 minutes:
1.67 /s × 300 s = 500 at once. At one progress save per person per minute, 500 people make about
8 writes per second. **Test target: 50 writes per second**, about six times the spike.

| Test | Load | Passes when |
|---|---|---|
| Smoke | 5 users | Script runs, no errors |
| Average | 33 users, 15 min | p95 under 500 ms, errors under 1 % |
| Spike | 500 users arriving in 10 min | No lost writes, errors under 1 % |
| Stress | Ramp until it fails | We know the breaking point and what broke |
| Soak | 33 users, 2 h | Response time and memory stay flat |
| Failure drill | Database off; email quota spent | Lessons still work; the visitor gets a clear message |

The pass limits are our own choice. A local test finds slow queries, missing indexes and lost
writes. It does **not** measure the hosted capacity. Before launch, run one modest test against a
separate free Supabase project, within its published limits.

### First results, 2026-12-29

- **Checked in the build:** every page is prebuilt. `/waitlist` was the one exception; since this day the
  browser reads its `?track=`. Code still runs for the forms, and for the language redirect of
  addresses without `/en` or `/fr`.
- **Weighed in the build:** HTML, CSS and JavaScript come to about 210 to 245 KB a page, compressed,
  before pictures and fonts. The films weigh 4.3 to 7.9 MB each and the 3D models 0.8 to 3.4 MB. Heavy files first.
- **Load test: no valid result yet.** `scripts/load-test.mjs` (localhost only, about one minute, no
  install) was run while video renders filled the computer. It now refuses to start when the
  processor is over 40 % busy or less than 2 GB of memory is free. Run it on a quiet computer.
  It covers page reading only; k6 comes with the database.

## 5. Security at no cost

Already in the repository: Gitleaks, OSV-Scanner, Semgrep, Dependabot, security headers, a rate
limit and Turnstile on the forms.

To add, in this order (accounts of the chain: `docs/security/10-security-gate.md`, gate E):

1. [OWASP ASVS](https://owasp.org/projects/asvs) Level 1 as the checklist for accounts and payments.
   Broken access control is [first in the OWASP Top 10:2025](https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/).
2. Row Level Security tests run automatically (`supabase test db`).
3. Search the built browser files for keys on every release. A 2026 study of 10 million sites found
   many credentials that only show in compiled bundles ([Demir et al.](https://arxiv.org/abs/2603.12498)).
4. OWASP ZAP baseline scan against the local build.
5. Weekly database dump, stored **outside** this public repository; restore it once to prove it works.
6. A free uptime monitor and a weekly look at hosting credits.
7. Personal data: Cameroon's law 2024/017 has applied since 23 June 2026
   ([summary](https://www.dlapiperdataprotection.com/?c=CM&t=law)). It provides for prior
   authorisation of processing. Check the current procedure before the first account.

## 6. Order of work

1. Write the workload model and the data model (tables, what is saved, how often).
2. Decide where heavy files live, then move them.
3. Build accounts locally, with the rules of section 3 and tests from the first table.
4. Run section 4. Fix, run again.
5. Pass gates A and B, then release.
6. Payments the same way (gate C).
