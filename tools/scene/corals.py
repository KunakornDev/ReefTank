"""Corals, button polyps, algae and the anemone; name some of them to make only those."""

from lib import *

which = [a for a in sys.argv[1:] if not a.startswith("--")] or ["corals", "polyps", "algae", "anemone"]
fresh()
with bpy.data.libraries.load(ROOT + "parts/rock.blend") as (s, d):
    d.meshes = s.meshes
rm = d.meshes[0]
rv = np.empty(len(rm.vertices) * 3, np.float32)
rm.vertices.foreach_get("co", rv)
rv = rv.reshape(-1, 3)
RV = np.stack([rv[:, 0], rv[:, 2], -rv[:, 1]], 1).astype(float)
nn = np.empty(len(rm.vertices) * 3, np.float32)
rm.vertex_normals.foreach_get("vector", nn)
nn = nn.reshape(-1, 3)
RN = np.stack([nn[:, 0], nn[:, 2], -nn[:, 1]], 1).astype(float)
RT = cKDTree(RV)
C = {(c["kind"], c.get("tint", "")): c for c in LAY["corals"]}


def ground(x, z, y, r=0.05):
    i = [k for k in RT.query_ball_point([x, y, z], 0.45) if np.hypot(RV[k, 0] - x, RV[k, 2] - z) < r]
    return max(RV[i, 1]) if i else y


def P(m, **k):
    return m.bsdf(**{"ior": 1.13, "rough": 0.45, **k})


def build(b, name, m, **k):
    b.v = [B(q) for q in b.v]
    return b.build(name, m, **k)


def unit(v):
    v = np.asarray(v, float)
    return v / np.linalg.norm(v)


def bez(a, b, c, n):
    t = np.linspace(0, 1, n)[:, None]
    return (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c


if "corals" in which:
    # ---- staghorn ------------------------------------------------------
    def staghorn(c, seed, cols, n0, spread, name):
        r = np.random.default_rng(seed)
        s = c["scale"]
        base = np.array([c["x"], ground(c["x"], c["z"], c["y"]), c["z"]])
        bt = Batch()
        tips = Batch()

        def branch(p, d, L, rad, depth):
            n = max(8, int(L / 0.022))
            path = [p]
            d = unit(d)
            for i in range(n - 1):
                d = unit(d + r.normal(0, 0.07, 3) + np.array([0, 0.045, 0]))
                path.append(path[-1] + d * L / (n - 1))
            path = np.array(path)
            t = np.linspace(0, 1, n)
            rr = rad * (1 - 0.42 * t) * (1 + 0.05 * r.normal(size=n))
            rr[-1] *= 0.55
            rr[-2] *= 0.88
            tt, nn_, bb = frames(path)
            hgt = (path[:, 1] - base[1]) / (0.55 * s)
            bt.tube(
                path,
                rr,
                10,
                tip=np.clip(t**5 * (1.0 if depth else 1.0), 0, 1),
                h=np.clip(hgt, 0, 1),
                rimm=0.0,
                id=r.random(),
            )
            # corallites: little cups that lean towards the tip
            m_ = int(L / 0.0052)
            for j in range(m_):
                u = r.uniform(0.04, 0.97)
                k = min(int(u * (n - 1)), n - 2)
                f = u * (n - 1) - k
                q = path[k] * (1 - f) + path[k + 1] * f
                a = r.uniform(0, 6.28)
                out = np.cos(a) * nn_[k] + np.sin(a) * bb[k]
                dd = unit(out + tt[k] * r.uniform(0.5, 1.1))
                l = 0.020 * r.uniform(0.6, 1.25) * s
                w = 0.0068 * r.uniform(0.8, 1.2) * s
                o0 = q + out * rr[k] * 0.82
                bt.tube(
                    np.array([o0, o0 + dd * l * 0.6, o0 + dd * l, o0 + dd * l * 0.72]),
                    np.array([w * 1.25, w * 1.05, w * 0.95, w * 0.45]),
                    6,
                    tip=u**5 * 0.8,
                    h=np.clip((q[1] - base[1]) / (0.55 * s), 0, 1),
                    rimm=np.array([0, 0.2, 1, 0.0]),
                    id=r.random(),
                )
            if depth > 0:
                for j in range(r.integers(2, 4)):
                    k = int(n * r.uniform(0.28, 0.72))
                    a = r.uniform(0, 6.28)
                    out = np.cos(a) * nn_[k] + np.sin(a) * bb[k]
                    branch(
                        path[k],
                        tt[k] * 0.62 + out * 0.85 + [0, 0.25, 0],
                        L * r.uniform(0.45, 0.72),
                        rr[k] * 0.84,
                        depth - 1,
                    )

        for i in range(n0):
            a = i / n0 * 6.283 + r.uniform(-0.3, 0.3)
            e = r.uniform(0.25, 1.15)
            p = base + np.array([np.cos(a) * 0.10 * s, -0.02, np.sin(a) * 0.10 * s])
            branch(
                p,
                np.array([np.cos(a) * np.cos(e) * spread, np.sin(e), np.sin(a) * np.cos(e) * spread]),
                s * r.uniform(0.24, 0.36),
                0.030 * s,
                1,
            )
        # the foot that spreads over the rock
        i = RT.query_ball_point(base, 0.24 * s)
        for k in r.choice(i, min(170, len(i)), replace=False):
            q = RV[k]
            w = 0.012 * s
            bt.tube(
                np.array([q - RN[k] * 0.01, q + RN[k] * 0.012, q + RN[k] * 0.016]),
                np.array([w * 1.6, w, w * 0.4]),
                6,
                tip=0.0,
                h=0.0,
                rimm=np.array([0, 0.8, 0.2]),
                id=0.5,
            )
        m = M(name)
        f = m.noise(55.0, 4.0)
        body = m.mix(m.step(m.attr("h"), 0.0, 0.75), cols[0], cols[1])
        body = m.mix(m.math("MULTIPLY", f, 0.5), body, cols[3], "MIX")
        body = m.mix(m.math("MULTIPLY", m.attr("rimm"), 0.40), body, cols[2])
        body = m.mix(m.attr("tip"), body, cols[2])
        n_ = m.bump(m.noise(240.0, 2.0), 0.4, 0.003)
        m.done(m.translucent(P(m, color=body, rough=0.55, normal=n_, emit=body, emit_s=0.05), body, 0.12))
        return build(bt, name, m.m)

    staghorn(
        C["staghorn", "blue"],
        3,
        [(0.16, 0.11, 0.085), (0.055, 0.085, 0.34), (0.52, 0.62, 0.86), (0.12, 0.09, 0.20)],
        11,
        1.0,
        "AcroporaBlue",
    )
    staghorn(
        C["staghorn", "green"],
        8,
        [(0.15, 0.11, 0.06), (0.10, 0.24, 0.085), (0.66, 0.74, 0.46), (0.13, 0.13, 0.05)],
        9,
        1.0,
        "AcroporaGreen",
    )
    # ---- toadstool leather -------------------------------------------------
    c = C["toadstool", ""]
    s = c["scale"]
    r = np.random.default_rng(5)
    base = np.array([c["x"], ground(c["x"], c["z"], c["y"], 0.12) - 0.03, c["z"]])
    top = base + np.array([0.03, 0.40 * s, 0.04])
    th = np.linspace(0, 2 * np.pi, 220, endpoint=False)
    rr = np.linspace(0, 1, 60)
    edge = 0.48 * s * (1 + 0.10 * np.sin(3 * th + 1) + 0.07 * np.sin(5 * th) + 0.05 * np.sin(8 * th + 2))
    fold = 0.105 * s * (np.sin(6 * th + 0.4) + 0.55 * np.sin(9 * th + 2.0) + 0.4 * np.sin(4 * th))

    def cap(u, k):
        return np.array(
            [
                edge[k] * u * np.cos(th[k]),
                (-0.02 + 0.13 * u**2) * s * 1.1 + fold[k] * u**3.2 - 0.10 * s * (1 - u) ** 2,
                edge[k] * u * np.sin(th[k]),
            ]
        )

    T = []
    tag = []
    for u in rr:
        T.append(
            np.stack(
                [
                    edge * u * np.cos(th),
                    (-0.02 + 0.13 * u**2) * s * 1.1 + fold * u**3.2 - 0.10 * s * (1 - u) ** 2,
                    edge * u * np.sin(th),
                ],
                1,
            )
        )
        tag.append(np.full(220, 1.0))
    for v_ in np.linspace(0, np.pi, 7)[1:-1]:
        T.append(
            T[59] * [1, 1, 1]
            + np.stack(
                [
                    np.cos(th) * np.sin(v_) * 0.028 * s,
                    np.full(220, -(1 - np.cos(v_)) * 0.030 * s),
                    np.sin(th) * np.sin(v_) * 0.028 * s,
                ],
                1,
            )
        )
        tag.append(np.full(220, 0.6))
    for u in np.linspace(0.97, 0.36, 14):
        T.append(
            np.stack(
                [
                    edge * u * np.cos(th),
                    (-0.02 + 0.13 * u**2) * s * 1.1 + fold * u**3.2 - 0.10 * s * (1 - u) ** 2 - 0.062 * s,
                    edge * u * np.sin(th),
                ],
                1,
            )
        )
        tag.append(np.zeros(220))
    for y in np.linspace(0, 1, 12):
        w = 0.155 * s * (1 + 0.35 * (1 - y) ** 3 + 0.25 * y**6)
        w = 0.36 * edge * (1 - smooth(0, 0.25, y)) + w * smooth(0, 0.25, y)
        T.append(np.stack([w * np.cos(th), np.full(220, -0.12 * s - y * 0.36 * s), w * np.sin(th)], 1))
        tag.append(np.zeros(220))
    V = np.stack(T) + top
    V[-12:, :, 1] = np.linspace(V[-13, :, 1].mean() - 0.01, base[1] - 0.02, 12)[:, None]
    flat = V.reshape(-1, 3)
    flat = flat + 0.012 * np.stack([fbm(flat * 9 + k * 3, 3) for k in range(3)], 1)
    m = M("Leather")
    col = m.mix(m.attr("up"), (0.33, 0.25, 0.17), (0.40, 0.31, 0.20))
    col = m.mix(m.math("MULTIPLY", m.noise(24.0, 4.0), 0.4), col, (0.30, 0.22, 0.13))
    # furrows down the stalk, and the pores that the polyps have drawn back into
    down = m.n("Mapping", {"Vector": m.pos(), "Scale": (26.0, 26.0, 5.0)})
    furrow = m.noise(1.0, 4.0, 0.6, vec=down)
    pores = m.step(m.voronoi(58.0), 0.30, 0.12)
    col = m.mix(m.math("MULTIPLY", m.step(furrow, 0.55, 0.38), 0.45), col, (0.17, 0.115, 0.065))
    col = m.mix(m.math("MULTIPLY", pores, 0.50), col, (0.13, 0.085, 0.045))
    skin = m.math(
        "SUBTRACT",
        m.math("ADD", m.noise(70.0, 4.0), m.math("MULTIPLY", furrow, 1.6)),
        m.math("MULTIPLY", pores, 0.6),
    )
    m.done(
        P(
            m,
            color=col,
            rough=0.6,
            sss=0.2,
            sss_scale=0.03,
            sss_r=(1.0, 0.6, 0.4),
            normal=m.bump(skin, 0.55, 0.012),
        )
    )
    mesh(
        "ToadstoolCap",
        B(flat),
        grid_faces(len(T), 220, True),
        m.m,
        attrs=dict(up=np.concatenate(tag)),
    )
    pb = Batch()
    for j in range(2100):
        u = np.sqrt(r.uniform(0.02, 1.0))
        k = r.integers(220)
        q = top + cap(u, k)
        a = th[k]
        lean = np.array([np.cos(a) * u * 0.9 + 0.22, 1.0, np.sin(a) * u * 0.9])
        d_ = unit(lean + r.normal(0, 0.22, 3))
        L = r.uniform(0.085, 0.150) * s * 1.25 * (1 - 0.35 * (u > 0.95))
        p1 = q + d_ * L
        p2 = q + d_ * L * 0.5 + r.normal(0, 0.004, 3)
        pa = bez(q - d_ * 0.01, p2, p1, 5)
        tube = pb.tube if not COARSE or j % 2 else lambda *a, **k: None
        stout = 1.5 if COARSE else 1
        tube(
            pa,
            stout * np.array([0.0052, 0.0040, 0.0036, 0.0040, 0.0062]) * s * 1.25,
            5,
            crown=np.array([0, 0, 0, 0.4, 1.0]),
        )
        tt, n1, b1 = frames(pa)
        for w_ in range(8):
            aa = w_ * 0.785 + r.uniform(-0.15, 0.15)
            o_ = np.cos(aa) * n1[-1] + np.sin(aa) * b1[-1]
            l = 0.018 * s * 1.25
            tube(
                np.array([p1 + o_ * 0.003, p1 + o_ * l * 0.6 + d_ * l * 0.40, p1 + o_ * l + d_ * l * 0.45]),
                stout * np.array([0.0024, 0.0020, 0.0006]) * s * 1.25,
                4,
                crown=1.0,
            )
    m = M("LeatherPolyps")
    col = m.mix(m.attr("crown"), (0.50, 0.38, 0.22), (0.70, 0.66, 0.42))
    m.done(m.translucent(P(m, color=col, rough=0.5, emit=col, emit_s=0.04), col, 0.45))
    build(pb, "ToadstoolPolyps", m.m)
    # ---- torch ----------------------------------------------------------
    c = C["torch", ""]
    r = np.random.default_rng(6)
    base = np.array([c["x"], ground(c["x"], c["z"], c["y"], 0.12), c["z"]])
    bone = Batch()
    tn = Batch()
    heads = [
        (-0.20, 0.04, 0.02, -0.35),
        (0.02, 0.10, 0.12, 0.05),
        (0.20, 0.05, -0.02, 0.35),
        (0.0, 0.08, -0.20, 0),
        (-0.12, 0.05, 0.22, -0.2),
        (0.17, 0.03, 0.20, 0.3),
    ]
    for hx, hy, hz, lx in heads:
        p1 = base + [hx, hy + 0.12, hz]
        bone.tube(
            bez(base + [hx * 0.35, -0.06, hz * 0.35], base + [hx * 0.8, hy * 0.3, hz * 0.8], p1, 9),
            np.linspace(0.055, 0.082, 9),
            16,
            lump=0.10 * np.cos(np.arange(16) * np.pi)[None] * np.ones((9, 1)),
        )
        for j in range(52):
            a = r.uniform(0, 6.28)
            q = np.sqrt(r.random())
            st = p1 + np.array([np.cos(a) * q * 0.075, -0.01, np.sin(a) * q * 0.075])
            L = r.uniform(0.20, 0.36) * (1.1 - 0.25 * q)
            e = np.array([np.cos(a) * q * 1.05 + hx * 1.6 + 0.20, 1.0, np.sin(a) * q * 1.05 + hz * 1.6])
            e = unit(e)
            bend = np.array([0.16 + 0.10 * r.normal(), -0.10 - 0.16 * q, 0.05 * r.normal()])
            en = st + e * L + bend * L
            md = st + e * L * 0.55 + r.normal(0, 0.018, 3)
            pa = bez(st, md, en, 16)
            t = np.linspace(0, 1, 16)
            w = 0.0125 * (1 - 0.18 * t) * (1 + 0.05 * np.sin(t * 40 + j))
            b_ = 0.0225 * r.uniform(0.85, 1.2)
            w = np.where(t > 0.86, b_ * np.sqrt(np.clip(1 - ((t - 0.94) / 0.085) ** 2, 0.02, 1)), w)
            tn.tube(pa, w, 9, id=r.random())
    m = M("TorchBone")
    m.done(
        P(
            m,
            color=m.mix(m.noise(20.0), (0.34, 0.27, 0.19), (0.16, 0.10, 0.09)),
            rough=0.7,
            normal=m.bump(m.noise(60.0), 0.6, 0.008),
        )
    )
    build(bone, "TorchBone", m.m)
    m = M("TorchFlesh")
    t = m.attr("t")
    col = m.ramp(
        t,
        [
            (0, (0.10, 0.085, 0.030)),
            (0.45, (0.085, 0.13, 0.035)),
            (0.83, (0.12, 0.21, 0.045)),
            (0.885, (0.34, 0.42, 0.12)),
            (1, (0.50, 0.58, 0.20)),
        ],
    )
    col = m.mix(m.math("MULTIPLY", m.attr("id"), 0.35), col, (0.20, 0.15, 0.05))
    glow = m.step(t, 0.80, 0.95, 0.03, 0.28)
    m.done(m.translucent(P(m, color=col, rough=0.35, emit=col, emit_s=glow), col, 0.42))
    build(tn, "TorchTentacles", m.m)
    # ---- plating montipora ------------------------------------------------
    c = C["plate", ""]
    r = np.random.default_rng(9)
    base = np.array([c["x"], c["y"] - 0.02, c["z"]])
    m = M("Montipora")
    vv = m.voronoi(62.0)
    cor = m.step(vv, 0.34, 0.16)
    col = m.mix(m.noise(7.0, 4.0), (0.40, 0.105, 0.040), (0.26, 0.062, 0.035))
    col = m.mix(m.math("MULTIPLY", cor, 0.50), col, (0.62, 0.24, 0.12))
    col = m.mix(m.step(m.attr("t"), 0.90, 0.985), col, (0.72, 0.50, 0.40))
    m.done(
        m.translucent(
            P(
                m,
                color=col,
                rough=0.6,
                normal=m.bump(m.math("ADD", cor, m.math("MULTIPLY", m.noise(30.0, 4.0), 0.8)), 0.6, 0.010),
                emit=col,
                emit_s=0.05,
            ),
            col,
            0.15,
        )
    )
    for k, (R, y0, tilt, a0, span) in enumerate(
        [
            (0.44, 0.10, 0.26, 0.3, 5.4),
            (0.36, 0.20, 0.38, 2.2, 4.9),
            (0.27, 0.30, 0.50, 4.0, 4.6),
            (0.17, 0.37, 0.72, 5.4, 4.4),
        ]
    ):
        a = np.linspace(0, 1, 150) * span + a0
        u = np.linspace(0, 1, 46)
        U, A_ = np.meshgrid(u, a, indexing="ij")
        f = 1 + 0.12 * np.sin(3 * A_ + k) + 0.09 * np.sin(7 * A_ + k * 2) + 0.04 * np.sin(15 * A_)
        rad = (0.03 + U * R * f) * np.minimum(1, 0.55 + 0.45 * np.minimum((A_ - a0), (a0 + span - A_)) / 0.5)
        y = (
            y0 * (0.15 + 0.85 * U**0.5)
            + tilt * rad * U
            + 0.035 * U**2 * np.sin(6 * A_ + k * 1.7)
            + 0.02 * U**2 * np.sin(13 * A_)
        )
        q = np.stack(
            [base[0] + rad * np.cos(A_), base[1] + y * c["scale"], base[2] + rad * np.sin(A_)], -1
        ).reshape(-1, 3)
        q = q + 0.008 * np.stack([fbm(q * 11 + j * 4, 3) for j in range(3)], 1)
        o = mesh("MontiporaPlate", B(q), grid_faces(46, 150), m.m, attrs=dict(t=U.ravel()))
        so = o.modifiers.new("s", "SOLIDIFY")
        so.thickness = 0.020
        so.offset = 0
        su = o.modifiers.new("u", "SUBSURF")
        su.levels = su.render_levels = 1
    # ---- brain ------------------------------------------------------------
    from scipy.ndimage import gaussian_filter, map_coordinates

    n = 300
    r = np.random.default_rng(4)
    v = gaussian_filter(r.normal(size=(n, n)), 1.5, mode="wrap")
    for _ in range(260):
        v = gaussian_filter(v, 1.55, mode="wrap") - gaussian_filter(v, 3.1, mode="wrap") + 0.0 * v
        v = np.tanh(v / v.std() * 1.6)
    v = gaussian_filter(v, 0.8, mode="wrap")
    v = (v - v.min()) / (v.max() - v.min())
    c = C["brain", ""]
    g = np.linspace(-1, 1, 620)
    X, Z = np.meshgrid(g, g)
    D = np.sqrt(np.clip(1 - np.stack([Z, X]) ** 2 / 2, 0, 1))
    x_ = X * D[0]
    z_ = Z * D[1]
    rad = np.hypot(x_, z_)
    lat = rad * 1.62
    sx = np.where(rad > 1e-6, x_ / np.maximum(rad, 1e-6), 0)
    sz = np.where(rad > 1e-6, z_ / np.maximum(rad, 1e-6), 0)
    zoom = 112
    hv = map_coordinates(v, [(z_ * zoom + n / 2) % n, (x_ * zoom + n / 2) % n], order=1, mode="wrap")
    nr = np.stack([sx * np.sin(lat), np.cos(lat), sz * np.sin(lat)], -1)
    lum = fbm(nr.reshape(-1, 3) * 2.0 + 3, 3).reshape(X.shape)
    fine = perlin(nr.reshape(-1, 3) * 70).reshape(X.shape)
    R = np.array([0.43, 0.31, 0.40])
    q = (
        nr * R * (1 + 0.07 * lum[..., None])
        + nr * (0.030 * smooth(0.12, 0.62, hv) + 0.0022 * fine)[..., None]
    )
    q += [c["x"], float(sand_y(c["x"], c["z"])) + 0.0, c["z"]]
    m = M("Brain")
    hh = m.attr("h")
    w = m.math("ADD", hh, m.math("MULTIPLY", m.math("SUBTRACT", m.noise(80.0, 3.0), 0.5), 0.3))
    col = m.ramp(
        w,
        [
            (0.08, (0.085, 0.30, 0.085)),
            (0.30, (0.10, 0.24, 0.075)),
            (0.52, (0.13, 0.10, 0.050)),
            (0.8, (0.20, 0.135, 0.085)),
            (1, (0.27, 0.20, 0.14)),
        ],
    )
    em = m.step(w, 0.40, 0.10, 0.02, 0.16)
    m.done(
        P(
            m,
            color=col,
            rough=0.5,
            sss=0.2,
            sss_scale=0.03,
            normal=m.bump(m.noise(130.0, 3.0), 0.5, 0.005),
            emit=col,
            emit_s=em,
        )
    )
    mesh("BrainCoral", B(q.reshape(-1, 3)), grid_faces(620, 620)[:, ::-1], m.m, attrs=dict(h=hv.ravel()))
    save("corals")
    fresh()

if "polyps" in which:
    looks = [
        ((0.34, 0.055, 0.16), (0.62, 0.20, 0.36), (0.16, 0.42, 0.20)),
        ((0.055, 0.24, 0.085), (0.12, 0.46, 0.16), (0.62, 0.40, 0.10)),
        ((0.36, 0.13, 0.030), (0.66, 0.30, 0.06), (0.30, 0.10, 0.34)),
        ((0.055, 0.12, 0.24), (0.12, 0.28, 0.50), (0.50, 0.42, 0.16)),
        ((0.16, 0.085, 0.27), (0.34, 0.18, 0.55), (0.52, 0.56, 0.22)),
    ]
    r = np.random.default_rng(11)
    protos = []
    for k, mat_ in enumerate(LAY["mats"]):
        m = M(f"Zoa{k}")
        a, b, c_ = looks[k]
        rr = m.attr("r")
        rn = m.n("ObjectInfo", out="Random")
        w = m.math("ADD", rr, m.math("MULTIPLY", m.math("SUBTRACT", m.noise(90.0), 0.5), 0.10))
        col = m.ramp(
            w,
            [
                (0, (0.75, 0.70, 0.50)),
                (0.10, c_),
                (0.32, c_),
                (0.42, b),
                (0.60, a),
                (0.80, b),
                (1.0, tuple(0.5 * x + 0.25 for x in b)),
            ],
        )
        col = m.mix(m.math("MULTIPLY", rn, 0.38), col, (0.18, 0.12, 0.07))
        m.done(m.translucent(P(m, color=col, rough=0.45, emit=col, emit_s=0.12), col, 0.28))
        vs = []
        for j in range(5):
            bt = Batch()
            open_ = [1.0, 0.92, 0.8, 1.05, 0.35][j]
            th = np.linspace(0, 2 * np.pi, 30, endpoint=False)
            rad = np.array([0.001, 0.10, 0.18, 0.30, 0.5, 0.72, 0.9, 1.0, 1.04, 0.92, 0.62, 0.52, 0.50])
            yy = np.array([0.10, 0.10, 0.02, -0.03, -0.03, 0.02, 0.10, 0.18, 0.10, -0.02, -0.22, -0.6, -1.2])
            rc = np.array([0, 0.06, 0.12, 0.25, 0.4, 0.55, 0.66, 0.72, 0.74, 0.9, 0.95, 1, 1])
            yy = yy + rad * (1 - open_) * 1.1 * (yy > -0.03)
            rad2 = rad * np.where(np.arange(13) < 9, 0.45 + 0.55 * open_, 1.0)
            q = np.stack(
                [
                    np.outer(rad2, np.cos(th) * (1 + 0.05 * np.sin(3 * th + j))),
                    np.repeat(yy[:, None], 30, 1) + 0.03 * np.sin(4 * th + j)[None] * rad[:, None],
                    np.outer(rad2, np.sin(th)),
                ],
                -1,
            )
            bt.sheet(q, True, keep=[0, 2, 5, 7, 8, 10, 12], every=3, r=np.repeat(rc, 30))
            for ring, (cnt, l0, el) in enumerate([(26, 0.50, 0.55), (26, 0.62, 0.12)]):
                for i in range(cnt):
                    a_ = (i + 0.5 * ring) / cnt * 6.283 + r.uniform(-0.05, 0.05)
                    o_ = np.array([np.cos(a_), 0, np.sin(a_)])
                    e = el + (1 - open_) * 1.3 + r.uniform(-0.18, 0.18)
                    l = l0 * r.uniform(0.75, 1.15)
                    st = o_ * (0.45 + 0.55 * open_) * 0.98 + [0, 0.14 + (1 - open_) * 1.1, 0]
                    en = st + (o_ * np.cos(e) + np.array([0, np.sin(e), 0])) * l
                    if COARSE and i % 5 not in (0, 2):
                        continue
                    bt.tube(
                        bez(st, (st + en) / 2 + [0, 0.06, 0], en + [0, -0.03, 0], 6),
                        np.array([0.062, 0.058, 0.052, 0.045, 0.036, 0.012]) * (1.9 if COARSE else 1),
                        5,
                        r=np.linspace(0.74, 1.0, 6),
                    )
            o = build(bt, f"zoa{k}_{j}", m.m)
            o.location = (0, 0, -60)
            o.hide_render = True
            vs.append(o.data)
        p0 = np.array([mat_["x"], mat_["y"], mat_["z"]])
        idx = np.array(RT.query_ball_point(p0, 0.50))
        q = RV[idx]
        f = fbm(q * 4 + k * 20, 3)
        dd = np.linalg.norm(q - p0, axis=1)
        ok = (dd < 0.36 + 0.20 * f) & (RN[idx] @ unit([0, 0.45, 1.0]) > -0.05)
        idx = idx[ok]
        r.shuffle(idx)
        took = []
        for i in idx[:40000]:
            sz = 0.040 * r.uniform(0.72, 1.25)
            if took and min(np.linalg.norm(RV[i] - RV[t_[0]]) - (t_[1] + sz) * 0.84 for t_ in took) < 0:
                continue
            took.append((i, sz))
            if len(took) > 115:
                break
        for i, sz in took:
            nr = unit(RN[i] * 0.7 + np.array([0, 0.40, 0.22]) + r.normal(0, 0.10, 3))
            z_ = Vector(B(nr))
            ro = z_.to_track_quat("Z", "Y").to_matrix().to_4x4() @ Matrix.Rotation(r.uniform(0, 6.28), 4, "Z")
            o = bpy.data.objects.new("Zoa", vs[r.choice(5, p=[0.34, 0.26, 0.2, 0.15, 0.05])])
            o.matrix_world = Matrix.Translation(Vector(B(RV[i] + nr * sz * 0.62))) @ ro @ Matrix.Scale(sz, 4)
            bpy.context.scene.collection.objects.link(o)
        print("mat", k, len(took))
    save("polyps")
    fresh()

if "algae" in which:
    r = np.random.default_rng(13)
    m = M("Caulerpa")
    t = m.attr("t")
    col = m.ramp(
        m.math("ADD", t, m.math("MULTIPLY", m.math("SUBTRACT", m.noise(9.0, 4.0), 0.5), 0.5)),
        [
            (0, (0.10, 0.12, 0.030)),
            (0.3, (0.045, 0.13, 0.018)),
            (0.8, (0.075, 0.20, 0.028)),
            (1, (0.20, 0.27, 0.07)),
        ],
    )
    col = m.mix(m.math("MULTIPLY", m.attr("id"), 0.45), col, (0.11, 0.12, 0.022))
    spot = m.step(m.noise(26.0, 3.0), 0.66, 0.72)
    col = m.mix(m.math("MULTIPLY", spot, 0.5), col, (0.16, 0.09, 0.035))
    vein = m.step(m.attr("mid"), 0.12, 0.0)
    col = m.mix(m.math("MULTIPLY", vein, 0.35), col, (0.16, 0.26, 0.06))
    m.done(
        m.translucent(
            P(m, color=col, rough=0.42, normal=m.bump(m.noise(45.0, 3.0), 0.3, 0.006)),
            (0.18, 0.42, 0.035),
            0.45,
        )
    )
    b = Batch()
    tm = np.linspace(0, 1, 24)
    vs = np.linspace(-1, 1, 9)
    beds = [
        (0.30, -1.62, 15, 0.50, 1.05, 0.35),
        (0.62, -1.35, 9, 0.45, 0.85, 0.25),
        (2.06, -0.72, 16, 0.45, 1.05, 0.30),
        (1.95, -0.15, 7, 0.3, 0.6, 0.2),
        (-0.72, 1.18, 8, 0.20, 0.36, 0.13),
        (-0.95, -1.55, 9, 0.4, 0.8, 0.3),
    ]
    for bx, bz, cnt, l0, l1, sp in beds:
        for i in range(cnt):
            x, z = bx + r.normal(0, sp * 0.5), bz + r.normal(0, sp * 0.5)
            x = np.clip(x, -2.4, 2.36)
            z = np.clip(z, -2.0, 2.0)
            y = float(sand_y(x, z))
            L = r.uniform(l0, l1)
            W = L * r.uniform(0.085, 0.125)
            a = r.uniform(0, 6.28)
            d_ = np.array([np.cos(a), 0, np.sin(a)])
            cur = np.array([0.20, 0, 0.08])
            pa = bez(
                np.array([x, y - 0.02, z]),
                np.array([x, y + L * 0.6, z]) + d_ * 0.05,
                np.array([x, y + L * 0.92, z]) + d_ * L * r.uniform(0.05, 0.28) + cur * L * 0.6,
                24,
            )
            if rock_sdf(pa[8:]).min() < 0.02:
                continue
            T_, n_, b_ = frames(pa)
            aa = r.uniform(0, 3.14)
            side = np.cos(aa) * n_ + np.sin(aa) * b_
            fl = np.cross(T_, side)
            w = W * np.where(
                tm < 0.16, 0.10, np.sin(np.pi * np.clip((tm - 0.13) / 0.87, 0, 1) ** 0.62) ** 0.65 + 0.04
            )
            tw = 0.5 * np.sin(tm * 3 + i)
            q = (
                pa[:, None]
                + (vs[None, :, None] * w[:, None, None])
                * (np.cos(tw)[:, None, None] * side[:, None] + np.sin(tw)[:, None, None] * fl[:, None])
                + (0.10 * W * np.sin(tm * 15 + i)[:, None] * np.abs(vs)[None])[..., None] * fl[:, None]
            )
            b.sheet(
                q,
                keep=[0, 3, 6, 9, 12, 15, 18, 21, 23],
                every=4,
                t=np.repeat(tm, 9),
                mid=np.tile(np.abs(vs), 24),
                id=r.random(),
            )
    build(b, "Caulerpa", m.m)
    # red bushes
    m = M("RedAlgae")
    col = m.mix(m.attr("id"), (0.17, 0.012, 0.030), (0.30, 0.035, 0.055))
    m.done(m.translucent(P(m, color=col, rough=0.4), (0.50, 0.05, 0.08), 0.40))
    b = Batch()

    def bush(p, d, L, w, k):
        q = p + d * L
        mid = (p + q) / 2 + r.normal(0, 0.10 * L, 3)
        b.tube(bez(p, mid, q, 5), np.linspace(w, w * 0.8, 5), 5, id=r.random())
        if k:
            for _ in range(r.integers(2, 4)):
                bush(
                    q,
                    unit(d + r.normal(0, 0.55, 3) + [0.05, 0.15, 0]),
                    L * r.uniform(0.62, 0.9),
                    w * 0.80,
                    k - 1,
                )

    for x, z, y0 in [(-2.05, 1.05, None), (1.95, -0.35, 0.95), (0.62, -0.55, 1.0), (2.02, 0.05, 0.62)]:
        y = float(sand_y(x, z)) if y0 is None else y0
        if y0:
            j = RT.query([x, y, z])[1]
            x, y, z = RV[j]
        for _ in range(8):
            bush(
                np.array([x, y - 0.01, z]),
                unit(np.array([r.normal(0, 0.6), 1.0, r.normal(0, 0.6) + 0.2])),
                0.085,
                0.0085,
                4,
            )
    build(b, "RedAlgae", m.m)
    # green turf on the small stone, and a thin fuzz here and there on the rock
    m = M("Turf")
    col = m.mix(m.attr("id"), (0.045, 0.115, 0.018), (0.13, 0.21, 0.035))
    col = m.mix(m.attr("t"), (0.05, 0.06, 0.018), col)
    m.done(m.translucent(P(m, color=col, rough=0.5), (0.20, 0.42, 0.05), 0.42))
    b = Batch()
    i = np.array(RT.query_ball_point([-0.24, 0.60, 0.92], 0.25))
    i = i[RN[i, 1] > 0.35]
    for k in r.choice(i, min(1500, len(i))):
        L = r.uniform(0.09, 0.25) * (1.15 - np.linalg.norm(RV[k] - [-0.24, 0.60, 0.92]) * 2.2)
        d_ = unit(RN[k] * 0.5 + [0.25, 1.0, 0.15] + r.normal(0, 0.30, 3))
        p = RV[k]
        b.tube(
            bez(
                p - 0.01 * d_,
                p + d_ * L * 0.55,
                p + d_ * L + np.array([0.35, -0.18, 0.10]) * L * r.uniform(0.3, 1.1) + r.normal(0, 0.008, 3),
                7,
            ),
            np.linspace(0.0034, 0.0014, 7),
            4,
            id=r.random(),
        )
    ok = np.where((RN[:, 1] > 0.45) & (fbm(RV * 1.6 + 30, 3) > 0.28))[0]
    for k in r.choice(ok, min(7000, len(ok))) if not COARSE else ():
        L = r.uniform(0.012, 0.040)
        d_ = unit(RN[k] + [0.3, 0.2, 0.1] + r.normal(0, 0.4, 3))
        p = RV[k]
        b.tube(
            np.array([p - 0.003 * d_, p + d_ * L * 0.5, p + d_ * L + [0.2 * L, -0.1 * L, 0]]),
            np.array([0.0020, 0.0016, 0.0008]),
            3,
            id=r.random(),
        )
    build(b, "Turf", m.m)
    save("algae")
    fresh()

if "anemone" in which:
    r = np.random.default_rng(17)
    S = LAY["anemone"]
    x0, z0 = S["x"], S["z"]
    y0 = ground(x0, z0, S["y"], 0.25)
    foot = np.array([x0, y0 - 0.05, z0])
    cen = np.array([x0, y0 + 0.20, z0])
    b = Batch()
    th = np.linspace(0, 2 * np.pi, 90, endpoint=False)
    marg = 0.50 * (1 + 0.10 * np.sin(2 * th + 0.5) + 0.10 * np.sin(3 * th + 2) + 0.05 * np.sin(5 * th))
    fold = 0.075 * (np.sin(3 * th + 1) + 0.7 * np.sin(5 * th + 2))

    def disc(rho, a):
        k = np.interp(a % 6.2832, np.append(th, 6.2832), np.append(marg, marg[0]))
        f = np.interp(a % 6.2832, np.append(th, 6.2832), np.append(fold, fold[0]))
        return cen + np.array(
            [
                k * rho * np.cos(a),
                (0.10 * rho**2 - 0.05 * np.exp(-((rho / 0.12) ** 2)) * 0 + f * rho**2),
                k * rho * np.sin(a),
            ]
        )

    rings = [np.array([disc(u, a) for a in th]) for u in np.linspace(0.01, 1, 26)]
    col_ = []
    for y in np.linspace(0, 1, 14):
        w = (1 - y) ** 1.6
        e = marg * (w) + 0.20 * (1 - w) * (1 + 0.5 * y**4)
        col_.append(
            np.stack(
                [
                    cen[0] + e * np.cos(th),
                    rings[-1][:, 1] * (1 - y) + foot[1] * y - 0.02 * np.sin(np.pi * y),
                    cen[2] + e * np.sin(th),
                ],
                1,
            )
        )
    V = np.concatenate(rings + col_)
    b.sheet(
        V.reshape(40, 90, 3),
        True,
        keep=[0, 5, 10, 15, 20, 25, 27, 29, 32, 35, 39],
        every=3,
        t=np.concatenate([np.full(26 * 90, -0.2), np.full(14 * 90, -0.5)]),
        id=0.5,
        bulb=0.0,
    )
    n = 430
    for j in range(n):
        rho = np.sqrt((j + 0.5) / n) * 0.80 + 0.20
        a = j * 2.39996 + r.normal(0, 0.12)
        st = disc(rho, a)
        out = np.array([np.cos(a), 0, np.sin(a)])
        L = r.uniform(0.30, 0.60) * (0.80 + 0.34 * rho)
        lean = 0.10 + 1.50 * rho**1.9 + r.normal(0, 0.30)
        side = np.array([-np.sin(a), 0, np.cos(a)])
        d_ = unit(
            np.array([0, 1.0, 0]) * np.cos(lean)
            + out * np.sin(lean)
            + side * r.normal(0, 0.34)
            + np.array([0.10, 0, 0.03])
        )
        N = 36
        pa = [st - d_ * 0.02]
        ph = r.uniform(0, 6.28, 3)
        curl_ = r.uniform(0.5, 1.5)
        for i in range(N - 1):
            u = i / (N - 1)
            d_ = unit(
                d_
                + np.array([0.014, -0.046 * rho * (1 + u), 0.003])
                + curl_
                * 0.055
                * (
                    np.sin(u * 6 + ph[0]) * side
                    + np.cos(u * 5 + ph[1]) * np.array([0, 0.7, 0])
                    + np.sin(u * 5.3 + ph[2]) * out * 0.7
                )
            )
            pa.append(pa[-1] + d_ * L / (N - 1))
        pa = np.array(pa)
        gr = rock_sdf(pa)
        if gr.min() < 0.03:
            pa[:, 1] += np.maximum.accumulate(np.clip(0.045 - gr, 0, 0.2))
        t = np.linspace(0, 1, N)
        w0 = 0.0225 * r.uniform(0.82, 1.22)
        has = r.random() < 0.78
        tb = r.uniform(0.80, 0.875)
        bw = w0 * (r.uniform(1.45, 2.0) if has else 1.05)
        hb = bw * 1.45 / L
        sh_ = w0 * (1 - 0.22 * t) * (1 + 0.035 * np.sin(t * 26 + j))
        up_ = np.sqrt(np.clip(1 - ((t - tb) / hb) ** 2, 0, 1)) * bw
        nip = np.where(t > tb, bw * 0.34 * np.sqrt(np.clip(1 - ((t - tb) / (1.004 - tb)) ** 6, 0.0, 1)), 0)
        w = np.where(t < tb, np.maximum(sh_, up_), np.maximum(up_, nip))
        w[-1] = w0 * 0.12
        from scipy.ndimage import gaussian_filter1d

        w = gaussian_filter1d(w, 0.8, mode="nearest")
        b.tube(
            pa, w, 22, id=r.random(), bulb=np.clip((w - w0) / (bw - w0 + 1e-6), 0, 1) * has, tb=(t - tb) / hb
        )
    m = M("Anemone")
    t = m.attr("t")
    i_ = m.attr("id")
    tt_ = m.math("ADD", t, m.math("MULTIPLY", m.math("SUBTRACT", m.noise(16.0, 3.0), 0.5), 0.09))
    q_ = m.attr("tb")
    q2 = m.math("ADD", q_, m.math("MULTIPLY", m.math("SUBTRACT", m.noise(22.0, 3.0), 0.5), 0.35))
    body = m.ramp(
        m.math("MAXIMUM", tt_, 0.0),
        [(0, (0.13, 0.075, 0.036)), (0.4, (0.20, 0.090, 0.052)), (0.8, (0.30, 0.080, 0.072))],
    )
    body = m.mix(m.math("MULTIPLY", i_, 0.55), body, (0.16, 0.105, 0.040))
    bul = m.ramp(
        m.math("MULTIPLY", m.math("ADD", q2, 1.6), 0.25),
        [
            (0.0, (0.28, 0.075, 0.066)),
            (0.18, (0.31, 0.075, 0.072)),
            (0.29, (0.58, 0.36, 0.27)),
            (0.36, (0.52, 0.22, 0.18)),
            (0.45, (0.36, 0.034, 0.062)),
            (0.60, (0.33, 0.016, 0.070)),
            (0.72, (0.66, 0.09, 0.26)),
        ],
    )
    col = m.mix(m.math("GREATER_THAN", q_, -1.6), body, bul)
    col = m.mix(m.math("MULTIPLY", i_, 0.30), col, (0.24, 0.12, 0.055))
    col = m.mix(
        m.step(t, -0.05, -0.3), col, m.mix(m.noise(18.0, 3.0), (0.23, 0.11, 0.06), (0.15, 0.13, 0.05))
    )
    # living tissue: full of brown algae cells, glassy at the outline, darker where one looks into it
    streak = m.noise(60.0, 3.0)
    col = m.mix(m.math("MULTIPLY", streak, 0.22), col, (0.50, 0.27, 0.17))
    cells = m.step(m.voronoi(170.0), 0.42, 0.18)
    col = m.mix(m.math("MULTIPLY", cells, 0.42), col, m.mix(0.6, col, (0.10, 0.045, 0.020)))
    lines = m.step(m.noise(34.0, 2.0, dist=1.5), 0.52, 0.66)
    col = m.mix(m.math("MULTIPLY", lines, 0.20), col, (0.62, 0.36, 0.27))
    edge = m.step(m.n("LayerWeight", {"Blend": 0.5}, out=1), 0.35, 0.95)
    deep = m.mix(
        m.math("MULTIPLY", edge, 0.60),
        m.mix(1.0, col, (0.74, 0.62, 0.62), "MULTIPLY"),
        m.mix(0.55, col, (0.86, 0.52, 0.46)),
    )
    em = m.math("ADD", 0.03, m.math("MULTIPLY", m.attr("bulb"), 0.10))
    sh = P(
        m,
        color=deep,
        rough=0.20,
        sss=0.45,
        sss_scale=0.045,
        sss_r=(1.0, 0.34, 0.24),
        emit=col,
        emit_s=em,
        ior=1.33,
        normal=m.bump(m.math("ADD", m.noise(110.0, 3.0), m.math("MULTIPLY", cells, 0.35)), 0.30, 0.004),
    )
    sh = m.translucent(sh, m.mix(0.75, m.mix(0.35, col, (0.70, 0.20, 0.14)), col), 0.42)
    clear = m.math("MULTIPLY", edge, m.math("ADD", 0.10, m.math("MULTIPLY", m.attr("bulb"), 0.22)))
    m.done(m.mixs(clear, sh, m.n("BsdfTransparent", {"Color": (0.95, 0.80, 0.78)})))
    build(b, "Anemone", m.m)
    save("anemone")
