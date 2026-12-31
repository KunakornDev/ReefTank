"""The reef in as few points as a web page can carry.

Hard things (rock, sand, stony corals) get a plain shape and a place in one
picture, onto which their fine relief is baked. Thin and soft things (polyps,
tentacles, algae, branching corals) are drawn as they are, lit point by point.
The first are written to work/parts as the collection `hard`; the second come from
tools/scene/corals.py --coarse.
"""

import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scene"))

import bpy
import xatlas
from mathutils.bvhtree import BVHTree

from lib import *

PICTURE = 2048  # pixels along each side
RISE = 0.022  # the rock may stand out this far from the shape that the fish steer by


def load(part):
    with bpy.data.libraries.load(ROOT + f"parts/{part}.blend") as (s, d):
        d.collections = [part]
    return d.collections[0]


def arrays(o):
    """Points (tank space) and triangles of an object, with its modifiers."""
    if o.name not in bpy.context.scene.collection.all_objects:
        bpy.context.scene.collection.objects.link(o)
    bpy.context.view_layer.update()
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get())
    m = e.to_mesh()
    m.calc_loop_triangles()
    p = np.empty(len(m.vertices) * 3, np.float32)
    m.vertices.foreach_get("co", p)
    f = np.empty(len(m.loop_triangles) * 3, np.int32)
    m.loop_triangles.foreach_get("vertices", f)
    p = p.reshape(-1, 3) @ np.array(o.matrix_world.to_3x3()).T + np.array(o.matrix_world.translation)
    return np.stack([p[:, 0], p[:, 2], -p[:, 1]], 1).astype(float), f.reshape(-1, 3)


def simpler(o, triangles):
    """The same object in about so many triangles."""
    count = sum(len(p.vertices) - 2 for p in o.data.polygons)
    m = o.modifiers.new("simpler", "DECIMATE")
    m.ratio = min(1.0, triangles / count / (4 if any(k.type == "SUBSURF" for k in o.modifiers) else 1))
    p, f = arrays(o)
    o.modifiers.remove(m)
    return p, f


def normals(p, f):
    n = np.zeros_like(p)
    c = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]])
    for i in range(3):
        np.add.at(n, f[:, i], c)
    return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-12)


def smooth_rock(spacing=0.047):
    """The rock as the fish know it, evenly meshed, without what lies under the sand."""
    from skimage.measure import marching_cubes

    lo, hi = np.array([-2.5, -0.05, -2.1]), np.array([2.5, 3.6, 2.1])
    n = np.ceil((hi - lo) / spacing).astype(int) + 1
    axes = [lo[k] + np.arange(n[k]) * spacing for k in range(3)]
    grid = np.stack(np.meshgrid(*axes, indexing="ij"), -1)
    p, f, _, _ = marching_cubes(rock_sdf(grid.reshape(-1, 3)).reshape(n), 0.0)
    p = p * spacing + lo
    if (normals(p, f) * (p - 0.02 * normals(p, f))).sum() and rock_sdf(p + 0.05 * normals(p, f)).mean() < 0:
        f = f[:, ::-1]
    edges = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]])
    for _ in range(4):  # marching cubes leaves slivers: spread the points evenly
        total, count = np.zeros_like(p), np.zeros(len(p))
        for a, b in (edges.T, edges.T[::-1]):
            np.add.at(total, a, p[b])
            np.add.at(count, a, 1)
        p = p + 0.6 * (total / count[:, None] - p)
        n_ = normals(p, f)
        p = p - n_ * rock_sdf(p)[:, None] * 0.9
    seen = p[:, 1] > sand_y(p[:, 0], p[:, 2]) - 0.06
    return compact(p, f[seen[f].any(1)])


def with_relief(p, f, dense):
    """Moves each point to where the fine rock is, on average, around it."""
    n = normals(p, f)
    distance, i = cKDTree(dense).query(p, k=24)
    step = ((dense[i] - p[:, None]) * n[:, None]).sum(-1)
    return p + n * np.clip(np.median(step, 1), -0.07, 0.05)[:, None]


def held_back(p):
    """Rock that keeps out of the way of the fish."""
    e = 0.03
    for _ in range(3):
        over = rock_sdf(p) - RISE
        slope = np.stack([rock_sdf(p + d) - rock_sdf(p - d) for d in np.eye(3) * e], 1) / (2 * e)
        p = p - slope * np.where(over > 0, over, 0)[:, None] / np.maximum((slope**2).sum(1), 1)[:, None]
    return p


def in_sight(p, f):
    """Triangles that somebody in front, at the sides or above can see."""
    tree, middle = BVHTree.FromPolygons(p.tolist(), f.tolist()), p[f].mean(1)
    n = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]])
    out = np.zeros(len(f), bool)
    for x, y, z in ((1.7, 4, 12), (-7, 3, 10), (8, 3, 9), (-12, 3, 2), (12, 3, 2), (2, 11, 7), (0, 1.5, 7)):
        way = np.array([x, y, z]) - middle
        way /= np.linalg.norm(way, axis=1, keepdims=True)
        for i in np.where(~out & ((way * n).sum(1) > 0))[0]:
            start = middle[i] + way[i] * 0.01
            out[i] = tree.ray_cast(Vector(start), Vector(way[i]))[0] is None
    near = np.zeros(len(p), bool)
    near[f[out]] = True
    return near[f].any(1)


def sand(part):
    """The bed as the animals walk on it, with only a hint of the drifts of the fine one."""
    nx, nz = 121, 101
    X, Z = np.meshgrid(np.linspace(-2.498, 2.498, nx), np.linspace(-2.098, 2.098, nz))
    dense = arrays(next(o for o in part.objects if o.name.startswith("SandBed")))[0][: 1100 * 924]
    _, i = cKDTree(dense[:, [0, 2]]).query(np.stack([X.ravel(), Z.ravel()], 1), k=16)
    Y = sand_y(X, Z)
    Y = Y + np.clip(dense[i, 1].mean(1).reshape(X.shape) - Y, -0.02, 0.02)
    top = np.stack([X, Y, Z], -1)
    sheets = [(top.reshape(-1, 3), grid_faces(nz, nx)[:, ::-1])]
    for line, flip in ((top[-1], False), (top[0], True), (top[:, 0], False), (top[:, -1], True)):
        low = line.copy()
        low[:, 1] = 0
        f = grid_faces(2, len(line))
        sheets.append((np.concatenate([line, low]), f if flip else f[:, ::-1]))
    return [(p, np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]])) for p, f in sheets]


def brain(o, side=620, block=10):
    """The dome without its ridges: those are in the picture."""
    p = arrays(o)[0].reshape(side, side, 3)
    n = side // block
    p = p.reshape(n, block, n, block, 3).mean((1, 3))
    f = grid_faces(n, n)[:, ::-1]
    return p.reshape(-1, 3), np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]])


def compact(p, f):
    used, f2 = np.unique(f, return_inverse=True)
    return p[used], f2.reshape(-1, 3)


def hard():
    fresh()
    rock, corals = load("rock"), {o.name.split(".")[0]: o for o in load("corals").objects}
    dense = arrays(rock.objects[0])[0]
    p, f = smooth_rock()
    relief = held_back(with_relief(p, f, dense))
    del dense
    sight = in_sight(p, f)
    print("rock", len(p), "points,", round(sight.mean(), 2), "in sight")
    # each with its share of the picture: pixels to a tank unit, compared to the rest
    pieces = [(*compact(p, f[sight]), 1.0), (*compact(p, f[~sight]), 0.34)]
    moved = [compact(relief, f[sight])[0], compact(relief, f[~sight])[0]]  # laid out smooth, shown rough
    top, *cuts = sand(load("sand"))
    pieces += [(*top, 0.82), (*cuts[0], 0.85)] + [(*c, 0.5) for c in cuts[1:]]
    pieces.append((*brain(corals["BrainCoral"]), 1.25))
    pieces.append((*simpler(corals["ToadstoolCap"], 3000), 0.95))
    pieces.append((*simpler(corals["TorchBone"], 1500), 0.8))
    for o in [o for o in bpy.data.objects if o.name.startswith("MontiporaPlate")]:
        pieces.append((*simpler(o, 1500), 1.0))

    low, high, best = 60.0, 600.0, None
    while high - low > 4:
        density = (low + high) / 2
        atlas = xatlas.Atlas()
        for q, g, share in pieces:
            atlas.add_mesh((q * share).astype(np.float32), g.astype(np.uint32), normals(q, g).astype(np.float32))
        charts, pack = xatlas.ChartOptions(), xatlas.PackOptions()
        charts.max_cost, charts.normal_deviation_weight, charts.normal_seam_weight = 7.0, 1.0, 1.0
        pack.padding, pack.bilinear, pack.texels_per_unit = 3, True, density
        atlas.generate(charts, pack)
        if max(atlas.width, atlas.height) <= PICTURE and atlas.atlas_count == 1:
            low, best = density, atlas
        else:
            high = density
        print("density", round(density), atlas.width, atlas.height, atlas.atlas_count, flush=True)
    P, F, UV, first = [], [], [], 0
    for i, (q, g, _) in enumerate(pieces):
        old, g2, uv = best[i]
        P.append((moved[i] if i < len(moved) else q)[old])
        F.append(g2.astype(int) + first)
        UV.append(uv * [best.width / PICTURE, best.height / PICTURE])
        first += len(old)
    P, F, UV = map(np.concatenate, (P, F, UV))
    print("hard", len(P), "points", len(F), "triangles; used", best.width, best.height, "at", round(low))
    fresh()
    mesh("Hard", B(P), F, None, uv=UV)
    save("hard")


if __name__ == "__main__":
    hard()
