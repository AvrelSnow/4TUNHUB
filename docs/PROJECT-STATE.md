# Project state — security and payment-readiness programme

_Last updated 2026-12-29._

_Account security status is deliberately not recorded in this public repo; it lives in the owner's private notes._

- **Identity:** 4TUNHub, https://4tunhub.com (apex canonical, www → apex).
- **Live:** PR #23, released 2026-12-28. What it carries: `docs/NEXT-SESSION.md`.
- **Stack:** Next 16.5.3, React 19.3.1, TypeScript, npm; Node 22 on Netlify.
- **Repo:** GitHub `AvrelSnow/4TUNHUB` (**public**: never write account status, keys or client files here).
- **Architecture:** SSR/SSG site with three Server Actions that email through Resend. No database, no accounts, no payments yet. Lesson progress stays on the visitor's device.
- **Plan and decisions:** `/blueprint` (`src/lib/blueprint.ts`).

## Releases since November
| Date | PR | What |
|---|---|---|
| 2026-11-27 | #10 | Academy route, library, terms of sale, payment groundwork, form hardening |
| 2026-12-09 | #13, #15 | Dependency patches; security audit fixes; tour on YouTube |
| 2026-12-12 | #16 | Academy path, English and French |
| 2026-12-13 | #17 | Design steps 1 to 4, the Library, 15-day refund rule |
| 2026-12-16 | #18 | New project pages, drawings on request |
| 2026-12-22 | #19 | Catalog, machine pages, new home page, forms bot check; Cohorts removed |
| 2026-12-28 | #23 | Every section redesigned, machine school, reducer in 3D, films, beans machine of 2026; PRs #11, #21 and #22 inside |

## Netlify credits
Free plan, 300 per cycle, 19th to 18th, no overage: the site pauses if they run out.
Last dashboard reading 2026-12-28: 247, just before the PR #23 merge (15), so about 232
until 2027-01-18. Read Usage & billing before every merge.

> The sections below are the security record of November 2026. They were
> corrected where the code shows a newer state, not re-checked one by one.

## Open incident
- **INC-001** — credential incident, **closed 2026-11-10**. Details stay off this public repo.
  Full record: local-only branch `local/inc-001-private` (never push it). **Highest priority.**

## Netlify settings, verified in the dashboard on 2026-11-10
- Project `4tunhub`, linked to `github.com/AvrelSnow/4TUNHUB`.
- Deploy log visibility: **private** (changed 2026-11-10).
- `RESEND_API_KEY`: secret; scoped to Builds, Functions, Runtime; value in **Production only** since 2026-11-10 (previews and branch deploys can no longer send mail).
- `MAIL_FROM`, `MAIL_TO`, `ANALYTICS_*`: all scopes, same value everywhere.
- Branch deploys: only `claude/project-audit-e95f91`. Deploy Previews: every PR against `main`.
- Untrusted (fork) deploy previews: **require approval** — good.
- Production deploys: **Git only** since 2026-11-11 (R-05). CLI/API/MCP can still make previews.
- Netlify secret scanning is on and caught the leak in early October (that build failed).

## Remediation
| ID | What | Status |
|---|---|---|
| R-01 | Next 16.2.10 → 16.4.6, sharp 0.35.5, audit fix | **deployed to production** 2026-11-11 |
| R-02 | Rate limiter keyed on Netlify client IP | **deployed**; preview check: forged headers ignored |
| P-2 / R-03 | Rate window shared in Netlify Blobs | **deployed**; burst test **passed** 2026-11-11 on Deploy Preview #2: 5 of 9 accepted, parallel race and forged IPs held |
| P-3 / R-04 | `nosniff` on `/_next/static/*` | **deployed** |
| P-4 | Non-production deploys held the production mail key | fixed: Deploy Preview #1 and branch deploy `claude/project-audit-e95f91` rebuilt, both return `unavailable` |
| P-5 | Leftover Vercel project builds every push, serves `4tunhub.vercel.app` | **fixed 2026-11-11**: project deleted (404), Vercel GitHub app limited to Portfolio-project. Owner: 2FA on Vercel and GitHub. |
| R-05 | Netlify production deploys restricted to Git | **done** 2026-11-11 (dashboard setting) |
| R-06 | JSON-LD escaped through one `JsonLd` component; Semgrep rule exclusion removed | **deployed** 2026-11-11 (`main` = `68fa9fe`); production JSON-LD verified |
| R-07 | minimatch override (dev-only advisory) + grouped monthly Dependabot | **live**; owner to turn on Dependabot alerts and security updates in GitHub settings |
| R-08 | Public-repo exposure sweep: account status and team slugs out of the docs | **merged** (docs only) |
| R-09 | Form review: receipt can't carry a phishing "name", single-line fields flattened, stricter email, safe waitlist CSV | **live** |

Details: `docs/security/07-remediation-log.md`.

## Open for payments
**Cohort 0 and Cohort 1 were taken off the platform on 2026-12-16 (owner).**
`/academy/cohort-0` redirects to `/academy`. The terms for
paid seats and their refunds are gone from `/terms` and `/privacy`. The first
sale would now be a machine pack, and it needs its own terms.

**Not ready to take money.** Gap review: `docs/security/09-payment-readiness.md`.
The refund rule there was written for seats, not for digital files.

1. Owner: Fapshi verification, its limits, a test payment and a refund, the pack's price.
2. Owner: the seller's identity, address and phone; a lawyer on refunds and on data sent abroad.
3. Then: sale and refund terms for digital files, the payment link and the scam warning, EN and FR.
4. Before any payment or account goes live: a security check of the whole site.
