# Accounts plan (Supabase)

**Status: approved by the owner on 30 December 2026, all seven decisions. Step 1 is done
(`src/lib/account/join.ts`, 14 tests). No Supabase project created, nothing visible on the site.** Limits, prices and law checked that day on the pages listed at the end.

## 1. The idea

An account does one job: **your progress follows you to another phone or computer.** Later, the same
account will open the files you bought.

- Every lesson, challenge and page stays free and open without an account.
- Progress is still saved on the device first. If Supabase is down, lessons work as today.
- We keep an email address and the progress. Nothing else.

What learners have today: progress on one device, and a backup file they can download and load
elsewhere. The account replaces that manual step. The file stays, for people who want no account.

## 2. Decisions (approved)

| # | Question | Decision | Why |
|---|---|---|---|
| 1 | How do people sign in? | A 6-digit code sent by email. No password | Nothing to forget, nothing to steal. Google can come later: without a paid custom domain its screen shows a `supabase.co` address |
| 2 | Who can open an account? | **18 and over at first** | The law makes a minor's consent valid only with a parent's consent (article 9). Under-18s keep everything, without an account |
| 3 | Where does the sign-in live? | On our server, in one protected cookie | Page scripts cannot read it, and no Supabase code is added to our pages |
| 4 | Where is the data? | Europe (Paris or Frankfurt) | The choice cannot be changed later without moving to a new project |
| 5 | Free or Pro? | Free to build and for a small first group. **Pro ($25/month) before any paid file depends on it** | Free stops after a week without activity and has no automatic backups |
| 6 | How long do we keep an account? | Until deleted by its owner, or 24 months without use, with an email 30 days before | The law says no longer than needed (article 13). It gives no number: 24 months is my proposal |
| 7 | When do we open it? | Build and test now. Open when steps 2 to 7 are done | Nobody's real progress is used for a test |

## 3. What the learner sees

1. **An invitation, never a wall.** On the progress board and at the end of a lesson: "Keep your
   progress on all your devices. Free, optional."
2. **Sign-in page.** Email, a box "I am 18 or over", a box "I agree that 4TUNHub keeps my email and
   my progress" (both empty at first), a link to the privacy page. The two boxes only for a new account.
3. **The code.** 6 digits, good for 10 minutes, works once. The answer is the same whether the email
   is known or not, so nobody can test who has an account.
4. **First time on a device that already has progress:** "This device has 5 finished lessons. Are
   they yours?" *Add them to my account* or *No, they are someone else's*. We never guess: phones are
   shared.
5. **Account page.** Email, last save, download my data, sign out, sign out everywhere, delete my account.
6. **Sign out** asks: *Remove my progress from this device* or *Leave it here*. Removal waits until
   the last save has reached the account.

All of it in English and French, with a keyboard, and on a small phone.

## 4. What is saved, and how two devices are joined

| Saved on the device today | Goes to the account? |
|---|---|
| Path: lessons, checks, days, XP (`4tun.path`) | Yes |
| Practice: challenges, answers, stamps (`4tun.practice`) | Yes |
| Machine school: lessons, notebook, questions to review, first name, avatar (`4tun.school`) | Yes. The first name stays optional |
| Cart, cookie choice, sound, small display choices | No, they stay on the device |

**The rule: joining never removes anything.**

- Lessons, checks, stamps and days: both lists together. XP: each award once, with its earliest date.
- Machine school: the furthest lesson.
- What can also go back (a notebook sentence, a question to review, the lesson in progress, first name,
  avatar): **whoever changed it last.** Changed from "the nearest date", which would have brought back a
  question already learnt. The device now writes the time of each of these changes.
- An exercise in progress: the one on the device in your hands. With the same numbers on both, the one
  with more answers.
- **"Start over" needs its own mark.** Without it, the old progress would come back from the account.
  Each restart gets a number, and the highest number wins on every device. The path (with its practice)
  and the machine school have a button each, so a number each.
- **A device that meets an account for the first time** takes the account's restart numbers, so its own work
  is never taken for an old copy (`adopt`).

**When it saves:** at the end of a lesson or challenge, and when the site opens. Never at each click.
Sending the same thing twice changes nothing. Without network, it tries again later.

**Limit to accept:** progress comes from the learner's device, so a clever person can invent XP. It is
only their own board. No certificate, ranking or price may ever depend on it.

## 5. How it is built

```
Page (static, as today) ── end of lesson ──> our server (/api/account/...) ──> Supabase
        │                                          │
   device storage                     protected cookie, checks, limits
```

- Public pages stay static. `src/proxy.ts` and the main layout read no session.
- The browser talks only to our site. The security header (CSP) does not open to Supabase.
- Our server passes the learner's own identity to the database, so the database rules apply too.
- The secret key is used on the server only, for three jobs: passing the visitor's address for the
  limits, deleting an account, and exports.
- One small module holds all Supabase code, so we can change provider.
- Risk: Supabase gives only limited support for a cookie that scripts cannot read, because its usual
  tools run in the page. Ours will not, so it should fit. Step 3 proves it before we build on it.
- The joining rules are plain functions with tests, next to `path-record.ts` and `school/record.ts`.

**Two tables, no more:**

| Table | Holds |
|---|---|
| `consents` | Account, date, version of the privacy text accepted, "18 or over" confirmed |
| `progress` | Account, the three records, restart number, version number, date. One row per person |

The email stays in Supabase's own sign-in table. The version number stops two devices from
overwriting each other. A record has a maximum size, 200 KB. Measured on invented records: about 35 KB
for a learner who finished everything, 66 KB in an extreme case (every note full, 365 days). The free
500 MB therefore holds thousands of learners, not tens of thousands of very active ones.

Purchases get their own table later, written only by our server. It is not part of this plan.

## 6. Security (gate B)

| Gate B asks | What we do | How we prove it |
|---|---|---|
| Rules on every table | Read, add, change, delete: own row only | Test signed out, and as person A asking for person B |
| Secret key on the server | Never in a page | Search the built files for it |
| Identity from the session | No account number accepted from a form or address | Change the number, expect a refusal |
| Checks in the action itself | Each account action checks alone | Call each one without signing in |
| Limits | Bot check. Per person: one code a minute, 5 wrong tries, then a new code. Per address: higher, because a class or a phone network shares one | Test both: an attack, and 40 people on one address |
| Private files | None in this step | Not applicable |
| Consent, age, export, deletion | Working before the first account | Test each one, then look in the database |
| Backups | Weekly copy, encrypted, outside this public repository | Restore one into an empty project |

Also: the cookie is locked to our site and hidden from scripts, requests from another site are
refused, no email or progress goes into the logs, and there is a one-page procedure for a data leak.

## 7. The law (Cameroon, Law 2024/017)

I read the official text. This is not legal advice.

| Article | What it asks | In this plan |
|---|---|---|
| 9 | Clear consent before. Under 18: also the parents' or legal representative's | The message on arrival, the consent box; 18 and over |
| 13 | Keep no longer than needed | Decision 6 |
| 21 | Tell people who, why, what, how long, their rights, transfers abroad | The message, and the privacy text |
| 22 | After a leak, tell the authority and the person without delay | Leak procedure |
| 29, 30 | A register, and a contract with each provider | One-page register; Supabase's data contract |
| 38, 39, 43 | Delete, show, and give a free copy | Account page |

**Owner's decision, 30 December 2026: the site asks before anything else.** A message on arrival says
what we do with a visitor's information. Someone who agrees can use everything. Someone who does not
can read and learn, but the forms stay closed, and the accounts will too. Built the same day:
`src/components/Agreement.tsx`, `src/lib/consent.ts`. The server also refuses a form sent without a yes.

When accounts open, the message must name them, so `CONSENT_VERSION` goes up and everyone is asked again.

## 8. Texts to change (English and French)

- "No account" in the lessons, the board and the challenges becomes "Free, no account needed".
- Privacy page: a new part "If you open an account"; Supabase added to the companies and to "Outside
  Cameroon"; how long we keep it; the under-18 part.
- "No cookies" becomes "No cookies, unless you sign in: then one, to keep you signed in".
- The storage table: "never sent anywhere" stays true without an account. With one, say what is sent.
- `docs/academy-route.md`, `docs/learner-test.md` and `/blueprint`: record the change of decision.

These texts go live with the accounts, not before.

## 9. Cost

| Item | Start | Later |
|---|---|---|
| Supabase | $0 | $25/month before paid files |
| Emails (Resend) | $0: 100 a day, 3,000 a month, shared with our forms | $20/month when sign-ins reach the daily limit |
| Netlify | 15 credits for the release | Very small per save, to measure |

**The first limit we will meet is the email.** The site stops itself at 60 emails a day for all its
forms. A class of 40 opening accounts together would use most of a day. Staying signed in keeps the
number low.

## 10. Steps

Each step ends with something to see. None goes live alone.

| Step | Work | Done when |
|---|---|---|
| 1 (done) | Joining rules and the restart number, on invented records | Tests pass: nothing lost, sending twice changes nothing, damaged records refused |
| 2 | Tables and rules, as files, on a **test** project | Person A cannot read, change or delete B's row; signed out reads nothing |
| 3 | Sign-in by code, sign out, limits | One real email received by the owner; limits tested |
| 4 | Saving, shared phone, no network, two devices | Two browsers end with the same progress; Supabase switched off, lessons still work |
| 5 | Account page: download, delete | After deletion, no row is left in the database |
| 6 | Texts and privacy page, English and French | Read and approved by the owner |
| 7 | Gates A and B, load test on the owner's computer when quiet, one backup restored | Gate results shown to the owner |
| 8 | A release and a group of 10 to 20 adults | The owner says yes; one merge, 15 credits |

**Tools.** The database rules can be tested here with PGlite, a small Postgres that runs without
Docker. Step 2 checks first that it applies our rules correctly. The full load test and Supabase's own backup command
need Docker, which is not on this computer: I will ask before installing anything.

## 11. What only the owner can do

1. Before step 2: create the Supabase account with two-step sign-in, and a test project. I will say which buttons.
2. Put the keys in Netlify. Never in a chat, never in this repository.
3. Before step 8: create the real project and accept Supabase's data contract.

## 12. Not in this plan

Payments, machine packs, paid courses, Google sign-in, accounts for under-18s, teacher or class
accounts, rankings, certificates, news by email.

## Sources

- Supabase: [prices](https://supabase.com/pricing), [limits](https://supabase.com/docs/guides/auth/rate-limits),
  [visitor address](https://supabase.com/docs/guides/auth/rate-limits/ip-forwarding),
  [email codes](https://supabase.com/docs/guides/auth/auth-email-passwordless),
  [protected cookies](https://supabase.com/docs/guides/auth/sessions),
  [Google sign-in](https://supabase.com/docs/guides/auth/social-sign-in/auth-google),
  [regions](https://supabase.com/docs/guides/platform/regions),
  [pausing](https://supabase.com/docs/guides/platform/free-project-pausing),
  [backups](https://supabase.com/docs/guides/platform/backups),
  [data contract](https://supabase.com/legal/customer-resources/data-processing-addendum)
- [Resend prices](https://resend.com/pricing)
- [PGlite](https://github.com/electric-sql/pglite)
- [Law 2024/017, certified copy](https://blog.africadataprotection.org/wp-content/uploads/2025/07/Loi_Cameroun_024-017.pdf),
  read through automatic text recognition of the scan
- In this repository: `docs/scaling-and-security-plan.md` section 3, `docs/security/10-security-gate.md`
