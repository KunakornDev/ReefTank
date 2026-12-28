"""The shape of an ocellaris clownfish (Amphiprion ocellaris), as plain maths.

Lengths are in body lengths. `s` runs from the snout (0) to the base of the
tail fin (1), `y` is height over the body axis. In space x is the fish's left,
y up and z towards the snout (z = 0.5 - s), as in src/render/fish/geometry.js.

The proportions were read off photographs of living fish.
"""
import numpy as np

TAU = 2 * np.pi


# ----- curves and noise -----

def curve(points, at):
    """A smooth curve through (x, y) points that never overshoots them (monotone cubic)."""
    x, y = np.asarray(points, float).T
    at = np.clip(np.asarray(at, float), x[0], x[-1])
    h, d = np.diff(x), np.diff(y) / np.diff(x)
    m = np.empty_like(x)
    m[0], m[-1] = d[0], d[-1]
    same = d[:-1] * d[1:] > 0
    w1, w2 = 2 * h[1:] + h[:-1], h[1:] + 2 * h[:-1]
    with np.errstate(divide="ignore", invalid="ignore"):
        m[1:-1] = np.where(same, (w1 + w2) / (w1 / d[:-1] + w2 / d[1:]), 0)
    i = np.clip(np.searchsorted(x, at, side="right") - 1, 0, len(x) - 2)
    t = (at - x[i]) / h[i]
    return ((1 + 2 * t) * (1 - t) ** 2 * y[i] + t * (1 - t) ** 2 * h[i] * m[i]
            + t * t * (3 - 2 * t) * y[i + 1] + t * t * (t - 1) * h[i] * m[i + 1])


def smooth(low, high, value):
    t = np.clip((value - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def bell(distance, width):
    return np.exp(-(distance / width) ** 2)


_PERM = np.random.default_rng(7).permutation(256)


def _hash(i, j, k):
    return _PERM[(_PERM[(_PERM[i & 255] + j) & 255] + k) & 255] / 255.0


def noise(x, y, z=0.0):
    """Value noise, 0..1."""
    x, y, z = np.broadcast_arrays(x, y, z)
    i, j, k = (np.floor(v).astype(np.int64) for v in (x, y, z))
    u, v, w = (f * f * (3 - 2 * f) for f in (x - i, y - j, z - k))
    total = 0
    for a, wa in ((0, 1 - u), (1, u)):
        for b, wb in ((0, 1 - v), (1, v)):
            for c, wc in ((0, 1 - w), (1, w)):
                total = total + wa * wb * wc * _hash(i + a, j + b, k + c)
    return total


def fbm(x, y, z=0.0, octaves=4):
    total, size, weight = 0, 1.0, 0.5
    for octave in range(octaves):
        total = total + weight * noise(x * size + octave * 17.3, y * size, z * size)
        size *= 2.03
        weight *= 0.5
    return total / (1 - 0.5 ** octaves)


def to_polyline(s, y, points):
    """Distance to a line through side-view points, and how far along it the nearest point is (0..1)."""
    points = np.asarray(points, float)
    lengths = np.hypot(*np.diff(points, axis=0).T)
    starts = np.concatenate([[0], np.cumsum(lengths)])
    best = np.full(np.shape(s), np.inf)
    along = np.zeros(np.shape(s))
    side = np.zeros(np.shape(s))
    for i, length in enumerate(lengths):
        a, b = points[i], points[i + 1]
        dx, dy = (b - a) / length
        t = np.clip((s - a[0]) * dx + (y - a[1]) * dy, 0, length)
        px, py = s - a[0] - t * dx, y - a[1] - t * dy
        distance = np.hypot(px, py)
        nearer = distance < best
        best = np.where(nearer, distance, best)
        along = np.where(nearer, (starts[i] + t) / starts[-1], along)
        side = np.where(nearer, np.sign(dx * py - dy * px), side)
    return best, along, side


def rounded(points, steps=48):
    """The same line with its corners rounded (Catmull-Rom)."""
    p = np.asarray(points, float)
    p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    t = np.linspace(0, len(p) - 3, steps, endpoint=True)
    i = np.minimum(t.astype(int), len(p) - 4)
    f = (t - i)[:, None]
    a, b, c, d = p[i], p[i + 1], p[i + 2], p[i + 3]
    return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f ** 2 + (3 * b - a - 3 * c + d) * f ** 3)


# ----- the body without its features -----

#        s, back, belly, half width
PROFILE = np.array([
    [0.000, 0.032, -0.066, 0.040],
    [0.025, 0.066, -0.090, 0.054],
    [0.060, 0.103, -0.112, 0.069],
    [0.100, 0.134, -0.130, 0.080],
    [0.150, 0.171, -0.153, 0.092],
    [0.220, 0.207, -0.180, 0.102],
    [0.300, 0.229, -0.200, 0.107],
    [0.400, 0.237, -0.212, 0.107],
    [0.500, 0.227, -0.211, 0.099],
    [0.600, 0.200, -0.194, 0.085],
    [0.700, 0.163, -0.164, 0.067],
    [0.800, 0.124, -0.130, 0.049],
    [0.880, 0.100, -0.105, 0.036],
    [0.940, 0.092, -0.095, 0.026],
    [1.000, 0.094, -0.096, 0.011],
])
SNOUT = 0.05  # over this stretch the face is rounded off like the end of an egg


def _rounding(s):
    return np.sqrt(np.clip(1 - (1 - np.minimum(s / SNOUT, 1)) ** 2, 0, 1))


def middle(s):
    return (curve(PROFILE[:, [0, 1]], s) + curve(PROFILE[:, [0, 2]], s)) / 2


def half_depth(s):
    return (curve(PROFILE[:, [0, 1]], s) - curve(PROFILE[:, [0, 2]], s)) / 2 * _rounding(s)


def half_width(s):
    return curve(PROFILE[:, [0, 3]], s) * _rounding(s)


# Stations are counted along the skin, so that the blunt snout gets its share of rings.
_S = np.linspace(0, 1, 4001) ** 2
_ARC = np.concatenate([[0], np.cumsum(np.hypot(np.diff(_S), np.diff(half_depth(_S))))])
SKIN_LENGTH = _ARC[-1]
_ARC /= SKIN_LENGTH


def station(q):
    """Station `s` at a share `q` of the way along the skin."""
    return np.interp(q, _ARC, _S)


def share(s):
    return np.interp(s, _S, _ARC)


# ----- the mouth -----

MOUTH_CORNER = 0.056


def mouth_height(s):
    """Height of the slit between the lips, falling a little towards its corner."""
    return -0.019 - 0.24 * s - 1.6 * s * s


def around(q, turn):
    """Angle round the body, 0 on the back and pi on the belly, for `turn` in 0..1.

    On the head the lines of the mesh gather along the mouth and follow it."""
    s = station(q)
    folded = np.pi - np.abs(turn * TAU - np.pi)  # 0 back .. pi belly, on either side
    depth = np.maximum(half_depth(s), 1e-6)
    level = np.clip((mouth_height(s) - middle(s)) / depth, -0.7, 0.7)
    slit = np.arccos(level)
    near = 1 - smooth(0.045, 0.125, s)
    slit = np.pi / 2 + (slit - np.pi / 2) * near
    tight = 1 - 0.68 * near
    z = (folded - np.pi / 2) / (np.pi / 2)  # -1 .. 1
    eased = z * (tight + (1 - tight) * z * z)
    angle = np.where(z < 0, slit + eased * slit, slit + eased * (np.pi - slit))
    return np.where(turn <= 0.5, angle, TAU - angle)


def bare(q, turn):
    """A point of the body before anything is modelled onto it."""
    s = station(q)
    angle = around(q, turn)
    up, out = np.cos(angle), np.sin(angle)
    # Pressed flat towards the back, rounder below.
    ridge = 1 - 0.20 * np.clip(up, 0, 1) ** 2 * smooth(0.08, 0.3, s)
    x = out * (1 + 0.13 * up * up * (1 - 0.35 * up)) * half_width(s) * ridge
    y = middle(s) + half_depth(s) * up
    return np.stack(np.broadcast_arrays(x, y, 0.5 - s), -1)


# ----- what is modelled onto it -----

EYE = dict(s=0.131, y=0.050, radius=0.0385)
GILL = rounded([(0.205, 0.112), (0.258, 0.090), (0.298, 0.052), (0.311, 0.0), (0.302, -0.055),
                (0.272, -0.105), (0.222, -0.145), (0.160, -0.166), (0.105, -0.150)])
CHEEK = rounded([(0.190, 0.062), (0.206, 0.020), (0.208, -0.030), (0.196, -0.075), (0.166, -0.110), (0.125, -0.128)])
JAW = rounded([(0.030, 0.020), (0.048, 0.002), (0.064, -0.020), (0.074, -0.046), (0.070, -0.070), (0.054, -0.082)])
UNDER_EYE = rounded([(0.088, -0.034), (0.112, -0.026), (0.140, -0.024), (0.170, -0.030), (0.192, -0.040)])
LATERAL = rounded([(0.235, 0.118), (0.32, 0.158), (0.44, 0.168), (0.56, 0.152), (0.68, 0.118), (0.77, 0.090)])
NOSTRIL = (0.067, 0.040)


def scale_size(s):
    return 0.0128 - 0.0026 * smooth(0.6, 1.0, s)


def scaled(s, y):
    """Where the skin carries scales: not on the face."""
    front = 0.165 + 0.35 * np.clip(-y - 0.02, 0, 1) - 0.25 * np.clip(y - 0.1, 0, 1)
    return smooth(front, front + 0.05, s)


def scales(s, across):
    """Overlapping scales. Returns the height of each, 0..1, rising to its free rear edge,
    how near that edge is (1 on it), and a number of its own for every scale."""
    size = scale_size(s)
    # Each size of scale has its own count along the body, so count by integration.
    grid = np.linspace(-0.2, 1.4, 2000)
    count = np.concatenate([[0], np.cumsum(np.diff(grid) / scale_size(grid[:-1]))])
    a = np.interp(s, grid, count)
    b = across / (size * 0.98)
    row = np.round(b)
    height = np.zeros(np.shape(a))
    edge = np.zeros(np.shape(a))
    name = np.zeros(np.shape(a))
    found = np.zeros(np.shape(a), bool)
    # The foremost scale lies on top.
    options = []
    for dr in (-1, 0, 1):
        r = row + dr
        shift = np.where(r.astype(np.int64) % 2 == 0, 0.0, 0.5)
        base = np.floor(a - shift)
        for dc in (-1, 0, 1):
            options.append((r, base + dc + shift))
    order = np.argsort(np.stack([c for _, c in options]), axis=0)
    rows, centres = np.stack([r for r, _ in options]), np.stack([c for _, c in options])
    for layer in range(len(options)):
        pick = order[layer:layer + 1]
        c = np.take_along_axis(centres, pick, 0)[0]
        r = np.take_along_axis(rows, pick, 0)[0]
        dx, dy = a - c, (b - r)
        radius = np.hypot(dx / 0.98, dy / 0.86)
        inside = (radius < 1) & (dx > -0.2) & ~found
        height = np.where(inside, np.clip(0.35 + 0.65 * dx, 0, 1) * (1 - 0.25 * dy * dy), height)
        edge = np.where(inside, smooth(0.62, 0.98, radius), edge)
        name = np.where(inside, _hash(c.astype(np.int64) * 2, r.astype(np.int64), 5), name)
        found |= inside
    return height, edge, name


def relief(point, s, across, fine=True):
    """How far the surface stands out from the bare body."""
    x, y = point[..., 0], point[..., 1]
    front = 1 - smooth(0.10, 0.16, s)
    out = np.zeros(np.shape(s))

    # Lips: two soft rolls with a slit between them.
    past = np.maximum(s - MOUTH_CORNER, 0)
    from_slit = y - mouth_height(np.minimum(s, MOUTH_CORNER))
    slope = 0.80  # the slit slants, so its true distance is a little less
    d = np.hypot(from_slit * slope, past)
    fade = 1 - smooth(MOUTH_CORNER - 0.046, MOUTH_CORNER + 0.010, s)
    upper, lower = from_slit > 0, from_slit <= 0
    roll = np.where(upper, bell(np.abs(from_slit) * slope - 0.0070, 0.0085), bell(np.abs(from_slit) * slope - 0.0080, 0.0095))
    out += front * fade * roll * np.where(upper, 0.0048, 0.0040)
    # The lower lip tucks in behind the upper one.
    out -= front * fade * lower * bell(from_slit * slope, 0.012) * 0.0030
    out -= front * bell(d, 0.0024) * 0.016 * (1 - smooth(MOUTH_CORNER - 0.004, MOUTH_CORNER + 0.006, s))
    # The crease behind each lip.
    out -= front * fade * bell(from_slit * slope - 0.0205, 0.0050) * 0.0022
    out -= front * fade * bell(from_slit * slope + 0.0225, 0.0055) * 0.0018

    # The upper jaw bone slides under the cheek: a fold round the corner of the mouth.
    d, along, side = to_polyline(s, y, JAW)
    ends = smooth(0, 0.18, along) * (1 - smooth(0.8, 1, along))
    out += ends * (-0.0024 * bell(d, 0.0036) + 0.0016 * bell(d - 0.010, 0.010) * (side > 0))

    # The serrated bone under the eye.
    d, along, side = to_polyline(s, y, UNDER_EYE)
    ends = smooth(0, 0.12, along) * (1 - smooth(0.85, 1, along))
    if fine:
        teeth = 0.0012 * np.abs(((along * 15) % 1) - 0.5)
        d = np.abs(d * np.where(side == 0, 1, side) + teeth)
    out += ends * (-0.0016 * bell(d, 0.0022) + 0.0010 * bell(d - 0.004, 0.004) * (side > 0))

    # The cheek plate, and over it all the gill cover, with an opening behind its edge.
    d, along, side = to_polyline(s, y, CHEEK)
    signed = d * np.where(side == 0, 1, side)
    ends = smooth(0, 0.15, along) * (1 - smooth(0.85, 1, along))
    out += ends * (0.0022 * smooth(-0.0035, 0.0015, -signed) * bell(np.minimum(signed, 0), 0.030) - 0.0012 * bell(signed - 0.002, 0.004))
    d, along, side = to_polyline(s, y, GILL)
    signed = d * np.where(side == 0, 1, side)  # beyond the edge: positive
    ends = smooth(0.04, 0.34, along) * (1 - smooth(0.80, 1, along))
    lid = smooth(-0.0045, 0.0010, -signed) * bell(np.minimum(signed, 0), 0.050)
    out += ends * (0.0056 * lid - 0.0050 * bell(signed - 0.0040, 0.0050) - 0.0018 * bell(signed - 0.013, 0.012))

    # The socket: a rounded rim, a groove, and room for the eyeball.
    d = np.hypot(s - EYE["s"], y - EYE["y"])
    r = EYE["radius"]
    out += 0.0042 * bell(d - r * 1.24, 0.0080) - 0.0014 * bell(d - r * 1.62, 0.007)
    out -= 0.017 * (1 - smooth(r * 0.45, r * 1.12, d))
    # The brow stands out over it.
    out += 0.0028 * bell(d - r * 1.3, 0.012) * smooth(0, 0.03, y - EYE["y"])

    # One small nostril on each side.
    d = np.hypot(s - NOSTRIL[0], y - NOSTRIL[1])
    out += 0.0016 * bell(d - 0.0052, 0.0022) - 0.0050 * bell(d, 0.0026)

    # The fleshy root of the breast fin.
    d = np.hypot((s - 0.318) / 0.8, (y + 0.058) / 1.25)
    out += 0.0070 * bell(d, 0.030)
    # Flesh is never quite even.
    out += (fbm(s * 9, y * 9, x * 9 + 3, 3) - 0.5) * 0.0050 * smooth(0.03, 0.2, s)

    if fine:
        skin = scaled(s, y)
        height, edge, name = scales(s, across)
        # On the gill cover and the nape they lie flatter.
        out += skin * (height - 0.5) * 0.00048 * (0.75 + 0.5 * name)
        # A row of tubes along the flank feels the water.
        d, along, _ = to_polyline(s, y, LATERAL)
        beads = 0.5 + 0.5 * np.cos(along * TAU * 43)
        out += 0.0011 * bell(d, 0.0022) * beads * smooth(0, 0.03, along) * (1 - smooth(0.97, 1, along))
        # Pores all over the face, and the grain of bare skin.
        face = 1 - skin
        rng = np.random.default_rng(3)
        for ps, py, size in zip(rng.uniform(0.045, 0.20, 60), rng.uniform(-0.12, 0.14, 60), rng.uniform(0.0008, 0.0015, 60)):
            near = (np.abs(s - ps) < 0.008) & (np.abs(y - py) < 0.008)
            if near.any():
                out[near] -= 0.0007 * bell(np.hypot(s[near] - ps, y[near] - py), size) * face[near]
        out += face * (fbm(s * 170, y * 170, x * 170, 3) - 0.5) * 0.00055
        out += face * (fbm(s * 45, y * 45, x * 45, 3) - 0.5) * 0.0011
    return out


def body(q, turn, fine=True):
    """Points of the finished body on the grid `q` x `turn` (each 1-D). Also s, and the
    distance round the body from the middle of the flank."""
    Q, T = np.meshgrid(q, turn, indexing="ij")
    e = 1e-3
    qa, qb = np.clip(Q - e, 1e-5, 1), np.clip(Q + e, 1e-5, 1)
    along = bare(qb, T) - bare(qa, T)
    ta, tb = T - e, T + e
    wrapped = lambda t: np.mod(t, 1.0)
    round_ = bare(np.maximum(Q, 1e-5), wrapped(tb)) - bare(np.maximum(Q, 1e-5), wrapped(ta))
    normal = np.cross(round_, along)
    normal /= np.maximum(np.linalg.norm(normal, axis=-1, keepdims=True), 1e-12)
    outward = bare(Q, T)
    towards = outward.copy()
    towards[..., 1] -= middle(station(Q))
    towards[..., 2] = 0
    flip = np.sign((normal * towards).sum(-1, keepdims=True))
    normal *= np.where(flip == 0, 1, flip)
    pole = Q < 2e-3
    normal[pole] = (0, 0, 1)

    s = station(Q)
    steps = np.linalg.norm(np.diff(outward, axis=1), axis=-1)
    length = np.concatenate([np.zeros((len(q), 1)), np.cumsum(steps, axis=1)], axis=1)
    # Measured from the middle of either flank.
    left = np.array([np.interp(0.25, turn, row) for row in length])[:, None]
    right = np.array([np.interp(0.75, turn, row) for row in length])[:, None]
    across = np.where(T <= 0.5, length - left, right - length)
    point = outward + normal * relief(outward, s, across, fine)[..., None]
    return point, s, across


# ----- the fins -----

class Fin:
    """A fan of rays. Keys are rows of [where it is rooted, length of the ray, its angle]:
    0 degrees points to the tail, 90 straight up."""

    def __init__(self, name, root, rays, keys, spines=0, clear=0.0, black=0.03, bend=0.0, thick=0.0075, scallop=0.03):
        self.name, self.root, self.rays, self.spines = name, root, rays, spines
        self.keys = np.asarray(keys, float)
        self.places = np.linspace(0, 1, len(keys))
        self.clear, self.black, self.bend, self.thick, self.scallop = clear, black, bend, thick, scallop

    def key(self, column, a):
        return curve(np.stack([self.places, self.keys[:, column]], 1), a)

    def length(self, a):
        return self.key(1, a)

    def base(self, a):
        where = self.key(0, a)
        inset = 0.014
        if self.root == "back":
            return where, middle(where) + half_depth(where) - inset
        if self.root == "belly":
            return where, middle(where) - half_depth(where) + inset
        if self.root == "tail":
            return np.full_like(where, 0.968), middle(1.0) + where * half_depth(1.0) * 0.86
        return self.root[0] + where * self.root[2], self.root[1] + where

    def place(self, a, r):
        """Side-view point a share `r` along the ray at `a`; also the root of that ray."""
        s, y = self.base(a)
        # Rays curve back a little towards their tips.
        angle = np.radians(self.key(2, a))
        lean = angle - np.tanh(angle * 3) * self.bend * r * 0.5
        reach = self.length(a) * r
        return s + np.cos(lean) * reach, y + np.sin(lean) * reach, s, y

    def ridges(self, a, r):
        """The rays: 1 along the crest of each. Soft rays split in two, and again."""
        # No ray is quite straight, nor quite as far from the next as the others.
        at = a * (self.rays - 1)
        at = at + (noise(a * self.rays * 0.7, r * 2.2, len(self.name)) - 0.5) * 0.5 * smooth(0, 0.3, r) * smooth(0, 1, at) * smooth(0, 1, self.rays - 1 - at)
        off = at - np.round(at)
        index = np.round(at)
        soft = index >= self.spines
        split = np.where(soft, 0.135 * smooth(0.28, 0.62, r), 0)
        again = np.where(soft, 0.062 * smooth(0.62, 0.88, r), 0)
        width = np.where(soft, 0.125 - 0.055 * r, 0.085 * (1 - 0.55 * r))
        crest = np.zeros(np.broadcast(a, r).shape)
        for one in (-1, 1):
            for two in (-1, 1):
                crest = np.maximum(crest, bell(off - one * split - two * again, width))
        joints = 0.5 + 0.5 * np.cos(self.length(a) * r / 0.0052 * TAU + index * 1.7)
        return crest, joints * soft * smooth(0.12, 0.3, r), index, off

    def thickness(self, a, r, fine=True):
        """Half of it. Thick with flesh at the root, thin as paper at the edge."""
        reach = self.length(a) * r
        flesh = 0.0085 * np.exp(-reach / 0.022)
        ends = smooth(-0.02, 0.09, np.minimum(a, 1 - a))
        half = (flesh + self.thick * (0.22 + 0.78 * (1 - r) ** 1.3) * 0.5) * ends
        if fine:
            crest, joints, _, _ = self.ridges(a, r)
            half = half + crest * (0.0019 * (1 - 0.72 * r)) * smooth(0, 0.12, r) * (1 - 0.22 * joints)
            half = half + (fbm(a * self.rays * 3, r * 30, 2.0, 3) - 0.5) * 0.0005
        return half


FINS = {
    # One sail from the nape to the tail stump, dipping where the spines give way to soft rays.
    "dorsal": Fin("dorsal", "back", 26, [
        [0.262, 0.052, 74], [0.300, 0.098, 72], [0.342, 0.122, 68], [0.388, 0.126, 64], [0.434, 0.120, 61],
        [0.480, 0.108, 58], [0.524, 0.094, 56], [0.566, 0.092, 57], [0.606, 0.122, 58], [0.646, 0.156, 55],
        [0.686, 0.178, 50], [0.724, 0.188, 44], [0.760, 0.186, 37], [0.794, 0.170, 29], [0.824, 0.140, 20], [0.848, 0.098, 11],
    ], spines=11, clear=0.026, black=0.030, bend=0.25),
    "anal": Fin("anal", "belly", 14, [
        [0.612, 0.066, -74], [0.640, 0.112, -70], [0.672, 0.148, -63], [0.706, 0.168, -55],
        [0.742, 0.172, -46], [0.778, 0.160, -36], [0.812, 0.134, -25], [0.842, 0.092, -13],
    ], spines=2, clear=0.012, black=0.030, bend=0.25),
    "tail": Fin("tail", "tail", 17, [
        [1.0, 0.212, 24], [0.72, 0.246, 17.5], [0.36, 0.268, 9], [0.0, 0.274, 0],
        [-0.36, 0.268, -9], [-0.72, 0.246, -17.5], [-1.0, 0.212, -24],
    ], clear=0.030, black=0.044, bend=-0.10),
    "pelvic": Fin("pelvic", "belly", 6, [
        [0.330, 0.150, -62], [0.338, 0.205, -55], [0.347, 0.222, -47], [0.357, 0.212, -39], [0.368, 0.170, -30], [0.378, 0.110, -20],
    ], spines=1, clear=0.004, black=0.066, bend=0.15),
    "pectoral": Fin("pectoral", (0.322, -0.058, 0.16), 17, [
        [0.036, 0.118, 47], [0.029, 0.176, 36], [0.020, 0.216, 23], [0.008, 0.236, 9],
        [-0.006, 0.234, -6], [-0.018, 0.212, -21], [-0.028, 0.170, -37], [-0.036, 0.112, -54],
    ], clear=0.007, black=0.032, bend=0.2, thick=0.006),
}
