# Academy path: what comes next (handover, 2026-12-12)

Read this first in a new session, then `docs/academy-path-build-log.md`
(steps 1 to 4b, every decision and what was and wasn't tested).

## Where things stand

- Steps 1 to 6 are built, approved by Fortune and live since
  pull request 16 (2026-12-12): the path, the lesson player, the French
  version, the final checks and the new tour videos. Details: build log.

## What is left

1. **`/blueprint` and `docs/PROJECT-STATE.md`** record this release
   since 2026-12-12, on branch `claude/academy-path-data-model-c33bad` only.
   `/blueprint` goes live with the next batch merged to `main`.
2. **The old tour videos** on YouTube (`nzFCsygr2Do`, `6s9JhQwasJU`):
   deleted on 2026-12-12 at Fortune's request.
3. **Never tested:** Safari, Firefox, a real screen reader.

---

## Step 4b: the French version (done 2026-12-12)

Built; method, glossary, tests and open points are in the build log. What
the next session needs to know:

- **The French lives in the Lab**, on its `main` since 2026-12-12
  (2a80b28). An export from there gives exactly the committed JSON.
  Pushing the Lab's `main` rebuilds the Lab's own site on Cloudflare Pages
  (`docs/cloudflare-setup.md` there), so it needs Fortune's go-ahead.
- **To correct a French sentence:** edit `paths/branch-1/lessons/<id>.fr.yaml`
  in the Lab, run its `tests.test_026_path` from `checker/`, then
  `python scripts/export-lab-path.py --lab <Lab folder>` and `npm test` here.
  Never edit the JSON.
