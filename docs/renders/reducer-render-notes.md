# Helical reducer: page renders

The reducer project page now follows the pedal charger's layout: a white
studio, each picture shown whole, the opening turning into an exploded view
on hover. These five pictures are **final Cycles renders**, not stand-ins.

| File | Size | Where on the page | What it shows |
|---|---|---|---|
| `reducer-11` | 1600 × 1600 | Opening | The redesigned unit (REV A), closed |
| `reducer-12` | 1600 × 1600 | Opening, on hover | Same camera: the covers out, both shaft assemblies out along the axis, the intermediate shaft lifted |
| `reducer-13` | 1400 × 788 | The problem, right, whole | Every part laid out along its shaft: "a set of parts" |
| `reducer-14` | 1600 × 800 | Full-width plate | Cutaway, close: the two helical stages in mesh |
| `reducer-15` | 1400 × 788 | The approach, left, whole | Cutaway, whole unit: shafts, bearings, seals in place |

The result has no picture: the improved version is not built, so the page
says so in words (like the charger).

## Source
- Scene: the REV A animation file, `production/anim_revA/blender/reducteur_animation_final.blend`
  on the owner's D: drive. It is only read; nothing is saved back.
- REV A is the improved version: it has the filling cover, the breather, the
  spacers and shims. Shot 11–13 take the pose at frame 1; 14–15 take the
  animation's cutaway at frame 541.
- The full strip (13) and the exploded view (12) are made in the script, not
  in the animation: the animation only lifts away the cut half of the housing.
  Directions follow the project's exploded drawing (housing fixed, covers and
  screws along the axis, input and output shafts out to their sides,
  intermediate shaft up, keys lifted). That drawing stays private.

## How to rebuild
```
bash scripts/reducer-renders/render-all.sh <out folder>            # full quality
bash scripts/reducer-renders/render-all.sh <out folder> --preview  # 30 % size, 48 samples
node scripts/reducer-renders/to-webp.mjs <out folder>
```
One Blender run per shot: the explode moves are not undone between shots.
Every camera, move and light is in `shots.json`.

## Look
- White seamless studio, film transparent, shadow catcher floor, flattened
  onto white; the outer 4 % fades to pure white so the edge matches the page.
- Lights follow each camera: key 50° left and 50° up, fill right, rim behind,
  soft top. Wide shots scale the studio out (`light_scale`) so the shadows keep
  their shape.
- AgX, High Contrast look, exposure −1.5, white world at 0.2 (it lights the
  steel reflections; at higher values the dark housing turns pale grey).
- Housing and covers: painted cast iron, metallic 0, near-black, light coat.
  **This is a choice for a design that is not built**, not a known paint
  colour. The steel parts keep the animation's materials.
- Lens 56 mm equivalent (24 mm vertical sensor), the same for every shot.

## Traps met
1. The shafts hang under turning empties (`Axe_rapide`, `Axe_lent`,
   `Axe_intermediaire`): moves are made in world space.
2. Many parts carry animation keys. The render re-reads them and undoes any
   move or hide, so each shot bakes its frame and drops the animation first.
3. A name like `Roulement_7210B` must not also catch `Roulement_7210B.001`:
   groups are written `Vis_M8*`.

## State, 2026-12-22: paused
- Previews checked at 30 % size; **no final render made yet**. The first full-quality
  shot (384 samples, 1600 × 1600) was still running after about 25 minutes, so the
  owner stopped the run. Plan a time for it, or lower `samples` in `shots.json`
  (128 with the denoiser is likely enough on a white studio; check one shot first).
- The page change is kept as `docs/renders/reducer-page.patch` and is **not applied**,
  because it points to pictures that do not exist yet. To finish:
  1. `bash scripts/reducer-renders/render-all.sh <out folder>`
  2. `node scripts/reducer-renders/to-webp.mjs <out folder>`
  3. `git apply docs/renders/reducer-page.patch`
  4. `npm test` and `npm run check`, look at EN and FR, phone size, then push to the PR branch.
