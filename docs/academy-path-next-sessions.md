# Academy path: what comes next (handover, 2026-12-12)

Read this first in a new session, then `docs/academy-path-build-log.md`
(steps 1 to 4b, every decision and what was and wasn't tested).

## Where things stand

- Steps 1 to 6 are built, approved by Fortune and go to `main` together in
  pull request 16 (2026-12-12): the path, the lesson player, the French
  version, the final checks and the new tour videos. Details: build log.

## What is left

1. **The Lab branch `claude/path-french`** (see below): not pushed, not
   merged. Needs Fortune's go-ahead.
2. **The old tour videos** on YouTube (`nzFCsygr2Do`, `6s9JhQwasJU`): no
   longer used once PR 16 is live. Fortune may delete them.
3. **Never tested:** Safari, Firefox, a real screen reader.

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
