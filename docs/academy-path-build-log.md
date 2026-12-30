# Academy path: build log

Companion to `docs/academy-path-handover.md` (on branch `claude/academy-path-handover-review-aa800f`), which holds the design, the decisions and the build order. This file records what each build step actually did.

## Step 1: data model, XP and streak (2026-12-11)

Branch `claude/academy-path-data-model-c33bad`. Not pushed, no PR. **Awaiting Fortune's review before step 2.**

### What was built
| File | What |
|---|---|
| `src/lib/xp-streak.ts` | Pure rules: XP values, award keys, the ledger, the forgiving streak, local dates. |
| `src/lib/path-record.ts` | Pure: the saved record's shape (now version 2), field-by-field reading, migration from before XP, `settle()`. |
| `src/lib/path-progress.ts` | Same exports as before; every `updateProgress` now settles XP. Reads go through `readRecord`. |
| `src/lib/backup.ts` | Backup files are version 2 (carry the ledger). Version 1 files are carried over like old storage. Restore now writes practice first. |
| `src/lib/practice/ids.ts` | `BRACKET_ID` in a file the browser can import (`data.ts` re-exports it; it must stay server-only). |
| `src/lib/i18n/dictionaries/en.ts`, `fr.ts` | Privacy note's storage table: `4tun.path` now also holds XP with dates. |
| `tests/*.test.mjs`, `tests/resolve-ts.mjs`, `npm test` | 40 tests on Node's built-in runner. No new dependency. |

No component changed. Nothing on screen shows XP or the streak yet (step 2).

### How the settled rules were implemented
- **XP is a ledger**, not a counter: `xp: { "<award key>": "<date first earned>" }`. Keys: `part:<lesson>:<n>`, `lesson:<lesson>`, `practice:<id>`, `boss:001-bracket`. Values come from the key's kind (10 / 20 / 30 / 100). A key already present earns nothing, so replays earn 0 and XP never drops, even if the record shrinks.
- **XP is derived from what is saved**, then dated: on every change, `settle()` works out every award the record and the practice record have earned and dates any new one today. Nothing at the call sites can forget an award.
- **A part is finished** when the next part opens (`parts[id]` counts open parts); the last part when the lesson is seen. Opening part 1 earns nothing.
- **Streak** is computed from `days` on demand (`streak(days, today)`): current, best, today done, `spare` (would the next missed day be forgiven) and the list of forgiven days. `days` is never changed by it.

### Judgement calls for Fortune to check
1. **Warm-ups earn 30 once, no part XP.** They run in the lesson runner but are practice nodes; the preview says "Each is worth 30 XP".
2. **A forgiven day keeps the streak alive but does not add to it.** Mon, Tue, (Wed missed), Thu, Fri = a 4-day streak.
3. **"One missed day in any 7"** means two forgiven days must be at least 7 days apart. Two missed days in a row always end the streak.
4. **Today never breaks the streak while it is open.** If yesterday was missed, the streak is still alive today, with yesterday forgiven, if the free day is available.
5. **Finishing a part now counts the day** (it earns XP). Before, only a finished lesson, a passed check or a cleared practice step did. This is the settled rule ("a day counts when at least one lesson part … is finished"), but it means the existing "days" total can now grow a little faster.
6. **Work done before XP is carried over undated** (`"carried"`): it counts in the XP total but in no day of the "XP this week" chart. Nobody gets a fake spike today.
7. **"Start over" empties XP** along with everything else, as it always did for progress.
8. Today's date is built from the clock's year, month and day instead of the `en-CA` locale format. The output is the same on every current browser.

### Tested
- `npm test`: 40 tests pass. XP values; part, lesson, warm-up, practice and boss awards; first time only; XP never drops; damaged part counts capped (40); XP by day; streak with the forgiven day, two misses 7 days apart, a second miss within 7 days, two misses in a row, yesterday missed, spare day, month, year and leap-day boundaries, junk and future dates. Migration: old record keeps every field; XP carried undated; first change after migrating dates only what is new; not carried twice; damaged records never throw. Through the real storage modules with a stand-in browser: the lesson runner's and challenge runner's calls, old and new backup files, start over, storage that throws.
- Mutation check: breaking the forgiveness spacing, first-time-only, the restore order or the migration each made 2 to 7 tests fail.
- `tsc`, `eslint`, design-token check, `next build`, bundle budget: pass.
- Real browser (production build, `next start`): old-format progress seeded, the Units lesson resumed at "Part 3 of 11" as before; the record was saved as version 2 with 180 XP carried and no day added; one Continue dated `part:units:3` today and counted today. No console errors.

### Not tested
- No UI reads XP or the streak yet, so nothing visual was checked beyond "unchanged".
- Phones, Safari and Firefox; two tabs open at once.
- A device with practice progress but no `4tun.path` record at all (the challenge page always writes one, so this should not exist): its cleared challenges would be dated on the first change instead of carried. Total XP is the same either way.

### Open for the next steps
- **Bundle budget** — decided 2026-12-11: remove the old Practice hub to make room (see step 2).
- **Steps 3–4 change part numbering** — decided 2026-12-11 (Fortune accepted the recommendation): when lessons are re-cut, map each learner's `parts[id]` onto the new split at step 3, in the record migration, keyed on `v` (bump to 3). XP already earned is kept, even where the new split would give less.
- **Course namespacing.** Award keys use the lesson ids as they are, like `seen` and `parts`. When GD&T or SolidWorks arrive, ids must not collide across courses.

## Step 2: the winding path (2026-12-11)

Branch `claude/academy-path-data-model-c33bad`, not pushed.

### What was built
- **The trail** (`components/trail/Trail.tsx`, `lib/trail.ts`, `trail.css`): five units and the final challenge as a winding line of round nodes, unit banners that stay at the top while their unit is on screen (amber and ink in turn, with a progress bar), the route drawn in amber up to the node to do next, a progress ring and a Start/Continue bubble on that node, and a small panel per node (title, kind, minutes, part reached, Start/Continue/Review with the XP still to earn). Positions are computed on the server; the client only reads progress.
- **Course bar** (`components/trail/CourseBar.tsx`): Engineering Thinking (here), GD&T and SOLIDWORKS marked Soon with a note; the streak and XP counters, each explaining itself on tap.
- **Icons** (`components/trail/icons.tsx`): one per lesson topic, plus glyphs and course emblems. Server components, so the SVG is HTML, not client JS.
- **Practice merged into the path.** The four warm-ups sit on the trail as violet nodes; P001–P006 sit under "More practice" after the bracket, grouped calculator / CAD, always open. The old hub page, `PathSwitch`, `PathMap` and `PracticeState` are deleted.
- **Redirects** (`next.config.ts`): `/practice` in English, French and without a language prefix → the path, 308. Challenge and warm-up URLs keep their addresses; their back links go to the path. The hub is out of the sitemap.
- **Words** in `en.ts` and `fr.ts` (`path.trail`, `path.courses`); words only the deleted pages used are removed from both.
- **Tokens**: `--color-practice*` added to `globals.css` (the existing marquee violet plus a deeper edge and pale locked pair).

### Judgement calls for Fortune to check
1. **Warm-ups go after the card they test, not where the mockup put them.** The load → card 1, the section → card 3 (it asks for Z, taught in card 3), stiffness → card 4, the model → card 5. A warm-up added by the Lab with no place breaks the build on purpose, with a message saying where to add it.
2. **P001–P006 are not on the winding line** (the mockup has no place for them): they are a list after the bracket, open at any time, 30 XP each.
3. **Locking follows the design, but nothing a learner has started is ever locked**, and the lesson pages themselves stay public (a locked node only hides its Start button). Someone who arrived from a shared link keeps their place.
4. **The bracket opens when everything above it is done**, or at once if the learner already started it on the old Practice page.
5. **The home board stays** above the trail; its "every lesson is read" button now points to the trail.

### Tested
- `npm test`: 50/50 (10 new trail tests: first visit, opening the next node, started-never-locked, done out of order, bracket cleared, parts counting, layout stays inside 320 px and inside each unit, route, every real warm-up has a place in both languages, warm-up placement).
- `tsc`, `eslint`, design-token check, `next build`: clean. **Bundle 235.0 / 236 KB** (down from 235.7 after removing the hub).
- Production build in the browser at 375 px and ~830 px: a fresh visitor (first node current, rest locked); an old-format record with three lessons in progress and a started bracket (two done, "Part 4 of 11" current, bracket "Started", 3-day streak, 320 XP); a node panel opened, then closed by Escape with focus back on the node; Tab order follows the path; French page throughout; redirects 308 by curl; challenge and warm-up pages 200; sitemap without the hub.

### Not tested
- Real phones, Safari, Firefox, a screen reader read-through (labels checked in the accessibility tree only), reduced motion in a browser (checked by reading the CSS: every animation is inside the `no-preference` block), the panel near the bottom of the page, two tabs open.

### Not built in step 2 (later steps)
Drawings in lessons, the guidebook, course map, Streak/You tabs, course entrance, sound. Lesson "next" at the end of a card still skips the warm-up (step 3).

## Step 2b: a page that stays short (2026-12-11)

Fortune's request: the path page was far too long. He chose the three proposals below.

### What changed
- **The trail scrolls inside a window** as tall as the screen under the header (`.trail-window`: `100dvh − 6rem`, between 26 and 60 rem). Lessons scroll in and out of it and the page keeps the same length however long the course gets. Past either end of the window the page scrolls on as usual. Unit banners now stick to the top of the window.
- **The window opens on the node to do next**, a third of the way down. It is placed once per node to do next and never again after the learner touches, scrolls or types in it.
- **"More practice" is a button** under the window that opens the old address `/academy/engineering-thinking/practice` (in the sitemap again). The 308 redirect added in step 2 is removed. P001–P006 come back to that page; the bracket still goes back to the path.
- The "progress lives on this device" note moved above the window, under the language note.

### Bundle
236.0 / 236 KB (passes, no margin left). The new page needed its own small list: it reads which challenges are cleared directly from the saved record and gets the "+30 XP" label from the server, instead of loading the practice store or the XP module (each of which put it over the limit). **Decided 2026-12-12 (Fortune): raise the total from 236 to 246 KB** for steps 3–5, with the reason recorded in `performance-budgets.json`. Drawings and icons stay server-rendered SVG so they cost no JS.

### Tested
- 50/50 tests, `tsc`, `eslint`, token check, `next build`, budget.
- Production build in the browser, 375 px and desktop, French and English: the page content ends at about 2,700 px at 375 px (the trail inside is 3,364 px on its own); the window opens on "Part 4 of 11" in unit 2; it stays put through page scrolling and re-renders; P004 shows "Cleared" on the More practice page; `/en` and `/fr` practice pages answer 200; challenge back links checked.

### Not tested
Real phones (especially the window inside the page on iOS Safari: how a swipe passes from the window to the page), Firefox, a screen reader. The site footer is 1,743 px tall at 375 px; it is not part of this change.

## Step 3: the lesson player, one lesson (2026-12-12)

_Replaced on 2026-12-29 by the working parts (`src/components/play/`); kept here as history._

Model lesson: `turning-force` (Card 1, lesson 3). The other 12 lessons still use the old runner until Fortune approves this one.

### What was built
- **`components/LessonPlayer.tsx`**: the lesson as short screens, one at a time. Top row: close (keeps your place), a thick amber progress bar, the XP earned in this lesson today. One button under the exercise: "Check" (off until an answer is typed or picked) or "Continue".
- **The cut** lives in site code, `lib/lesson-screens.ts`: turning-force's 11 Lab parts become 8 screens (`[1, 3, 4, 6, 7, 8, 9, 10]`, each number the last Lab part on that screen; part 11, the closing text, is on the end screen). The Lab export is untouched: no number, formula, answer band or text changed. Tests check the cut covers every part in order, at most one check per screen, every check on a screen.
- **Answers stay with the exercise** (Fortune, 2026-12-12: nothing pinned over the screen). "Right." / "Not yet" and the next button appear in the page directly under the card, in the same place as the Check button, so the rest of the site stays usable while scrolling. Moving to the next screen brings the lesson's top back under the header if it had scrolled away.
- **Wrong answers:** first miss, "Not yet. Have another look, then try again." Second miss: the Lab's own working opens inside the card, the right option is outlined (choice checks), and the answer must still be typed or picked; that check then no longer counts toward "Practised". The panel never repeats the working.
- **End screen:** medal, tiles (XP, first try, time), the tally (screens × 10 + 20 bonus), the Lab's closing text, Continue. **Streak screen** when this lesson made today a new counted day. Then Next lesson, or the card's warm-up when it is the last lesson of a card (this applies to the old runner too).
- **Sounds** (opt-in setting only): a two-note chime when right, a low falling tone when not.
- **Review mode:** a finished lesson reopens at screen 1 with a note that XP was earned the first time; nothing is saved.

### Judgement calls for Fortune to check
1. **No `v:3` migration.** The step-1 plan was to map `parts[id]` to the new split through the record's version. Instead `parts` keeps counting Lab parts and the cut converts on read (`screenAt`, `labPartsAt`). Same result for old records, and changing a cut later never needs another migration. Tested: a record saved at Lab part 8 opens on screen 6.
2. **XP per screen** for cut lessons: turning-force is 8 × 10 + 20 = 100 XP (was 11 × 10 + 20). Carried XP for an old record is counted the same way, so an old learner's total can drop by a few parts' worth; nobody loses a streak day.
3. The mockup's "Feel it" part and its hand-written wrong-answer hints are not built (mockup only, not Lab content). The not-yet message is generic.
4. After two misses the working shows in the card (as the old runner did). **Decided 2026-12-12 (Fortune): keep it shown.** His "I don't want you to put the answer" was about the feedback panel repeating the working, which it no longer does.

### Bundle
239.1 / 246 KB. The player first cost 8.5 KB because the lesson page carried a second copy of the runner and the progress code; exporting the player from `LessonRunner.tsx` makes both share one chunk, leaving about 3 KB for the player.

### Tested
- 58/58 tests (new: `tests/lesson-screens.test.mjs`), `tsc`, `eslint`, token check, `next build`, budget.
- Production build in the browser, 375 px and desktop, English: a new learner through all 8 screens (50 XP after 5 screens, Lab part 8 saved at screen 6, today counted); two wrong answers then right (not recorded as passed); a wrong then right choice; end screen 100 XP; streak 1 → 2 and the next-lesson link; resume from an old record; review mode; feedback panel in the page flow, nothing fixed; the lesson top returns under the header on Continue.

### Not tested
French in the browser (the dictionary is written and type-checked), real phones, Safari, Firefox, a screen reader, the warm-up link at the end of a card in the browser (the code path is shared with the next-lesson link that was checked).

## Step 4: every lesson on the player (2026-12-12)

All 13 lessons now run as short screens (`lib/lesson-screens.ts`). The warm-ups keep the old one-page runner, which also stays as the lesson page's fallback for a lesson that has no cut (none today).

### The cuts
- **Nine lessons follow the usual pattern**, the same as turning-force: kilogram, units, turning-force, stress, allowable, section, sag, limit (8 screens each).
- **Four checks, 8 screens** (the handover's limit): cantilever and bending have a two-step final, so the teaching gets four screens and the parts go in pairs: hook · formula · where it comes from with its sense check · the trap with the worked example. Cantilever's hook keeps "what the wall does" with it.
- **Thickness** has a two-line hook, so it opens together with the formula; the rest is the usual pattern (8 screens).
- **Datums** 5 screens (the drawing goes with how to read it), **export** 6 screens.
- The Lab export is unchanged (no commit from step 1 on touches `src/content` or `scripts/export-lab-path.py`).

### Judgement calls for Fortune to check
1. XP follows the screens: a usual lesson is 100 XP, datums 70, export 80. Counted again for old records, so totals can drop by a few parts' worth.
2. The paired screens in cantilever and bending are the longest in the course (about 900 to 1,000 characters plus a drawing).
3. French end tile "Du premier coup" became "1er essai" so the three tiles line up on a phone.

### Tested
- 108/108 tests (new: every lesson is cut; every screen's save brings the learner back to it), `tsc`, `eslint`, token check, `next build`, budget 239.4 / 246 KB.
- All 13 lessons in English and French answer 200 with the planned number of screens.
- In the browser, 375 px: cantilever in French end to end (4 checks right first time, 100 XP, next = the card's warm-up, no streak screen because today was already counted); datums (3 choices, 70 XP, next = export); stress in French (tiles line up).

### Not tested
Every lesson by hand (only cantilever, datums, stress and turning-force were walked through), real phones, Safari, Firefox, a screen reader.

## Step 4b: the French version (2026-12-12)

The handover overstated what was missing: P001-P006, the bracket and the warm-ups already had their French. What was missing was the 13 lessons and the words of the cards and the path (about 6,600 words).

### Method (approved by Fortune before translating)
- **Translated in the Lab, exported in both languages.** Each lesson has a `<id>.fr.yaml` beside its English, holding words and the same `{{placeholders}}`. The Lab's engine fills the numbers in both, so no number, formula or answer band was typed by hand.
- **A guard in the Lab** (`Path.translation_problems`): the export stops if a French lesson is missing, differs from its English in anything but words, or was not updated after the English changed (each French file carries a fingerprint of the English it translates).
- **The export** (`scripts/export-lab-path.py`) writes `en` and `fr` into `engineering-thinking.json`, and applies the same site wording to both (no file checker here). The English part is identical to the previous file. The site reads it with `pathIn(locale)`.
- The "in English" notes are gone (path, lessons, Academy page, free resources, shelf, the bracket sheet). On the shelf the path is now found under either language.
- The French path page now shows "Il vous faut" and "Vous saurez", as the English one does. Card titles come from the Lab, so card 5 is "Des nombres à la pièce" (was "Des chiffres à la pièce").

### Glossary (approved)
| English | French |
|---|---|
| moment, bending moment | moment, moment de flexion |
| lever arm | bras de levier |
| cantilever (the beam) | poutre en porte-à-faux |
| bracket (the part) | console |
| root | encastrement |
| stress, allowable stress | contrainte, contrainte admissible |
| yield strength | limite d'élasticité (replaces "limite élastique" everywhere) |
| safety factor | coefficient de sécurité |
| section modulus Z | module de flexion |
| second moment of area I | moment quadratique |
| tip deflection | flèche en bout |
| stock thickness | épaisseur du commerce |
| datum | référence |
| free-body diagram | schéma de la pièce isolée (**to confirm**) |

Formal "vous"; decimal comma; no-break spaces for thousands, before `: ; ? !` and between a number and its unit.

### For Fortune to decide
1. ~~Read the French before the merge.~~ **Approved 2026-12-12.**
2. **"Schéma de la pièce isolée"** for free-body diagram: was not in the glossary he approved.
3. ~~An error in the English `stress` lesson~~ **Fixed 2026-12-12, with his agreement.** An area in m² made the bar look "a million times too strong"; it now says the number is a million times too big and the bar looks far too weak. Corrected in the Lab and re-exported; no other English text changed.

### Also fixed
French plurals on the streak and unit counters ("1 jours d'affilée", "0 sur 1 faits").

### Tested
- Lab: 725 tests, 1 failure (`test_034_doctor … test_healthy`), which fails the same way on the Lab's untouched `main`; 36 skipped.
- Site: 153/153 tests (new: `tests/lesson-french.test.mjs`: same checks, bands, answers, formulas, drawings and numbers part by part; every number a French lesson prints can be typed back), `tsc`, `eslint`, token check, `next build`, budget 239.4 / 246 KB (unchanged), and the browser engine against the Lab's for the 7 challenges.
- Production build in the browser, French, 375 px: all 13 lessons to the end screen, answers typed with a comma and a space; a wrong answer twice, then right (`stress`); the bracket (8/8, after one wrong answer) and P002 (3/3); the shelf filter; all 88 Academy pages in the sitemap answer 200. No console error, no sideways overflow in the lessons.

### Not tested
Real phones, Safari, Firefox, a screen reader; the warm-ups and P001, P003-P006 by hand in French (covered by tests only). No French-speaking engineer has read the text yet.

## Step 5: final checks (2026-12-12)

### Fixed
- **Contrast:** the XP counter in the player (3.8:1) and the "Soon" labels on the course bar (3.0:1) are darker; both now pass 4.5:1.
- **Keyboard:** a challenge's drawing scrolls sideways on a phone; it can now be reached and scrolled with the keyboard.
- **Screen readers:** after an answer the focus moves to the button, which is now described by the verdict ("Right." / "Not yet" and its note).

### Tested
- axe-core (WCAG 2.0 to 2.2 A and AA, plus best practice), 375 px, English and French: the path, an open node, a lesson through wrong, right and choice answers, the end and streak screens, More practice, three challenges, a warm-up, the Academy page. Left: the blank corner cell of three of the Lab's tables (minor).
- The lesson `units` from start to end with the keyboard alone, in both languages; focus visible at every stop and never hidden. The path's nodes in order, Escape returns to the node.
- Reduced motion: no animation left running on the path, the lesson or the end screen.
- A record made on the live site (one lesson done, one half read) opened on this build: the lesson stays done, the other reopens at the same place, the day is kept.
- `origin/main` has nothing this branch lacks: the merge is clean. Netlify: 219 credits left on 2026-12-12, cycle ends 12-18; one merge costs 15.

### Not tested
A real screen reader (names and roles were checked, not heard), real phones, Safari, Firefox.

### After step 5, same day
- The email box was 21 px high on phones on every page that has one; now 44 px.
- The challenge answer field has a rounded focus ring; French streak plurals.

## Step 6: the tour, redone (2026-12-12)

- Two new videos replace the old tour: English 76.1 s, French 76.7 s, filmed from this version of the site, 1920x1080 at 60 frames a second, synthetic voices. Fortune watched and approved both.
- Filmed one screenshot per frame on a controlled clock, so nothing stutters: 9 of 1,626 moving frames repeat in English, 11 of 1,682 in French (113 of 657 in the old video).
- YouTube, unlisted, with subtitles: `zLrI4OrGMe4` (English), `NV6ZSrj9jqY` (French), set in `src/components/TourCard.tsx`.
- Source, scripts and full-quality files: `C:\Users\fortu\Videos\4TUNHub\` (`work\tour2`). To change it: `script.py` (words), `speak.py`, `film.py en|fr`, `sound.py`, `check.py`.

### Tested on the pull-request preview (PR 16)
11 pages answer 200; at phone size in both languages: the right tour plays, the path shows 18 nodes with no sideways overflow, `turning-force` runs to the streak screen, no page error.

### Not tested
Safari, Firefox, a real screen reader.
