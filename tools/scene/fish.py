"""The royal gramma and the firefish as fine models: every scale and fin ray is there.

The outline and fins come from the page's own descriptions of the species
(src/render/fish/species), so these are the same fish, only closer to life.
Lengths are in body lengths; s runs from the snout (0) to the tail fin (1), x is
the fish's left, y up, z = 0.5 - s, as in src/render/fish/geometry.js.
"""

import json
import os
import subprocess

import numpy as np
from scipy.spatial import cKDTree

from lib import fbm, grid_faces, perlin, smooth

SPECIES = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../src/render/fish/species/")
FIN = dict(dorsalSpiny=1, dorsalSoft=2, anal=3, tail=4, pelvic=5, pectoral=6)


def read(file, name):
    """A species description from the page's source, without its paint function."""
    code = f"import {{ {name} as f }} from {json.dumps(os.path.abspath(SPECIES + file))}; console.log(JSON.stringify(f))"
    return json.loads(subprocess.check_output(["node", "--input-type=module", "-e", code]))


def linear(*hexes):
    return np.array([[((h >> k) & 255) / 255 for k in (16, 8, 0)] for h in hexes]) ** 2.2


def ramp(at, stops, colors):
    return np.stack([np.interp(at, stops, colors[:, k]) for k in range(3)], -1)


def blend(a, b, t):
    return a + (b - a) * np.asarray(t)[..., None]


def bell(d, w):
    return np.exp(-((d / w) ** 2))


def spline(table, at, column):
    """Catmull-Rom through the rows of a table at fractional row numbers, as the page does it."""
    t = np.asarray(table, float)[:, column]
    i = np.clip(np.floor(at).astype(int), 0, len(t) - 2)
    f = at - i
    a, b, c, d = (t[np.clip(i + k, 0, len(t) - 1)] for k in (-1, 0, 1, 2))
    return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f**2 + (3 * b - a - 3 * c + d) * f**3)


class Body:
    def __init__(self, fish):
        self.rows, self.snout = np.array(fish["profile"]), fish["snout"]

    def _at(self, s, column):
        stations = self.rows[:, 0]
        return spline(self.rows, np.interp(s, stations, np.arange(len(stations))), column)

    def _round(self, s):
        return np.where(s >= self.snout, 1, np.sqrt(np.clip(1 - (1 - s / self.snout) ** 2, 0, 1)))

    def middle(self, s):
        return (self._at(s, 1) + self._at(s, 2)) / 2

    def half_depth(self, s):
        return np.maximum((self._at(s, 1) - self._at(s, 2)) / 2 * self._round(s), 0.0008)

    def half_width(self, s):
        return np.maximum(self._at(s, 3) * self._round(s), 0.0008)


def along_curve(points, s, y):
    """Distance to a side-view curve, and which side of it (positive: nearer the tail)."""
    points = np.array(points, float)
    k = np.linspace(0, len(points) - 1, 400)
    curve = np.stack([spline(points, k, 0), spline(points, k, 1)], 1)
    distance, i = cKDTree(curve).query(np.stack([s.ravel(), y.ravel()], 1))
    return (
        distance.reshape(s.shape),
        (s.ravel() - curve[i, 0]).reshape(s.shape),
        k[i].reshape(s.shape) / k[-1],
    )


def scales(s, arc, size, seed):
    """Overlapping scales. For each point: which one is on top, and where on it the point lies."""
    row_step, radius = size * 0.52, size * 0.66
    best = np.full(s.shape, np.inf)
    out = {k: np.zeros(s.shape) for k in ("dx", "dy", "id")}
    for dr in (-1, 0, 1):
        row = np.round(arc / row_step) + dr
        shift = np.where(np.mod(row, 2) == 1, 0.5, 0.0)
        for dc in (-1, 0, 1):
            column = np.round(s / size - shift) + dc
            center = (column + shift) * size
            dx, dy = (s - center) / radius, (arc - row * row_step) / radius
            top = (dx**2 + (dy * 0.92) ** 2 < 1) & (center < best)
            best = np.where(top, center, best)
            for key, value in (
                ("dx", dx),
                ("dy", dy),
                ("id", np.sin(row * 127.1 + column * 311.7 + seed) * 43758.5),
            ):
                out[key] = np.where(top, value, out[key])
    out["id"] = out["id"] - np.floor(out["id"])
    out["center"] = np.where(np.isfinite(best), best, s)
    return out


def sculpt(fish, paint, size, relief, rings=430, sides=380):
    body, head, eye = Body(fish), fish["head"], fish["eye"]
    s = np.linspace(0, 1, rings) ** 1.35 * 0.9995 + 0.0002
    around = np.linspace(0, 2 * np.pi, sides, endpoint=False)
    S, A = np.meshgrid(s, around, indexing="ij")
    lift, out = np.cos(A), np.sin(A)
    x = np.sign(out) * np.abs(out) ** 0.85 * body.half_width(S) * (1 + 0.1 * lift)
    y = body.middle(S) + body.half_depth(S) * lift
    p = np.stack([x, y, 0.5 - S], -1)

    ds, da = np.gradient(p, axis=0), np.roll(p, -1, 1) - np.roll(p, 1, 1)
    normal = np.cross(ds, da)
    normal /= np.linalg.norm(normal, axis=-1, keepdims=True) + 1e-12
    normal *= np.sign(
        (normal * (p - np.stack([0 * x, body.middle(S), p[..., 2]], -1))).sum(-1, keepdims=True)
    )

    # rows of scales are counted from the middle of each flank
    step = np.linalg.norm(np.roll(p, -1, 1) - p, axis=-1)
    length = np.cumsum(step, 1)
    quarter = sides // 4
    left = length - length[:, quarter : quarter + 1]
    right = length[:, 3 * quarter : 3 * quarter + 1] - length
    arc = np.where(A < np.pi, left, right)
    scale = scales(S + 0.004 * perlin(p.reshape(-1, 3) * 9).reshape(S.shape), arc, size, 3.0)

    gill, behind, _ = along_curve(head["gillCover"], S, y)
    mouth, below, _ = along_curve(head["mouth"], S, y)
    signed = np.sign(behind) * gill
    socket = np.hypot(S - eye["station"], y - eye["height"]) - eye["radius"]
    nostril = np.hypot(S - head["nostril"][0], y - head["nostril"][1])
    ends = smooth(0, 0.02, np.abs(y - body.middle(S)).max(1, keepdims=True) - np.abs(y - body.middle(S)))
    scaled = smooth(0.03, 0.12, S) * smooth(0.004, 0.02, socket) * smooth(0.008, 0.02, mouth)

    h = 0.0065 * smooth(-0.055, -0.002, signed) * smooth(0.004, 0.0, signed) * ends
    h -= 0.0030 * bell(signed - 0.005, 0.004) * ends
    h += 0.0040 * bell(mouth - 0.0085, 0.0055) - 0.0075 * bell(mouth, 0.0030)
    h += 0.0032 * bell(socket - 0.005, 0.0055) - 0.006 * smooth(0.0, -0.008, socket)
    h -= 0.0050 * bell(nostril, 0.0035)
    if head.get("cheek"):
        cheek, side, _ = along_curve(head["cheek"], S, y)
        h += 0.0022 * smooth(-0.03, 0, np.sign(side) * cheek) * smooth(0.004, 0, np.sign(side) * cheek)
    h += relief * scaled * (0.55 * scale["dx"] - 0.45 * smooth(0.80, 1.0, np.hypot(scale["dx"], scale["dy"])))
    h += 0.0009 * fbm(p.reshape(-1, 3) * 34, 3).reshape(S.shape) + 0.0022 * fbm(
        p.reshape(-1, 3) * 7, 2
    ).reshape(S.shape)
    h *= smooth(0.0, 0.006, S)

    look = dict(
        s=S, y=(y - body.middle(S)) / body.half_depth(S), scale=scale, scaled=scaled, p=p, eye=eye, height=y
    )
    color = paint(look)
    shade = (
        1
        - 0.55 * bell(signed - 0.004, 0.0045) * ends
        - 0.75 * bell(mouth, 0.0032)
        - 0.8 * bell(nostril, 0.003)
    )
    rim = smooth(0.72, 1.0, np.hypot(scale["dx"], scale["dy"]))
    shade = shade * (1 - 0.26 * rim * scaled) * (1 + 0.16 * (scale["id"] - 0.5) * scaled)
    color = np.clip(color * np.clip(shade, 0.05, 1.2)[..., None], 0, 1)

    q = (p + normal * h[..., None]).reshape(-1, 3)
    zero = np.zeros((len(q), 4))
    return [
        (
            q,
            grid_faces(rings, sides, True),
            zero[:, :3],
            zero,
            np.c_[color.reshape(-1, 3), np.ones(len(q))],
            dict(place=np.stack([S, y], -1), height=h),
        )
    ]


def fin(fish, name, paint, side=1, per_ray=14, rows=64):
    f, body, kind = fish["fins"][name], Body(fish), FIN[name]
    rays = f["rays"]
    along = np.linspace(0, 1, (rays - 1) * per_ray + 1)
    k = along * (len(f["keys"]) - 1)
    where, length, angle = (spline(f["keys"], k, c) for c in range(3))
    angle = np.radians(angle)
    phase = along * (rays - 1)
    to_ray = np.abs(phase - np.round(phase))
    length = length * (1 - (1 - f.get("scallop", 0.96)) * np.sin(np.pi * phase) ** 2)
    length = length * (1 + 0.012 * perlin(np.stack([phase * 1.7, 0 * phase + kind, 0 * phase], 1)))
    root = f["root"]
    if root == "back":
        rs, ry = where, body.middle(where) + body.half_depth(where) - 0.012
    elif root == "belly":
        rs, ry = where, body.middle(where) - body.half_depth(where) + 0.012
    elif root == "tail":
        rs, ry = 0 * where + 0.985, body.middle(1.0) + where * body.half_depth(1.0) * 0.92
    else:
        rs, ry = 0 * where + root[0], root[1] + where

    T, C = np.meshgrid(np.linspace(0, 1, rows), np.arange(len(along)), indexing="xy")
    reach = length[C] * T
    ds, dy = np.cos(angle)[C] * reach, np.sin(angle)[C] * reach
    zero = np.zeros(len(along))
    if name == "pelvic":
        base = np.stack([side * body.half_width(rs) * 0.42, ry, 0.5 - rs], 1)
        off = np.stack([-side * dy * np.sin(0.5), dy * np.cos(0.5), -ds], -1)
    elif name == "pectoral":
        height = (ry - body.middle(rs)) / body.half_depth(rs)
        base = np.stack([side * body.half_width(rs) * np.sqrt(1 - height**2) * 0.96, ry, 0.5 - rs], 1)
        off = np.stack([side * ds * np.sin(0.32), dy, -ds * np.cos(0.32)], -1)
    else:
        base, off = np.stack([zero, ry, 0.5 - rs], 1), np.stack([0 * ds, dy, -ds], -1)

    # a soft ray splits in two on its way out, and is jointed; a spine is neither
    soft = name not in ("dorsalSpiny",)
    split = 0.20 * smooth(0.30, 1.0, T) * soft
    width = 0.105 * (1 - 0.45 * T)
    ray = np.maximum(bell(to_ray[C] - split, width), 0)
    joints = 1 - 0.25 * soft * smooth(0.6, 1, np.sin(reach * 900)) * smooth(0.25, 0.5, T)
    p = base[C] + off
    p[..., 0] += 0.0016 * ray * (1 - 0.6 * T) * (1 if side > 0 else -1)
    color, alpha = paint(
        name, dict(t=T, along=along[C], ray=ray * joints, s=rs[C] + ds, reach=reach, phase=phase[C])
    )
    color = color * (1 - 0.42 * ray * joints)[..., None]
    alpha = np.clip(np.maximum(alpha * (1 - 0.35 * smooth(0.9, 1, T)), 0.80 * ray * (1 - 0.4 * T)), 0, 1)
    alpha = np.maximum(alpha, smooth(0.14, 0.02, T))
    sign = -1.0 if name == "anal" else float(side)
    n = p.shape[0] * p.shape[1]
    attributes = np.stack(
        [reach, along[C], np.full(T.shape, float(kind)), np.full(T.shape, sign)], -1
    ).reshape(n, 4)
    return (
        p.reshape(n, 3),
        grid_faces(len(along), rows),
        np.repeat(base, rows, 0),
        attributes,
        np.c_[np.clip(color, 0, 1).reshape(n, 3), alpha.reshape(n)],
        dict(place=np.stack([rs[C] + ds, ry[C] + dy], -1), height=0.0016 * ray * (1 - 0.6 * T), name=name),
    )


def build(fish, look, fins, size, relief):
    parts = sculpt(fish, look, size, relief)
    for name in FIN:
        if name in fish["fins"]:
            for side in (1, -1) if name in ("pelvic", "pectoral") else (1,):
                parts.append(fin(fish, name, fins, side))
    faces, first = [], 0
    for part in parts:
        faces.append(part[1] + first)
        first += len(part[0])
    points, base, fin_, color = (np.concatenate([part[k] for part in parts]) for k in (0, 2, 3, 4))
    return points, np.concatenate(faces), base, fin_, color


# ----- royal gramma: violet in front, gold behind, meeting scale by scale -----


def gramma_body(v):
    s, y, scale = v["s"], v["y"], v["scale"]
    violet = ramp(s, [0, 0.12, 0.3, 0.5], linear(0x5A1C8C, 0x7A2AAE, 0x8E2FB4, 0x9C36B0))
    violet = blend(violet, linear(0xC2409E)[0], 0.55 * smooth(0.1, -0.9, y))
    violet = blend(violet, linear(0x3E1A78)[0], 0.50 * smooth(0.45, 1.0, y))
    violet = blend(violet, linear(0x5A62D8)[0], 0.30 * smooth(0.55, 0.95, scale["id"]) * v["scaled"])
    gold = ramp(s, [0.35, 0.6, 1.0], linear(0xF0B41C, 0xF6B914, 0xEDA012))
    gold = blend(gold, linear(0xFFDF6A)[0], 0.35 * smooth(0.2, -0.9, y))
    gold = blend(gold, linear(0xB87A10)[0], 0.40 * smooth(0.5, 1.0, y))
    # a gold dot in the middle of a scale, larger from scale to scale until gold is all there is
    share = (scale["center"] - 0.37 + 0.05 * y) / 0.20 + 0.55 * (scale["id"] - 0.5)
    dot = np.hypot(scale["dx"] - 0.25, scale["dy"])
    is_gold = smooth(0.10, -0.10, dot - 1.25 * np.clip(share, 0, 1.3)) * smooth(0.02, 0.10, share)
    color = blend(violet, gold, is_gold)
    # the dark line through the eye, and gold ones over the cheek
    dark, _, _ = along_curve([[0.0, 0.002], [0.06, 0.028], [0.12, 0.05], [0.215, 0.088]], s, v["height"])
    color = blend(
        color,
        linear(0x160A20)[0],
        0.92 * smooth(0.011, 0.006, dark + 0.002 * perlin(v["p"].reshape(-1, 3) * 60).reshape(s.shape)),
    )
    for line in (
        [[0.02, -0.018], [0.08, -0.002], [0.16, 0.014], [0.225, 0.034]],
        [[0.06, 0.072], [0.12, 0.092], [0.18, 0.11]],
    ):
        d, _, _ = along_curve(line, s, v["height"])
        color = blend(color, linear(0xE8A828)[0], 0.85 * smooth(0.0045, 0.002, d))
    return color * (1 + 0.10 * fbm(v["p"].reshape(-1, 3) * 11, 3).reshape(s.shape))[..., None]


def gramma_fins(name, v):
    s, t = v["s"], v["t"]
    violet, gold = linear(0x8A3CC0)[0], linear(0xF2B01A)[0]
    if name in ("pelvic",):
        color = blend(
            np.broadcast_to(linear(0x7A2AA6)[0], (*t.shape, 3)),
            linear(0xD070D8)[0],
            0.7 * smooth(0.35, 0.05, v["along"]),
        )
        return color, 0.82 + 0 * t
    if name == "pectoral":
        return np.broadcast_to(linear(0xC8A0D8)[0], (*t.shape, 3)).copy(), 0.16 + 0 * t
    color = blend(
        np.broadcast_to(violet, (*t.shape, 3)),
        gold,
        smooth(
            0.44,
            0.56,
            s
            + 0.05
            * perlin(np.stack([v["phase"].ravel() * 0.9, t.ravel() * 5, 0 * t.ravel()], 1)).reshape(t.shape),
        ),
    )
    if name == "dorsalSpiny":
        color = blend(
            color, linear(0x0A060E)[0], smooth(0.030, 0.020, np.hypot(s - 0.325, (v["reach"] - 0.075) * 1.0))
        )
    if name != "tail":
        color = blend(color, linear(0x90A8F0)[0], 0.55 * smooth(0.94, 0.98, t))
    spots = perlin(
        np.stack([v["phase"].ravel() * 1.0, v["reach"].ravel() * 55, 0 * t.ravel() + 5], 1)
    ).reshape(t.shape)
    color = blend(color, linear(0xE08A10)[0], 0.35 * smooth(0.2, 0.5, spots) * (s > 0.5))
    return color, 0.66 - 0.14 * t


# ----- firefish: pearl, then flame, then embers -----


def fire(s):
    return ramp(
        s,
        [0, 0.05, 0.13, 0.22, 0.34, 0.42, 0.50, 0.60, 0.70, 0.80, 0.90, 1.0],
        linear(
            0xE8BC48,
            0xF0D276,
            0xF3EBD2,
            0xEFE9E2,
            0xF1DCC4,
            0xF3B478,
            0xEE8040,
            0xDA4726,
            0xB0241C,
            0x761618,
            0x471014,
            0x2C0A0E,
        ),
    )


def firefish_body(v):
    s, y, p = v["s"], v["y"], v["p"].reshape(-1, 3)
    streak = fbm(p * [30, 30, 5], 3).reshape(s.shape)
    color = fire(
        s + 0.035 * streak + 0.020 * (v["scale"]["id"] - 0.5) * v["scaled"] - 0.03 * smooth(0.2, -1, y)
    )
    pale = smooth(0.50, 0.25, s)
    color = blend(color, linear(0xB49ACB)[0], 0.42 * pale * smooth(0.15, 0.95, y) * smooth(0.08, 0.2, s))
    color = blend(color, linear(0xA6C4D8)[0], 0.22 * pale * smooth(0.5, 1.0, v["scale"]["id"]) * v["scaled"])
    crown = smooth(0.80, 0.93, y + 0.05 * streak) * smooth(0.27, 0.18, s) * smooth(0.0, 0.03, s)
    color = blend(color, linear(0x9A4AB4)[0], 0.85 * crown)
    color = blend(color, linear(0xE9B94A)[0], 0.55 * smooth(0.10, 0.03, s) * smooth(0.6, -0.2, y))
    return color * (1 + 0.10 * fbm(p * 13, 3).reshape(s.shape))[..., None]


def firefish_fins(name, v):
    s, t, whole = v["s"], v["t"], (*v["t"].shape, 3)
    if name == "dorsalSpiny":
        color = blend(np.broadcast_to(linear(0xF2E6B4)[0], whole), linear(0xF7F4EC)[0], smooth(0.2, 0.7, t))
        color = blend(color, linear(0xD8543A)[0], 0.8 * smooth(0.05, 0.0, v["along"]))
        return color, 0.72 - 0.2 * t
    if name in ("dorsalSoft", "anal"):
        color = blend(fire(s * 0.9 + 0.03), linear(0xF2C468)[0], 0.65 * bell(t - 0.12, 0.10))
        wobble = 0.02 * perlin(np.stack([v["phase"].ravel() * 0.6, 0 * t.ravel(), 0 * t.ravel()], 1)).reshape(
            t.shape
        )
        color = blend(color, linear(0x8E1420)[0], 0.9 * bell(t - 0.56 + wobble, 0.13))
        color = blend(color, linear(0xB070D8)[0], 0.75 * bell(t - 0.80 + wobble, 0.035))
        color = blend(color, linear(0x2A0A14)[0], 0.95 * smooth(0.86, 0.92, t + wobble))
        return color, 0.74 - 0.10 * t
    if name == "tail":
        edge = np.abs(v["along"] - 0.5) * 2
        color = blend(
            np.broadcast_to(linear(0x5A1416)[0], whole), linear(0x14060A)[0], smooth(0.62, 0.8, edge)
        )
        color = blend(color, linear(0xE07038)[0], 0.5 * bell(np.abs(edge - 0.42), 0.09))
        return color, 0.80 - 0.18 * t
    tone = 0xEFE4C2 if name == "pelvic" else 0xEDE8DA
    return np.broadcast_to(linear(tone)[0], whole).copy(), (0.62 if name == "pelvic" else 0.16) + 0 * t


def gramma():
    return build(read("royalGramma.js", "royalGramma"), gramma_body, gramma_fins, 0.027, 0.0016)


def firefish():
    return build(read("firefish.js", "firefish"), firefish_body, firefish_fins, 0.0135, 0.0008)
