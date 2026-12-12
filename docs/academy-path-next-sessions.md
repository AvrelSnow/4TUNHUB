# Academy path: what comes next (handover, 2026-12-12)

Read this first in a new session, then `docs/academy-path-build-log.md`
(steps 1 to 4b, every decision and what was and wasn't tested).

## Where things stand

- Branch `claude/academy-path-data-model-c33bad`, worktree
  `C:\4TUNHUB.com\.claude\worktrees\academy-path-data-model-c33bad`.
  Work there. Pushed 2026-12-12; no PR yet.
- Steps 1–4 are done and committed: XP and streak, the winding path in its
  scroll window, the More practice page, the lesson player, and all 13
  lessons cut into 5 to 8 screens (`src/lib/lesson-screens.ts`).
- Step 4b is done: the Academy path is fully in French. Fortune read it and
  approved it (2026-12-12). Step 5 is under way (build log).
- 153/153 tests, build OK, client JS 239.4 / 246 KB.
- The worktree's local `main` ref is stale (4ffec8a). Compare and merge
  against `origin/main` after `git fetch`.

## The order Fortune agreed

| Step | What | Session |
|---|---|---|
| **4b** | The French version: everything a French visitor sees in the Academy, lessons included | **done and approved 2026-12-12** |
| **5** | Final checks, branch preview, one merge to `main` | chat 1 if it still has room, otherwise new chat 2 |
| **6** | A new walkthrough video of the platform, recorded on the live site | its own chat, after step 5 |

The video comes last because it films the pages: recorded before the
merge, it would show the old path or need recording again.

---

## Step 4b: the French version (done 2026-12-12)

Built; method, glossary, tests and open points are in the build log. What
the next session needs to know:

- **The French lives in the Lab**, branch `claude/path-french`, worktree
  `C:\4TUNHUBLAB.COM\.claude\worktrees\path-french`, not merged or pushed.
  Pushing the Lab's `main` rebuilds the Lab's own site on Cloudflare Pages
  (`docs/cloudflare-setup.md` there), so it needs Fortune's go-ahead.
- **Merge the Lab branch before anyone re-exports from the Lab's `main`.**
  Until then the export stops with an error there (no French lessons), and
  must be run with `--lab` pointing at the worktree above. The site build
  itself does not need the Lab: the JSON is committed.
- **To correct a French sentence:** edit `paths/branch-1/lessons/<id>.fr.yaml`
  in the Lab, run its `tests.test_026_path` from `checker/`, then
  `python scripts/export-lab-path.py --lab <Lab folder>` and `npm test` here.
  Never edit the JSON.

---

## Step 5: checks, preview, one merge

From the handover: accessibility check, branch preview, one merge.

1. Accessibility: keyboard through the path, a lesson and a challenge;
   focus visible; screen-reader names on the player (progress, sheet,
   end screen); `prefers-reduced-motion` turns every animation off;
   contrast of the amber button text.
2. Read `node_modules/next/dist/docs/` for anything new touched.
3. Open a pull request: **Netlify builds previews from pull requests only,
   a pushed branch alone builds nothing** (checked 2026-12-12). Previews are
   free. Review its `deploy-preview-<n>--4tunhub.netlify.app` on a real phone with Fortune: Android Chrome at least, iOS Safari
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
