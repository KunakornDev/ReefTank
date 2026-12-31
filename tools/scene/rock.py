"""The live rock and the sand bed: relief, pores, coralline crusts, grains."""

from lib import *

fresh()
d = open(os.path.join(HERE, "..", "rock", "rock.bin"), "rb").read()
nv, ni = np.frombuffer(d, np.uint32, 2)
off = 8
p = np.frombuffer(d, np.int16, nv * 3, off).reshape(-1, 3) / 8000.0
off += nv * 6 + nv + (nv % 2)
f = np.frombuffer(d, np.uint16, ni, off).reshape(-1, 3).astype(int)


# make it dense: weld is already done, so split each triangle in four, twice
def split(p, f):
    e = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1)
    u, inv = np.unique(e, axis=0, return_inverse=True)
    inv = inv.ravel()
    m = (p[u[:, 0]] + p[u[:, 1]]) / 2
    n = len(f)
    a = inv[:n] + len(p)
    b = inv[n : 2 * n] + len(p)
    c = inv[2 * n :] + len(p)
    return np.concatenate([p, m]), np.concatenate(
        [
            np.stack([f[:, 0], a, c], 1),
            np.stack([a, f[:, 1], b], 1),
            np.stack([c, b, f[:, 2]], 1),
            np.stack([a, b, c], 1),
        ]
    )


def normals(p, f):
    n = np.zeros_like(p)
    c = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]])
    for i in range(3):
        np.add.at(n, f[:, i], c)
    return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-12)


def relax(p, f, k, amount=0.5):
    from scipy.sparse import coo_matrix

    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]])
    e = np.concatenate([e, e[:, ::-1]])
    A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(p), len(p))).tocsr()
    A.data[:] = 1
    deg = np.asarray(A.sum(1)).ravel()
    for _ in range(k):
        p = p + (A @ p / deg[:, None] - p) * amount
    return p


p, f = split(p, f)
p = relax(p, f, 2)
p, f = split(p, f)
p = relax(p, f, 2)
print(len(p), len(f))
n = normals(p, f)
# lumps, pits and pores of reef rock
w = p + 0.10 * np.stack([fbm(p * 2.3 + k * 9, 3) for k in range(3)], 1)
lump = fbm(w * 3.1, 4) * 0.045


def worley(q, scale, seed, keep=1.0):
    r = np.random.default_rng(seed)
    lo = q.min(0) * scale - 1
    hi = q.max(0) * scale + 1
    c = r.uniform(lo, hi, (int(np.prod(hi - lo) * keep), 3))
    t = cKDTree(c)
    d, i = t.query(q * scale, k=2, workers=-1)
    return d, i, r.random(len(c))


warp = p + 0.035 * np.stack([perlin(p * 9 + k * 5) for k in range(3)], 1)
d1, i1, r1 = worley(warp, 5.5, 1, 0.9)
pits = smooth(0.42, 0.10, d1[:, 0] / (0.55 + 0.7 * r1[i1[:, 0]])) * (r1[i1[:, 0]] > 0.35)
d2, i2, r2 = worley(warp, 15, 2, 1.0)
pores = smooth(0.45, 0.16, d2[:, 0] / (0.6 + 0.7 * r2[i2[:, 0]])) * (r2[i2[:, 0]] > 0.3)
d3, i3, r3 = worley(p, 42, 3, 1.0)
tiny = smooth(0.5, 0.15, d3[:, 0]) * (r3[i3[:, 0]] > 0.4)
porous = smooth(-0.25, 0.35, fbm(p * 1.7 + 40, 3))
ridge = 1 - np.abs(fbm(w * 7.5 + 11, 3)) * 1.8
h = (
    lump
    + 0.018 * ridge
    - 0.060 * pits
    - 0.026 * pores * (0.35 + 0.65 * porous)
    - 0.007 * tiny * (0.3 + 0.7 * porous)
    + 0.010 * fbm(p * 26, 3)
)
q = p + n * h[:, None] * 0.9
cav = np.clip(pits * 0.9 + pores * 0.6 * (0.35 + 0.65 * porous) + tiny * 0.3 * porous, 0, 1)
# coralline crusts: plates that overgrow each other, each with its own pink
crust = np.zeros(len(p))
tone = np.zeros(len(p))
rim = np.zeros(len(p))
cover = fbm(p * 0.95 + 70, 3)
for s, seed, keep in ((1.5, 11, 1.0), (2.6, 12, 1.0), (5.2, 13, 1.0)):
    ww = p + 0.13 / s * 1.6 * np.stack([fbm(p * s * 2.1 + k * 7 + seed, 4) for k in range(3)], 1)
    d, i, r = worley(ww, s, seed, keep)
    rad = 0.22 + 0.38 * r[i[:, 0]] + 0.42 * cover
    e = (rad - d[:, 0]) / s
    inside = smooth(0, 0.012, e)
    crust = np.maximum(crust, inside)
    tone = np.where(inside > 0.5, r[(i[:, 0] * 7 + 3) % len(r)], tone)
    rim = np.where(inside > 0.5, smooth(0.05, 0.0, e), rim)
crust *= 1 - smooth(0.25, 0.7, cav) * 0.85
q = q + n * (crust * 0.006 + rim * crust * 0.004)[:, None]
up = normals(q, f)[:, 1]


# What can be seen from the front is made four times finer still: knobbly
# coralline on the crusts, pinholes and grit on the bare rock.
def refine(q, f, attrs, chosen):
    """Splits the chosen triangles in four. Also tells which points lie wholly inside them."""
    g, rest = f[chosen], f[~chosen]
    e = np.sort(np.concatenate([g[:, [0, 1]], g[:, [1, 2]], g[:, [2, 0]]]), 1)
    u, inv, uses = np.unique(e, axis=0, return_inverse=True, return_counts=True)
    a, b, c = (inv.ravel().reshape(3, -1) + len(q))[:3]
    inner = np.zeros(len(q), bool)
    inner[g] = True
    inner[rest] = False
    attrs = {k: np.concatenate([v, (v[u[:, 0]] + v[u[:, 1]]) / 2]) for k, v in attrs.items()}
    q = np.concatenate([q, (q[u[:, 0]] + q[u[:, 1]]) / 2])
    corners = ((g[:, 0], a, c), (a, g[:, 1], b), (c, b, g[:, 2]), (a, b, c))
    return (
        q,
        np.concatenate([rest, *(np.stack(t, 1) for t in corners)]),
        attrs,
        np.concatenate([inner, uses == 2]),
    )


def seen(q, f, eyes):
    """Triangles that a viewer at one of these places can see."""
    from mathutils.bvhtree import BVHTree

    tree, middle, n = BVHTree.FromPolygons(q.tolist(), f.tolist()), q[f].mean(1), normals(q, f)
    out = np.zeros(len(f), bool)
    for eye in np.array(eyes, float):
        way = eye - middle
        away = np.linalg.norm(way, axis=1, keepdims=True)
        for i in np.where(((way / away) * n[f].mean(1)).sum(1) > 0.05)[0]:
            if not out[i]:
                start = middle[i] + way[i] / away[i] * 0.004
                out[i] = tree.ray_cast(Vector(start), Vector(way[i]))[0] is None
    near = np.zeros(len(q), bool)
    near[f[out]] = True
    return near[f].any(1)


chosen = seen(q, f, [(1.7, 3.9, 12.2), (0.95, 2.95, 6.7)])
kept = dict(cav=cav, crust=crust, tone=tone, rim=rim)
q, f, kept, inner = refine(q, f, kept, chosen)
cav, crust, tone, rim = (kept[k] for k in ("cav", "crust", "tone", "rim"))
n = normals(q, f)
patch = lambda size, seed: smooth(-0.15, 0.30, fbm(q * size + seed, 2))
da, ia, ra = worley(q + 0.006 * np.stack([perlin(q * 40 + k) for k in range(3)], 1), 34, 21)
db, ib, rb = worley(q, 78, 22)
dc, ic, rc = worley(q, 58, 23)
knobs = np.sqrt(np.clip(1 - (da[:, 0] / 0.62) ** 2, 0, 1)) * (0.35 + 0.65 * ra[ia[:, 0]])
knobs = 0.0062 * knobs * patch(4.0, 50) + 0.0022 * np.sqrt(np.clip(1 - (db[:, 0] / 0.6) ** 2, 0, 1))
holes = smooth(0.42, 0.20, dc[:, 0] / (0.7 + 0.6 * rc[ic[:, 0]])) * (rc[ic[:, 0]] > 0.45) * patch(3.2, 60)
fine_relief = (
    crust * knobs - (1 - crust) * 0.0085 * holes + 0.0045 * fbm(q * 85, 3) + 0.0035 * fbm(q * 30 + 9, 2)
)
q = q + n * (fine_relief * inner)[:, None]
cav = np.clip(cav + 0.5 * holes * (1 - crust) * inner, 0, 1)
up = normals(q, f)[:, 1]


def neighbours_together(q, f):
    """Sorts faces and points along a winding path through space, which makes the file smaller."""
    cell = ((q[f].mean(1) - q.min(0)) / 0.05).astype(np.int64)
    code = sum(((cell[:, k] >> bit) & 1) << (3 * bit + k) for bit in range(8) for k in range(3))
    f = f[np.argsort(code, kind="stable")]
    order = np.unique(f, return_index=True)[1].argsort()
    number = np.empty(len(q), int)
    number[order] = np.arange(len(q))
    return number[f], order


print("rock", len(f), "triangles,", chosen.sum(), "of them refined")
f, order = neighbours_together(q, f)
q, cav, crust, tone, rim, up = (v[order] for v in (q, cav, crust, tone, rim, up))
pp = B(q)
m = M("LiveRock")
P = m.pos()
nz = m.noise(3.0, 6.0, 0.6)
fine = m.noise(60.0, 5.0, 0.65)
mid = m.noise(14.0, 6.0, 0.62)
base = m.ramp(
    m.math("ADD", m.math("MULTIPLY", mid, 0.65), m.math("MULTIPLY", nz, 0.35)),
    [
        (0.30, (0.055, 0.042, 0.030)),
        (0.45, (0.16, 0.125, 0.085)),
        (0.56, (0.25, 0.20, 0.135)),
        (0.70, (0.38, 0.33, 0.24)),
    ],
)
tint = m.ramp(
    m.noise(2.1, 4.0, 0.6, dist=0.6),
    [(0.35, (0.80, 0.86, 0.62)), (0.55, (1, 0.95, 0.86)), (0.7, (1, 0.82, 0.66))],
)
base = m.mix(0.8, base, tint, "MULTIPLY")
# coralline
tone_ = m.attr("tone")
warped = m.math("ADD", tone_, m.math("MULTIPLY", m.math("SUBTRACT", fine, 0.5), 0.55))
cor = m.ramp(
    warped,
    [
        (0.02, (0.115, 0.035, 0.085)),
        (0.28, (0.235, 0.070, 0.150)),
        (0.5, (0.29, 0.095, 0.175)),
        (0.72, (0.35, 0.15, 0.21)),
        (0.9, (0.40, 0.19, 0.19)),
        (1.0, (0.24, 0.07, 0.10)),
    ],
)
cor = m.mix(m.math("MULTIPLY", m.attr("rim"), 0.40), cor, (0.56, 0.40, 0.44))
speck = m.step(m.voronoi(95.0), 0.20, 0.10)
cor = m.mix(m.math("MULTIPLY", speck, 0.40), cor, (0.50, 0.32, 0.38))
edge = m.math("MULTIPLY", m.attr("crust"), m.step(mid, 0.30, 0.42), clamp=True)
col = m.mix(edge, base, cor)
# film algae on what faces the lamp, brown in the hollows
film = m.math(
    "MULTIPLY",
    m.step(m.attr("up"), 0.15, 0.95),
    m.step(m.noise(4.2, 5.0, 0.65, dist=1.0), 0.46, 0.64),
    clamp=True,
)
col = m.mix(m.math("MULTIPLY", film, 0.55), col, m.mix(fine, (0.045, 0.060, 0.014), (0.14, 0.16, 0.045)))
turf = m.step(m.noise(1.6, 5.0, 0.62, dist=0.4), 0.56, 0.68)
col = m.mix(m.math("MULTIPLY", turf, 0.45), col, (0.13, 0.065, 0.030))
col = m.mix(m.math("MULTIPLY", m.attr("cav"), 0.80), col, (0.016, 0.011, 0.010))
# tube worms and sponge
worm = m.step(m.voronoi(19.0), 0.10, 0.05)
col = m.mix(m.math("MULTIPLY", worm, m.step(nz, 0.5, 0.6)), col, (0.70, 0.66, 0.58))
sponge = m.math(
    "MULTIPLY", m.step(m.noise(5.5, 3.0, 0.5), 0.68, 0.73), m.step(m.attr("up"), 0.2, -0.3), clamp=True
)
col = m.mix(sponge, col, (0.55, 0.10, 0.02))
hgt = m.math("ADD", m.math("MULTIPLY", fine, 0.7), m.math("MULTIPLY", m.noise(170.0, 3.0, 0.6), 0.5))
nor = m.bump(hgt, 0.55, 0.012)
rough = m.math("ADD", 0.62, m.math("MULTIPLY", fine, 0.25))
m.done(m.bsdf(color=col, rough=rough, normal=nor, spec=0.35))
mesh("Rock", pp, f, m.m, attrs=dict(cav=cav, crust=crust, tone=tone, rim=rim, up=up))
save("rock")

# ---- sand --------------------------------------------------------------
fresh()
nx, nz = 1100, 924
x = np.linspace(-2.498, 2.498, nx)
z = np.linspace(-2.098, 2.098, nz)
X, Z = np.meshgrid(x, z)
Y = sand_y(X, Z)
P3 = np.stack([X.ravel(), Y.ravel() * 0, Z.ravel()], 1)
rk = rock_sdf(np.stack([X.ravel(), Y.ravel(), Z.ravel()], 1)).reshape(X.shape)
Y = Y + 0.030 * fbm(P3 * 1.9 + 5, 3).reshape(X.shape) + 0.010 * fbm(P3 * 8, 3).reshape(X.shape)
Y = Y + 0.07 * np.exp(-np.clip(rk, 0, None) / 0.10) * (
    0.5 + 0.8 * fbm(P3 * 3 + 2, 2).reshape(X.shape)
)  # drifts against the rock
r = np.random.default_rng(5)
c = r.uniform([-2.6, -2.2], [2.6, 2.2], (int(5.2 * 4.4 * 3600), 2))
t = cKDTree(c)
dd, ii = t.query(np.stack([X.ravel(), Z.ravel()], 1), k=1, workers=-1)
size = r.random(len(c))
g = (np.sqrt(np.clip(1 - (dd / 0.0125) ** 2, 0, 1)) * (0.35 + 0.65 * size[ii])).reshape(X.shape)
Y = Y + 0.0085 * g
V = np.stack([X, Y, Z], -1)
F = [grid_faces(nz, nx)[:, ::-1]]
verts = [V.reshape(-1, 3)]
k = nx * nz
side = [np.zeros(k)]
# the cut faces one sees through the panes
for line in (V[-1], V[0], V[:, 0], V[:, -1]):
    low = line.copy()
    low[:, 1] = 0.0
    ln = len(line)
    rows = np.stack([line + (low - line) * s for s in np.linspace(0, 1, 24)])
    verts.append(rows.reshape(-1, 3))
    F.append(grid_faces(24, ln, offset=k))
    k += 24 * ln
    side.append(np.ones(24 * ln))
m = M("Sand")
cell = m.voronoi(62.0, out="Color")
cr = m.n("SeparateColor", {"Color": cell}, out=0)
cg = m.n("SeparateColor", {"Color": cell}, out=1)
col = m.ramp(
    cr,
    [
        (0, (0.15, 0.115, 0.075)),
        (0.10, (0.25, 0.20, 0.14)),
        (0.35, (0.35, 0.30, 0.225)),
        (0.7, (0.42, 0.375, 0.30)),
        (1, (0.52, 0.48, 0.41)),
    ],
)
col = m.mix(m.step(cg, 0.980, 0.985), col, (0.12, 0.09, 0.07))
col = m.mix(m.math("MULTIPLY", m.step(cg, 0.05, 0.04), 0.6), col, (0.55, 0.27, 0.20))
dirt = m.step(m.noise(1.7, 5.0, 0.6, dist=0.5), 0.50, 0.72)
col = m.mix(m.math("MULTIPLY", dirt, 0.42), col, (0.35, 0.29, 0.19))
deep = m.attr("side")
sepz = m.n("SeparateXYZ", {"Vector": m.pos()}, out=2)
col = m.mix(m.math("MULTIPLY", deep, m.step(sepz, 0.32, 0.03, 0, 0.38)), col, (0.24, 0.19, 0.13))
alg = m.math("MULTIPLY", deep, m.step(m.noise(6.0, 4.0, 0.6), 0.5, 0.62))
col = m.mix(m.math("MULTIPLY", alg, 0.35), col, (0.14, 0.17, 0.07))
b = m.bump(m.voronoi(62.0), 0.75, 0.010)
b = m.bump(m.noise(230.0, 2.0), 0.35, 0.004, b)
m.done(m.translucent(m.bsdf(color=col, rough=0.72, normal=b, spec=0.4), col, 0.10))
mesh(
    "SandBed",
    B(np.concatenate(verts)),
    F,
    m.m,
    attrs=dict(side=np.concatenate(side)),
)
# loose bits: crushed coral, shell chips
mm = M("Rubble")
rnd = mm.n("ObjectInfo", out="Random")
colr = mm.ramp(
    rnd,
    [
        (0, (0.75, 0.70, 0.60)),
        (0.4, (0.62, 0.55, 0.44)),
        (0.65, (0.84, 0.80, 0.72)),
        (0.85, (0.45, 0.30, 0.27)),
        (1, (0.36, 0.31, 0.24)),
    ],
)
mm.done(
    mm.bsdf(
        color=mm.mix(0.35, colr, mm.noise(40.0), "MULTIPLY"),
        rough=0.7,
        normal=mm.bump(mm.noise(70.0), 0.6, 0.006),
    )
)
kinds = []
for k in range(7):
    if k < 4:
        u = np.linspace(0, np.pi, 9)
        v_ = np.linspace(0, 2 * np.pi, 12, endpoint=False)
        U, W = np.meshgrid(u, v_, indexing="ij")
        q = np.stack([np.sin(U) * np.cos(W), np.cos(U), np.sin(U) * np.sin(W)], -1).reshape(-1, 3)
        q *= (1 + 0.35 * perlin(q * 1.3 + k * 9))[:, None]
        q *= np.array([1, 0.55 + 0.1 * k, 0.7])
        me = (q, grid_faces(9, 12, True))
    else:
        bt = Batch()
        L = np.linspace(-1.6, 1.6, 9)
        bt.tube(
            np.stack([L, 0.25 * np.sin(L + k), 0.1 * L], 1),
            0.42 * np.sqrt(np.clip(1.05 - (L / 1.7) ** 2, 0, 1)) + 0.1,
            8,
        )
        me = (bt.v[0], bt.f[0])
    kinds.append(mesh(f"bit{k}", me[0], me[1], mm.m))
    kinds[-1].location = (0, 0, -50)
    kinds[-1].hide_render = True
r = np.random.default_rng(9)
cnt = 0
while cnt < 1500:
    x_, z_ = r.uniform(-2.45, 2.45), r.uniform(-2.05, 2.05)
    y_ = float(sand_y(x_, z_))
    sd = rock_sdf([[x_, y_ + 0.02, z_]])[0]
    if sd < 0.02 or r.random() > 0.25 + 0.9 * np.exp(-sd / 0.25):
        continue
    o = bpy.data.objects.new("bit", kinds[r.integers(7)].data)
    o.location = B([x_, y_ + 0.012, z_])
    o.rotation_euler = (r.uniform(-0.4, 0.4), r.uniform(-0.4, 0.4), r.uniform(0, 6.28))
    s = 0.012 + 0.030 * r.random() ** 3
    o.scale = (s, s, s * 0.8)
    bpy.context.scene.collection.objects.link(o)
    cnt += 1
save("sand")
