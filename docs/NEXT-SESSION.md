# Next session: start here

_Last updated 2026-12-16. State of the project: `docs/PROJECT-STATE.md`. Plan and decisions: `/blueprint`._

## Where things stand

- **Live:** `main` = `827b2a0` (PR #17, 2026-12-13).
- **Draft PR #18**, branch `claude/small-design-details`, not merged. It carries:
  - five small design details, and fewer repeated lines above headlines;
  - the new project pages, at `/projects/[slug]` (old addresses redirect);
  - drawings on request: blurred previews on the shredder and the wheelbarrow,
    the braking drawing removed;
  - "7 engineering projects" on the home and founder pages;
  - the blueprint and these two notes brought up to date.
- Merging costs 15 Netlify credits. Read the balance first; merge only on the owner's word.

## Waiting for the owner

1. An opinion on the project pages, then a yes to release PR #18.
2. Facts for the project texts. The site and the project's own pictures disagree:
   - wheelbarrow: e-scooter motor in the text, petrol engine in the 3D pictures;
   - wheelbarrow: the text says no CAD, the pictures show 3D models;
   - wheelbarrow: who made the drawings;
   - charger: 800 N in the text, 981 N and 1079.1 N in the pictures;
   - charger: 2023 or 2024.

## Next

1. Correct those texts, EN and FR.
2. Home page with fewer choices: show five or six proposals from real websites before building.
3. Paid Cohort 1: see "Open for payments" in `docs/PROJECT-STATE.md`.

## Rules

- Never push to `main` without the owner's yes.
- A project keeps its drawings private: add blurred files to `lockedPlans`
  in `src/lib/projects.ts`, and never put a readable sheet in `gallery`.
- Never write account status, secrets or client files into this repo: it is public.
- Never tested: Safari, Firefox, a screen reader, a real phone.
