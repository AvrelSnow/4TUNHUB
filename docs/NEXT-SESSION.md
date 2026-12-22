# Next session: start here

_Last updated 2026-12-22. State of the project: `docs/PROJECT-STATE.md`. Plan and decisions: `/blueprint`._

## Where things stand

- **Live:** PR #19, released 2026-12-22 (`main` = `15502f5`). It carries:
  - `/catalog`, with pages for the beans machine pack and the pedal charger pack
    (99 999 FCFA each, shown alone); payment is not open;
  - the charger 3D model of the adult-bicycle version, and a cart;
  - the home page rebuild, the reducer told as mentoring, and the cohorts removed;
  - Next 16.5.3, a download limit on `/3d`, and a forms bot check (Cloudflare Turnstile).
- The next merge costs 15 Netlify credits. Read the balance first; merge only on the owner's word.

## On branch `claude/site-tasks-list-1ccfa3`, not released

- `/privacy` (EN, FR) now lists `4tun.machine`.
- CI: actions pinned to a commit, and the Gitleaks download checked against its SHA-256.
- Client JS limit raised from 246 to 252 KB (owner, 2026-12-22). The build measures 249.1 KB.

## Still open

- Payment: provider, payment link, scam warning, private delivery of pack files,
  seller contact and sale conditions shown before paying, gate C in
  `docs/security/10-security-gate.md`.
- Charger: AR files, remaining renders, and the project page still describes the 2023 machine.
- Beans: final renders (the ones on the page are stand-ins).

## Waiting for the owner

1. An opinion on the project pages.
2. The charger year: the site says 2023 (festival 2023), one comparison picture says 2024. Kept at 2023.

Project facts confirmed by the owner on 2026-12-16 and corrected in EN and FR:

- wheelbarrow: reconditioned **petrol** scooter engine, never an e-scooter;
- wheelbarrow: built without CAD; the owner made the 3D models and drawings after the build;
- charger: 981 N is a 100 kg rider, 1079.1 N adds a 10 kg bicycle, 800 N is where FEA showed stress concentrations.

## Rules

- Never push to `main` without the owner's yes.
- A project keeps its drawings private: add blurred files to `lockedPlans`
  in `src/lib/projects.ts`, and never put a readable sheet in `gallery`.
- Never write account status, secrets or client files into this repo: it is public.
- Never tested: Safari, Firefox, a screen reader, a real phone.
