"""Takes the grain out of a baked picture, with the denoiser that Blender brings along."""

import os

import bpy
import numpy as np


def image(name, pixels):
    h, w = pixels.shape[:2]
    i = bpy.data.images.new(name, w, h, float_buffer=True, alpha=False)
    i.colorspace_settings.name = "Non-Color"
    out = np.ones((h, w, 4), np.float32)
    out[..., :3] = pixels
    i.pixels.foreach_set(out.ravel())
    i.pack()
    return i


def cleaned(light, pigment, folder, tile=1024, lap=64):
    """`pigment` tells the denoiser what is pattern and not noise. Tile by tile, which takes less memory."""
    out = np.empty_like(light)
    h, w = light.shape[:2]
    for y in range(0, h, tile):
        for x in range(0, w, tile):
            y0, x0 = max(y - lap, 0), max(x - lap, 0)
            part = (slice(y0, y + tile + lap), slice(x0, x + tile + lap))
            done = clean_tile(light[part], pigment[part], folder)
            out[y : y + tile, x : x + tile] = done[y - y0 :, x - x0 :][:tile, :tile]
    return out


def clean_tile(light, pigment, folder):
    h, w = light.shape[:2]
    sc = bpy.data.scenes.new("clean")
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.render.engine = "BLENDER_WORKBENCH"
    sc.camera = bpy.data.objects.new("c", bpy.data.cameras.new("c"))
    sc.collection.objects.link(sc.camera)
    sc.view_settings.view_transform = "Raw"
    tree = bpy.data.node_groups.new("clean", "CompositorNodeTree")
    tree.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    sc.compositing_node_group = tree
    sources = []
    for name, pixels in (("light", light), ("pigment", pigment)):
        node = tree.nodes.new("CompositorNodeImage")
        node.image = image(name, pixels)
        sources.append(node)
    denoise = tree.nodes.new("CompositorNodeDenoise")
    out = tree.nodes.new("NodeGroupOutput")
    tree.links.new(sources[0].outputs[0], denoise.inputs["Image"])
    tree.links.new(sources[1].outputs[0], denoise.inputs["Albedo"])
    tree.links.new(denoise.outputs[0], out.inputs[0])
    path = os.path.join(folder, "cleaned.exr")
    sc.render.image_settings.file_format = "OPEN_EXR"
    sc.render.image_settings.color_depth = "32"
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True, scene=sc.name)
    made = bpy.data.images.load(path)
    made.colorspace_settings.name = "Non-Color"
    result = np.empty(w * h * made.channels, np.float32)
    made.pixels.foreach_get(result)
    result = result.reshape(h, w, made.channels)[..., :3]
    os.remove(path)
    bpy.data.images.remove(made)
    for node in sources:
        bpy.data.images.remove(node.image)
    bpy.data.scenes.remove(sc)
    bpy.data.node_groups.remove(tree)
    return result
