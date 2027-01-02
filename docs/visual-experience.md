# 4TUNHub — Visual Experience

> Written 2026-11-11 for the owner's "world-class visual experience" directive.
> It **supersedes the colour, type and motion sections of
> `docs/art-direction.md`** (white page, one accent, one typeface, almost no
> motion). Everything else in that document still holds: real work only, no
> stock standing in for projects, AA contrast in both themes, static per-locale
> pages, the token lint and the JS budget.

## 2026-11-12: the logo's colours, one theme (supersedes the colour notes below)

The owner reverted the palette to the logo's own colours. Where a section
below mentions indigo, ndop, night, pillar hues or a dark theme, this
section wins.

- **One theme.** Dark mode is removed completely: no clock resolver, no
  footer switch, no `data-theme`, no `4tun.theme` key (the privacy page now
  lists one stored item). `ThemeControl`, `src/lib/theme.ts`,
  `src/lib/hues.ts` and the dark logo lockup are deleted.
- **White pages, cream bands.** Background `#FFFFFF`; alternate sections,
  the closing CTA band and the footer are cream `#FAF6EE`, so a page ends in
  one light band. Cards on cream are white (`surface-2`).
- **Amber and black only.** Buttons are bright amber `#FFB000` with black
  text (9.7:1). Text accent, links and eyebrows are deep amber `#8A5700`
  (6.1:1 on white, 5.7:1 on cream). Ink `#14181D`, muted `#555A62`. No
  pillar hues: every pillar hero is lit by the same amber lamp.
- **Footer.** The large "4TUNHub" wordmark at the end is gone. Partner and
  affiliation logos sit on white chips on the cream footer.
- **Link card and apple icon.** White ground, black claim, deep-amber
  eyebrow, amber→black hairline; the icon is the amber roundel on white.
- Dark tiles (`bg-ink-900`: the cohort feature, the live channel) stay as
  logo-black accents, not a theme.

Second pass, same day (owner's review of the preview):

- **Ghost White, not cream.** Pages, the closing band and the footer are
  white `#FFFFFF`; cards and alternate bands are Ghost White `#F8F8FF`;
  borders are cool greys. No cream anywhere.
- **Yellow on big type only.** The logo yellow `#FFB000` is about 1.8:1 on
  white, so it is used for large display type (the hero line), buttons, dots
  and underlines, never for small text. Links, eyebrows and labels are the
  logo black (17.8:1); links carry a 2 px yellow underline, eyebrows a yellow
  dot. The owner asked for this after seeing small yellow links.
- **Beam lab** uses the classic von Mises contour scale, blue → cyan →
  green → yellow → red, on the beam and the slider (`--color-fea-0…4`).
- **Marquee dots** cycle red, blue, green, yellow and violet (`--color-dot-*`).
- **No reading-progress bar** under the nav.

## The idea

**Indigo ink on drafting paper by day; an indigo night lit by amber after dark.**
The page is a drawing table that comes alive: light moves behind the claim,
the four parts of the ecosystem each have their own colour, the visitor can load
a steel beam and watch it answer, and every page ends in the same warm night.

Designed for people, not designers: every effect has a job, the page still reads
with all of it switched off, and it stays light enough for a phone on a
Cameroonian data plan.

## How the direction was chosen

1. **Four directions built and rendered** side by side (a lab page, screenshotted
   in headless Chrome): A *Blueprint & Heat* (indigo + amber + ember), B
   *Equatorial* (terracotta, forest, gold), C *Simulation spectrum* (the FEA
   colormap on black), plus A in its day form.
2. **Critique.** B read as folklore, and its colour orb fought the copy. C
   was a rainbow, and it revived the flow ramp the owner had already rejected. A was
   strongest, but the gradient *inside the text* was an AI tic, so it was dropped.
3. **Blind second opinion.** A separate model (Fable 5) was briefed without
   seeing A and proposed three directions of its own. It independently landed
   on the same structure, and improved it in three ways that were adopted:
   - the indigo is **ndop**, the indigo royal cloth of the Grassfields around
     Dschang, as well as the engineer's blueprint, so it says both "from here"
     and "precise";
   - **amber is the action colour in both themes** (the logo's colour is the
     thing you click);
   - night is **indigo #0E1330**, not black.
4. **Reference sites** the owner gathered then shaped the structure: Fapshi
   (grouped menus, the EN | FR pill, column footer, logo strip), Bonsai (mega
   menus with descriptions and a featured story, the closing band with an
   action card and a testimonial), SimScale (newsletter on a dark band),
   Formlabs (equal-weight cookie choices) and Lusion (opt-in sound).

## Colour

| Token | Day | Night | Role |
|---|---|---|---|
| background | `#FAF6EE` | `#0E1330` | drafting paper / indigo night |
| surface | `#F1EADB` | `#141A3D` | alternate bands |
| surface-2 | `#FFFFFF` | `#1C2450` | cards |
| foreground | `#141B3C` (15.6:1) | `#F4EEDF` (15.7:1) | text |
| muted | `#4E5672` (6.7:1) | `#AAB0CC` (8.5:1) | secondary text |
| accent | `#2A3EB1` (8.0:1) | `#FFB000` (9.9:1) | links, eyebrows, the hero's answer line |
| primary | `#FFB000` + `#141B3C` text (9.2:1) | same | the call to action |
| secondary | `#2A3EB1` + white (8.7:1) | `#9DAEFF` + `#0E1330` (8.6:1) | the action that must not compete |

**Pillar hues.** Each hue codes one part of the ecosystem and nothing else, at
most one per section (`src/lib/hues.ts` is the single map):

| Pillar | Day (text-safe) | Night | Why |
|---|---|---|---|
| Services | indigo `#2A3EB1` | `#9DAEFF` | blueprint, precision |
| Academy | ochre `#855600` (amber `#FFB000` for fills) | `#FFB000` | teaching is the light you pass on |
| Research | green `#1F6B45` | `#5FD39A` | the Dschang highlands, energy from living things |
| Community | laterite `#B23A1E` | `#FF8A6B` | the red earth everyone walks on |

Every text pair passes WCAG AA in both themes; the tightest is laterite on the
day surface at 4.99:1. `glow-*` tokens are for atmosphere only, never text.
Rules: no gradient text; raw amber is never text on paper; the four hues
appear together only where they *are* a scale (the beam's stress colours, the
progress line, the marquee's dots).

## Type

**Mona Sans** (OFL, self-hosted via Fontsource), one variable file covering weight
200–900 and **width 75–125%**. Headlines run wide (116%, 108% on phones) and
heavy, like lettering stamped on a machine plate. Body text stays at normal width
for reading. It is less common on generated sites than Inter, Geist, Space
Grotesk, Bricolage or Instrument Sans, and the width axis gives the brand a
voice without a second family. Cost: one ~98 KB latin woff2 replacing
Instrument Sans.

## Motion — one language, CSS first

Each entry: purpose · trigger · behaviour · duration/easing · mobile · cost ·
reduced motion.

| Effect | Purpose | Trigger | Behaviour | Timing | Mobile | Cost | Reduced |
|---|---|---|---|---|---|---|---|
| Atmosphere | living workshop light behind the hero and the closing band | always | three radial glows drift | 26 s loop, in-out-quart | same | one layer; only a registered `@property` animates | still |
| Headline words | the claim lands as it would be said | load | each word rises 0.45em out of a light blur | 0.8 s, 55 ms stagger, out-quart | same | CSS | static |
| Scroll reveal | content arrives as you reach it | element enters viewport | rise 32 px + fade | first 35% of entry, scroll-linked | same | **no JS** (scroll-driven) | shown |
| Reading progress | how far down the page you are | page scroll | indigo→amber→laterite hairline under the nav | scroll-linked | same | no JS | stays |
| Nav raise | the bar gains weight once content is under it | first 120 px of scroll | shadow e1→e2 | scroll-linked | same | no JS | stays |
| Marquee | the disciplines, like a shop-floor ticker | always; pauses on hover, or with the button beside it (touch and keyboard) | 40 s linear loop | — | same | CSS | stops and wraps |
| Photo fan | the set opens like cards in a hand | hover on the hero photos | ±10 px, ±2° | 0.7 s out-quart | none (no hover) | CSS | none |
| Spotlight | tiles answer the pointer in their hue | pointer move | radial glow follows the cursor | per frame, batched | resting glow | one delegated listener (PointerFX) | none |
| Lift | a card rises like a part picked off the bench | hover on the still `.lift-zone` around it | −6 px (`--lift`) + shadow | 0.2 s out-quart | none | CSS | none |
| Magnetic CTA | the main action leans toward the pointer | pointer over it | ≤6 px pull, spring back | 0.35 s spring | none | same listener | none |
| Mega menu | grouped choices with one-line descriptions | click, or hover after 300 ms (90 ms from an open neighbour) | fade and 6 px drop, both ways | 0.15 s out-quart; none from the keyboard | phone menu instead | small client component | instant |
| Submit label | the form is sending | submit | the two labels swap in one cell, so the button keeps its width | 0.15 s out-quart | same | CSS | fades in place |
| Tick | it went through | the thank-you appears | the check draws itself | 0.35 s out-quart, once | same | CSS | drawn already |
| Error shake | which field to fix | a submit the server refused | the affected fields shift ±5 px; the first is scrolled to and focused | 0.32 s ease-out | same | Web Animations in `FormParts.tsx` | none; the text stays |
| Book tilt | a cover is a thing you can open | hover on the still button around it | the cover turns −20° on its spine over a white page | 0.35 s out-quart | none | CSS | none |
| Book opening | the cover becomes the page you read | press on a cover | cover and left page turn together around the spine, the spread centres | 0.6 s in-out-quart; closing is instant; none from the keyboard | the cover swings off the single page | CSS on a native `<dialog>` | already open |

Scroll-driven animations ship in Chrome, Safari 26+ and Firefox 159+ (all
engines since October 2026, per caniuse). Browsers without them get the
finished state, never hidden content. The old JS `Reveal` (IntersectionObserver)
is now a server component with no client code.

## Sound (opt-in)

Off by default; a speaker toggle in the bar turns it on and the choice is
remembered. Everything is synthesised with the Web Audio API when it plays, so
**no audio files are downloaded**. Sound marks only moments that carry
information: a low two-tone for a wrong result, and a click on toggles.
Nothing plays on hover, scroll or page load (`src/lib/sound.ts`).

## The machine turning on the home page

"Load the beam" was removed on 2026-12-16 (owner's decision). In its place the
Services tile shows a finished machine turning, opening into its parts and
closing (`src/components/machine3d/TurnFilm.tsx`, a silent film made from the
real 3D model). It plays only on screen, can be stopped, and waits for a press
under reduced motion. The live model is on `/projects/<slug>/3d`. The Academy
tile shows the machine school: its machine with three parts proven, and the counts of the course
(owner, 2026-12-28). It leads to `/academy/learn`, no longer to the Engineering Thinking path.

## The catalog (2026-12-16)

Machines are shown as 3D pictures on plain white, never as workshop photos.
The product gallery puts the 3D model, the animation and the pictures in one
row, with a play mark on the animation; the model loads only on a press.
`src/components/machine3d/viewer.js` runs both machines: the charger on its
night stage, the beans machine on white.

## Structure

- **Header**: a floating glass pill, with the round 4 mark at every width (owner,
  2026-12-24; the full logo is in the footer). What we do ▾ (for companies / for learners,
  with a real project as the featured story) · Projects · Community · About ▾
  (with the live WhatsApp community as the featured card). Then sound, EN | FR,
  and one indigo action. Only live pages and real channels appear.
- **Home**: hero → honest logo strip (the Hub's partner listed apart) → four
  pillar tiles → projects rail → catalog → ebooks to come → testimonials → closing band.
- **Closing band + footer**: one continuous indigo night in both themes. The band
  has the question on the left and, on the right, an atmosphere-lit action card
  above a real, named testimonial (picked per page; off on home, which prints all
  of them). The footer has a newsletter card, logo with social icons, columns
  matching the nav groups, a contact column, the founder's affiliations, and a
  wide "4TUNHub" wordmark as the full stop.

## Tools — researched, and what was decided

"Authoring" means a tool for making assets; "runtime" means code that ships.
Prices were checked 2026-11-11.

| Tool | What it is | Licence / price | Fit here | Decision |
|---|---|---|---|---|
| Figma | design and prototyping (authoring) | free tier; paid seats | an MCP is configured but **not authorised in this environment** | not used; nothing was designed in Figma |
| GSAP | timeline animation (runtime) | **100% free incl. commercial use and all plugins** since Webflow, Apr 2025 | ~25–40 KB; strongest for complex choreography | not needed: every effect above is CSS. Revisit for a scroll-told case study |
| Motion | React animation (runtime) | MIT | layout/gesture animation | not needed yet; the budget is better spent on content |
| Rive | interactive vector + state machines (authoring + runtime) | editor free; free exports carry a splash screen, paid plans remove it; runtimes MIT | great for an animated mascot or explainer | later, only with a designed asset to justify it |
| Spline | 3D scenes (authoring + hosted runtime) | free tier; Pro about $25/seat/month | heavy on mobile data | no: 3D/WebGL was rejected before for bandwidth, and that still holds |
| Three.js / R3F | WebGL (runtime) | MIT | as above | no, for the same reason; the beam lab gives interactivity in SVG |
| Theatre.js | timeline editor for the web | free, open source | little recent activity | no |
| Lottie / dotLottie | lightweight vector animations (runtime) | MIT players | good for small loops | later, if an illustrator supplies assets |
| Lenis | smooth scrolling | MIT | changes native scroll feel; can annoy and harms a11y | no |
| Jitter | motion graphics for video/social (authoring) | free tier, paid plans | useful for the YouTube channel and social clips, not the site | yes, for content, outside the site |
| ProtoPie | high-fidelity interaction prototyping | free tier, paid plans | for testing flows with users | optional |
| Framer | site builder + prototyping | paid hosting | a different stack | no |
| Modern CSS / Houdini | `@property`, scroll-driven animations, `color-mix`, masks | browser-native | zero bytes, runs on the compositor | **chosen**: the backbone of the motion language |
| SVG | vector drawing | native | precise, tiny, themable | **chosen** for the beam lab and the icons |
| Web Audio API | synthesised sound | native | no files to download | **chosen** for opt-in sound |

Claude Code wrote code and rendered pages in a real browser (headless Chrome via
CDP) for every critique pass. No design application was installed or used.

## Pillar pages (added 2026-11-11, second pass)

Each pillar page is one room of the same house, in its own hue:
Services indigo, Academy amber, Research green, Community laterite.

- The page is wrapped in `.pillar.hue-*`, which makes the hue the accent:
  eyebrows, inline links, arrow links and focus rings speak in it. The text
  ink of each hue is already AA on paper, surface and night, so no new pair
  was introduced.
- `PageHero` takes `hue`: the hero gets its own atmosphere lit by that hue
  alone (two glows, top-right and left, fading into the page) and the eyebrow
  carries the hue's dot, like the home tiles.
- The rules above step lists (Services' process, Academy's formats,
  Community's ethos) are a 2 px rule in the hue; Services' step numbers too.
- What does **not** change: the action is still amber (the logo's colour is
  the thing you click), the header and footer stay neutral, and the closing
  band stays the shared indigo night (`.band-night` resets the accent).

## Project pages (2026-12-14)

Built from references the owner approved. Code: `src/components/project/`,
order of each page: `story` in `src/lib/projects.ts`, words: the dictionaries.

| Move | Taken from |
|---|---|
| Words on the left, the machine to the edges of the screen on the right | Unitree Go2 |
| A wide dark render behind the words (`stage`) | LAYER, HoloBike |
| Title, one line on the right, one wide picture (`wide`) | Arup, Kangaroo Point Bridge |
| A row of figures on the same screen as the machine | Rivian R1T |
| A picture that runs off one side, then off the other | Boston Dynamics, Spot |
| A very large sentence with quiet columns under it | Seymourpowell |

- **The headline says what happened.** "The problem", "The approach" and
  "The result" are small labels above it. Every headline, fact and lead repeats
  something the body text already states.
- **No two sections in a row weigh the same**: `statement`, `left`, `right`,
  `under`, and a full-width `plate`.
- **Documents lie in one row**, one height, each in its own shape (`Rail`).
- Motion, CSS only: the machine settles once (1.6 s), headlines ink in with the
  scroll, plates open to the edges. Reduced motion: all still.
- **To change a picture**, put the file in `public/images/projects`, its size in
  `src/lib/project-pictures.ts` and its name in `projects.ts`. A test checks it.
- **The opening takes a 3D render and an exploded view**: `opening.shot`,
  `opening.rendered`, `opening.exploded`. The exploded view opens on hover and
  with a button, and closes again. Tested with stand-in pictures.
- A render may melt into the dark panel, or into a white page (`.melt`). A
  photograph is never faded.

### The machine page (owner, 2026-12-24)

The format of the five machines: charger, reducer, beans machine, shredder,
wheelbarrow. The race car and the train brakes have no `machine` in
`src/lib/projects.ts` and keep the page above (owner, 2026-12-24). Code:
`src/components/project/MachinePage.tsx`. The project list has its own section below.

1. Opening: words left, machine right, where it stands in two short sentences,
   "Turn it in 3D" and "Watch the film", and a switch that shows the parts.
2. Four facts, under a line that says which machine they describe.
3. A section bar that stays under the site's bar, with an amber way to the files.
4. The problem; the parts named on one picture; the approach; the film.
5. The result, then the same five steps on every project: 3D model,
   calculations, drawings, built, tested. Done, partly done or not yet is said
   by the shape of the line, by the words, and to a screen reader.
6. The documents worth showing (`machine.docs`), never enlarged. `gallery`
   stays the full record. No blurred drawings: the files band names the drawings.
7. The files, with links to the pack and to the contact page; the next project.

To move a project to it: add `machine` in `projects.ts`, `state` and `machine`
in both dictionaries, and a part picture on white. A test checks that the words
match in both languages and that every link exists.

Without a pack in the catalog (`machine.product`), the way to the files becomes
"Ask about it". Without a film or a 3D model, the page says it is coming soon.

**Pictures still to come.** The wheelbarrow has all of its pictures since
2027-01-02; the shredder still waits. They have fixed names: `<machine>-white-opening`, `-exploded`,
`-problem`, `-whole`, `-approach`, `-film`. `studio` in `projects.ts` shows each
one as soon as it is listed in `project-pictures.ts`; until then a stand-in (an
older render or a workshop photo) holds its place, with its own caption.
`node scripts/machine-pictures/import.mjs <machine> <folder>` checks finished
renders, converts them and lists them. `whole` comes with `points.json`: where
the five named parts are. The render prompts are kept on the owner's computer,
not here: they come with private drawings.

### The catalog and the ebooks (owner, 2026-12-24)

Chosen from two searches of real shops. Kept: large light cards for few
products, a quieter shape for what is not ready, one cover template for a
series of books. Left out: one band per machine (it repeats the product pages)
and equal tiles (nothing tells what is for sale from what is coming).

- Catalog: the packs with a price are two large cards; a machine without a
  `product` in `src/lib/catalog.ts` is one wide quiet card, and moves up on its
  own when it gets one. A card shows three lines of the pack's own file list
  (`holds`), never words of its own. "Payment is not open yet" is said once,
  at the top; take `catalog.payment` out when it opens.
- Pointing at a card shows the machine with its parts apart (`open`). A touch
  screen neither shows nor downloads that second picture. 3D pictures only.
- Resources, ebooks included (owner, 2026-12-28): one block, `src/components/catalog/Ebooks.tsx`, on the home page and
  in the catalog. The covers are drawn in code and carry subjects, never
  titles, dates or reader numbers: no book is announced before it exists. Its
  link goes to the email card (`KEEP_POSTED`, `src/components/KeepPosted.tsx`).
- The email card (owner, 2026-12-29) closes the home page, the Academy and the
  catalog only, never the footer or a sub page. It carries the small 4, not the
  full logo.
- Home page: same layout and order. The five photographs lead to their
  projects and say which one on hover; photographs have a fine edge; white
  bands hand over to grey ones without a line; the catalog machine opens.

### The community page and the cart (owner, 2026-12-24)

- **Community** has one job: bring people into the WhatsApp group. Words on the
  left, the group and its QR code on the right (hidden on a phone, which has the
  button). Then what the group is for, the members' own words, the other places
  as a list. No numbers that were not read on the place itself, no founder.
  Structure in `src/lib/community.ts`. The QR file is named after the
  invitation: a new invitation needs a new code, and a test says so.
- **Cart** is a page, `/cart`, not a side panel: two packs at most, and
  the back button works. It is not indexed and not in
  the sitemap. A removed pack can be put back. While payment is closed there is
  no Pay button, only the sentence and the way to the footer sign-up; both are
  in `closed`, in `src/app/[locale]/cart/page.tsx`.
- **The number on the cart** is red (`--color-alert`, white on it 4.8:1) and
  counts different packs. It is the only use of that red. No number when empty.

### The project list (owner, 2026-12-25)

One lead, then pairs. `src/app/[locale]/projects/page.tsx`, no client code.

- The charger opens the page in one large card. The others follow in rows of 7 and 5 columns;
  the locomotive takes the full width.
- No filter for seven projects. Each project says how far it got instead: built, tested, or not built yet.
- A 3D picture is shown whole on the band colour; a photo fills its frame.
- A project without a picture of its own closes the page as a line of text (the race car today).
  Never use a picture taken from a document that is not ours.

### Services, Research, Contact and the small pages (owner, 2026-12-25)

- **Services**: the message first. What to send us is a card on the first screen; the four services
  follow, each with a picture and the project it comes from. The simulation picture is an example, so
  it has no project link.
- **Research**: The REM opens the page like a masthead, then three subjects with where to see the work.
  No number of readers on this page.
- **Contact**: four choices, then the form. The choices are plain radio buttons (`TOPIC_VALUES` in
  `src/lib/contact.ts` is the list the server accepts). On a phone the form comes before the other
  ways to reach us. The form takes no files, and says so.
- **Waitlist**: the subjects as a list, one email field, no name.
- **Privacy and Terms** share `src/components/LegalPage.tsx`: a summary, the list of sections on a
  computer, the full text. The summary only repeats the text; change both together.
- **Page not found**: four ways on (`src/components/ui/LinkRows.tsx`). The error page matches it.
- Resources, Blog, Careers and Products stay hidden and keep their old design.

### The About pages (owner, 2026-12-25)

- **About** shows the machines first: four that were built, each with a photo of
  the real thing, leading to its project page. A machine that is only a design
  never goes in this row, and a test says so. Then what we do, why, how, and the
  founder second.
- **The founder** page tells the story in one screen each: who, three roles, the
  railway, the path by year. The full record (diplomas, certificates, talks,
  awards, employers, tools) is folded under it, in native `<details>`: no
  JavaScript, and nothing was dropped.
- **CAMRAIL** gives two cases, each beside its own photo, in three short lines:
  problem, work, result. Where the result is not known, there is no result line.
  The full technical text is folded under the case. The page tells the founder's
  work, during two internships (2021 and 2023), and no judgement on the company.
- Other organisations are shown by name; a logo needs its owner's written yes.
- No number on these pages without a page that proves it. Counts of sessions are
  taken from `src/lib/talks.ts`.

## The Academy and the machine school (2026-12-28)

- **The Academy page** has four parts, in this order: the machine school, the basics
  (Engineering Thinking), the five SOLIDWORKS sessions, the LS-DYNA videos. The first screen is
  one question that the visitor answers. No books, no list of free places and no student offer:
  the library and the free places keep their code in `_library` and `_free-resources`, and their
  addresses lead to the Academy. The words of the offer are in `docs/parked/`.
- **The school** (`/academy/learn`) has its own bar and four tabs, so the site's bar and footer
  step aside. White page, one amber button per screen, one question per screen.
- The machine is the progress bar: all white at first, and a part gets its colour only after its
  proof (five questions, no help, four right).
- A wrong answer says what was wrong in the thinking, then the question comes back with other
  numbers. Practice brings back at most three questions a day, after 1, 3, 8 and 21 days.
- Right answers are spread over the places and are not the longest ones on purpose
  (`tests/school.test.mjs`).
- Every number comes from the calculation files of the charger. The adult charger is calculated
  and drawn, not built, and the pages say so. An assumed number is called assumed.
- Progress stays on the device (`4tun.school`). A saved copy carries the basics and the school.
- The player downloads only on that page and has its own budget line (`schoolGzipKB`).

## Engineering Thinking, the course (owner, 2026-12-29; on a branch, not live)

- **One unit at a time**: a row of unit tabs, then the steps of that unit only. Locked steps say
  why. Below: the practice bracket, all white at first; each finished unit makes one more piece real.
- **For adults**: white page, black type, one amber. Parts are rendered in 3D with the live values
  on top. No flat drawing of a part, no cartoon, no confetti, no colour panels.
- **Every lesson is playable** (`src/lib/play/`, `src/components/play/`): one part to change,
  then two questions, about 3 minutes, 50 XP. A wrong answer costs nothing and says what to look
  at. The Lab's whole lesson stays one link away, at `/full`.
- At most 200 KB of pictures per lesson; `tests/play-lessons.test.mjs` checks it, and works every
  answer out again.
- Progress stays in `4tun.path`, in the Lab's part numbers: nothing earned before is lost.

## Link-preview card and home-screen icon

- `src/lib/og-card.tsx`: drafting paper, indigo ink, the claim in Mona Sans
  800 at 116% width (as the site's headlines), the amber roundel as drawn,
  the indigo→amber→laterite progress hairline as the card's rule. A pillar's
  card sets its eyebrow in that pillar's hue (the Academy card is ochre).
  Always the day palette: a card is a still image and does not follow a clock.
- next/og cannot read WOFF2 or pick a variable instance, so
  `scripts/make-og-fonts.py` cuts two static TTFs from the site's own
  variable file into `src/assets/fonts/` (800/116 and 600/100, 45 KB each).
- `apple-icon`: the amber roundel on the indigo night, "4" in Mona Sans.
  It was never actually served before: the language proxy redirected
  `/apple-icon` to `/en/apple-icon` (a 404). The matcher now excludes it.

## Still to do

- Pillar-page and project-page motion: a scroll-told case study is where GSAP
  would earn its weight.
- The favicon (`icon.svg`) and `4tunhub-mark.svg` still set the "4" in Arial
  Black; redraw them as outlines from Mona Sans when the mark is next touched.
