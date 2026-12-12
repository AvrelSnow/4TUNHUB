# Academy path: what comes next (handover, 2026-12-12)

Read this first in a new session, then `docs/academy-path-build-log.md`
(steps 1 to 4, every decision and what was and wasn't tested).

## Where things stand

- Branch `claude/academy-path-data-model-c33bad`, worktree
  `C:\4TUNHUB.com\.claude\worktrees\academy-path-data-model-c33bad`.
  Work there. Nothing is pushed and there is no PR.
- Steps 1–4 are done and committed: XP and streak, the winding path in its
  scroll window, the More practice page, the lesson player, and all 13
  lessons cut into 5 to 8 screens (`src/lib/lesson-screens.ts`).
- 108/108 tests, build OK, client JS 239.4 / 246 KB.
- The worktree's local `main` ref is stale (4ffec8a). Compare and merge
  against `origin/main` after `git fetch`.

## The order Fortune agreed

| Step | What | Session |
|---|---|---|
| **4b** | The French version: everything a French visitor sees in the Academy, lessons included | new chat 1 |
| **5** | Final checks, branch preview, one merge to `main` | chat 1 if it still has room, otherwise new chat 2 |
| **6** | A new walkthrough video of the platform, recorded on the live site | its own chat, after step 5 |

The video comes last because it films the pages: recorded before the
merge, it would show the old path or need recording again.

---

## Step 4b: the French version

### What is still in English (as of 2026-12-12)

| Content | File | Size | Source |
|---|---|---|---|
| 13 lessons, card titles, tagline, "You need" / "You will be able to" | `src/content/engineering-thinking.json` | ~7,600 words | the Lab, through `scripts/export-lab-path.py` |
| P001–P006 and the wall bracket challenge | `src/content/practice.json` | ~12,400 words | the Lab, through `scripts/export-lab-challenges.py` |
| Warm-ups | `src/content/warmup.json` | already has `en` and `fr` | `export-lab-challenges.py`; check the French is complete |
| Site labels (buttons, path, player, end screen) | `src/lib/i18n/dictionaries/fr.ts` | done | review only |

The French pages say "Les leçons sont en anglais pour l'instant" in
several places: remove that note once each piece is translated.

### The rule that decides the method

The handover and Fortune's first instruction: **never hand-edit Lab
numbers, formulas or answer bands; they come from the export scripts.**
The JSON files are generated: `export-lab-path.py` says "never edit the
JSON by hand". A French version must therefore not be a hand-edited copy
of the English JSON.

**First task of the session: read how the Lab stores its lessons
(`C:\4TUNHUBLAB.COM`) and propose the method to Fortune before translating
anything.** Two candidates:

1. **Translate in the Lab, export both languages (recommended if the Lab
   keeps lesson text as templates with the numbers filled in by its engine).**
   The engine then writes the numbers into the French text itself, so a
   French number can never differ from the English one. Cost: changes in a
   second repository, the Lab, which has its own `main`.
2. **A French text file in the site, applied by the export script.**
   For each lesson part, the reviewed French text; the script swaps it in
   and refuses to write if any number, formula, check id or answer band
   differs from the English part. Everything stays in this repo; when a
   lesson changes in the Lab, its French part goes stale and must be
   flagged.

Whichever is chosen, add a test that compares each English and French
part: same `data-check` ids, same `data-lo` / `data-hi`, same answer
letters, same drawings, and the same numbers in the text (allowing for
French number formatting, see below).

### French details to get right

- **Typed answers.** French learners write `37,5` and `37 500`. Check that
  the answer reader (`readNumber` in `src/components/LessonPlayer.tsx` and
  `LessonRunner.tsx`) accepts a decimal comma and a space as the thousands
  separator, and that it still refuses truly ambiguous input. Add tests.
- **Shown numbers.** French typography: decimal comma, a thin non-breaking
  space for thousands (`37 500`), a non-breaking space before `:` `;` `!`
  `?`, units after a non-breaking space (`150 N`, `250 mm`). Formulas and
  symbols (`M = F · d`, `σ`, `Re`) stay as they are.
- **Vocabulary.** Agree a short glossary with Fortune before the bulk
  work and keep it in the repo, for example: moment, contrainte, limite
  d'élasticité (Re), contrainte admissible, coefficient de sécurité,
  module de flexion (Z), flèche, porte-à-faux (console), section, épaisseur
  du commerce, plan de référence (référence, datum). He is the engineer
  and the teacher: he decides the terms; the session proposes.
- **Register.** Formal "vous", as the rest of the French site; short
  sentences, the same tone as the English.
- **Brand** stays 4TUNHub. Drawing labels inside the SVGs: translate the
  words, keep the symbols.

### Done means

- Every French Academy page shows French: path, lessons, warm-ups, More
  practice, challenges, end and streak screens. No "en anglais" note left
  where the content is now French.
- Numbers, formulas and answer bands identical to English, proved by the
  test above. Lab export rules respected.
- Tests, `tsc`, `eslint`, token check, `next build`, budget pass. The
  budget counts client JS only: lesson text rendered on the server should
  not move it, but check.
- Browser: at least one lesson per card and two challenges walked through
  in French on a phone-sized screen, typing answers with a comma.
- Build log updated with the method, the glossary and what was tested;
  commit on the branch, no push. Fortune reviews before step 5.

---

## Step 5: checks, preview, one merge

From the handover: accessibility check, branch preview, one merge.

1. Accessibility: keyboard through the path, a lesson and a challenge;
   focus visible; screen-reader names on the player (progress, sheet,
   end screen); `prefers-reduced-motion` turns every animation off;
   contrast of the amber button text.
2. Read `node_modules/next/dist/docs/` for anything new touched.
3. Push the branch (branch deploys are free) and review the branch-deploy
   URL on a real phone with Fortune: Android Chrome at least, iOS Safari
   if possible (the trail window inside the page, the answer box with the
   on-screen keyboard).
4. **Before merging, check the Netlify credits** (15 per production deploy;
   see the `4tunhub-netlify-credits` memory and `AGENTS.md`). Merge once,
   with Fortune's go-ahead.
5. After the deploy: `/en` and `/fr` path, a lesson, the practice page,
   and an old saved record (progress must carry over).

---

## Step 6: the walkthrough video, redone

Fortune: the current video "is cracking" (it stutters and jumps) and does
not show the platform well. It also shows pages from before the new path.

What exists (from the `4tunhub-walkthrough-video` memory): narrated EN and
FR videos in `C:\Users\fortu\Videos\4TUNHub\`, made by `work/walk/record3.py`
(Playwright recording of a Netlify preview) and `compose.py` (zooms,
captions, cards, synthetic voice and music). Loading waits were cut out by
hand, which is the likely source of the jumps, together with recording a
slow remote preview in real time.

Proposal for that session (to confirm with Fortune first):

- **Script first.** A short storyboard of what a new visitor needs:
  home → Academy → Engineering Thinking path → a lesson (one right answer,
  one "Not yet") → end screen and streak → More practice → language switch.
  One screen per idea, 60 to 90 seconds.
- **Record smoothly.** Film the local production build (`npm run build`,
  then the `4tunhub-prod` preview), not a remote preview: no network
  stalls. Drive the page frame by frame (fixed time steps, screenshots at
  a steady 30 or 60 frames per second) instead of real-time screen
  capture, so nothing stutters and no cuts are needed.
- **Voice.** Ask Fortune: his own recorded voice (most credible, see the
  credibility strategy), or the synthetic voices used before.
- **Both languages**, recorded after step 4b so the French video shows
  French pages.
- Where it goes: YouTube and/or the tour question on the home page
  (`src/components/TourCard.tsx`). If the site serves a file from
  `public/videos`, replacing it means a deploy: bundle it with other work.
