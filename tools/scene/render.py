"""Puts the parts together, lights the room and takes a picture.

    python3 tools/scene/render.py --w 800 --h 600 --spp 32 --out draft.png

Eye, target and focus are in tank coordinates, so any view can be tried.
"""

import argparse, time

CALLED_FROM = __import__("os").getcwd()
from lib import *

ap = argparse.ArgumentParser()
A = ap.add_argument
A("--parts", default="room,rock,sand,corals,polyps,algae,anemone,animals")
A("--out", default="draft.png")
A("--w", type=int, default=800)
A("--h", type=int, default=600)
A("--spp", type=int, default=48)
A("--eye", default="1.7,3.9,12.2")
A("--at", default=".30,3.05,0")
A("--fov", type=float, default=41.0)
A("--f", type=float, default=4.0)
A("--focus", default=".3,2,0.6")
A("--env", type=float, default=0.4)
A("--rot", type=float, default=200.0)
A("--expo", type=float, default=0.15)
A("--look", default="AgX - Medium High Contrast")
A("--blend")
A("--crop")
A("--noglass", action="store_true")
A("--only")
A("--bounces", type=int, default=14)
a = ap.parse_args()
a.out = os.path.join(CALLED_FROM, a.out)
a.blend = a.blend and os.path.join(CALLED_FROM, a.blend)
V3 = lambda s: [float(x) for x in s.split(",")]
fresh()
sc = bpy.context.scene
for p in a.parts.split(","):
    with bpy.data.libraries.load(ROOT + f"parts/{p}.blend") as (s, d):
        d.collections = [p]
    sc.collection.children.link(d.collections[0])
if a.noglass:
    for o in bpy.data.objects:
        if (
            o.data
            and getattr(o.data, "materials", None)
            and o.data.materials
            and o.data.materials[0]
            and o.data.materials[0].name.startswith(("Glass", "WaterTop", "WaterBody"))
        ):
            o.hide_render = True
OUT = (
    "Table",
    "Wall",
    "Skirt",
    "Frame",
    "Print",
    "BackFilm",
    "Pot",
    "Leaves",
    "Stems",
    "Soil",
    "Shade",
    "Pole",
    "Jar",
    "Arms",
    "Lamp",
    "Fin",
    "Puck",
    "Diode",
    "Clamp",
)
inn, oth = bpy.data.collections.new("InTank"), bpy.data.collections.new("OutTank")
for o in list(sc.collection.all_objects):
    if o.type == "MESH":
        (oth if o.name.startswith(OUT) else inn).objects.link(o)
bpy.data.objects["Key"].light_linking.receiver_collection = inn
bpy.data.objects["KeyPlain"].light_linking.receiver_collection = oth
for n_ in ("BackFilm", "Shade"):
    oth.objects.unlink(bpy.data.objects[n_])
w = bpy.data.worlds.new("Room")
sc.world = w
w.use_nodes = True
nt = w.node_tree
nt.nodes.clear()
N = nt.nodes.new
e = N("ShaderNodeTexEnvironment")
e.image = bpy.data.images.load(ROOT + "tex/apartment.exr")
mp = N("ShaderNodeMapping")
tc = N("ShaderNodeTexCoord")
nt.links.new(tc.outputs["Generated"], mp.inputs[0])
mp.inputs["Rotation"].default_value[2] = math.radians(a.rot)
nt.links.new(mp.outputs[0], e.inputs[0])
b = N("ShaderNodeBackground")
b.inputs[1].default_value = a.env
nt.links.new(e.outputs[0], b.inputs[0])
o = N("ShaderNodeOutputWorld")
nt.links.new(b.outputs[0], o.inputs[0])


def camera(name, eye, at, fov, f, focus):
    c = bpy.data.cameras.new(name)
    o = bpy.data.objects.new(name, c)
    sc.collection.objects.link(o)
    eye, at, focus = (Vector(B(V3(v))) for v in (eye, at, focus))
    o.location = eye
    o.rotation_euler = (at - eye).to_track_quat("-Z", "Y").to_euler()
    c.sensor_fit = "VERTICAL"
    c.sensor_height = 24
    c.lens = 12 / math.tan(math.radians(fov) / 2)
    c.dof.use_dof = f > 0
    c.dof.focus_distance = (focus - eye).length
    c.dof.aperture_fstop = max(f, 0.1) / 10.0  # one unit is 10 cm; the lens is in mm of a 1 m world
    c.clip_start = 0.05
    c.clip_end = 200
    return o


sc.camera = camera("Camera", a.eye, a.at, a.fov, a.f, a.focus)
if a.only:
    for o_ in bpy.data.objects:
        if o_.type == "LIGHT" and o_.name != a.only:
            o_.hide_render = True
sc.render.engine = "CYCLES"
cy = sc.cycles
cy.device = "CPU"
cy.samples = a.spp
cy.use_adaptive_sampling = True
cy.adaptive_threshold = 0.02
cy.use_denoising = True
cy.denoiser = "OPENIMAGEDENOISE"
cy.denoising_input_passes = "RGB_ALBEDO_NORMAL"
# In tiles, Cycles lets go of the scene before it cleans up the picture: 8 GB of memory will do.
cy.use_auto_tile = True
cy.tile_size = 640
cy.max_bounces = a.bounces
cy.diffuse_bounces = 4
cy.glossy_bounces = 6
cy.transmission_bounces = a.bounces
cy.transparent_max_bounces = 24
cy.volume_bounces = 0
cy.caustics_reflective = False
cy.caustics_refractive = False
cy.blur_glossy = 0.5
cy.sample_clamp_indirect = 6
cy.sample_clamp_direct = 0
sc.render.resolution_x = a.w
sc.render.resolution_y = a.h
sc.render.film_transparent = False
sc.render.use_persistent_data = False
if a.crop:
    x0, x1, y0, y1 = V3(a.crop)
    r = sc.render
    r.use_border = True
    r.use_crop_to_border = True
    r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0, x1, 1 - y1, 1 - y0
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = a.look
sc.view_settings.exposure = a.expo
sc.render.image_settings.file_format = "PNG"
sc.render.filepath = a.out
if a.blend:
    import pack

    camera("Camera close", ".95,2.95,6.7", ".42,1.62,.3", 27, 7, "1.0,2.2,.7")
    pack.save(a.blend)
if a.spp:
    t = time.time()
    bpy.ops.render.render(write_still=True)
    print("RENDERED", round(time.time() - t), "s")
