"""Bakes how the tank looks: the light of the lamp's hard ray by itself, and all the other light.

The page puts the two together again. The first dances with the ripples and is
taken away where an animal's shadow falls; the second stays as it is.

    work/baked/hard-key.npy, hard-rest.npy   pictures for the shape `Hard`
    work/baked/soft.npz, room.npz            shapes, with their light point by point
"""

import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scene"))

import bpy

from lib import *
from stage import assemble, use_cycles

SIZE = int(os.environ.get("BAKE_SIZE", 2048))
QUALITY = float(os.environ.get("BAKE_QUALITY", 1))
KEY_TINT = (0.80, 0.92, 1.0, 1.0)
OUT_THERE = ("Lamp", "Fin", "Puck", "Diode", "Clamp", "Arms", "Cable", "Pot", "Soil", "Leaves", "Stems", "Shade", "Pole")
TEXTURED = ("ToadstoolCap", "TorchBone", "MontiporaPlate", "BrainCoral")


def by_name(*names):
    return [o for o in bpy.data.objects if o.type == "MESH" and o.name.startswith(names)]


def remove(objects):
    for o in objects:
        bpy.data.objects.remove(o)


def joined(objects, name):
    """Many things made into one mesh: Cycles prepares the scene afresh for each that it bakes.

    What was random from copy to copy stays so. The point attribute `thing` says which it was.
    """
    r = np.random.default_rng(2)
    P, F, A, slots, materials, first = [], [], {}, [], [], 0
    keys = {a.name for o in objects for a in o.data.attributes if a.domain == "POINT" and a.data_type == "FLOAT"}
    keys.discard("thing")
    for index, o in enumerate(objects):
        m = o.data
        if o.modifiers:
            m = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        p = np.empty(len(m.vertices) * 3, np.float32)
        m.vertices.foreach_get("co", p)
        m.calc_loop_triangles()
        f = np.empty(len(m.loop_triangles) * 3, np.int32)
        m.loop_triangles.foreach_get("vertices", f)
        w = np.array(o.matrix_world)
        P.append(p.reshape(-1, 3) @ w[:3, :3].T + w[:3, 3])
        F.append(f.reshape(-1, 3) + first)
        first += len(m.vertices)
        for key in keys:
            v = np.zeros(len(m.vertices), np.float32)
            if key in m.attributes:
                m.attributes[key].data.foreach_get("value", v)
            A.setdefault(key, []).append(v)
        if "random" not in keys:
            A.setdefault("random", []).append(np.full(len(m.vertices), r.random(), np.float32))
        A.setdefault("thing", []).append(np.full(len(m.vertices), index, np.float32))
        place = []
        for each in m.materials:
            if each not in materials:
                materials.append(each)
            place.append(materials.index(each))
        slot = np.empty(len(m.loop_triangles), np.int32)
        m.loop_triangles.foreach_get("material_index", slot)
        slots.append(np.array(place)[slot])
    made = mesh(name, np.concatenate(P), np.concatenate(F), attrs={k: np.concatenate(v) for k, v in A.items()})
    for m in materials:
        made.data.materials.append(m)
        for node in [n for n in m.node_tree.nodes if n.bl_idname == "ShaderNodeObjectInfo"]:
            instead = m.node_tree.nodes.new("ShaderNodeAttribute")
            instead.attribute_name = "random"
            for link in list(node.outputs["Random"].links):
                m.node_tree.links.new(instead.outputs["Fac"], link.to_socket)
    made.data.polygons.foreach_set("material_index", np.concatenate(slots).astype(np.int32))
    remove(objects)
    return made


def prepare():
    parts = ["coarse-room", "rock", "sand", "corals", "coarse-corals", "coarse-polyps", "coarse-algae", "coarse-anemone"]
    sc = assemble([*parts, "animals", "hard"])
    bpy.context.view_layer.update()
    coarse = set(bpy.data.collections["coarse-corals"].objects)
    fine = set(bpy.data.collections["corals"].objects)
    remove([o for o in coarse if o.name.startswith(TEXTURED)])
    remove([o for o in fine if not o.name.startswith(TEXTURED)])
    pump = by_name("Pump")
    remove([o for o in bpy.data.collections["animals"].objects if o not in pump])
    remove([o for o in by_name("zoa", "bit") if o.hide_render])
    bpy.context.view_layer.update()
    polyps, bits = joined(by_name("Zoa"), "Polyps"), joined(by_name("bit"), "Bits")
    for o in (polyps, bits):
        bpy.data.collections["InTank"].objects.link(o)
    # the ripples are the page's business
    nt = bpy.data.objects["Key"].data.node_tree
    ray = next(n for n in nt.nodes if n.bl_idname == "ShaderNodeEmission")
    for link in list(ray.inputs[0].links):
        nt.links.remove(link)
    ray.inputs[0].default_value = KEY_TINT
    # what was taken out goes from memory too: 8 GB are just enough
    for collection in list(bpy.data.collections):
        if not collection.all_objects:
            bpy.data.collections.remove(collection)
    bpy.data.orphans_purge(do_recursive=True)
    return sc


class OnlyTheKey:
    """While it lasts the lamp's hard ray is all the light there is, and nothing passes it on."""

    def __init__(self, sc):
        self.sc = sc

    def __enter__(self):
        self.lights = [o for o in bpy.data.objects if o.type == "LIGHT" and o.name != "Key" and not o.hide_render]
        for o in self.lights:
            o.hide_render = True
        self.world, self.sc.world = self.sc.world, None
        self.glows = []
        for m in bpy.data.materials:
            for n in m.node_tree.nodes if m.node_tree else ():
                if n.bl_idname == "ShaderNodeBsdfPrincipled":
                    i = n.inputs["Emission Strength"]
                    source = i.links[0].from_socket if i.links else None
                    self.glows.append((m.node_tree, i, source, i.default_value))
                    if source:
                        m.node_tree.links.remove(i.links[0])
                    i.default_value = 0
        cy = self.sc.cycles
        self.bounces = cy.max_bounces
        cy.max_bounces = 0

    def __exit__(self, *_):
        for o in self.lights:
            o.hide_render = False
        self.sc.world = self.world
        for tree, i, source, value in self.glows:
            i.default_value = value
            if source:
                tree.links.new(source, i)
        self.sc.cycles.max_bounces = self.bounces


def choose(active, *others):
    for o in bpy.context.view_layer.objects:
        o.select_set(o is active or o in others)
    bpy.context.view_layer.objects.active = active


def bake_picture(sc, low, high, samples, **what):
    """Quarter by quarter: the whole at once does not fit into 8 GB."""
    half = SIZE // 2
    out = np.empty((SIZE, SIZE, 4), np.float32)
    layer = low.data.uv_layers[0].uv
    uv = np.empty(len(low.data.loops) * 2, np.float32)
    layer.foreach_get("vector", uv)
    for down in (0, 1):
        for along in (0, 1):
            layer.foreach_set("vector", (uv.reshape(-1, 2) * 2 - (along, down)).astype(np.float32).ravel())
            part = bake_quarter(sc, low, high, half, samples, **what)
            out[down * half : (down + 1) * half, along * half : (along + 1) * half] = part
    layer.foreach_set("vector", uv)
    return out


def bake_quarter(sc, low, high, size, samples, **what):
    image = bpy.data.images.new("baked", size, size, float_buffer=True, alpha=True)
    m = bpy.data.materials.new("target")
    m.use_nodes = True
    node = m.node_tree.nodes.new("ShaderNodeTexImage")
    node.image = image
    m.node_tree.nodes.active = node
    low.data.materials.clear()
    low.data.materials.append(m)
    choose(low, *high)
    sc.cycles.samples = max(1, int(samples * QUALITY))
    t = time.time()
    bpy.ops.object.bake(
        **(what or dict(type="COMBINED")),
        use_selected_to_active=True,
        cage_extrusion=0.07,
        max_ray_distance=0.2,
        margin=0,
        use_clear=True,
    )
    print("picture", len(high), "->", low.name, round(time.time() - t), "s", flush=True)
    out = np.empty(size * size * 4, np.float32)
    image.pixels.foreach_get(out)
    bpy.data.images.remove(image)
    return out.reshape(size, size, 4)


def bake_points(sc, o, samples):
    layer = o.data.attributes.get("baked") or o.data.attributes.new("baked", "FLOAT_COLOR", "POINT")
    o.data.attributes.active_color = layer
    choose(o)
    sc.cycles.samples = max(1, int(samples * QUALITY))
    t = time.time()
    bpy.ops.object.bake(type="COMBINED", target="VERTEX_COLORS", use_selected_to_active=False)
    print("points of", o.name, round(time.time() - t), "s", flush=True)
    c = np.empty(len(o.data.vertices) * 4, np.float32)
    o.data.attributes["baked"].data.foreach_get("color", c)
    return c.reshape(-1, 4)[:, :3]


def shape(o):
    m = o.data
    p, n = np.empty(len(m.vertices) * 3, np.float32), np.empty(len(m.vertices) * 3, np.float32)
    m.vertices.foreach_get("co", p)
    m.vertex_normals.foreach_get("vector", n)
    m.calc_loop_triangles()
    f = np.empty(len(m.loop_triangles) * 3, np.int32)
    m.loop_triangles.foreach_get("vertices", f)
    w = np.array(o.matrix_world)
    to_tank = lambda v: np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1)
    p = to_tank(p.reshape(-1, 3) @ w[:3, :3].T + w[:3, 3])
    n = to_tank(n.reshape(-1, 3) @ np.linalg.inv(w[:3, :3]))
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
    extra = {}
    for key in ("t", "crown", "bulb", "tb", "r", "thing"):
        if key in m.attributes:
            extra[key] = np.empty(len(m.vertices), np.float32)
            m.attributes[key].data.foreach_get("value", extra[key])
    return dict(p=p, n=n, f=f.reshape(-1, 3), **extra)


def keep(name, o, things, **lights):
    np.savez(ROOT + f"baked/{name}.npz", things=np.array(things), **shape(o), **lights)


def main():
    os.makedirs(ROOT + "baked", exist_ok=True)
    what = [a for a in sys.argv[1:] if not a.startswith("--")] or ["soft", "room", "hard"]
    sc = prepare()
    use_cycles(sc, 32, 5)
    sc.render.bake.view_from = "ABOVE_SURFACE"
    low = by_name("Hard")[0]
    low.hide_render = True
    alive = by_name("Acropora", "ToadstoolPolyps", "TorchTentacles", "Polyps", "Caulerpa", "RedAlgae", "Turf")
    alive += by_name("Anemone", "Pump")
    there = by_name(*OUT_THERE)
    names = [[o.name.split(".")[0] for o in group] for group in (alive, there)]
    soft, room = joined(alive, "Soft"), joined(there, "There")
    bpy.data.collections["InTank"].objects.link(soft)
    bpy.data.collections["OutTank"].objects.link(room)
    if "soft" in what:
        with OnlyTheKey(sc):
            key = bake_points(sc, soft, 32)
        keep("soft", soft, names[0], key=key, all=bake_points(sc, soft, 40))
    if "room" in what:
        keep("room", room, names[1], all=bake_points(sc, room, 256))
    if any(w.startswith("hard") for w in what):
        low.hide_render = False
        high = [joined(by_name("Rock", "SandBed", "Bits", *TEXTURED), "High")]
        bpy.data.collections["InTank"].objects.link(high[0])
        bpy.data.orphans_purge(do_recursive=True)
        if "hard" in what or "hard-key" in what:
            with OnlyTheKey(sc):
                np.save(ROOT + "baked/hard-key.npy", bake_picture(sc, low, high, 10))
        if "hard" in what or "hard-pigment" in what:  # it tells noise from pattern when the light is cleaned
            pigment = bake_picture(sc, low, high, 4, type="DIFFUSE", pass_filter={"COLOR"})
            np.save(ROOT + "baked/hard-pigment.npy", pigment)
        if "hard" in what or "hard-all" in what:
            np.save(ROOT + "baked/hard-all.npy", bake_picture(sc, low, high, 24))


if __name__ == "__main__":
    main()
