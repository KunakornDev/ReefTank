"""Bakes the clownfish's skin (colour and normal map) in Blender.

Reads color.png, normal.png and mask.png beside this file (the painted skin
and the outline of the body, as skin.js draws them) and writes color_out.png
and normal_out.png there, which become assets/clown-*.webp at 1536 x 1254. Runs from Blender's Text Editor
(Alt+P) or headless:  blender -b -P fish_bake.py
"""
import os

import bpy

HERE = os.path.dirname(os.path.abspath(bpy.context.space_data.text.filepath
                                       if getattr(bpy.context.space_data, "text", None) else __file__))
S_MIN, S_MAX, Y_MIN, Y_MAX = -0.06, 1.46, -0.62, 0.62  # as in sideView.js
SIZE = (2048, 1672)
SCALES = 46.0  # to a body length

scene = bpy.data.scenes.new("fish_bake")
window = bpy.context.window
if window:
    window.scene = scene
width, height = S_MAX - S_MIN, Y_MAX - Y_MIN

mesh = bpy.data.meshes.new("skin")
mesh.from_pydata([(S_MIN, Y_MIN, 0), (S_MAX, Y_MIN, 0), (S_MAX, Y_MAX, 0), (S_MIN, Y_MAX, 0)],
                 [], [(0, 1, 2, 3)])
for loop, uv in zip(mesh.uv_layers.new().data, [(0, 0), (1, 0), (1, 1), (0, 1)]):
    loop.uv = uv
plane = bpy.data.objects.new("skin", mesh)
scene.collection.objects.link(plane)

material = bpy.data.materials.new("skin")
material.use_nodes = True
mesh.materials.append(material)
tree = material.node_tree
tree.nodes.clear()


def node(kind, **values):
    made = tree.nodes.new(kind)
    for key, value in values.items():
        setattr(made, key, value)
    return made


def link(source, target):
    tree.links.new(source, target)


def math(operation, a, b=None, clamp=False):
    made = node("ShaderNodeMath", operation=operation, use_clamp=clamp)
    for index, value in enumerate((a, b)):
        if value is None:
            continue
        if isinstance(value, (int, float)):
            made.inputs[index].default_value = value
        else:
            link(value, made.inputs[index])
    return made.outputs[0]


def ramp(value, low, high, out_low=0.0, out_high=1.0):
    made = node("ShaderNodeMapRange", interpolation_type="SMOOTHSTEP")
    link(value, made.inputs["Value"])
    for name, number in (("From Min", low), ("From Max", high), ("To Min", out_low), ("To Max", out_high)):
        made.inputs[name].default_value = number
    return made.outputs["Result"]


def image(name, colorspace):
    picture = bpy.data.images.load(os.path.join(HERE, name), check_existing=False)
    picture.colorspace_settings.name = colorspace
    made = node("ShaderNodeTexImage", image=picture, extension="EXTEND")
    return made.outputs["Color"]


position = node("ShaderNodeNewGeometry").outputs["Position"]


def noise(scale, detail=2.0, stretch=None):
    vector = position
    if stretch:
        squeeze = node("ShaderNodeVectorMath", operation="MULTIPLY")
        link(position, squeeze.inputs[0])
        squeeze.inputs[1].default_value = stretch
        vector = squeeze.outputs[0]
    made = node("ShaderNodeTexNoise")
    made.inputs["Scale"].default_value = scale
    made.inputs["Detail"].default_value = detail
    link(vector, made.inputs["Vector"])
    return made.outputs["Fac"]


colour = image("color.png", "sRGB")
painted_normal = image("normal.png", "Non-Color")
body = image("mask.png", "Non-Color")

# Scales: overlapping, each rising toward its free rear edge.
cells = node("ShaderNodeTexVoronoi", voronoi_dimensions="2D")
cells.inputs["Scale"].default_value = SCALES
cells.inputs["Randomness"].default_value = 0.35
link(position, cells.inputs["Vector"])
offset = node("ShaderNodeVectorMath", operation="SUBTRACT")
link(position, offset.inputs[0])
link(cells.outputs["Position"], offset.inputs[1])
split = node("ShaderNodeSeparateXYZ")
link(offset.outputs[0], split.inputs[0])
rise = ramp(math("MULTIPLY", split.outputs["X"], SCALES), -0.55, 0.55)
away = cells.outputs["Distance"]
# The head has skin, not scales.
s = node("ShaderNodeSeparateXYZ")
link(position, s.inputs[0])
scaled = math("MULTIPLY", body, ramp(s.outputs["X"], 0.2, 0.34))

shade = math("ADD", 1.0, math("MULTIPLY", math("SUBTRACT", noise(7.0, 4.0), 0.5), 0.34))
shade = math("ADD", shade, math("MULTIPLY", scaled, math("MULTIPLY", math("SUBTRACT", rise, 0.55), 0.16)))
split_colour = node("ShaderNodeSeparateColor")
link(cells.outputs["Color"], split_colour.inputs[0])
shade = math("ADD", shade, math("MULTIPLY", scaled, math("MULTIPLY", math("SUBTRACT", split_colour.outputs[0], 0.5), 0.13)))
# Pigment cells: fine dark freckles, thickest along the back.
freckles = math("MULTIPLY", ramp(noise(125.0, 1.0), 0.6, 0.7),
                ramp(s.outputs["Y"], -0.18, 0.24, 0.12, 0.5))
shade = math("SUBTRACT", shade, math("MULTIPLY", body, freckles))
# Fins: the membrane is streaked along its rays.
streaks = noise(1.0, 3.0, (16.0, 85.0, 1.0))
shade = math("ADD", shade, math("MULTIPLY", math("SUBTRACT", 1.0, body),
                                math("MULTIPLY", math("SUBTRACT", streaks, 0.5), 0.5)))

mottled = node("ShaderNodeVectorMath", operation="SCALE")
link(colour, mottled.inputs[0])
link(shade, mottled.inputs["Scale"])

height_of_skin = math("MULTIPLY", scaled, math("ADD", math("MULTIPLY", rise, 0.8),
                                               math("MULTIPLY", ramp(away, 0.3, 0.7), -0.35)))
height_of_skin = math("ADD", height_of_skin, math("MULTIPLY", noise(90.0, 3.0), 0.3))

tangent = node("ShaderNodeNormalMap", space="TANGENT")
tangent.inputs["Strength"].default_value = 0.9
link(painted_normal, tangent.inputs["Color"])
bump = node("ShaderNodeBump")
bump.inputs["Strength"].default_value = 0.4
bump.inputs["Distance"].default_value = 0.006
link(height_of_skin, bump.inputs["Height"])
link(tangent.outputs["Normal"], bump.inputs["Normal"])

out = node("ShaderNodeOutputMaterial")
emission = node("ShaderNodeEmission")
link(mottled.outputs[0], emission.inputs["Color"])
principled = node("ShaderNodeBsdfPrincipled")
link(bump.outputs["Normal"], principled.inputs["Normal"])

scene.render.engine = "CYCLES"
scene.cycles.samples = 16
scene.render.bake.margin = 8
# The graphics processor, where there is one.
try:
    preferences = bpy.context.preferences.addons["cycles"].preferences
    preferences.compute_device_type = "METAL"
    preferences.get_devices()
    for device in preferences.devices:
        device.use = True
    scene.cycles.device = "GPU"
except Exception:
    scene.cycles.device = "CPU"

for name, kind, shader, colorspace in (("color_out", "EMIT", emission, "sRGB"),
                                       ("normal_out", "NORMAL", principled, "Non-Color")):
    target = bpy.data.images.new(name, *SIZE, alpha=False)
    target.colorspace_settings.name = colorspace
    holder = node("ShaderNodeTexImage", image=target)
    tree.nodes.active = holder
    link(shader.outputs[0], out.inputs["Surface"])
    for obj in scene.collection.objects:
        obj.select_set(True, view_layer=scene.view_layers[0])
    scene.view_layers[0].objects.active = plane
    with bpy.context.temp_override(scene=scene, view_layer=scene.view_layers[0],
                                   object=plane, active_object=plane, selected_objects=[plane]):
        bpy.ops.object.bake(type=kind)
    target.filepath_raw = os.path.join(HERE, name + ".png")
    target.file_format = "PNG"
    target.save()
    print("saved", target.filepath_raw)

with open(os.path.join(HERE, "done.txt"), "w") as note:
    note.write(f"{bpy.app.version_string} {scene.cycles.device}\n")
