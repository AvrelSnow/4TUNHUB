# Next session: start here

_Last updated 2026-12-22. State of the project: `docs/PROJECT-STATE.md`. Plan and decisions: `/blueprint`._

## Where things stand

- **Live:** PR #19, merged 2026-12-22 with the owner's yes (`main` = 15502f5): catalog,
  beans machine page, adult-bicycle charger in 3D, rebuilt home page, reducer mentoring
  page, forms bot check. Cohort 0 and Cohort 1 are gone. Payment is closed.
  The contact form was tested on the live site and delivers; the waitlist form was not.
- The next merge costs 15 Netlify credits. Read the balance first; merge only on the owner's word.

## Done 2026-12-22

- Charger 3D: the adult-bicycle version (model `public/3d/pedal-power-charger/model.bin`,
  a gzipped GLB, 3.4 MB), with a Light / Dark button. A plain scroll moves the page;
  Ctrl + scroll or a pinch zooms. The project page links to it.
- Catalog: the charger has its own page, `/catalog/pedal-power-charger`.
- Both packs: 99 999 FCFA, shown alone. The struck-through 150 000 FCFA was removed: it was never charged.
- Still open:
  - AR is hidden for the charger: new AR files are needed.
  - Payment is not open. The pack files are not yet delivered by the site.
    Proposed, not chosen: a private Cloudflare R2 bucket and a personal link that
    expires (7 days at most). A Netlify function stops at 20 MB, Supabase Free at 50 MB.
- Done later the same day, text approved by the owner.
  Released after PR #19, in the next pull request:
  - The charger's project page tells two machines apart: the 2023 one (built; photo
    `pedal-workshop-2023`, captions "2023 machine") and the adult version (3D model, not built;
    pictures `charger-white-*`). Never give a result of one to the other.
  - The catalog page has four new pictures and the exact content of the pack.
  - The Resources page no longer loads `next/image`.
  - The two dark charger pictures are not used: the page has no dark place now.
  - Open: the four blurred drawing previews on the project page are the older ones.
- Owner, 2026-12-22: all the GrabCAD designers agreed; no guard drawings; no lawyer review of
  terms; no terms note on the catalog pages. SOLIDWORKS licence is commercial.
- Also released with it: `/privacy` (EN, FR) lists `4tun.machine`; CI actions pinned and the
  Gitleaks download checked; client JS limit 252 KB (owner, 2026-12-22); dependency updates
  (React 19.3.1 and others).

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
