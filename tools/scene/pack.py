"""Saves the scene as one file that fits on GitHub, which takes no more than 100 MiB.

Nothing that shows is given up. What goes is what Blender can do without or what
nobody could see: flags of selected points, and digits below a hundredth of a
millimetre. The rest is squeezed harder than Blender does it by itself; Blender
opens such a file like any other.
"""

import glob
import os

import bpy
import numpy as np
import zstandard

from lib import HERE

LIMIT = 100 * 1024 * 1024
STEP = 2.0**-14  # of a tank unit (10 cm): 0.006 mm, a fiftieth of a pixel in the close picture


def in_order_of_use(mesh):
    """Numbers the edges as the faces come to them. Blender does not mind, and neighbours pack better."""
    edges, corners = mesh.attributes[".edge_verts"], mesh.attributes[".corner_edge"]
    ends = np.empty(len(edges.data) * 2, np.int32)
    uses = np.empty(len(corners.data), np.int32)
    edges.data.foreach_get("value", ends)
    corners.data.foreach_get("value", uses)
    found, first = np.unique(uses, return_index=True)
    if len(found) < len(edges.data) or any(
        a.domain == "EDGE" and a.name != ".edge_verts" for a in mesh.attributes
    ):
        return
    order = np.argsort(first)
    number = np.empty(len(order), np.int32)
    number[order] = np.arange(len(order))
    edges.data.foreach_set("value", ends.reshape(-1, 2)[order].ravel())
    corners.data.foreach_set("value", number[uses])


def tidy(mesh):
    mesh.validate()
    for name in [a.name for a in mesh.attributes if a.name.startswith(".select")]:
        mesh.attributes.remove(mesh.attributes[name])
    points = np.empty(len(mesh.vertices) * 3, np.float32)
    mesh.vertices.foreach_get("co", points)
    if np.abs(points).max(initial=0) > 1e-9:
        mesh.vertices.foreach_set("co", np.round(points / STEP) * STEP)
    for a in mesh.attributes:
        if a.domain == "POINT" and a.data_type in ("FLOAT", "FLOAT_COLOR"):
            key, width = ("value", 1) if a.data_type == "FLOAT" else ("color", 4)
            values = np.empty(len(a.data) * width, np.float32)
            a.data.foreach_get(key, values)
            a.data.foreach_set(key, np.round(values * 512) / 512)
    in_order_of_use(mesh)
    mesh.update()


def save(path):
    for mesh in bpy.data.meshes:
        tidy(mesh)
    for script in sorted(glob.glob(os.path.join(HERE, "*.py"))):
        bpy.data.texts.new(os.path.basename(script)).write(open(script).read())
    bpy.ops.file.pack_all()
    bpy.data.orphans_purge(do_recursive=True)

    scene = bpy.context.scene
    picture, scene.render.filepath = scene.render.filepath, "//reef-tank.png"
    device, scene.cycles.device = scene.cycles.device, "GPU"  # falls back to the processor
    samples, scene.cycles.samples = scene.cycles.samples, 128
    bpy.ops.wm.save_as_mainfile(filepath=path, compress=False, copy=True)
    scene.render.filepath, scene.cycles.device, scene.cycles.samples = picture, device, samples

    data = open(path, "rb").read()
    how = zstandard.ZstdCompressionParameters.from_level(22, window_log=27, enable_ldm=True, threads=-1)
    small = zstandard.ZstdCompressor(compression_params=how).compress(data)
    with open(path, "wb") as f:
        f.write(small)
    print(f"{path}: {len(data) / 1e6:.1f} MB, squeezed to {len(small) / 1e6:.1f} MB")
    assert len(small) < LIMIT, "too large for GitHub"
