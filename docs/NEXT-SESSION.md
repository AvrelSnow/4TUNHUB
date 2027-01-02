# Next session: start here

_Last updated 2026-12-30. State of the project: `docs/PROJECT-STATE.md`. Plan and decisions: `/blueprint`._

**Everything below is LIVE since 2026-12-28**: PR #23 merged on the owner's word (`main` = 8688650),
one deploy. Checked after it: 138 pages, 121 pictures and videos and 34 code files answer.
Start new work from `origin/main`, on a new branch.

**Next, in this order:** ten learners try the machine school; the owner looks at it on a real phone;
fix what they find in one batch; then the ebook page, when the owner decides its content.

## One branch for the next release (2026-12-30, NOT live)

`claude/academy-launch-checklist-818bbb` now holds everything that waits: scaling, pictures from
Cloudflare, Engineering Thinking on working parts, and the email card. Pull request 24 is inside it.
Keep this branch name until the merge: the picture server builds from it. One merge, only on the
owner's yes.

- Scaling: `docs/scaling-and-security-plan.md`, "First results". Next: `node scripts/load-test.mjs`
  on a quiet computer. `/waitlist` is prebuilt now.
- Pictures and 3D on Cloudflare: `files.4tunhub.com` is up and checked, and the switch is on in
  `netlify.toml`. After the merge, set Cloudflare's production branch to `main` before deleting this
  branch (`docs/cloudflare-files.md`, step 3). Every new picture or model path goes through `asset()` (`src/lib/assets.ts`);
  a test refuses one that does not.
- Links: always `Link` from `@/components/ui/Link`, never `next/link` (lint refuses it). After the
  release, tap through the live site on a phone and check that pages still open quickly.
- Engineering Thinking: the new course page, all thirteen lessons on a working part (EN, FR), and the
  email card on the main pages only. Rules: `docs/visual-experience.md`, "Engineering Thinking, the course".
  The old lesson player (`LessonPlayer.tsx`) is gone; `LessonRunner.tsx` shows the full lessons.
  Seen in the mockup, not built: "send to a friend", a bonus for coming back.
- **The message on arrival** (owner, 2026-12-30): what we do with a visitor's information, before anything
  else. No answer: the message stays. "I do not agree": reading and lessons stay open, every form is closed,
  and the server refuses it too. The visit count is its own box, never ticked for the visitor. The answer
  can be changed on the privacy page. Any change to what the message promises: raise `CONSENT_VERSION`
  (`src/lib/consent.ts`), and everyone is asked again. A test script must set `4tun.consent` first.
- **Accounts**: plan approved, `docs/accounts-plan.md`. Step 1 done: `src/lib/account/join.ts`. Next is step 2,
  which needs the owner's Supabase account and a test project.
- **Motorised wheelbarrow** (2027-01-02): project page, catalog page, pack line, 3D page and films (EN, FR)
  show the new version. It is **not built or tested**; the photo is the machine of 2024. Three open points
  (trolley hubs, engine rod, drive tyre) stay on both pages until they are solved. The engine is petrol and
  not modified. The credits for the music and for the 3D models of others stay under the film and in the pack note.
- Ten learners: messages and results table ready in `docs/learner-test.md`.
- The page code is at 266.2 KB of 268 (the course page no longer downloads the table of every lesson picture; keep that table out of `draw.tsx` and `Picture.tsx`).
- Keyboard only: all 13 lessons play to the end without a mouse, and a wrong choice keeps the place. The axe rules were run on 51 pages at two widths. Left: heading order and empty table corners in the full lessons, the lists of `/blueprint`.

## The Academy, 2026-12-28 (live)

- New Academy page, and the **machine school** at `/academy/learn`: 16 lessons, 8 proofs and a last
  challenge on the pedal-power charger, English and French. Rules: `docs/visual-experience.md`,
  "The Academy and the machine school".
- Code: `src/components/school/` (the player), `src/lib/school/` (lessons, French, saved record).
- Out of the Academy for now, by the owner's choice: books, free places, SOLIDWORKS student offer.
  An ebook page will open later, outside the Academy, when its content is decided.
- No learner has tried the lessons yet.
- To make lessons on another machine: the owner's `engineering-course-engine` skill, "machine school".

## The beans machine of 2026, and the resources, 2026-12-28 (live)

- Project page, catalog page, 3D page, films (EN, FR): the 2026 redesign. It is **not built or
  tested**: captions say "3D model", and the photo is the machine of 2023. The warning about the
  weld of the blades stays on the catalog page. The music credit stays under the film.
- The old model, film and pictures of the beans machine are gone from the site.
- "Our ebooks" is now "Our resources", ebooks included (owner, 2026-12-28): home page and catalog.
- Home page: the Academy tile shows the machine school and leads to `/academy/learn` (owner, 2026-12-28).
- Never in this repo: the pack, CAD files, readable drawings.

## One preview for everything, 2026-12-26 (live 2026-12-28)

Owner's request: all open previews merged into PR #23. It now carries the section redesign,
PR #22 (privacy entry, CI pinning, JS limit 252 KB), the dependency updates of PR #21 and
PR #11, the coaxial gear reducer pack in the catalog, and since 2026-12-28 the redesigned Academy
and the beans machine of 2026. PRs 11, 21 and 22 are inside it. Payment is closed and the site does not deliver pack files yet.

## Section redesign, 2026-12-24 (live 2026-12-28)

Order set by the owner: Projects, home page, catalog, then About and the rest, Academy last.

Done, English and French:

- **Machine page** on five projects: charger, reducer, beans machine, shredder, wheelbarrow.
  The race car and the train brakes keep their page. Missing renders have fixed places, held by
  older pictures and workshop photos; `scripts/machine-pictures/import.mjs` brings the final ones in.
- **Catalog**: large cards for the packs with a price (the wheelbarrow is one since 2027-01-02),
  then the resources to come. Payment is still closed.
- **Home page**: same layout; photographs lead to their projects; "Our resources, coming soon"
  after the catalog band.
- **Top bar**: the round 4 mark at every width; the full logo stays in the footer.
- Rules: `docs/visual-experience.md`, "The machine page" and "The catalog and the ebooks".

- **Community page**: the WhatsApp group first, with a QR code on computers.
- **Cart page** at `/cart`, in place of the side panel, with an empty state. Payment still closed.
- **Cart counter** in red. Rules for the three: `docs/visual-experience.md`,
  "The community page and the cart".
- **About and founder pages**: machines first, the record folded. Rules: "The About pages" in the same document.

- **Project list**: one lead, then pairs, no filter. Rules: "The project list" in the same document.

- **Services, Research, Contact, waitlist, Privacy, Terms, page not found and error page**: rules in
  the same document. The forms now keep the typed text when the send limit is reached.
- Resources, Blog, Careers and Products stay hidden (owner, 2026-12-25). The SOLIDWORKS offer for
  students left the site with the free places; its words are in `docs/parked/`.

The Academy came last: see the top of this page.

The open questions for the owner are in his private notes, not here.

## Where things stand

- **Live:** PR #23 (2026-12-28, see the top). Before it, PR #19, merged 2026-12-22: catalog,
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
- Owner, 2026-12-30: words, pictures and credits reviewed on the whole site. Only our own pictures;
  other organisations by name, never by logo; every project says what is built and what is not;
  models made by others are credited. The blueprint page opens with `npm run dev` only.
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
- Never tested: Safari, Firefox, a real screen reader.
