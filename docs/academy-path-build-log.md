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
- **Bundle budget: 235.7 of 236 KB** (was 233.0 on `main`; +2.7 KB). The new code is about 0.65 KB gzip but Turbopack copies the progress modules into each of the 4 client chunks that use them. Step 2 cannot fit in 0.3 KB: removing the old Practice pages and `PathSwitch` may free some; otherwise the budget needs a justified raise in `performance-budgets.json`.
- **Steps 3–4 change part numbering.** Lessons today have 7 to 13 parts; cutting them into 5 to 8 screens means `parts[id]` of a learner halfway through a lesson must be mapped to the new split (use the record's `v` to migrate). XP already earned stays; a finished lesson may keep more part XP than the new split would give. Decide the mapping with the split.
- **Course namespacing.** Award keys use the lesson ids as they are, like `seen` and `parts`. When GD&T or SolidWorks arrive, ids must not collide across courses.
