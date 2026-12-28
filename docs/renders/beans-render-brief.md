# Beans unwrapping machine: render brief

> **Done, 2026-12-28.** The page now shows final renders of the 2026 redesign. The web model this brief
> was written for (`model.glb`, the machine of 2023) is replaced by `model.bin`, so the cameras and
> `scripts/stand-ins` below no longer fit. Kept as a record.

_Written 2026-12-22. Page: `/projects/beans-unwrapping-machine`. Cameras: `scripts/stand-ins/shots.json`._

> 2026-12-24: the page changed. The finished files now have other names and
> sizes, and go in with `scripts/machine-pictures/import.mjs`: see "Pictures
> still to come" in `docs/visual-experience.md`. The look, the cameras and the
> open questions below still hold.

## What this is for

The project page is laid out like the pedal charger page, with five **stand-in**
frames taken from the web model (`public/3d/beans-unwrapping-machine/model.glb`).
The final renders replace them **file for file, from the same cameras**, so
nothing on the page has to move or be re-cropped.

| File | Where on the page | Frame | Shown |
|---|---|---|---|
| `beans-11` | Opening, right half of the first screen | 1600 × 1600 | cropped: 4:5 on phones, 4:3 on tablets, about 1:1 on computers |
| `beans-12` | Opening, same camera, parts apart (hover or button) | 1600 × 1600 | cropped like `beans-11` |
| `beans-13` | Problem, beside the words | 1400 × 788 | whole, never cropped |
| `beans-14` | Full-width picture between problem and approach | 1600 × 800 | cropped: 2:1, and 4:3 on phones |
| `beans-15` | Approach, beside the words | 1400 × 788 | whole, never cropped |
| `beans-hero` | Result | workshop photo | **stays a photo**: the proof is the real machine |

Deliver each at **twice** these sizes (3200 × 3200, 2800 × 1576, 3200 × 1600)
as sRGB PNG, named `beans-11.png` … `beans-15.png`. They are reduced to the
sizes above with `node scripts/stand-ins/to-webp.mjs <folder>`.

**Safe area:** in `beans-11`, `beans-12` and `beans-14` the picture is cropped
to different shapes. Keep everything that matters inside the middle 70 % of the
width and the middle 85 % of the height.

## The look: the machine as it was built, not the CAD colours

Matched to the workshop photo (`public/images/projects/beans-hero.webp`). The
CAD model is painted a bright, glossy royal blue; the built machine is not.

| Part (model name) | As built | Stand-in setting |
|---|---|---|
| Frame, legs, trough, fan housing (`blue`) | dark navy paint, matte, a little worn on edges | `#22406a`, roughness 0.6 |
| Hinged lid and its inside (`sheet`) | bare galvanised sheet, visible weld seams | `#b7babc`, metal, roughness 0.4, uneven |
| Shaft (`shaft`) | bright drawn steel | `#c3c5c7`, metal, roughness 0.3 |
| Ribs inside the lid (`dark`) | bare steel in the photo (black in the CAD) | `#a9acae`, metal |
| Pulleys, belts, motor | as in the CAD | dark grey, black, grey-blue |

The navy was read from a photo taken in dim workshop light. **The owner should
confirm the real paint colour** (a paint tin, a RAL or a daylight photo).

### Where the built machine differs from the CAD (to confirm with the owner)

Seen in the one workshop photo; nothing here is measured.

1. **Blades:** the built blades look like ribbed reinforcing bar; the CAD has
   thin smooth rods.
2. **Lid ribs:** the built lid has about four welded steel ribs; the CAD has a
   dark ribbed liner.
3. **Belt guard:** the built machine has a blue guard over the pulley end; the
   CAD shows the belts open.
4. **Outlet tray:** the built machine has a steel tray at the front, under the
   trough.

Choose for each: change the model before rendering (the render then shows the
machine as built), or keep the CAD and caption the render "3D model of the
design". Do not mix the two in one picture.

## The studio

- Background: **white seamless**, no horizon line, like the charger renders.
- Floor: white, catching a **soft contact shadow** (about 20 % dark), no reflections.
- Key light: large soft source, **about 50° to the left of the camera** and
  about 50° above the floor, warm white (5 500 K).
- Rim light: weaker, cool, from behind the machine, to separate the navy
  from the white.
- Reflections: long soft strip lights, so the galvanised lid and the shaft read
  as metal and not as grey plastic.
- Lens: vertical field of view **24°** (about **56 mm** on full frame). One lens
  for every shot.
- Exposure: whites stay white (no grey cast), the navy keeps its detail.

## The cameras

Model units are metres, Y up, as in `model.glb` (glTF). The origin is the
centre of the machine's footprint, on the floor. The machine measures
1.69 × 2.08 × 1.72 m with the lid open.

| Shot | Camera position (x, y, z) | Looks at | Distance | Height | Looks down |
|---|---|---|---|---|---|
| `beans-11` whole | 5.28, 3.87, −3.83 | 0.00, 1.33, 0.01 | 7.00 m | 3.87 m | 21° |
| `beans-12` parts apart | same as `beans-11` | same | | | |
| `beans-13` problem | 4.98, 2.47, −1.98 | 0.00, 0.98, 0.01 | 5.57 m | 2.47 m | 16° |
| `beans-14` inside, lid and lid ribs hidden | 1.82, 2.61, −0.61 | 0.00, 1.37, 0.01 | 2.29 m | 2.61 m | 33° |
| `beans-15` drive end | 1.09, 2.75, −4.74 | 0.17, 0.98, 0.01 | 5.16 m | 2.75 m | 20° |

`beans-12` uses the opening movement of the site's 3D view (the `explode`
offsets in `shots.json`, the same as `src/lib/catalog.ts`). At full opening the
motor and the belts touch the edge of the frame: in the final render, open the
parts a little less rather than moving the camera, so the two frames stay
identical.

## Also wanted

- **Turntable film**, 1920 × 1080, 12 s, one full turn, seamless loop, same
  camera height and lens as `beans-11`. It can replace
  `public/3d/beans-unwrapping-machine/turn.mp4` and the project video.
- The four catalog stills (`front`, `back`, `inside`, `open` in
  `public/3d/beans-unwrapping-machine/`, 1600 × 1200) in the same studio and
  paint, so the catalog page and the project page show one machine.

## Prompt for the render

Paste this to whoever renders (a person, Blender, KeyShot or an AI render tool),
with `model.glb` (or the SOLIDWORKS/STEP source) and this file:

> Render the beans unwrapping machine as it was actually built, not in its CAD
> colours. Frame, legs, trough and fan housing: dark navy paint, matte, slightly
> worn on the edges. Hinged lid and its inside: bare galvanised steel sheet with
> visible weld seams. Shaft: bright drawn steel. Pulleys, belts and motor as in
> the model. Place the machine standing on its four feet at the centre of a
> white seamless studio with no horizon line, on a white floor that shows only a
> soft contact shadow. Light it with one large soft warm key light about 50° to
> the left of the camera and 50° up, a weaker cool rim light from behind, and
> long soft strip reflections so the metal reads as metal. Use one lens for all
> shots: 24° vertical field of view (about 56 mm full frame). Use exactly the
> five cameras in the table (metres, Y up, origin at the centre of the footprint
> on the floor). For beans-14 hide the lid and its ribs. For beans-12 keep the
> camera of beans-11 and move the parts apart along the directions given. Output
> sRGB PNG at 3200 × 3200 (beans-11, beans-12), 2800 × 1576 (beans-13,
> beans-15) and 3200 × 1600 (beans-14). Keep the machine inside the middle 70 %
> of the width. No text, no logo, no people, no props.

## When the renders arrive

1. Run `node scripts/stand-ins/to-webp.mjs <folder>`: it overwrites `public/images/projects/beans-11.webp` … `beans-15.webp`.
2. If a size changed, update `src/lib/project-pictures.ts` (the test says so).
3. If the model was changed to match the build, keep the captions; if not,
   change "3D model" to "3D model of the design" in both dictionaries.
4. Check the page on a phone and a computer, EN and FR.
