# Next session: start here

_Last updated 2026-12-25. State of the project: `docs/PROJECT-STATE.md`. Plan and decisions: `/blueprint`._

## Section redesign, 2026-12-24 (on the preview branch, NOT live)

Order set by the owner: Projects, home page, catalog, then About and the rest, Academy last.
Branch: `claude/pedal-power-walkthrough-video-ad06df` (PR #23). `main` is untouched.

Done, English and French:

- **Machine page** on five projects: charger, reducer, beans machine, shredder, wheelbarrow.
  The race car and the train brakes keep their page. Missing renders have fixed places, held by
  older pictures and workshop photos; `scripts/machine-pictures/import.mjs` brings the final ones in.
- **Catalog**: two large cards for the packs with a price, one wide card for the wheelbarrow,
  then the ebooks to come. Payment is still closed.
- **Home page**: same layout; photographs lead to their projects; "Our ebooks, coming soon"
  after the catalog band.
- **Top bar**: the round 4 mark at every width; the full logo stays in the footer.
- Rules: `docs/visual-experience.md`, "The machine page" and "The catalog and the ebooks".

- **Community page**: the WhatsApp group first, with a QR code on computers.
- **Cart page** at `/cart`, in place of the side panel, with an empty state. Payment still closed.
- **Cart counter** in red. Rules for the three: `docs/visual-experience.md`,
  "The community page and the cart".
- **About, founder and CAMRAIL pages**: machines first, the record folded, each case beside its
  photo. Rules: "The About pages" in the same document.

- **Project list**: one lead, then pairs, no filter. Rules: "The project list" in the same document.

- **Services, Research, Contact, waitlist, Privacy, Terms, page not found and error page**: rules in
  the same document. The forms now keep the typed text when the send limit is reached.
- Resources, Blog, Careers and Products stay hidden (owner, 2026-12-25). The SOLIDWORKS offer for
  students in Resources moves to the Academy when that section is redesigned.

Next, in the owner's order: the Academy, last.

The open questions for the owner are in his private notes, not here.

## Where things stand

- **Live:** PR #19, merged 2026-12-22 with the owner's yes (`main` = 15502f5): catalog,
  beans machine page, adult-bicycle charger in 3D, rebuilt home page, reducer mentoring
  page, forms bot check. Cohort 0 and Cohort 1 are gone. Payment is closed.
  The contact form was tested on the live site and delivers; the waitlist form was not.
- The next merge costs 15 Netlify credits. Read the balance first; merge only on the owner's word.

## Done 2026-12-22 (live, except the last block)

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
  NOT on `main`: PR #19 was merged before these commits; they need a new PR:
  - The charger's project page tells two machines apart: the 2023 one (built; photo
    `pedal-workshop-2023`, captions "2023 machine") and the adult version (3D model, not built;
    pictures `charger-white-*`). Never give a result of one to the other.
  - The catalog page has four new pictures and the exact content of the pack.
  - Client JS is 243.6 KB of 246: the Resources page no longer loads `next/image`.
  - The two dark charger pictures are not used: the page has no dark place now.
  - Open: the four blurred drawing previews on the project page are the older ones.
- Owner, 2026-12-22: all the GrabCAD designers agreed; no guard drawings; no lawyer review of
  terms; no terms note on the catalog pages. SOLIDWORKS licence is commercial.

## Waiting for the owner

1. An opinion on the project pages.
2. The charger year: the site says 2023 (festival 2023), one comparison picture says 2024. Kept at 2023.

Project facts confirmed by the owner on 2026-12-16 and corrected in EN and FR:

- wheelbarrow: reconditioned **petrol** scooter engine, never an e-scooter;
- wheelbarrow: built without CAD; the owner made the 3D models and drawings after the build;
- charger: 981 N is a 100 kg rider, 1079.1 N adds a 10 kg bicycle, 800 N is where FEA showed stress concentrations.

## Built, not released (2026-12-16)

Branch `claude/nostalgic-wozniak-d9373e`:

- Home page: the pedal charger turns in the Services tile, the Academy tile
  shows the real path and opens it, the beam and the founder block are gone.
- `/projects/pedal-power-charger/3d`: 3D model, opens into its parts, AR.
- Cart in the top bar, nothing can be paid for yet.
- The von Mises picture is removed from the whole site.
- `/catalog`: the beans machine pack, the charger and the wheelbarrow as
  "Coming soon", and one ebooks card. In the menu between Projects and Community.
- `/catalog/beans-unwrapping-machine`: 3D model made from the owner's CAD,
  animation, pictures, pack contents, figures, add to cart.
- The large pack section on the home page is now a small catalog section.
- `/store` redirects to `/catalog`.
- The cohorts are gone: pages, application form, banners, seat and refund terms.
  `/academy/cohort-0` redirects to `/academy`. The last version with them is `19d7064`.
- The bar shows the round mark on phones and from 1024 to 1279 px, where the
  full logo no longer fits beside the cart and the Catalog link.

Add a product: one entry in `src/lib/catalog.ts` and `src/lib/packs.ts`, its
words in both dictionaries, its files in `public/3d/<slug>/`, then
`node scripts/make-thumbnails.mjs`. `tests/catalog.test.mjs` says what is missing.

Before release:

- The JS budget passes. The owner accepted the 3D viewer on 2026-12-16: it has
  its own limit (170 KB) because it loads only when a visitor opens a 3D view.
  Everything else keeps 246 KB and is almost full: trim before adding code.
- AR is untested on a phone; Safari is untested.

## The owner decides, before anything is sold

1. The price. The page says "Price coming soon" until `price` is set in `src/lib/packs.ts`.
2. What the pack really holds; the page says "will hold".
3. The rights on the maker parts inside the CAD (fan, motor, bearing).
4. Licence, refund terms, payment link.

## Rules

- Never push to `main` without the owner's yes.
- A project keeps its drawings private: add blurred files to `lockedPlans`
  in `src/lib/projects.ts`, and never put a readable sheet in `gallery`.
- Never write account status, secrets or client files into this repo: it is public.
- Never tested: Safari, Firefox, a screen reader, a real phone.
