"""Turns the plain rock into live rock, in Blender:  detail.py base.json rock.bin

Remeshes it finer, carves pores and cracks, and bakes the ambient occlusion.
The animals steer by the plain shape, so the surface may sink a little into it
(MAX_IN) but must hardly ever rise above it (MAX_OUT).
"""
import json
import struct
import sys

import bpy
from mathutils import Vector, noise

VOXEL = 0.036
MAX_OUT, MAX_IN = 0.022, 0.06
SCALE = 8000  # as in src/render/rockAsset.js


def smooth(low, high, value):
    t = min(max((value - low) / (high - low), 0.0), 1.0)
    return t * t * (3 - 2 * t)


def add_object(name, points, faces):
    mesh = bpy.data.meshes.new(name)
    # Blender has z up; the tank has y up, and z towards the viewer.
    mesh.from_pydata([(x, -z, y) for x, y, z in points], [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def carve(point):
    """How far to move the surface along its normal at a point."""
    warp = Vector((noise.noise(point * 3.1), noise.noise(point * 3.1 + Vector((7, 1, 3))),
                   noise.noise(point * 3.1 + Vector((2, 9, 5))))) * 0.09
    q = point + warp
    lumps = noise.fractal(q * 4.5, 0.9, 2.1, 4) * 0.014
    # Pores: round hollows about the points of a Voronoi pattern, in some patches only.
    nearest = noise.voronoi(q * 9.0)[0][0]
    patch = smooth(-0.1, 0.35, noise.noise(point * 2.4 + Vector((11, 4, 8))))
    pores = -(1 - smooth(0.12, 0.48, nearest)) * patch * 0.045
    # Cracks: along the borders between the cells of a coarser one.
    first, second = noise.voronoi(q * 3.4)[0][:2]
    cracks = -(1 - smooth(0.0, 0.09, second - first)) * 0.022
    return min(MAX_OUT, max(-MAX_IN, lumps + pores + cracks))


def main(source, target):
    with open(source) as file:
        base = json.load(file)
    bpy.ops.wm.read_factory_settings(use_empty=True)

    flat = base["positions"]
    points = [flat[i:i + 3] for i in range(0, len(flat), 3)]
    ids = base["indices"]
    rock = add_object("rock", points, [ids[i:i + 3] for i in range(0, len(ids), 3)])
    bpy.context.view_layer.objects.active = rock
    rock.select_set(True)

    rock.data.remesh_voxel_size = VOXEL
    bpy.ops.object.voxel_remesh()

    mesh = rock.data
    normals = [v.normal.copy() for v in mesh.vertices]
    for vertex, normal in zip(mesh.vertices, normals):
        vertex.co += normal * carve(vertex.co.copy())

    triangulate = rock.modifiers.new("triangles", "TRIANGULATE")
    bpy.ops.object.modifier_apply(modifier=triangulate.name)
    mesh = rock.data
    if len(mesh.vertices) > 60000:
        thin = rock.modifiers.new("thin", "DECIMATE")
        thin.ratio = 60000 / len(mesh.vertices)
        bpy.ops.object.modifier_apply(modifier=thin.name)
        mesh = rock.data

    # The sand shades the foot of the rock.
    n = base["sandColumns"]
    add_object("sand", base["sand"], [
        (i, i + 1, i + n + 1, i + n)
        for i in range(len(base["sand"]) - n) if i % n < n - 1
    ])

    attribute = mesh.color_attributes.new("ao", "FLOAT_COLOR", "POINT")
    mesh.color_attributes.active_color = attribute
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 96
    scene.world = bpy.data.worlds.new("sky")
    scene.world.light_settings.distance = 0.22  # only what is near shades: pores and cracks
    material = bpy.data.materials.new("plain")
    mesh.materials.clear()
    mesh.materials.append(material)
    scene.render.bake.target = "VERTEX_COLORS"
    bpy.ops.object.select_all(action="DESELECT")
    rock.select_set(True)
    bpy.ops.object.bake(type="AO")

    values = mesh.color_attributes["ao"].data
    occlusion = bytes(round(min(max(v.color[0], 0), 1) * 255) for v in values)
    count = len(mesh.vertices)
    assert count < 65536 and len(occlusion) == count
    indices = [i for polygon in mesh.polygons for i in polygon.vertices]
    with open(target, "wb") as file:
        file.write(struct.pack("<II", count, len(indices)))
        for vertex in mesh.vertices:
            x, y, z = vertex.co
            file.write(struct.pack("<3h", *(round(c * SCALE) for c in (x, z, -y))))
        file.write(occlusion + bytes(count % 2))
        file.write(struct.pack(f"<{len(indices)}H", *indices))
    mean = sum(occlusion) / count / 255
    print(f"{count} vertices, {len(indices) // 3} triangles, mean occlusion {mean:.2f}")


main(*sys.argv[1:3])
