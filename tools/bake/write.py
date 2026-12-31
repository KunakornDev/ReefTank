"""Packs what was baked into the files that the page loads.

    assets/reef.bin                     all that stands in the water, and where the lamp reaches (reef.js)
    assets/reef-key.webp, -rest.webp    the pictures on rock, sand and the broad corals
    assets/room.bin, room.webp          the room (room.js): its things, and pictures of table and wall
    assets/around.webp                  the rest of the room, for what mirrors it
"""

import gzip
import json
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scene"))

import bpy
import numpy as np
from mathutils.bvhtree import BVHTree
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, gaussian_filter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

from clean import cleaned
from lib import ROOT, grid_faces

BAKED = ROOT + "baked/"
ASSETS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "assets") + "/"

UNITS = 5600  # steps to a tank unit; 16 bits then reach from -5.8 to 5.8
ROOM_UNITS = 700  # the room is larger, and needs less care
DIM = 0.6  # so much of the light in the tank gets through ripples and glass in the target picture; measured there
CUT_SAND = (5.5, 5.2, 4.0)  # the sand against the glass gets light from the room as well, which the bake misses
PAINT = 2.5  # how much brighter than all round it a spot of the wall or the table can be
WALL_FOOT = -6.0  # from here down the wall is plain: no skirting board
GRIDS = {"table": (96, 54), "front": (96, 2), "wall": (96, 64)}
LAMP_GLOSS = 2.6  # dark metal mirrors the room, more to the side than square on
BRIGHTEST = 5.0  # the most light that is told apart; the lamp's own diodes are brighter
KEY_AT = np.array((0.15, 7.03, -0.15))
HALF_WIDTH, HALF_DEPTH, WATER_LEVEL, FILM_TOP = 2.5, 2.1, 5.25, 5.3

# How soft things are: how far the water carries their tips, how fleshy they look.
SOFT = {
    "Acropora": (0, 0.2),
    "Caulerpa": (0.33, 0.35),
    "Turf": (0.14, 0.35),
    "RedAlgae": (0.1, 0.5),
    "TorchTentacles": (0.17, 0.9),
    "ToadstoolPolyps": (0.1, 0.8),
    "Polyps": (0, 0.5),
    "Anemone": (0.16, 1.0),
    "Pump": (0, 0),
}
# Drawn last, so that the images in the mirrors can go without them.
FINE = ("Polyps", "ToadstoolPolyps")


# ---- the files ---------------------------------------------------------


def write(name, about, arrays):
    """`arrays`: name -> (type, numbers with one row per point, differences?). See src/render/assetFile.js."""
    forms, body = {}, []
    for key, (kind, values, differences) in arrays.items():
        kind = np.dtype(kind)
        values = np.asarray(values).reshape(len(values), -1)
        count, size = values.shape
        info = np.iinfo(kind)
        assert values.min() >= info.min and values.max() <= info.max, (key, values.min(), values.max())
        flat = values.astype(np.int64)
        if differences:
            flat = np.concatenate([flat[:1], np.diff(flat, axis=0)])
        raw = (flat.ravel() & ((1 << 8 * kind.itemsize) - 1)).astype(np.uint64)
        for byte in range(kind.itemsize):
            body.append(((raw >> np.uint64(8 * byte)) & np.uint64(255)).astype(np.uint8).tobytes())
        short = {"int8": "i8", "uint8": "u8", "int16": "i16", "uint16": "u16", "uint32": "u32"}[kind.name]
        forms[key] = {"type": short, "size": size, "count": count, "differences": bool(differences)}
    head = json.dumps({**about, "arrays": forms}, separators=(",", ":")).encode() + b"\n"
    with open(ASSETS + name, "wb") as f:
        with gzip.GzipFile(fileobj=f, mode="wb", compresslevel=9, mtime=0, filename="") as z:
            z.write(head + b"".join(body))
    print(name, os.path.getsize(ASSETS + name) // 1000, "kB", {k: v["count"] for k, v in forms.items()})


def as_picture(light, brightest):
    """Light as the square root of its share of the brightest, in 8 bits."""
    return np.round(np.sqrt(np.clip(light / brightest, 0, 1)) * 255).astype(np.uint8)


def write_picture(name, picture, quality):
    """`picture` has its rows from the bottom up."""
    Image.fromarray(picture[::-1]).save(ASSETS + name, quality=quality, method=6)
    print(name, picture.shape, os.path.getsize(ASSETS + name) // 1000, "kB")


# ---- the reef ----------------------------------------------------------


def hard_shape():
    with bpy.data.libraries.load(ROOT + "parts/hard.blend") as (source, wanted):
        wanted.objects = [n for n in source.objects if n.startswith("Hard")]
    m = wanted.objects[0].data
    m.calc_loop_triangles()
    n = len(m.vertices)
    p, normal = np.empty(n * 3, np.float32), np.empty(n * 3, np.float32)
    m.vertices.foreach_get("co", p)
    m.vertex_normals.foreach_get("vector", normal)
    corners = np.empty(len(m.loop_triangles) * 3, np.int32)
    m.loop_triangles.foreach_get("loops", corners)
    of_corner = np.empty(len(m.loops), np.int32)
    m.loops.foreach_get("vertex_index", of_corner)
    uv = np.empty(len(m.loops) * 2, np.float32)
    m.uv_layers[0].uv.foreach_get("vector", uv)
    uv = uv.reshape(-1, 2)
    # a point where two pieces of the picture meet is there once for each of them
    key = np.concatenate([of_corner[:, None], np.round(uv * 65535).astype(np.int64)], 1)
    _, first, where = np.unique(key, axis=0, return_index=True, return_inverse=True)
    f = where.ravel()[corners].reshape(-1, 3)
    # in the order in which the faces use them, so that neighbours in the file are neighbours in the tank
    used, at = np.unique(f.ravel(), return_index=True)
    order = used[np.argsort(at)]
    back = np.empty(len(first), np.int64)
    back[order] = np.arange(len(order))
    first = first[order]
    turn = lambda v: np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1)
    v = of_corner[first]
    return turn(p.reshape(-1, 3)[v]), turn(normal.reshape(-1, 3)[v]), uv[first], back[f]


def hard_pictures():
    """The lamp's hard ray and all the other light, without grain and with their edges drawn out."""
    key, everything = np.load(BAKED + "hard-key.npy"), np.load(BAKED + "hard-all.npy")
    pigment = np.load(BAKED + "hard-pigment.npy")
    hit = everything[..., 3] > 0.5
    nearest = distance_transform_edt(~hit, return_distances=False, return_indices=True)
    fill = lambda v: v[..., :3][tuple(nearest)]
    key, everything, pigment = fill(key), fill(everything), fill(pigment)
    print("light on the hard things: key", key[hit].mean(0), "all", everything[hit].mean(0), "hit", hit.mean())
    rest = np.maximum(everything - key, 0)
    rest = np.clip(cleaned(np.minimum(rest, 8), np.clip(pigment, 0, 1), BAKED), 0, None)
    key = np.clip(cleaned(np.minimum(key, 8), np.clip(pigment, 0, 1), BAKED), 0, None)
    return fill(key) * DIM, fill(rest) * DIM


def cut_sides(p, uv, f, size):
    """The pixels that show the sand where the glass cuts it off."""
    against = (np.abs(p[:, 0]) > 2.497) | (np.abs(p[:, 2]) > 2.097)
    middle = p[f].mean(1)
    chosen = against[f].all(1) & (middle[:, 1] < 0.6)
    e, g = p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]]
    n = np.cross(e, g)
    chosen &= np.abs(n[:, 1]) < 0.2 * np.linalg.norm(n, axis=1)
    picture = Image.new("L", (size, size))
    draw = ImageDraw.Draw(picture)
    for corners in uv[f[chosen]] * size:
        draw.polygon([tuple(c) for c in corners], fill=255, outline=255)
    return np.asarray(picture) > 0


def pieces_of(f, n):
    """For every point the number of the piece it belongs to."""
    edges = np.concatenate([f[:, [0, 1]], f[:, [1, 2]]])
    return connected_components(coo_matrix((np.ones(len(edges)), edges.T), (n, n)), directed=False)[1]


def calmer(values, f, n):
    """Points that are much darker or brighter than all round them were baked inside something: they follow suit."""
    a, b = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]).T
    share = np.bincount(a, minlength=n) + np.bincount(b, minlength=n)
    around = np.stack([np.bincount(a, values[b, c], n) + np.bincount(b, values[a, c], n) for c in range(3)], 1)
    around /= np.maximum(share, 1)[:, None]
    own, theirs = values.sum(1) + 1e-4, around.sum(1) + 1e-4
    strange = (own < 0.45 * theirs) | (own > 2.5 * theirs)
    return np.where(strange[:, None], around, values)


def grown(z, key, rest, points, faces, normals, t, k, r, thing):
    """A baked shape with more points and faces. Returns it with its light."""
    n = len(z["p"])
    more = {
        name: np.concatenate([v, np.zeros((len(points), *v.shape[1:]), v.dtype)])
        for name, v in z.items()
        if name != "things" and len(v) == n
    }
    more["p"][n:], more["n"][n:], more["t"][n:], more["thing"][n:] = points, normals, t, thing
    more["f"], more["things"] = np.concatenate([z["f"], faces + n]), z["things"]
    return more, np.concatenate([key, k]), np.concatenate([rest, r])


def round_tips(z, key, rest, thing):
    """Closes the open ends of tentacles, which lost their round tips when they were made light."""
    f = z["f"][z["thing"][z["f"][:, 0]] == thing]
    edges = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]])
    known = set(map(tuple, edges))
    after = {a: b for a, b in edges if (b, a) not in known and z["t"][a] > 0.9 and z["t"][b] > 0.9}
    rings = []
    while after:
        ring = [next(iter(after))]
        while (to := after.pop(ring[-1], None)) is not None and to != ring[0]:
            ring.append(to)
        if len(ring) > 2:
            rings.append(ring)
    P, F, N, K, R = [], [], [], [], []
    for ring in rings:
        q = z["p"][ring]
        middle = q.mean(0)
        size = np.linalg.norm(q - middle, axis=1).mean()
        out = np.cross(q - middle, np.roll(q, -1, 0) - middle).sum(0)
        out = -out / (np.linalg.norm(out) + 1e-12)
        c, first = len(ring), len(z["p"]) + sum(map(len, P))
        inner, top = middle + (q - middle) * 0.66 + out * size * 0.55, middle + out * size * 0.85
        P.append(np.concatenate([inner, top[None]]))
        N.append(np.concatenate([(q - middle) / size + out, out[None]]))
        for light, store in ((key, K), (rest, R)):
            store.append(np.concatenate([light[ring] * 1.08, light[ring].mean(0, keepdims=True) * 1.15]))
        a, i = np.array(ring), first + np.arange(c)
        b, j = np.roll(a, -1), np.roll(i, -1)
        F.append(np.concatenate([np.stack([b, a, i], 1), np.stack([b, i, j], 1), np.stack([j, i, np.full(c, first + c)], 1)]))
    print("tips closed", len(rings))
    return grown(z, key, rest, np.concatenate(P), np.concatenate(F) - len(z["p"]), np.concatenate(N), 1.0, np.concatenate(K), np.concatenate(R), thing)


def slimmer_stalks(z, thing):
    """The leather coral's polyps are bare strips in the coarse model: slim ones with wide stars look more alive."""
    mine = z["thing"] == thing
    piece = pieces_of(z["f"], len(z["p"]))
    size = np.maximum(np.bincount(piece), 1)
    mean = lambda v, chosen: np.stack([np.bincount(piece[chosen], v[chosen, c], len(size)) for c in range(3)], 1) / np.maximum(
        np.bincount(piece[chosen], minlength=len(size)), 1
    )[:, None]
    foot, top = mean(z["p"], z["t"] < 0.5)[piece], mean(z["p"], z["t"] > 0.5)[piece]
    is_star = (np.bincount(piece, z["crown"]) / size)[piece] > 0.8
    p = z["p"].copy()
    stalk, star = mine & ~is_star, mine & is_star
    middle = np.where((z["t"] < 0.5)[:, None], foot, top)
    p[stalk] = middle[stalk] + (p[stalk] - middle[stalk]) * np.where(z["t"][stalk] < 0.5, 0.4, 0.62)[:, None]
    p[star] = foot[star] + (p[star] - foot[star]) * 2.1
    print("stalks", len(np.unique(piece[stalk])), "arms of stars", len(np.unique(piece[star])))
    return {**z, "p": p}


# Ring by ring, a button polyp of the coarse model: how far out, and what colours it has (tools/scene/corals.py).
RINGS, ROUND = (0.0, 0.18, 0.72, 1.0, 1.04, 0.62, 0.5), 10
LOOKS = np.array(  # the dark ring, the bright ring inside it
    [
        ((0.34, 0.055, 0.16), (0.62, 0.20, 0.36)),
        ((0.055, 0.24, 0.085), (0.12, 0.46, 0.16)),
        ((0.36, 0.13, 0.030), (0.66, 0.30, 0.06)),
        ((0.055, 0.12, 0.24), (0.12, 0.28, 0.50)),
        ((0.16, 0.085, 0.27), (0.34, 0.18, 0.55)),
    ]
)
PETALS = 17  # in each of two rows


def flowers(z, key, rest, thing):
    """Button polyps: gives their faces back the bright ring, and in place of a few stiff threads a fringe."""
    from scipy.spatial import cKDTree

    r = np.random.default_rng(6)
    mine = z["thing"] == thing
    piece = pieces_of(z["f"], len(z["p"]))
    count = np.bincount(piece[mine], minlength=piece.max() + 1)
    is_disc = mine & (count[piece] == len(RINGS) * ROUND)
    disc = np.flatnonzero(is_disc).reshape(-1, len(RINGS), ROUND)
    assert np.allclose(z["r"][disc[:, 2]], 0.55, atol=0.01)
    threads = mine & ~is_disc
    root, tip = np.flatnonzero(threads & (z["t"] < 0.01)), np.flatnonzero(threads & (z["t"] > 0.99))
    near_root, near_tip = cKDTree(z["p"][root]), cKDTree(z["p"][tip])

    P, F, N, K, R, T, first = [], [], [], [], [], [], len(z["p"])

    def add(points, faces, normals, k, l, t):
        nonlocal first
        for store, values in ((P, points), (N, normals), (K, k), (R, l), (T, np.broadcast_to(t, len(points)))):
            store.append(values)
        F.append(faces + first)
        first += len(points)

    gone = np.zeros(len(z["p"]), bool)
    gone[threads] = True
    for rings in disc:
        q = z["p"][rings]
        middle = q.mean(1)
        up = middle[3] - middle[6]
        size = np.linalg.norm(up) / 1.38
        up /= np.linalg.norm(up)
        # two more rings on the face, between 0.18 and 0.72
        dark = rest[rings[2]].mean(0) + key[rings[2]].mean(0)
        look = LOOKS[np.argmax((LOOKS[:, 0] / np.linalg.norm(LOOKS[:, 0], axis=1, keepdims=True)) @ dark)]
        brighter = np.clip(look[1] / look[0], 1, 3.2)
        a, b = rings[1], rings[2]
        ring = [q[1] + (q[2] - q[1]) * share for share in (0.42, 0.62)]
        lights = [(v[a] * 0.8 + v[b] * 0.2, v[b] * brighter * 0.8 + v[a] * 0.1) for v in (key, rest)]
        i = first + np.arange(ROUND)
        j = i + ROUND
        steps = [a, i, j, b]
        faces = []
        for low, high in zip(steps[:-1], steps[1:]):
            faces += [np.stack([low, np.roll(high, -1), high], 1), np.stack([low, np.roll(low, -1), np.roll(high, -1)], 1)]
        faces = np.concatenate(faces)
        add(np.concatenate(ring), faces - first, np.tile(up, (2 * ROUND, 1)), np.concatenate(lights[0]), np.concatenate(lights[1]), 0.5)
        # the fringe: flat petals in two rows, one raised, one lying
        for row, (long, rise) in enumerate(((0.52, 0.6), (0.64, 0.12))):
            turn = (np.arange(PETALS) + 0.5 * row) / PETALS + r.uniform(-0.012, 0.012, PETALS)
            at = turn % 1 * ROUND
            i0 = at.astype(int) % ROUND
            share = (at % 1)[:, None]
            foot = q[3][i0] * (1 - share) + q[3][(i0 + 1) % ROUND] * share
            out = foot - middle[3]
            out -= (out @ up)[:, None] * up
            out /= np.linalg.norm(out, axis=1, keepdims=True)
            aside = np.cross(up, out)
            e = (rise + r.uniform(-0.18, 0.18, PETALS))[:, None]
            l = (long * r.uniform(0.8, 1.15, PETALS))[:, None] * size
            end = foot + (out * np.cos(e) + up * np.sin(e)) * l
            foot = foot - out * 0.05 * size
            points = np.stack([foot - aside * 0.115 * size, foot + aside * 0.115 * size, end + aside * 0.032 * size, end - aside * 0.032 * size], 1)
            normal = up * np.cos(e) - out * np.sin(e)
            quads = np.arange(PETALS)[:, None] * 4
            faces = np.concatenate([quads + (0, 2, 1), quads + (0, 3, 2)])
            tone = r.uniform(0.85, 1.15, (PETALS, 1))
            shades = []
            for v in (key, rest):
                low = v[root][near_root.query(foot, 4)[1]].mean(1) * tone
                high = v[tip][near_tip.query(end, 4)[1]].mean(1) * tone
                shades.append(np.stack([low, low, high, high], 1).reshape(-1, 3))
            add(points.reshape(-1, 3), faces, np.repeat(normal, 4, 0), *shades, np.tile((0, 0, 1, 1), PETALS))
    # the old threads go, and the wide belt of the face that the new rings divide
    row = np.full(len(z["p"]), -1)
    row[disc] = np.arange(len(RINGS))[None, :, None]
    f = z["f"]
    belt = (np.sort(row[f], 1)[:, 0] == 1) & (np.sort(row[f], 1)[:, 2] == 2)
    z = {**z, "f": f[~(gone[f].any(1) | belt)]}
    print("polyps", len(disc), "petals", len(disc) * PETALS * 2)
    return grown(z, key, rest, np.concatenate(P), np.concatenate(F) - len(z["p"]), np.concatenate(N), np.concatenate(T), np.concatenate(K), np.concatenate(R), thing)


def is_wet(p):
    return (np.abs(p[:, 0]) <= HALF_WIDTH) & (np.abs(p[:, 2]) <= HALF_DEPTH) & (p[:, 1] >= 0) & (p[:, 1] < WATER_LEVEL)


class Heap:
    """Shapes thrown together, in order."""

    def __init__(self):
        self.columns, self.faces, self.count = {}, [], 0

    def add(self, faces, **columns):
        n = len(columns["p"])
        for key, value in columns.items():
            self.columns.setdefault(key, []).append(np.broadcast_to(np.asarray(value, np.float32), (n, *np.shape(value)[1:])))
        self.faces.append(faces + self.count)
        self.count += n

    def __getitem__(self, key):
        return np.concatenate(self.columns[key])


def only(z, chosen, faces=None):
    """The part of a baked shape whose points are `chosen`, with whole faces."""
    f = z["f"] if faces is None else faces
    f = f[chosen[f].any(1)]
    used = np.unique(f)
    back = np.full(len(z["p"]), -1)
    back[used] = np.arange(len(used))
    return used, back[f]


def light_of(z):
    key = z["key"] if "key" in z else np.zeros_like(z["all"])
    return np.clip(key, 0, None) * DIM, np.clip(z["all"] - key, 0, None) * DIM


def sheets_turned(f):
    return np.concatenate([f, f[:, ::-1]])


def silicone():
    """The seams in the corners, which catch the lamp's light."""
    y = np.linspace(0, WATER_LEVEL, 15)
    for sx in (-1, 1):
        for sz in (-1, 1):
            turn = np.linspace(0, math.pi / 2, 5)
            c, d = -np.cos(turn) * sx, -np.sin(turn) * sz
            corner = np.array((sx * HALF_WIDTH, sz * HALF_DEPTH))
            points = np.stack(
                [np.tile(corner[0] + 0.03 * c, 15), np.repeat(y, 5), np.tile(corner[1] + 0.03 * d, 15)], 1
            )
            normals = np.stack([np.tile(c, 15), np.zeros(75), np.tile(d, 15)], 1)
            faces = [
                t
                for j in range(14)
                for i in range(4)
                for q in [j * 5 + i]
                for t in ((q, q + 1, q + 6), (q, q + 6, q + 5))
            ]
            faces = np.array(faces)
            a, b, c_ = points[faces[0]]
            faces = faces if np.cross(b - a, c_ - a) @ normals[faces[0, 0]] > 0 else faces[:, ::-1]
            to = KEY_AT - points
            far = np.linalg.norm(to, axis=1)
            falls = np.clip((to * normals).sum(1) / far, 0.02, 1) * 207.7 / far**2
            yield faces, points, normals, falls[:, None] / math.pi * np.array((0.085, 0.115, 0.12)) * (0.80, 0.92, 1.0) * (0.35 if sz > 0 else 1)


def in_parts(p, f, coarse):
    """Sorts the faces by where they are, for the page to skip what a mirror does not show."""
    middle = p[f].mean(1)
    cell = np.clip(((middle[:, 0] + 2.5) / 5 * 5).astype(int), 0, 4) * 3
    cell += np.clip(((middle[:, 2] + 2.1) / 4.2 * 3).astype(int), 0, 2)
    cell += np.where(np.arange(len(f)) >= coarse, 15, 0)
    cell[p[f][..., 1].max(1) > 3.5] = 30  # film, seams, pump: the only things that the mirror of the surface shows
    order = np.argsort(cell, kind="stable")
    f, cell = f[order], cell[order]
    parts = []
    for c in np.unique(cell):
        mine = np.flatnonzero(cell == c)
        inside = p[f[mine]].reshape(-1, 3)
        parts.append(
            {
                "start": int(mine[0]) * 3,
                "count": len(mine) * 3,
                "min": [round(float(v), 2) for v in inside.min(0)],
                "max": [round(float(v), 2) for v in inside.max(0)],
                "isFine": bool(15 <= c < 30),
            }
        )
    print("parts", [(q["count"] // 3, q["isFine"]) for q in parts])
    return f, parts


def reef(soft, room, film):
    p, n, uv, f = hard_shape()
    key, rest = hard_pictures()
    size = len(key)
    rest[cut_sides(p, uv, f, size)] *= CUT_SAND
    for picture in (key, rest):  # where things find white that have their light from point to point
        picture[-12:, -12:] = BRIGHTEST
    write_picture("reef-key.webp", as_picture(key, BRIGHTEST), 86)
    write_picture("reef-rest.webp", as_picture(rest, BRIGHTEST), 90)
    white = np.array([[1 - 5.5 / size] * 2])

    random = np.random.default_rng(4)
    heap = Heap()
    plain = dict(uv=white, flesh=[[0]], sway=[[0]], rhythm=[[0]])
    heap.add(f, p=p, n=n, **{**plain, "uv": uv}, key=[[BRIGHTEST] * 3], rest=[[BRIGHTEST] * 3])
    k, r = light_of(film)
    r = r / DIM * np.exp((WATER_LEVEL - film["p"][:, 1:2]) * (0.0475, 0.014, 0.007))  # which reef.js takes away again
    heap.add(film["f"], p=film["p"], n=film["n"], **plain, key=k * 0, rest=k + r)

    # the pump's cable, as far as it hangs in the water
    k, r = light_of(room)
    cables = [i for i, x in enumerate(room["things"]) if x == "Cable"]
    used, faces = only(room, np.isin(room["thing"], cables) & is_wet(room["p"]))
    heap.add(faces, p=room["p"][used], n=room["n"][used], **plain, key=k[used] * 0, rest=k[used] + r[used])
    for faces, points, normals, bright in silicone():
        heap.add(faces, p=points, n=normals, **plain, key=bright, rest=bright * 0.3 + 0.003)

    names = [str(x) for x in soft["things"]]
    k, r = (calmer(v, soft["f"], len(v)) for v in light_of(soft))
    flesh = np.isin(soft["thing"], [i for i, x in enumerate(names) if x in ("Anemone", "TorchTentacles")])
    r[flesh, 0] = np.maximum(r[flesh, 0], 0.85 * r[flesh, 2])  # light that has gone through flesh is warm
    for name in ("TorchTentacles", "Anemone"):
        soft, k, r = round_tips(soft, k, r, names.index(name))
    soft, k, r = flowers(soft, k, r, names.index("Polyps"))
    soft = slimmer_stalks(soft, names.index("ToadstoolPolyps"))
    piece = pieces_of(soft["f"], len(soft["p"]))
    rhythm = random.random(piece.max() + 1)[piece] * 0.49
    coarse = None
    for name in sorted(set(names), key=lambda x: (x in FINE, x)):
        if name in FINE and coarse is None:
            coarse = sum(map(len, heap.faces))
        chosen = np.isin(soft["thing"], [i for i, x in enumerate(names) if x == name])
        if name == "Pump":
            chosen &= is_wet(soft["p"])
        used, faces = only(soft, chosen)
        sway, flesh = next(v for k_, v in SOFT.items() if name.startswith(k_))
        t = np.clip(soft["t"][used], 0, 1)
        if name == "Caulerpa":
            faces = sheets_turned(faces)
        heap.add(
            faces,
            p=soft["p"][used],
            n=soft["n"][used],
            uv=white,
            flesh=np.full((len(used), 1), flesh),
            sway=(sway * t * t)[:, None],
            rhythm=(rhythm[used] + (0.505 if name == "Anemone" else 0))[:, None],
            key=k[used],
            rest=r[used],
        )
    faces, parts = in_parts(heap["p"], np.concatenate(heap.faces), coarse)

    code = lambda v: np.round(np.sqrt(np.clip(v / BRIGHTEST, 0, 1)) * 255)
    normal = heap["n"] / (np.linalg.norm(heap["n"], axis=1, keepdims=True) + 1e-9)
    write(
        "reef.bin",
        {"scale": 32767 / UNITS, "brightest": BRIGHTEST, "parts": parts, "shade": SHADE},
        {
            "position": ("int16", np.round(heap["p"] * UNITS), True),
            "facing": ("int8", np.round(np.concatenate([normal, heap["flesh"]], 1) * 127), True),
            "underKey": ("uint8", np.concatenate([code(heap["key"]), np.round(np.sqrt(heap["sway"] * 2) * 255)], 1), True),
            "underRest": ("uint8", np.concatenate([code(heap["rest"]), np.round(heap["rhythm"] * 255)], 1), True),
            "uv": ("uint16", np.round(heap["uv"] * 65535), True),
            "index": ("uint32", faces.reshape(-1, 1), True),
            "shade": ("uint8", shade(heap["p"], faces), True),
        },
    )


# ---- where light gets to -----------------------------------------------

SHADE = (28, 29, 24)  # points along x, y and z
RAYS = 48


def shade(p, f):
    """For points all over the tank: how much of the lamp's hard ray comes by, and how much of all other light."""
    tree = BVHTree.FromPolygons(p.tolist(), f.tolist(), all_triangles=True)
    nx, ny, nz = SHADE
    axis = lambda n, a, b: a + (np.arange(n) + 0.5) / n * (b - a)
    X, Y, Z = axis(nx, -HALF_WIDTH, HALF_WIDTH), axis(ny, 0, WATER_LEVEL), axis(nz, -HALF_DEPTH, HALF_DEPTH)
    i = np.arange(RAYS) + 0.5
    up = 1 - 1.5 * i / RAYS  # mostly from above, a little from the sand
    around = i * math.pi * (3 - math.sqrt(5))
    out = np.sqrt(np.maximum(1 - up * up, 0))
    sky = np.stack([np.cos(around) * out, up, np.sin(around) * out], 1)
    weight = np.clip(0.35 + up, 0.05, None)
    r = np.random.default_rng(5)
    result = np.zeros((nz, ny, nx, 2))
    for c, z in enumerate(Z):
        for b, y in enumerate(Y):
            for a, x in enumerate(X):
                here = np.array((x, y, z))
                to = KEY_AT - here + r.normal(0, 0.12, (6, 3))
                far = np.linalg.norm(to, axis=1)
                result[c, b, a, 0] = np.mean([tree.ray_cast(here, d, s)[0] is None for d, s in zip(to, far)])
                free = [tree.ray_cast(here, d, 1.6)[0] is None for d in sky]
                result[c, b, a, 1] = np.dot(free, weight) / weight.sum()
    result[..., 0] = gaussian_filter(result[..., 0], 0.45)
    result[..., 1] = gaussian_filter(result[..., 1], 0.7)
    print("the lamp reaches", result[..., 0].mean(), "other light", result[..., 1].mean())
    return np.round(result * 255).reshape(-1, 2)


# ---- the room ----------------------------------------------------------


def around(turn=200.0, brightness=0.4, width=512):
    """The light of the room from every side. Left to right: from behind the viewer's left, turning past the wall."""
    source = bpy.data.images.load(ROOT + "tex/apartment.exr")
    w, h = source.size
    pixels = np.empty(w * h * 4, np.float32)
    source.pixels.foreach_get(pixels)
    pixels = pixels.reshape(h, w, 4)[..., :3]
    height = width // 2
    u, v = np.meshgrid((np.arange(width) + 0.5) / width, (np.arange(height) + 0.5) / height)
    a, b = (u - 0.5) * 2 * math.pi, (v - 0.5) * math.pi
    # the page: x = sin(a) cos(b), z = -cos(a) cos(b); Blender: (x, -z, y)
    X, Y, Z = np.sin(a) * np.cos(b), np.cos(a) * np.cos(b), np.sin(b)
    t = math.radians(turn)
    x, y = X * math.cos(t) - Y * math.sin(t), X * math.sin(t) + Y * math.cos(t)
    col = ((-np.arctan2(y, x) / (2 * math.pi) + 0.5) * w).astype(int) % w
    row = np.clip(((np.arctan2(Z, np.hypot(x, y)) / math.pi + 0.5) * h).astype(int), 0, h - 1)
    light = pixels[row, col] * brightness
    # from the jar one sees the wall and the table before all that
    wall, table = np.load(BAKED + "wall.npy")[::-1], np.load(BAKED + "table.npy")[::-1]
    eye = np.array((3.0, 1.0, 1.85))
    d = np.stack([X, Z, -Y], -1)
    for plane, axis, picture, (u0, u1), (v0, v1), ends in (
        (-6.4, 2, wall, (-15, 15), (-7, 13), (40, (-8, 24))),
        (-0.1, 1, table, (-6.35, 7.15), (3.9, -3.7), None),
    ):
        with np.errstate(divide="ignore", invalid="ignore"):
            far = (plane - eye[axis]) / d[..., axis]
            at = eye + d * far[..., None]
        ours = (far > 0) & (d[..., axis] < 0)
        x, y = at[..., 0], at[..., 3 - axis]
        if ends:
            ours &= (np.abs(x) < ends[0]) & (y > ends[1][0]) & (y < ends[1][1])
        else:
            ours &= (x > u0) & (x < u1) & (y > v1) & (y < v0)
        h, w_ = picture.shape[:2]
        i = np.clip((y - v0) / (v1 - v0) * h, 0, h - 1)[ours].astype(int)
        j = np.clip((x - u0) / (u1 - u0) * w_, 0, w_ - 1)[ours].astype(int)
        light[ours] = picture[i, j]
    return light


def light_and_paint(picture, nx, ny):
    """Splits a picture in two, for eight bits are too coarse for soft light on a wall: how the light falls, at the
    points of a grid, and what is left, which is nearly even. Their product is the picture."""
    h, w = picture.shape[:2]
    soft = np.stack([gaussian_filter(picture[..., c], (h / ny / 2, w / nx / 2), mode="nearest") for c in range(3)], -1)
    rows, columns = np.linspace(0, h - 1, ny + 1), np.linspace(0, w - 1, nx + 1)
    grid = np.sqrt(np.maximum(soft[np.round(rows).astype(int)][:, np.round(columns).astype(int)], 1e-5))
    y, x = np.arange(h) / (h - 1) * ny, np.arange(w) / (w - 1) * nx
    j, i = np.minimum(y.astype(int), ny - 1), np.minimum(x.astype(int), nx - 1)
    v, u = (y - j)[:, None, None], (x - i)[None, :, None]
    between = lambda row: grid[row][:, i] * (1 - u) + grid[row][:, i + 1] * u
    shown = (between(j) * (1 - v) + between(j + 1) * v) ** 2
    return grid**2 * PAINT, np.clip(picture / shown / PAINT, 0, 1)


def room(room, film):
    table, front, wall = (np.load(BAKED + n + ".npy")[::-1] for n in ("table", "front", "wall"))
    wall = wall[round(len(wall) * (WALL_FOOT + 7) / 20) :]  # without the skirting board
    # Beyond its picture the wall repeats the last points of it: near the edges these must be calm.
    h, w = wall.shape[:2]
    plain = np.stack([gaussian_filter(wall[..., c], (h / 9, w / 30), mode="nearest") for c in range(3)], -1)
    across, up = np.linspace(-1, 1, w)[None, :], np.linspace(-1, 1, h)[:, None]
    edge = np.clip((np.maximum(np.abs(across), np.abs(up)) - 0.72) / 0.22, 0, 1)[..., None]
    wall = wall * (1 - edge) + plain * edge
    size = 2048
    sheet = np.ones((size, size, 3), np.float32)
    places, falls, top = {}, {}, 0
    for name, picture in (("table", table), ("front", front), ("wall", wall)):
        h, w = picture.shape[:2]
        falls[name], picture = light_and_paint(np.maximum(picture, 0), *GRIDS[name])
        sheet[top : top + h, :w] = picture
        places[name] = ((0.5 / size, (top + 0.5) / size), ((w - 0.5) / size, (top + h - 0.5) / size))
        if name != "wall":
            sheet[top + h : top + h + 6, :w] = picture[-1:]
        else:
            sheet[top : top + h, w : w + 6] = picture[:, -1:]
        top += h + 12
    print("used", top, "of", size)
    write_picture("room.webp", as_picture(sheet, 1), 92)

    heap = Heap()
    names = [str(x) for x in room["things"]]
    white = np.array([[1 - 5.5 / size] * 2])
    for name in sorted(set(names)):
        chosen = np.isin(room["thing"], [i for i, x in enumerate(names) if x == name])
        if name == "Cable":
            chosen &= ~is_wet(room["p"])
        used, faces = only(room, chosen)
        if name in ("Leaves", "Diode"):
            faces = sheets_turned(faces)
        gloss = LAMP_GLOSS if name in ("Lamp", "Fin", "Arms", "Puck") else 1
        heap.add(faces, p=room["p"][used], uv=white, light=room["all"][used] * gloss)

    def spread(name, at, part=1.0):
        """A picture on a flat piece of the room; `at(across, up)` says where a point of it is, from 0 to 1 each way."""
        light = falls[name]
        ny, nx = light.shape[0] - 1, max(1, round((light.shape[1] - 1) * part))
        V, U = np.meshgrid(np.arange(ny + 1) / ny, np.arange(nx + 1) / (light.shape[1] - 1), indexing="ij")
        (u0, v0), (u1, v1) = places[name]
        f = grid_faces(ny + 1, nx + 1)
        points = np.stack(np.broadcast_arrays(*at(U / part, V)), -1).reshape(-1, 3)
        f = np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]])
        turn = np.cross(points[f[0, 1]] - points[f[0, 0]], points[f[0, 2]] - points[f[0, 0]])
        across, up = np.array(at(1.0, 0.0), float) - at(0.0, 0.0), np.array(at(0.0, 1.0), float) - at(0.0, 0.0)
        if turn @ np.cross(across, up) < 0:
            f = f[:, ::-1]
        uv = np.stack([u0 + U * (u1 - u0), v0 + V * (v1 - v0)], -1).reshape(-1, 2)
        heap.add(f, p=points, uv=uv, light=light[:, : nx + 1].reshape(-1, 3))

    def quad(corners, light):
        """Seen from the side on which the corners run against the clock."""
        heap.add(np.array([[0, 1, 2], [0, 2, 3]]), p=corners, uv=white, light=np.broadcast_to(light, (4, 3)))

    x0, x1, z0, z1, y1, y0 = -6.35, 7.15, -3.7, 3.9, -0.10, -0.42
    spread("table", lambda u, v: (x0 + u * (x1 - x0), y1, z1 + v * (z0 - z1)))
    spread("front", lambda u, v: (x0 + u * (x1 - x0), y0 + v * (y1 - y0), z1))
    share = (z1 - z0) / (x1 - x0)
    spread("front", lambda u, v: (x0, y0 + v * (y1 - y0), z0 + u * (z1 - z0)), share)
    spread("front", lambda u, v: (x1, y0 + v * (y1 - y0), z1 + u * (z0 - z1)), share)
    # the wall goes on beyond its picture
    out = lambda t, a, b, low, high: np.where(t <= 0, low, np.where(t >= 1, high, a + t * (b - a)))
    spread("wall", lambda u, v: (out(u, -15, 15, -40, 40), out(v, WALL_FOOT, 13, -20, 24), -6.4))
    # the film: above the water one sees its blue side in the open, from behind it is black
    top_row = film["p"][:, 1] > WATER_LEVEL - 0.01
    blue = film["all"][top_row].mean(0)
    w, z = 2.58, -2.184
    quad([(-w, WATER_LEVEL, z), (w, WATER_LEVEL, z), (w, FILM_TOP, z), (-w, FILM_TOP, z)], blue)
    quad([(w, -0.08, z), (-w, -0.08, z), (-w, FILM_TOP, z), (w, FILM_TOP, z)], (0.004, 0.0038, 0.0035))

    brightest = 20.0
    write(
        "room.bin",
        {"scale": 32767 / ROOM_UNITS, "brightest": brightest},
        {
            "position": ("int16", np.round(heap["p"] * ROOM_UNITS), True),
            "color": ("uint16", np.round(np.sqrt(np.clip(heap["light"] / brightest, 0, 1)) * 65535), True),
            "uv": ("uint16", np.round(heap["uv"] * 65535), True),
            "index": ("uint16", np.concatenate(heap.faces).reshape(-1, 1), True),
        },
    )


def main():
    what = sys.argv[1:] or ["reef", "room", "around"]
    load = lambda name: dict(np.load(BAKED + name + ".npz", allow_pickle=True))
    if "around" in what:
        light = around()
        print("around: most", light.max((0, 1)), "mean", light.mean((0, 1)), "99.9 %", np.percentile(light, 99.9))
        write_picture("around.webp", as_picture(light, 8.0), 90)
    if "room" in what:
        room(load("room"), load("film"))
    if "reef" in what:
        reef(load("soft"), load("room"), load("film"))


if __name__ == "__main__":
    main()
