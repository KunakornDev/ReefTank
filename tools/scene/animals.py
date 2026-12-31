"""The six animals, posed with the page's own swimming motion, the shells, jar and equipment."""

from lib import *
import base64, io
from PIL import Image
import fish as fine

fresh()
os.makedirs("tex/anim", exist_ok=True)
F32 = lambda s: np.frombuffer(base64.b64decode(s), np.float32).astype(float)
U32 = lambda s: np.frombuffer(base64.b64decode(s), np.uint32).astype(int)


def load(n):
    out = []
    for k, m in enumerate(json.load(open(f"anim/{n}.json"))):
        a = {key: F32(v["data"]).reshape(-1, v["size"]) for key, v in m["attrs"].items()}
        g = dict(
            p=F32(m["position"]).reshape(-1, 3),
            f=U32(m["index"]).reshape(-1, 3),
            a=a,
            W=np.array(m["matrix"]).reshape(4, 4).T,
            Lo=np.array(m["local"]).reshape(4, 4).T,
            mats=m["mats"],
            groups=m["groups"],
        )
        for j, mm in enumerate(m["mats"]):
            for w in ("map", "normal", "bump"):
                if mm[w]:
                    fn = f"tex/anim/{n}{k}{j}{w}.png"
                    im = Image.open(io.BytesIO(base64.b64decode(mm[w]["url"].split(",")[1])))
                    if not mm[w]["flipY"]:
                        im = im.transpose(Image.FLIP_TOP_BOTTOM)
                    im.save(fn)
                    mm[w] = fn
        out.append(g)
    return out


def tex(m, fn, space="sRGB", out=0):
    x = m.t.nodes.new("ShaderNodeTexImage")
    x.image = bpy.data.images.load(ROOT + fn if not fn.startswith("/") else fn, check_existing=True)
    x.image.pack()
    x.image.colorspace_settings.name = space
    return x.outputs[out]


hom = lambda W, p: (np.c_[p, np.ones(len(p))] @ W.T)[:, :3]
ss = lambda a, b, x: smooth(a, b, x)


# ---- the page's swimming shader, in numpy ---------------------------------
def swim(
    p,
    base,
    fin,
    sw,
    sculpt,
    stroke=0.5,
    beat=1.0,
    curl=0.0,
    spread=1.0,
    erect=(0.9, 0.95, 0.9, 0.6),
    row=(0.45, 0.7),
    wave=1.3,
    gill=0.2,
):
    p = p.copy()
    reach, along, kind, sign = fin.T
    swing = lambda s: (
        sw[1] * stroke * (sw[2] + (1 - sw[2]) * s * s) * np.sin(sw[0] * s - beat) + curl * s * s * 0.2
    )

    def turn(v, a):
        c, s = np.cos(a), np.sin(a)
        return v[:, 0] * c - v[:, 1] * s, v[:, 0] * s + v[:, 1] * c

    body = kind < 0.5
    if sculpt:
        p[body, 0] += np.sign(p[body, 0]) * reach[body] * 0.0075 * 0.6
        p[body, 1] -= 0.004 * along[body]
    k = (kind > 0.5) & (kind < 3.5)
    dors = erect[0] + (erect[1] - erect[0]) * ss(0.38, 0.62, along)
    r = np.where(kind < 1.5, dors if sculpt else erect[0], np.where(kind < 2.5, erect[1], erect[2]))
    a, b = turn(p[:, 1:] - base[:, 1:], -sign * (1 - r) * 0.95)
    p[k, 1] = (base[:, 1] + a)[k]
    p[k, 2] = (base[:, 2] + b)[k]
    p[k, 0] += (reach * 0.16 * r * np.sin(wave - along * 9))[k]
    k = (kind > 3.5) & (kind < 4.5)
    o = 1 + (spread - 1) * ss(0, 0.1, reach)
    p[k, 1] = (base[:, 1] + (p[:, 1] - base[:, 1]) * o)[k]
    k = (kind > 4.5) & (kind < 5.5)
    a, b = turn(p[:, 1:] - base[:, 1:], np.full(len(p), (1 - erect[3]) * 0.75))
    p[k, 1] = (base[:, 1] + a)[k]
    p[k, 2] = (base[:, 2] + b)[k]
    p[k, 0] += (np.sign(base[:, 0]) * reach * 0.25 * erect[3])[k]
    k = kind > 5.5
    now = np.where(sign > 0, row[0], row[1])
    an = now * (1 - 0.25 * ss(0, 0.18, reach))
    a, b = turn(np.stack([p[:, 0] - base[:, 0], p[:, 2] - base[:, 2]], 1), sign * an)
    p[k, 0] = (base[:, 0] + a)[k]
    p[k, 2] = (base[:, 2] + b)[k]
    p[k, 1] += (reach * 0.1 * np.sin(wave * 1.6 - along * 5))[k]
    p[:, 0] += swing(0.5 - p[:, 2])
    return p, swing


def place(p, pos, fwd, length, total, roll=0.0, mirror=1):
    f = np.array(fwd, float)
    f /= np.linalg.norm(f)
    x = np.cross([0, 1, 0], f)
    x /= np.linalg.norm(x)
    y = np.cross(f, x)
    c, s = np.cos(roll), np.sin(roll)
    x, y = c * x + s * y, c * y - s * x
    return (p * [mirror, 1, 1] * length / total) @ np.stack([x, y, f]) + pos


def eyes(name, p0, scale, iris, ring, rim, xf):
    u = np.linspace(0, np.pi / 2, 22)
    v = np.linspace(0, 2 * np.pi, 40, endpoint=False)
    U, V = np.meshgrid(u, v, indexing="ij")
    q = np.stack([np.sin(U) * np.cos(V), np.sin(U) * np.sin(V), np.cos(U)], -1).reshape(-1, 3)
    r = np.hypot(q[:, 0], q[:, 1])
    m = M(name + "Eye")
    rr = m.math(
        "ADD", m.attr("r"), m.math("MULTIPLY", m.math("SUBTRACT", m.noise(160.0, 4.0, 0.7), 0.5), 0.26)
    )
    col = m.ramp(
        rr,
        [
            (0, (0.002, 0.002, 0.003)),
            (0.44, (0.002, 0.002, 0.003)),
            (0.48, ring),
            (0.52, iris),
            (0.62, tuple(0.72 * c for c in iris)),
            (0.80, tuple(0.30 * c for c in iris)),
            (0.93, rim),
        ],
    )
    m.done(m.bsdf(color=col, rough=0.45, ior=1.2, coat=1.0, coat_r=0.03, coat_ior=1.42))
    for side in (1, -1):
        o = unit([side, 0.1, 0.22])
        a = np.cross([0, 1, 0], o)
        a /= np.linalg.norm(a)
        b = np.cross(o, a)
        g = (q * [scale, scale, scale * 0.62]) @ np.stack([a, b, o]) + [side * p0[0], p0[1], p0[2]]
        mesh(name + "Eye", B(xf(g)), grid_faces(22, 40, True), m.m, attrs=dict(r=r))


def unit(v):
    v = np.asarray(v, float)
    return v / np.linalg.norm(v)


lin = lambda h: tuple((np.array([(h >> 16) & 255, (h >> 8) & 255, h & 255]) / 255.0) ** 2.2)


def fish(
    name,
    p,
    f,
    base,
    fin,
    uv,
    cmap,
    nmap,
    pos,
    fwd,
    length,
    total,
    sw,
    eye,
    sculpt=False,
    mirror=1,
    roll=0.0,
    flip=False,
    **pose,
):
    q, swing = swim(p, base, fin, sw, sculpt, **pose)
    xf = lambda g: place(g, np.array(pos), fwd, length, total, roll, mirror)
    m = M(name)
    c = tex(m, cmap)
    al = [l for l in m.t.nodes if l.bl_idname == "ShaderNodeTexImage"][0].outputs[1]
    n = m.n("NormalMap", {"Color": tex(m, nmap, "Non-Color"), "Strength": 0.8})
    fn = m.attr("fin")
    c = m.n("HueSaturation", {"Color": c, "Saturation": 1.0 if sculpt else 1.0, "Value": 0.82})
    c = m.mix(m.math("MULTIPLY", m.noise(38.0, 4.0), 0.30), c, m.mix(1.0, c, (0.55, 0.50, 0.46), "MULTIPLY"))
    b = m.bsdf(
        color=c,
        rough=0.42,
        ior=1.22,
        normal=n,
        sss=m.math("MULTIPLY", m.math("SUBTRACT", 1.0, fn), 0.22),
        sss_scale=0.020,
        sss_r=(1.0, 0.45, 0.25),
    )
    sh = m.translucent(b, c, m.math("MULTIPLY", fn, 0.50))
    a = al if sculpt else m.math("SUBTRACT", 1.0, m.math("MULTIPLY", fn, 0.22))
    m.done(m.mixs(a, m.n("BsdfTransparent", {}), sh))
    fi = np.where(fin[:, 2] > 0.5, smooth(0, 0.06, fin[:, 0]), 0)
    mesh(name, B(xf(q)), f if mirror > 0 else f[:, ::-1], m.m, attrs=dict(fin=fi), uv=uv)

    def xe(g):
        g = g.copy()
        g[:, 0] += swing(0.5 - g[:, 2].mean())
        return xf(g)

    eyes(name, *eye, xe)


fine_clown = np.load("clown.npz")
P, BA, FI, UV, IX = (fine_clown[k] for k in ("position", "base", "fin", "uv", "index"))
ce = ((0.0735, 0.05, 0.5 - 0.131), 0.0402, lin(0x8C3F14), lin(0xC98A45), lin(0x2A0F06))
csw = (4.8, 0.15, 0.1)
fish(
    "Clownfish",
    P,
    IX,
    BA,
    FI,
    UV,
    "tex/clown-color.webp",
    "tex/clown-normal.webp",
    (1.38, 2.34, 0.50),
    (-0.86, 0.02, 0.50),
    0.80,
    1.25,
    csw,
    ce,
    True,
    roll=0.05,
    stroke=0.62,
    beat=2.1,
    curl=-0.35,
    row=(0.75, 0.35),
    wave=0.6,
    erect=(0.85, 0.95, 0.9, 0.7),
)
fish(
    "ClownfishMale",
    P,
    IX,
    BA,
    FI,
    UV,
    "tex/clown-color.webp",
    "tex/clown-normal.webp",
    (0.52, 2.10, 0.66),
    (0.72, 0.20, 0.66),
    0.59,
    1.25,
    csw,
    ce,
    True,
    mirror=-1,
    roll=-0.08,
    stroke=0.55,
    beat=4.3,
    curl=0.5,
    row=(0.3, 0.8),
    wave=2.2,
    erect=(0.8, 0.9, 0.85, 0.55),
)
sp = dict(
    gramma=(1.26, (5.6, 0.11, 0.06), (0.105, 0.042, 0.034), 0xD9A63C, 0x1B0F24, 0x4A1A70),
    firefish=(1.22, (6.2, 0.095, 0.05), (0.085, 0.03, 0.035), 0xE9DFAE, 0x30303A, 0xCFB85A),
)
po = dict(
    gramma=(
        (-0.52, 1.50, 0.42),
        (0.90, 0.10, 0.38),
        0.60,
        dict(roll=0.0, stroke=0.6, beat=0.8, curl=0.3, wave=0.9),
    ),
    firefish=(
        (0.02, 1.12, 1.02),
        (-0.93, 0.16, 0.28),
        0.63,
        dict(roll=0, stroke=0.45, beat=3.0, curl=-0.25, wave=2.0, erect=(1.0, 1.0, 1.0, 0.4)),
    ),
)
for k in ("gramma", "firefish"):
    g = load(k)
    tot, sw, (st, hy, rad), i1, i2, i3 = sp[k]
    x0 = abs(g[1]["Lo"][0, 3])
    pos, fw, ln, ps = po[k]
    p, f, base, fin, color = getattr(fine, k)()
    q, swing = swim(p, base, fin, sw, False, **{key: v for key, v in ps.items() if key != "roll"})
    m = M(k.capitalize())
    look = m.t.nodes.new("ShaderNodeAttribute")
    look.attribute_name = "color"
    c, solid_, thin = look.outputs["Color"], look.outputs["Alpha"], m.attr("fin")
    c = m.n(
        "HueSaturation",
        {"Color": c, "Saturation": 1.0, "Value": m.math("ADD", 0.90, m.math("MULTIPLY", thin, 0.28))},
    )
    skin = m.bsdf(
        color=c,
        rough=0.36,
        ior=1.30,
        normal=m.bump(m.noise(150.0, 3.0), 0.18, 0.002),
        sss=m.math("MULTIPLY", m.math("SUBTRACT", 1.0, thin), 0.18),
        sss_scale=0.014,
        sss_r=(1.0, 0.45, 0.30),
    )
    skin = m.translucent(skin, c, m.math("MULTIPLY", thin, 0.52))
    m.done(m.mixs(solid_, m.n("BsdfTransparent", {}), skin))
    xf = lambda g: place(g, np.array(pos), fw, ln, tot, ps["roll"])
    thin_ = np.where(fin[:, 2] > 0.5, smooth(0, 0.05, fin[:, 0]), 0)
    mesh(k.capitalize(), B(xf(q)), f, m.m, attrs=dict(fin=thin_, color=color))

    def eye_place(g):
        g = g.copy()
        g[:, 0] += swing(0.5 - g[:, 2].mean())
        return xf(g)

    eyes(k.capitalize(), (x0, hy, 0.5 - st), rad, lin(i1), lin(i2), lin(i3), eye_place)


# ---- shrimp, crab, shells ---------------------------------------------------
def chitin(name, trans):
    m = M(name)
    x = m.t.nodes.new("ShaderNodeAttribute")
    x.attribute_name = "color"
    c = x.outputs["Color"]
    al = x.outputs["Alpha"]
    c = m.mix(m.math("MULTIPLY", m.noise(60.0, 4.0), 0.35), c, (0.35, 0.22, 0.14), "MULTIPLY")
    b = m.bsdf(
        color=c,
        rough=0.30,
        ior=1.25,
        sss=0.15,
        sss_scale=0.02,
        sss_r=(1.0, 0.4, 0.25),
        normal=m.bump(m.noise(180.0, 3.0), 0.25, 0.003),
    )
    s = m.translucent(b, c, 0.22)
    if trans:
        s = m.mixs(
            m.math("ADD", m.math("MULTIPLY", al, 0.75), 0.18, clamp=True), m.n("BsdfTransparent", {}), s
        )
    return m.done(s)


def put(n, shift=(0, 0, 0)):
    global load
    for k, g in enumerate(load(n)):
        q = hom(g["W"], g["p"]) + shift
        a = g["a"]
        mm = g["mats"][0]
        if "skinIndex" in a:
            c = a["color"]
            c = c if c.shape[1] == 4 else np.c_[c, np.ones(len(c))]
            for j, gr in enumerate(g["groups"] or [dict(start=0, count=g["f"].size)]):
                f = g["f"].ravel()[gr["start"] : gr["start"] + min(gr["count"], g["f"].size)].reshape(-1, 3)
                if len(f):
                    mesh(f"{n}{k}{j}", B(q), f, chitin(f"{n}{j}", j == 1), attrs=dict(color=c))
        else:
            m = M(n + "Shell")
            v = m.t.nodes.new("ShaderNodeAttribute")
            v.attribute_name = "color"
            c = m.mix(1.0, tex(m, mm["map"]), v.outputs["Color"], "MULTIPLY")
            c = m.mix(m.math("MULTIPLY", m.step(m.noise(14.0, 4.0), 0.5, 0.68), 0.45), c, (0.22, 0.13, 0.15))
            c = m.mix(m.math("MULTIPLY", m.step(m.noise(9.0, 3.0), 0.55, 0.7), 0.4), c, (0.13, 0.15, 0.05))
            h = m.noise(90.0, 4.0)
            nr = m.bump(h, 0.4, 0.004)
            if mm["bump"]:
                nr = m.bump(tex(m, mm["bump"], "Non-Color"), 0.6, 0.008, nr)
            m.done(m.bsdf(color=c, rough=0.45, ior=1.22, normal=nr))
            o_ = mesh(n + "Shell", B(q), g["f"], m.m, uv=a["uv"], attrs=dict(color=a["color"]))
            s_ = o_.modifiers.new("s", "SUBSURF")
            s_.levels = s_.render_levels = 1


R0 = bpy.data.libraries
with R0.load(ROOT + "parts/rock.blend") as (a_, b_):
    b_.meshes = a_.meshes
rm = b_.meshes[0]
rv = np.empty(len(rm.vertices) * 3, np.float32)
rm.vertices.foreach_get("co", rv)
rv = rv.reshape(-1, 3)
RV = np.stack([rv[:, 0], rv[:, 2], -rv[:, 1]], 1).astype(float)
nn = np.empty(len(rv) * 3, np.float32)
rm.vertex_normals.foreach_get("vector", nn)
nn = nn.reshape(-1, 3)
RN = np.stack([nn[:, 0], nn[:, 2], -nn[:, 1]], 1).astype(float)
T_ = cKDTree(RV)
best = None
for x in np.linspace(-1.15, -0.45, 15):
    for z in np.linspace(-0.05, 0.22, 8):
        c = np.where((np.hypot(RV[:, 0] - x, RV[:, 2] - z) < 0.13) & (RV[:, 1] > 2.1) & (RN[:, 1] > 0.1))[0]
        if len(c) < 200:
            continue
        n_ = unit(RN[c].mean(0))
        h = (RV[c] - RV[c].mean(0)) @ n_
        sc_ = h.std() + 0.12 * abs(n_[2] - 0.55)
        if best is None or sc_ < best[0]:
            best = (sc_, RV[c].mean(0) + n_ * np.percentile(h, 88), n_)
g_ = load("shrimp")[0]
W_ = g_["W"]
n_ = best[2]
f_ = np.array([-0.93, 0.05, 0.36])
f_ = unit(f_ - n_ * (f_ @ n_))
x_ = np.cross(n_, f_)
N_ = np.eye(4)
N_[:3, 0] = x_ * np.linalg.norm(W_[:3, 0])
N_[:3, 1] = n_ * np.linalg.norm(W_[:3, 1])
N_[:3, 2] = f_ * np.linalg.norm(W_[:3, 2])
N_[:3, 3] = best[1]
_ld = load


def load(n):
    o_ = _ld(n)
    if n == "shrimp":
        o_[0]["W"] = N_
    return o_


put("shrimp")
put("hermit")
put("shell1")
put("shell2")
put("shell3")


# ---- the jar and the equipment --------------------------------------------------
def solid(n, k, g, color, rough, **kw):
    m = M(f"{n}{k}")
    m.done(m.bsdf(color=color, rough=rough, **kw))
    o = mesh(n, B(hom(g["W"], g["p"])), g["f"], m.m, uv=g["a"]["uv"])
    me = o.data
    import bmesh

    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bm.to_mesh(me)
    bm.free()
    me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), bool))
    e = o.modifiers.new("e", "EDGE_SPLIT")
    e.split_angle = 0.6
    return m, o


for k, g in enumerate(load("pump")):
    solid("Pump", k, g, (0.012, 0.012, 0.014), 0.35)
for k, g in enumerate(load("feeder")):
    c = g["mats"][0].get("color")
    solid("Feeder", k, g, tuple(c), 0.35)
for k, g in enumerate(load("jar")):
    mm = g["mats"][0]
    c = mm.get("color")
    if mm["map"]:
        m = M("JarLabel")
        m.done(
            m.bsdf(
                color=m.mix(0.12, tex(m, mm["map"]), (0.5, 0.5, 0.5)),
                rough=0.32,
                coat=0.3,
                coat_r=0.15,
                normal=m.bump(m.noise(2.5, 2.0), 0.05, 0.03),
            )
        )
        mesh("JarLabel", B(hom(g["W"], g["p"])), g["f"], m.m, uv=g["a"]["uv"])
    elif c and len(g["p"]) > 100:
        solid("Jar", k, g, tuple(c), 0.36)
save("animals")
