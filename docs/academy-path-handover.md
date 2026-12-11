# Academy gamified path: handover (2026-12-11)

Status: design agreed, open decisions settled (see below), **nothing coded**. Work continues on branch `claude/academy-path-handover-review-aa800f`.

## What Fortune wants
Inside Academy, Engineering Thinking becomes a Duolingo-style gamified path. Courses (Engineering Thinking, then GD&T, SolidWorks) live in one path with a switcher. Lessons never stop growing. Practice stops being a separate place and becomes nodes in the path.

## Decisions made (with Fortune's answers)
| Question | Answer |
|---|---|
| Course picker | **B**: one path, switch course with chips on top |
| Path look | **A**: winding path of round nodes, unit banner on top |
| Lesson look | **B**: drawing plus typed answer, one idea per screen |
| Streaks and XP | **Yes** |
| Long lessons | **Cut into short screens** (5 to 8 parts each) |
| Practice section | **Merged into the path** as purple nodes; old Practice URLs must redirect |
| Hearts / lives | **No** (engineering needs retry; my recommendation, not yet challenged by Fortune) |
| Refinement asked | App-like look in 4TUNHub colours, more motion, "feel alive" |

## Reference preview
`docs/mockups/academy-path-preview.html` (**v3, 2026-12-11**, pending Fortune's review). Five phone screens (path, lesson, unit cleared, Streak tab, You tab) plus a laptop layout. The first phone is a full clickable prototype.
- Path: 3D round nodes with gloss. The open node has a part-progress ring and a bobbing "Continue" bubble. A centre-line route draws itself in amber up to the open node. The sticky unit banner swaps text and alternates amber/ink per unit. Tapping a node opens a popover (done nodes say XP counts the first time only). Practice nodes are violet, the boss is an ink node with a bracket icon.
- Moving engineering drawings beside the path, one per unit idea: spring scale (1 kg → 9.81 N), spanner turning a nut (M = F·d), balancing see-saw (2F·d = F·2d), bar in tension (σ = F/A), bending cantilever, sagging shelf with a dial gauge, a drawing that dimensions itself with datum A, the bracket for the boss.
- Tab icons: Path (winding route), Streak (flame), You (hard hat). Course icons: lever (Engineering Thinking), position symbol (GD&T), cube (SolidWorks).
- Lesson is a full journey (v3.1): part 4 "The idea" (tap M, F, d in the formula and the matching part of Fig. 1.3 lights up, with the Lab's definitions), part 5 numeric, part 6 choice, then "Lesson complete" (XP tally 8 × 10 + 20 bonus, first-try count, time) and, on the first lesson of the day, a "day streak!" screen (number rolls 11 → 12, Friday fills). A correct answer fires a small burst. The open node's lesson slides up from the path.
- v3.1 also adds a unit progress bar in the banner, glints on done nodes, and an "XP this week" chart on the laptop (Wednesday hatched as forgiven). Base XP is 190 so the totals add up (2 lessons × 80 + 3 parts).
- Lesson uses the Lab's real `turning-force` checks: 150 N at 250 mm, band 36 375–38 625 N·mm, then the 285 mm lever-arm choice. The hints for wrong answers are mockup wording, to be replaced by Lab text.
- Unit cleared: inspection stamps thump down (Seen, Practised, a dashed Proven still to earn), rotating rays, confetti with hex nuts and washers.
- Page toggles: sound (off by default, Web Audio chime), reduced motion (also stops the SVG animations), reset.
- v3.2: every lesson node carries its own topic icon (weight, ruler, turning arrow, cantilever, bar in tension, gauge, bending plate, I-section, plate thickness, sagging beam, double check, datum, STEP file). A sixth drawing shows a ram pushing a crate ("a push is a force, in N"). The Guide button opens a Guidebook sheet listing each lesson's formula exactly as the Lab writes it (W = m · g … δ_limit = L / 300), with done/progress/locked status. The streak and XP counters open the Streak and You tabs.
- v3.3 (Fortune: "everything should be clickable"):
  - **Course map on both phone and laptop.** On the phone, a map button in the header opens "The whole path", with all 5 units and the bracket, one dot per lesson, warm-up and boss, the unit's %, and "You are here". Tapping a unit scrolls the path to it. On the laptop, the same map sits in the left rail.
  - The phone's You tab now carries what only the laptop had: the unit meter and the "XP this week" chart. The chart is also on the Streak tab.
  - **Nothing is decoration.**
    - Drawings: a tap replays the drawing and explains it.
    - Unit dividers: a tap opens that unit's Guidebook.
    - Locked lessons: the popover adds a "Formula" button.
    - Done lessons: "Review" opens the lesson in a no-XP review mode, with a Review band and a 0-XP tally.
    - Warm-up nodes: a tap opens a real preview. It shows the practice bracket from `warmup.json` (25 kg, 440 mm, 30 mm, n = 2.5, S275) worked to 107 910 N·mm, then the Lab's two sign checks: 343.35 N, and 120 173 N·mm, with the N·m and kg hints. It ends with "Warm-up cleared +30".
    - Boss node: a tap opens the bracket brief, with the 8 steps of `001-bracket` and their formulas, all locked.
    - Calendar days, week cells and XP bars: a tap explains each one. Day 9 is "forgiven".
    - Stamps: a tap says what earns each one.
    - XP, lessons and practice tiles: a tap explains them or opens the matching tab.
    - Backup and Restore: each opens a sheet (backup file contents, restore picker). Mockup only: nothing is saved.
    - "Notify me" on coming courses: a tap toggles it.
    - Laptop: course buttons switch courses; the streak card, stat pills and unit card open their screens or the guide.
  - Open from this pass: how "Notify me" reaches the learner (WhatsApp or e-mail) is not decided. The per-day XP numbers and the 23 active days are illustrative.
- v3.4 (Fortune: "more, and add sound effects… make entering a course amazing"):
  - **Entering a course.** Choosing a course (phone switch, laptop rail, or the page's "Enter a course" button) opens a full-screen entrance:
    - amber opens out from the top, the course emblem drops in, then the title, stats and a short loading bar;
    - nodes land on the path one by one, each with a rising note, and the open node does a hello bounce;
    - GD&T and SolidWorks get a dark "Coming soon" version.
  - **New lesson part 5, "Feel it".** A stuck nut needs 30 000 N·mm, and the hand gives at most 100 N. The learner drags the force along the spanner, or uses the F and d sliders, and watches M = F × d update live against the target. When the nut turns, Continue opens.
    - This part is a mockup invention to show the interaction. It is not Lab content. The real lesson needs a Lab-authored version, or this part is dropped.
    - The lesson's parts are now: 4 idea, 5 feel, 6 numeric, 7 choice; 8 is skipped and counted. The tally still comes to 100 XP.
  - **After two misses, the working appears.** On the second wrong numeric answer, the feedback shows M = F · d = 150 × 250 = 37 500 N·mm, and the learner still types the answer. The check then no longer counts toward Practised. On the choice question, the right option is highlighted after two misses.
  - **Sound kit, all synthesised in the browser, no sample files.** Marimba and bell voices, filtered-noise swooshes, a generated room reverb and a compressor so nothing clips. Each sound is original:
    - tap and pick; node pop;
    - right: a two-note bell; wrong: a soft falling low tone;
    - XP sparkle; sheet swoosh;
    - slider ticks; ratchet when the nut turns;
    - stamp thud; lesson fanfare; streak whoosh and chime; course entrance.

    It is still off until the learner turns it on, as decided. The real build would port this kit into `src/lib/sound.ts`.
- Font: the site's own Mona Sans file (Fontsource latin, wdth+wght axes) is embedded as base64, so the mockup renders correctly offline and in the app's browser pane.
Docs-only changes do not trigger a Netlify build.

## What exists today (read before touching)
- Path page: `src/app/[locale]/academy/engineering-thinking/page.tsx`, list UI in `src/components/PathMap.tsx`, home board in `src/components/practice/HomeBoard.tsx`.
- Tabs to remove: `src/components/practice/PathSwitch.tsx` (Path | Practice).
- Practice: `.../engineering-thinking/practice/` (+ `warmup/[unit]`, `[id]`), data `src/lib/practice/data.ts` (BRACKET_ID `001-bracket`, PRACTICE_ROOT).
- Lesson page: `.../engineering-thinking/[lesson]/page.tsx`. Lesson data: `src/content/engineering-thinking.json`, typed in `src/lib/engineering-thinking.ts`. **Generated by `scripts/export-lab-path.py` from the Lab (`C:\4TUNHUBLAB.COM`, paths/branch-1). Never hand-edit numbers or answer bands.**
- Progress (browser only): `src/lib/path-progress.ts`, `src/lib/practice/progress.ts`, stamps `src/lib/marks.ts`, backup `src/lib/backup.ts`.
- Content: 5 cards, 13 lessons (card 1 Forces and moments: kilogram, units, turning-force, cantilever; card 2 Stress: stress, allowable; card 3 Bending: bending, section, thickness; card 4 Strong is not enough: sag, limit; card 5 From numbers to a part: datums, export), then boss "The wall bracket". Warm-up checkpoint is not built.
- Lessons are English; page chrome is bilingual (`src/lib/i18n/dictionaries/en.ts` / `fr.ts`).

## Hard rules for the build
1. Read `node_modules/next/dist/docs/` before writing Next code (this Next has breaking changes, per AGENTS.md).
2. Work on a branch; review on the branch deploy; merge to `main` once (15 credits per deploy). Check credits first.
3. Splitting lessons must not change any number, formula or accepted answer. Verify against the Lab export.
4. Old saved progress must carry over (map existing `seen` / `passed` / practice keys; no reset).
5. Old Practice URLs and sitemap entries redirect to the path. Update `src/lib/sitemap.ts`.
6. Motion in CSS only, off under `prefers-reduced-motion`, phone first, keyboard and screen-reader usable.
7. Brand written **4TUNHub**. Light mode only (visual-experience decision). Use tokens in `src/app/globals.css` (amber `#ffb000`, ink `#14181d`).

## Decisions settled 2026-12-11 (second chat)
| Question | Answer |
|---|---|
| Streak | **Forgiving.** A day counts when at least one lesson part or practice challenge is finished (local date). One missed day in any 7 is forgiven automatically, so power cuts and data limits don't break it. The existing `days` total stays, and it never drops. |
| XP | **Part 10, finished-lesson bonus 20, practice challenge 30, boss 100. First time only**: replays earn 0, so XP measures progress and can't be farmed. No quiz XP. |
| Sound | **Soft "right" chime + low "try again" tone, only when the learner has turned sound on.** `sound.ts` stays off by default (visual-experience decision). |
| Unit quizzes | **Dropped for now.** A unit ends when its lessons and practice are done. "Unit cleared" shows the existing stamps (Seen / Practised / Proven, `src/lib/marks.ts`). Quizzes can come later as Lab content. |
| Cross-device progress | Out of scope (needs accounts). The page says progress lives on this device and points to the existing backup (`src/lib/backup.ts`). |

### Corrections found in review
- There are **13** lessons (4+2+3+2+2), not 15. The JSON matches.
- The first preview's lesson example (40 N at 0.5 m, in N·m) was invented. From v3 the preview uses the Lab's `turning-force` checks, in **mm and N·mm**. The build always takes figures, units and answer bands from the Lab export, never from the mockup.
- The quiz node and "+60 XP" of the first preview are gone since v3.
- Mockup-only wording that must not reach the build unchecked: the wrong-answer hints, the v3.4 "Feel it" part (not Lab content), and the illustrative XP per day and 23 active days.
- `path-progress.ts` says the day count "can't be broken" by design. The streak is a new number **derived** from `days`, next to it. It does not replace it.

## Build order
1. Data model + XP/streak in progress storage (no visual change), with migration.
2. Winding path + course switcher + practice nodes + redirects.
3. Lesson player, converting **one** lesson as the model (suggest `turning-force`) for Fortune's review.
4. Convert the other 12 lessons.
5. French labels, tests, a11y check, branch preview, one merge.

## Not part of this work
Walkthrough video ("free tour" popup is choppy, audio fine, transcript imperfect, EN and FR): **do it last**, separate task.

## Suggested model
Opus, medium effort, as Fortune chose. Raise to high for step 1 (data and migration) and for the lesson-splitting review.
