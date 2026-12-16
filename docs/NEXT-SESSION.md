# Next session: start here

_Last updated 2026-12-16. State of the project: `docs/PROJECT-STATE.md`. Plan and decisions: `/blueprint`._

## Where things stand

- **Live:** PR #18, released 2026-12-16 with the owner's yes. It carries:
  - five small design details, and fewer repeated lines above headlines;
  - the new project pages, at `/projects/[slug]` (old addresses redirect);
  - drawings on request: blurred previews on the shredder and the wheelbarrow,
    the braking drawing removed;
  - "7 engineering projects" on the home and founder pages;
  - project texts corrected, the blueprint and these two notes brought up to date;
  - `semver` updated for a new advisory (the required OSV scan was failing).
- The next merge costs 15 Netlify credits. Read the balance first; merge only on the owner's word.

## Waiting for the owner

1. An opinion on the project pages.
2. The charger year: the site says 2023 (festival 2023), one comparison picture says 2024. Kept at 2023.

Project facts confirmed by the owner on 2026-12-16 and corrected in EN and FR:

- wheelbarrow: reconditioned **petrol** scooter engine, never an e-scooter;
- wheelbarrow: built without CAD; the owner made the 3D models and drawings after the build;
- charger: 981 N is a 100 kg rider, 1079.1 N adds a 10 kg bicycle, 800 N is where FEA showed stress concentrations.

## Next

1. Home page with fewer choices: show five or six proposals from real websites before building.
2. Paid Cohort 1: see "Open for payments" in `docs/PROJECT-STATE.md`.

## Rules

- Never push to `main` without the owner's yes.
- A project keeps its drawings private: add blurred files to `lockedPlans`
  in `src/lib/projects.ts`, and never put a readable sheet in `gallery`.
- Never write account status, secrets or client files into this repo: it is public.
- Never tested: Safari, Firefox, a screen reader, a real phone.
