"""
White-studio stills of the helical reducer (REV A), for the project page.

Run with Blender 4.5, on the owner's animation scene (never saved back),
one shot per Blender run (the explode moves are not undone between shots):
  bash render-all.sh <out dir> [--preview]
or by hand:
  blender -b <reducteur_animation_final.blend> --python render.py -- <shots.json> <out dir> <shot> [--preview]

Each shot takes the parts' pose and the cutaway from one animation frame,
then frames them with its own camera, on a white seamless studio with a
soft contact shadow, so the picture melts into the page like the pedal
charger's renders.
"""
import bpy, json, math, os, sys
from mathutils import Matrix, Vector

argv = sys.argv[sys.argv.index("--") + 1:]
preview = "--preview" in argv
argv = [a for a in argv if a != "--preview"]
cfg = json.load(open(argv[0], encoding="utf-8"))
out = argv[1]
only = set(argv[2:])
os.makedirs(out, exist_ok=True)

s = bpy.context.scene
keep = {o.name for c in ("Assemblage", "Coupe") for o in bpy.data.collections[c].all_objects}
for o in bpy.data.objects:
    if o.type == "LIGHT" or (o.type == "MESH" and o.name not in keep):
        o.hide_render = True  # the graphite floor, backdrop and old lights

# --- render settings
s.render.engine = "CYCLES"
cy = s.cycles
cy.samples = 48 if preview else cfg.get("samples", 384)
cy.use_adaptive_sampling = True
cy.use_denoising = True
cy.denoiser = "OPENIMAGEDENOISE"
cy.use_light_tree = True
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "OPTIX"
    prefs.get_devices()
    if any(d.type != "CPU" for d in prefs.devices):
        for d in prefs.devices: d.use = True
        cy.device = "GPU"
except Exception:
    pass
s.render.film_transparent = True
s.view_settings.view_transform = "AgX"
s.view_settings.look = cfg.get("look", "AgX - Base Contrast")
s.view_settings.exposure = cfg.get("exposure", 0.0)
s.render.image_settings.file_format = "PNG"
s.render.image_settings.color_mode = "RGBA"  # flattened onto white by to-webp.mjs

# --- world: white, lights the metal reflections only (the camera sees the composite)
w = bpy.data.worlds.new("Studio_white")
w.use_nodes = True
bg = w.node_tree.nodes["Background"]
bg.inputs[0].default_value = (1, 1, 1, 1)
bg.inputs[1].default_value = cfg.get("world", 0.55)
s.world = w

def named(names):
    """Parts by exact name; "Vis_M8*" takes Vis_M8, Vis_M8.001, .002 ..."""
    out = []
    for n in names:
        if n.endswith("*"):
            out += [o for o in bpy.data.objects if o.name in keep and (o.name == n[:-1] or o.name.startswith(n[:-1] + "."))]
        elif n in bpy.data.objects and n in keep:
            out.append(bpy.data.objects[n])
    return out

# paint: the housing and covers are painted cast iron, not metal (charger rule 4)
for mname, m in cfg.get("paint", {}).items():
    mat = bpy.data.materials.get(mname)
    if not mat: continue
    n = mat.node_tree.nodes.get("Principled BSDF")
    for k in ("Base Color", "Metallic"):  # these come in through nodes: cut them
        for l in list(n.inputs[k].links): mat.node_tree.links.remove(l)
    n.inputs["Base Color"].default_value = (*m["color"], 1)
    n.inputs["Metallic"].default_value = m["metallic"]
    n.inputs["Roughness"].default_value = m["roughness"]
    if "coat" in m: n.inputs["Coat Weight"].default_value = m["coat"]

def freeze():
    """Bake the frame's pose and visibility, then drop the animation: the
    render re-reads the keys and would undo every move and hide."""
    obs = list(bpy.data.objects)
    state = {o.name: (o.matrix_world.copy(), o.hide_render) for o in obs}
    for o in obs:
        o.animation_data_clear()
    depth = lambda o: 0 if o.parent is None else 1 + depth(o.parent)
    for o in sorted(obs, key=depth):
        m, h = state[o.name]
        o.matrix_world = m
        o.hide_render = h
        bpy.context.view_layer.update()

def shift(o, d):
    """Move in world space: the shafts hang under turning 'Axe_*' empties."""
    o.matrix_world = Matrix.Translation(Vector(d)) @ o.matrix_world

def xspan(objs):
    xs = [(o.matrix_world @ Vector(v)).x for o in objs for v in o.bound_box]
    return min(xs), max(xs)

def explode(sh):
    """move: {part: [dx,dy,dz]}; seq: parts placed one after the other along the shaft axis."""
    for n, d in sh.get("move", {}).items():
        for o in named([n]): shift(o, d)
    bpy.context.view_layer.update()
    for q in sh.get("seq", []):
        cur, sgn, gap = q["start"], q["dir"], q["gap"]
        lift = Vector((0, q.get("dy", 0), q.get("dz", 0)))
        last = Vector()
        for it in q["items"]:
            if isinstance(it, dict):  # keys etc.: follow the part before, lifted
                for o in named(it["names"]): shift(o, last + lift + Vector((0, 0, it["lift"])))
                continue
            objs = named(it)
            lo, hi = xspan(objs)
            dx = (cur - hi) if sgn < 0 else (cur - lo)
            last = Vector((dx, 0, 0))
            for o in objs: shift(o, last + lift)
            cur = (cur - (hi - lo) - gap) if sgn < 0 else (cur + (hi - lo) + gap)
    bpy.context.view_layer.update()

def area(name, loc, target, size, energy, temp):
    d = bpy.data.lights.new(name, "AREA")
    d.shape = "RECTANGLE"; d.size, d.size_y = size
    d.energy = energy
    d.use_shadow = True
    d.color = temp
    o = bpy.data.objects.new(name, d)
    s.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o

floor = None
cam_data = bpy.data.cameras.new("Shot")
cam = bpy.data.objects.new("Shot", cam_data)
s.collection.objects.link(cam)
s.camera = cam
lights = []

def bbox(objs):
    mn = Vector((1e9,) * 3); mx = Vector((-1e9,) * 3)
    for o in objs:
        for v in o.bound_box:
            p = o.matrix_world @ Vector(v)
            mn = Vector(map(min, mn, p)); mx = Vector(map(max, mx, p))
    return mn, mx

for name, sh in cfg["shots"].items():
    if only and name not in only:
        continue
    s.frame_set(sh["frame"])
    freeze()
    home = {o.name: o.matrix_world.copy() for o in bpy.data.objects if o.name in keep}
    explode(sh)
    vis = [o for o in bpy.data.objects if o.name in keep and o.type == "MESH" and not o.hide_render]
    hidden = [o for o in named(sh.get("hide", [])) if o in vis]
    for o in hidden: o.hide_render = True
    vis = [o for o in vis if not o.hide_render]
    if os.environ.get("RDBG"):  # where every part ended up
        for o in vis:
            a, b = bbox([o]); print("DBG", name, o.name, round(a.x, 3), round(b.x, 3), round(a.z, 3), round(b.z, 3))
        if os.environ["RDBG"] == "only": continue
    mn, mx = bbox(vis)
    size = mx - mn
    # floor under the lowest part, shadow catcher
    if floor is None:
        bpy.ops.mesh.primitive_plane_add(size=40)
        floor = bpy.context.active_object
        floor.is_shadow_catcher = True
    floor.location.z = sh.get("floor", mn.z)
    t = Vector(sh["at"]) if "at" in sh else mn + Vector([size[i] * sh["target"][i] for i in range(3)])
    az, pol = math.radians(sh["az"]), math.radians(sh["pol"])
    r = sh["dist"]
    loc = t + r * Vector((math.sin(pol) * math.sin(az), -math.sin(pol) * math.cos(az), math.cos(pol)))
    cam.location = loc
    cam.rotation_euler = (t - loc).to_track_quat("-Z", "Y").to_euler()
    cam_data.lens = sh.get("lens", 56)
    cam_data.sensor_fit = "VERTICAL"; cam_data.sensor_height = 24
    # lights follow the camera: key 50 deg left and up, fill right, rim behind
    for o in lights: bpy.data.objects.remove(o)
    def around(daz, dpol, dist):
        a = az + math.radians(daz); p = math.radians(dpol)
        return t + dist * Vector((math.sin(p) * math.sin(a), -math.sin(p) * math.cos(a), math.cos(p)))
    L = cfg["lights"]
    k = sh.get("light_scale", 1.0)  # a wide shot needs the studio further out, same look
    e = k * k
    lights = [
        area("Key", around(-50, 40, 1.6 * k), t, (1.2 * k, 0.9 * k), L["key"] * e, (1.0, 0.97, 0.93)),
        area("Fill", around(70, 60, 1.8 * k), t, (1.6 * k, 1.6 * k), L["fill"] * e, (0.95, 0.97, 1.0)),
        area("Rim", around(165, 35, 1.5 * k), t, (0.4 * k, 1.4 * k), L["rim"] * e, (0.92, 0.95, 1.0)),
        area("Top", t + Vector((0, 0, 1.8 * k)), t, (1.8 * k, 1.8 * k), L["top"] * e, (1, 1, 1)),
    ]
    W, H = sh["size"]
    f = 0.3 if preview else 1.0
    s.render.resolution_x, s.render.resolution_y = int(W * f), int(H * f)
    s.render.resolution_percentage = 100
    s.render.filepath = os.path.join(out, name + ".png")
    bpy.ops.render.render(write_still=True)
    print("WROTE", name, "min", tuple(round(x, 3) for x in mn), "max", tuple(round(x, 3) for x in mx))
    for o in hidden: o.hide_render = False
    for n, m in home.items(): bpy.data.objects[n].matrix_world = m
    s.frame_set(sh["frame"])
