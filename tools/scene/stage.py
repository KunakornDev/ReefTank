"""The whole scene, lit: what the camera sees and what is baked for the page."""

import bpy

from lib import *

PARTS = ("room", "rock", "sand", "corals", "polyps", "algae", "anemone", "animals")

# Things in the room. The lamp's rippling light is for the tank; these get the same light, still.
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


def assemble(parts=PARTS, brightness=0.4, turn=200.0):
    """Loads the parts into an empty scene and lights them. Returns the scene."""
    fresh()
    sc = bpy.context.scene
    for p in parts:
        with bpy.data.libraries.load(ROOT + f"parts/{p}.blend") as (s, d):
            d.collections = [p]
        sc.collection.children.link(d.collections[0])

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
    mp.inputs["Rotation"].default_value[2] = math.radians(turn)
    nt.links.new(mp.outputs[0], e.inputs[0])
    b = N("ShaderNodeBackground")
    b.inputs[1].default_value = brightness
    nt.links.new(e.outputs[0], b.inputs[0])
    o = N("ShaderNodeOutputWorld")
    nt.links.new(b.outputs[0], o.inputs[0])
    return sc


def use_cycles(sc, samples, bounces=14):
    sc.render.engine = "CYCLES"
    cy = sc.cycles
    cy.device = "CPU"
    cy.samples = samples
    cy.use_adaptive_sampling = True
    cy.adaptive_threshold = 0.02
    cy.use_denoising = True
    cy.denoiser = "OPENIMAGEDENOISE"
    cy.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    # In tiles, Cycles lets go of the scene before it cleans up the picture: 8 GB of memory will do.
    cy.use_auto_tile = True
    cy.tile_size = 640
    cy.max_bounces = bounces
    cy.diffuse_bounces = 4
    cy.glossy_bounces = 6
    cy.transmission_bounces = bounces
    cy.transparent_max_bounces = 24
    cy.volume_bounces = 0
    cy.caustics_reflective = False
    cy.caustics_refractive = False
    cy.blur_glossy = 0.5
    cy.sample_clamp_indirect = 6
    cy.sample_clamp_direct = 0
