"""The tank itself (glass, water, lamp, its rippling light) and the room around it."""

from lib import *

fresh()
HW, HD, H, WL, G = 2.5, 2.1, 5.6, 5.25, 0.08
# ---- caustics, by sending light through a rippled surface ----------------
L = 8.0
r = np.random.default_rng(12)
waves = []
while len(waves) < 70:
    k = r.integers(-26, 27, 2)
    if not 5 <= np.hypot(*k) <= 26:
        continue
    K = 2 * np.pi * k / L
    q = np.hypot(*K)
    waves.append((K[0], K[1], r.uniform(0, 6.28), q**-2.6))


def wave(x, z, what="h"):
    o = [np.zeros_like(x) for _ in range(2)] if what == "g" else np.zeros_like(x)
    for a, b, f, A in waves:
        ph = a * x + b * z + f
        if what == "g":
            c = np.cos(ph) * A
            o[0] += a * c
            o[1] += b * c
        else:
            o += np.sin(ph) * A
    return o


cr = np.sqrt(sum((A * (a * a + b * b)) ** 2 / 2 for a, b, f, A in waves))
K0 = 0.62 / cr  # rms curvature
if not os.path.exists("tex/caustics.exr"):
    N = 3072
    g = (np.arange(N) + 0.5) / N * L
    X, Z = np.meshgrid(g, g)
    gx, gz = wave(X, Z, "g")
    hist = 0
    for eta in (0.2478, 0.2505, 0.2535):
        D = 5.0 * eta * K0
        hx = np.mod(X - D * gx * 1.25, L)
        hz = np.mod(Z - D * gz * 1.25, L)
        hh, _, _ = np.histogram2d(hz.ravel(), hx.ravel(), bins=1024, range=[[0, L], [0, L]])
        hist = (hist if isinstance(hist, list) else []) + [hh]
    from scipy.ndimage import gaussian_filter

    c = np.stack([gaussian_filter(h, 0.9, mode="wrap") for h in hist], -1)
    c /= c.mean()
    c = np.minimum(c, 6) ** 1.9
    c = np.minimum(c / c.mean(), 9)
    im = bpy.data.images.new("caustics", 1024, 1024, float_buffer=True, alpha=False)
    im.pixels.foreach_set(np.concatenate([c, np.ones(c.shape[:2] + (1,))], -1).astype(np.float32).ravel())
    how = bpy.context.scene.render.image_settings
    how.file_format, how.color_depth, how.exr_codec = "OPEN_EXR", "16", "ZIP"
    im.save_render(ROOT + "tex/caustics.exr")


# ---- glass and water, each face with the media on its two sides ----------
def optic(name, ior, tint=(1, 1, 1), rough=0.0, normal=None, shade=(1, 1, 1)):
    m = M(name)
    lp = m.n("LightPath", out=None)
    g = m.n(
        "BsdfGlass",
        {"Color": tint, "Roughness": rough, "IOR": ior, **({"Normal": normal(m)} if normal else {})},
    )
    t = m.n("BsdfTransparent", {"Color": shade})
    free = m.math("MAXIMUM", lp.outputs["Is Shadow Ray"], lp.outputs["Is Diffuse Ray"])
    m.done(m.mixs(free, g, t))
    return m.m


smear = lambda m: m.bump(m.noise(2.2, 2.0), 0.02, 0.02)
air_glass = optic("GlassOutside", 1.5, (0.975, 0.992, 0.985), 0.0, None, (0.96, 0.97, 0.97))
rim_glass = optic("GlassEdge", 1.5, (0.55, 0.86, 0.76), 0.03)
glass_water = optic("GlassWater", 1.33 / 1.5)
glass_air = optic("GlassInside", 1 / 1.5)
water_top = optic("WaterTop", 1.33)


def quad(name, pts, mat):
    return mesh(name, B(np.array(pts, float)), np.array([[0, 1, 2, 3]]), mat, smooth_shade=False)


def wall(name, x0, x1, y0, y1, z0, z1, mat, flip=False):
    """Four upright faces of a box, normals outward."""
    c = [(x0, z1), (x1, z1), (x1, z0), (x0, z0)]
    for i in range(4):
        (a, b), (d, e) = c[i], c[(i + 1) % 4]
        q = [(a, y0, b), (d, y0, e), (d, y1, e), (a, y1, b)]
        quad(f"{name}{i}", q[::-1] if flip else q, mat)


X0, Z0 = HW + G, HD + G
wall("Outer", -X0, X0, -G, H, -Z0, Z0, air_glass)
quad("Under", [(-X0, -G, -Z0), (X0, -G, -Z0), (X0, -G, Z0), (-X0, -G, Z0)], air_glass)
wall("Wet", -HW, HW, 0, WL, -HD, HD, glass_water)
quad("Floor", [(-HW, 0, -HD), (HW, 0, -HD), (HW, 0, HD), (-HW, 0, HD)], glass_water)
wall("Dry", -HW, HW, WL, H, -HD, HD, glass_air)
o = [(-X0, Z0), (X0, Z0), (X0, -Z0), (-X0, -Z0)]
i_ = [(-HW, HD), (HW, HD), (HW, -HD), (-HW, -HD)]
for k in range(4):
    a, b, c_, d = o[k], o[(k + 1) % 4], i_[(k + 1) % 4], i_[k]
    quad(f"Rim{k}", [(a[0], H, a[1]), (b[0], H, b[1]), (c_[0], H, c_[1]), (d[0], H, d[1])], rim_glass)
# the surface: ripples, a boil by the pump, and the water climbing the glass
nx, nz = 640, 540
x = np.linspace(-HW, HW, nx)
z = np.linspace(-HD, HD, nz)
X, Z = np.meshgrid(x, z)
Y = WL + wave(X + 4, Z + 4) * K0 * 1.15
near = np.exp(-((X + 1.55) ** 2 + (Z + 0.75) ** 2) / 1.3)
Y += near * 0.020 * fbm(np.stack([X.ravel() * 4, Z.ravel() * 4, 0 * X.ravel() + 3], 1), 3).reshape(X.shape)
wd = np.minimum(HW - np.abs(X), HD - np.abs(Z))
edge = smooth(0, 0.12, wd)
Y = WL + (Y - WL) * edge + 0.030 * np.exp(-wd / 0.022)
Y[(wd < 1e-6)] = WL + 0.030
mesh("WaterSurface", B(np.stack([X, Y, Z], -1).reshape(-1, 3)), grid_faces(nz, nx)[:, ::-1], water_top)
v = M("WaterBody")
v.done(None, v.n("VolumeAbsorption", {"Color": (0.05, 0.72, 0.86), "Density": 0.050}))
bx = 0.004
bpy.ops.mesh.primitive_cube_add(size=1)
bo = bpy.context.object
bo.name = "WaterBody"
bo.scale = (2 * HW - bx, 2 * HD - bx, WL - 0.05)
bo.location = B([0, WL / 2, 0])
bo.data.materials.append(v.m)
# silicone seams
s = M("Silicone")
s.done(
    s.mixs(0.42, s.n("BsdfTransparent", {"Color": (1, 1, 1)}), s.bsdf(color=(0.16, 0.21, 0.21), rough=0.4))
)
for sx in (-1, 1):
    for sz in (-1, 1):
        b_ = Batch()
        b_.tube(
            np.stack(
                [np.full(8, sx * (HW - 0.012)), np.linspace(0.0, H - 0.02, 8), np.full(8, sz * (HD - 0.012))],
                1,
            ),
            0.016,
            8,
        )
        b_.v = [B(q) for q in b_.v]
        b_.build("Seam", s.m)
for sx in (-1, 1):
    for zz in (HD, -HD):
        quad(
            "Joint",
            [
                (sx * HW, -G + 0.002, zz),
                (sx * X0, -G + 0.002, zz),
                (sx * X0, H - 0.002, zz),
                (sx * HW, H - 0.002, zz),
            ],
            s.m,
        )
for zz in (HD, -HD):
    quad("Joint", [(-HW, 0, zz), (-HW, -G + 0.002, zz), (HW, -G + 0.002, zz), (HW, 0, zz)], s.m)
# film on the back pane
f = M("BackFilm")
h = f.n("SeparateXYZ", {"Vector": f.pos()}, out=2)
f.done(
    f.bsdf(
        color=f.ramp(
            f.math("DIVIDE", h, 5.6),
            [(0, (0.004, 0.020, 0.050)), (0.45, (0.008, 0.050, 0.115)), (1.0, (0.020, 0.120, 0.230))],
        ),
        rough=0.55,
    )
)
quad(
    "BackFilm",
    [
        (-X0, -G, -Z0 - 0.004),
        (X0, -G, -Z0 - 0.004),
        (X0, WL + 0.05, -Z0 - 0.004),
        (-X0, WL + 0.05, -Z0 - 0.004),
    ],
    f.m,
)
# ---- lamp ---------------------------------------------------------------
alu = M("Aluminium")
alu.done(
    alu.bsdf(
        color=(0.055, 0.058, 0.064),
        metal=0.85,
        rough=alu.math("ADD", 0.30, alu.math("MULTIPLY", alu.noise(30.0), 0.12)),
    )
)
black = M("BlackPlastic")
black.done(
    black.bsdf(
        color=(0.012, 0.012, 0.014),
        rough=0.42,
        normal=black.bump(black.noise(140.0, 2.0), 0.12, 0.004),
        spec=0.5,
    )
)


def box(name, c, s, mat, bev=0.03, seg=4, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.object
    o.name = name
    o.scale = (s[0], s[2], s[1])
    o.location = B(c)
    bpy.ops.object.transform_apply(location=False, rotation=False)
    if bev:
        m_ = o.modifiers.new("b", "BEVEL")
        m_.width = bev
        m_.segments = seg
        bpy.ops.object.modifier_apply(modifier="b")
    o.data.polygons.foreach_set("use_smooth", np.ones(len(o.data.polygons), bool))
    o.rotation_euler = rot
    o.data.materials.append(mat)
    o.modifiers.new("w", "WEIGHTED_NORMAL")
    return o


LY = 7.15
LZ = -0.25
box("Lamp", (0, LY, LZ), (3.3, 0.17, 0.92), alu.m, 0.05, 5)
for i in range(15):
    box("Fin", (-1.35 + 0.193 * i, LY + 0.10, LZ), (0.045, 0.06, 0.72), alu.m, 0.01, 2)
glow = M("LED")
lp = glow.n("LightPath", out=None)
glow.done(
    glow.n(
        "Emission",
        {"Color": (0.62, 0.80, 1.0), "Strength": glow.math("MULTIPLY", lp.outputs["Is Camera Ray"], 14.0)},
    )
)
blue = M("LEDblue")
lp = blue.n("LightPath", out=None)
blue.done(
    blue.n(
        "Emission",
        {"Color": (0.10, 0.22, 1.0), "Strength": blue.math("MULTIPLY", lp.outputs["Is Camera Ray"], 14.0)},
    )
)
lens = M("Lens")
lens.done(lens.bsdf(color=(0.5, 0.5, 0.55), rough=0.12, metal=0.3))
for px in (-1.0, 0, 1.0):
    box("Puck", (px, LY - 0.087, LZ), (0.62, 0.02, 0.62), black.m, 0.008, 2)
    for a in range(4):
        for b__ in range(4):
            c = (px - 0.21 + 0.14 * a, LY - 0.100, LZ - 0.21 + 0.14 * b__)
            bpy.ops.mesh.primitive_circle_add(vertices=20, radius=0.042, fill_type="NGON")
            o = bpy.context.object
            o.location = B(c)
            o.data.materials.append((blue if (a + b__) % 3 == 1 else glow).m)
            o.name = "Diode"
rod = Batch()
for sx in (-1.15, 1.15):
    P = np.array(
        [
            [sx, LY - 0.02, LZ - 0.3],
            [sx, LY - 0.02, -1.2],
            [sx, LY - 0.04, -1.75],
            [sx, LY - 0.20, -2.05],
            [sx, LY - 0.5, -2.13],
            [sx, 5.2, -2.27],
        ]
    )
    t = np.linspace(0, 5, 60)
    from scipy.interpolate import CubicSpline, PchipInterpolator

    rod.tube(PchipInterpolator(np.arange(6), P)(t), 0.050, 14)
    box("Clamp", (sx, H - 0.05, -2.17), (0.34, 0.42, 0.34), black.m, 0.03, 3)
rod.v = [B(q) for q in rod.v]
rod.build("Arms", alu.m)


def cable(P, rad=0.028, mat=None):
    P = np.array(P, float)
    t = np.linspace(0, len(P) - 1, len(P) * 14)
    b_ = Batch()
    b_.tube(CubicSpline(np.arange(len(P)), P)(t), rad, 8)
    b_.v = [B(q) for q in b_.v]
    return b_.build("Cable", mat or black.m)


cable(
    [
        (1.0, LY + 0.02, -0.7),
        (1.02, LY - 0.05, -1.5),
        (1.05, LY - 0.6, -2.45),
        (1.3, 4.2, -2.62),
        (1.55, 1.6, -2.6),
        (1.9, 0.2, -2.9),
        (2.6, -0.06, -3.3),
        (3.9, -0.07, -3.5),
    ]
)
cable(
    [
        (-2.42, 4.2, -1.2),
        (-2.40, 4.7, -1.35),
        (-2.42, 5.35, -1.45),
        (-2.52, 5.72, -1.5),
        (-2.68, 5.3, -1.6),
        (-2.72, 3.0, -1.9),
        (-2.8, 0.6, -2.3),
        (-3.1, -0.05, -2.8),
        (-4.2, -0.07, -3.3),
    ]
)


# the light itself: one hard source that carries the ripples, and the soft rest of the bar
def light(kind, name, loc, power, color, size, **kw):
    d = bpy.data.lights.new(name, kind)
    d.energy = power
    d.color = color
    o = bpy.data.objects.new(name, d)
    o.location = B(loc)
    bpy.context.scene.collection.objects.link(o)
    if kind == "AREA":
        d.shape = "RECTANGLE"
        d.size, d.size_y = size
    else:
        d.shadow_soft_size = size
    for k, v in kw.items():
        setattr(d, k, v)
    o.visible_camera = False
    o.visible_glossy = kind == "AREA"
    o.visible_transmission = False
    return o


key = light(
    "SPOT",
    "Key",
    (0.15, LY - 0.12, LZ + 0.1),
    1.0,
    (1, 1, 1),
    0.055,
    spot_size=math.radians(100),
    spot_blend=0.6,
)
d = key.data
d.use_nodes = True
nt = d.node_tree
nt.nodes.clear()
N = nt.nodes.new
o_ = N("ShaderNodeOutputLight")
e = N("ShaderNodeEmission")
im = N("ShaderNodeTexImage")
im.image = bpy.data.images.load(ROOT + "tex/caustics.exr")
im.image.colorspace_settings.name = (
    "Linear Rec.709"
    if "Linear Rec.709"
    in [i.name for i in bpy.types.ColorManagedInputColorspaceSettings.bl_rna.properties["name"].enum_items]
    else "Non-Color"
)
g = N("ShaderNodeNewGeometry")
sp = N("ShaderNodeSeparateXYZ")
nt.links.new(g.outputs["Incoming"], sp.inputs[0])
cb = N("ShaderNodeCombineXYZ")
for i in (0, 1):
    q = N("ShaderNodeMath")
    q.operation = "DIVIDE"
    nt.links.new(sp.outputs[i], q.inputs[0])
    nt.links.new(sp.outputs[2], q.inputs[1])
    w = N("ShaderNodeMath")
    w.operation = "MULTIPLY"
    nt.links.new(q.outputs[0], w.inputs[0])
    w.inputs[1].default_value = 6.7 / L * 1.45
    nt.links.new(w.outputs[0], cb.inputs[i])
nt.links.new(cb.outputs[0], im.inputs[0])
tn = N("ShaderNodeMix")
tn.data_type = "RGBA"
tn.blend_type = "MULTIPLY"
tn.inputs[0].default_value = 1
nt.links.new(im.outputs[0], tn.inputs[6])
tn.inputs[7].default_value = (0.80, 0.92, 1.0, 1)
nt.links.new(tn.outputs[2], e.inputs[0])
e.inputs[1].default_value = 1.0
nt.links.new(e.outputs[0], o_.inputs[0])
d.energy = 8200
light("AREA", "Bar", (0, LY - 0.13, LZ), 95, (0.62, 0.80, 1.0), (2.8, 0.6), spread=math.radians(150))
light(
    "SPOT",
    "KeyPlain",
    (0.15, LY - 0.12, LZ + 0.1),
    5200,
    (0.80, 0.92, 1.0),
    0.055,
    spot_size=math.radians(125),
    spot_blend=0.9,
)
light("AREA", "BarBlue", (0, LY - 0.131, LZ), 75, (0.10, 0.24, 1.0), (2.8, 0.6), spread=math.radians(150))
# ---- the room -------------------------------------------------------------
TT = -0.10
w = M("Oak")
uv = w.n("TexCoord", out=3)
mp = w.n("Mapping", {"Vector": uv, "Scale": (0.115, 0.115, 0.115), "Rotation": (0, 0, 0)})


def img(m, fn, vec, space="sRGB"):
    x = m.t.nodes.new("ShaderNodeTexImage")
    x.image = bpy.data.images.load(ROOT + "tex/" + fn, check_existing=True)
    x.image.colorspace_settings.name = space
    m.t.links.new(vec, x.inputs[0])
    return x.outputs[0]


c = img(w, "hardwood2_diffuse.jpg", mp)
c = w.n("HueSaturation", {"Color": c, "Saturation": 0.80, "Value": 0.72})
c = w.mix(w.math("MULTIPLY", w.step(w.noise(0.35, 3.0), 0.35, 0.7), 0.35), c, (0.20, 0.11, 0.055))
ro = img(w, "hardwood2_roughness.jpg", mp, "Non-Color")
rr = w.math("ADD", 0.30, w.math("MULTIPLY", ro, 0.30))
rr = w.math("ADD", rr, w.math("MULTIPLY", w.noise(1.3, 5.0), 0.12))
bp = img(w, "hardwood2_bump.jpg", mp, "Non-Color")
w.done(w.bsdf(color=c, rough=rr, normal=w.bump(bp, 0.35, 0.012), coat=0.12, coat_r=0.25))
box("Table", (0.4, TT - 0.16, 0.1), (13.5, 0.32, 7.6), w.m, 0.05, 4)
wl = M("Wall")
wl.done(
    wl.bsdf(
        color=wl.mix(wl.noise(0.25, 3.0), (0.50, 0.46, 0.41), (0.58, 0.54, 0.48)),
        rough=0.85,
        normal=wl.bump(wl.noise(22.0, 6.0, 0.6), 0.25, 0.02),
    )
)
quad("Wall", [(-40, -8, -6.6), (40, -8, -6.6), (40, 24, -6.6), (-40, 24, -6.6)], wl.m)
box("Skirt", (0, -6.8, -6.5), (80, 1.2, 0.2), wl.m, 0.03, 2)
# a picture on the wall and a plant, both out of focus
fr = M("Frame")
fr.done(fr.bsdf(color=(0.045, 0.028, 0.018), rough=0.4))
box("Frame", (-3.7, 6.0, -6.5), (3.4, 4.4, 0.16), fr.m, 0.02, 2)
pa = M("Print")
pa.done(
    pa.bsdf(
        color=pa.ramp(
            pa.noise(0.55, 4.0, 0.5, dist=0.8),
            [
                (0.3, (0.62, 0.58, 0.50)),
                (0.5, (0.25, 0.36, 0.36)),
                (0.62, (0.75, 0.70, 0.62)),
                (0.8, (0.55, 0.30, 0.18)),
            ],
        ),
        rough=0.5,
    )
)
box("Print", (-3.7, 6.0, -6.41), (2.9, 3.9, 0.03), pa.m, 0)
lf = M("Leaf")
md = lf.attr("mid")
lc = lf.mix(lf.attr("id"), (0.010, 0.040, 0.011), (0.028, 0.085, 0.018))
lc = lf.mix(lf.math("MULTIPLY", lf.step(md, 0.10, 0.0), 0.6), lc, (0.12, 0.19, 0.06))
lc = lf.mix(lf.math("MULTIPLY", lf.noise(5.0, 4.0), 0.4), lc, (0.020, 0.045, 0.010))
vein = lf.math(
    "SINE", lf.math("ADD", lf.math("MULTIPLY", lf.attr("u"), 70.0), lf.math("MULTIPLY", md, -16.0))
)
lf.done(
    lf.translucent(
        lf.bsdf(color=lc, rough=0.27, normal=lf.bump(vein, 0.25, 0.006), coat=0.2, coat_r=0.2),
        (0.10, 0.24, 0.03),
        0.22,
    )
)
wd = M("Stalk")
wd.done(wd.bsdf(color=(0.07, 0.045, 0.022), rough=0.8))
pt = M("Pot")
pt.done(
    pt.bsdf(
        color=pt.mix(pt.noise(6.0, 5.0), (0.36, 0.20, 0.13), (0.46, 0.28, 0.19)),
        rough=0.75,
        normal=pt.bump(pt.noise(18.0, 5.0), 0.3, 0.02),
    )
)
px, pz = 5.5, -2.7
b_ = Batch()
prof = np.array(
    [
        [0.0, 0.50],
        [0.02, 0.54],
        [0.9, 0.70],
        [1.0, 0.72],
        [1.0, 0.79],
        [1.24, 0.80],
        [1.24, 0.73],
        [1.1, 0.71],
    ]
)
hh = np.interp(np.linspace(0, 7, 40), range(8), prof[:, 0])
rr_ = np.interp(np.linspace(0, 7, 40), range(8), prof[:, 1])
ang = np.linspace(0, 2 * np.pi, 72, endpoint=False)
b_.sheet(
    np.stack(
        [
            px + np.outer(rr_, np.cos(ang)),
            np.repeat(TT + hh[:, None], 72, 1),
            pz + np.outer(rr_, np.sin(ang)),
        ],
        -1,
    ),
    True,
    flip=True,
    keep=[*range(0, 40, 3), 39],
    every=3,
)
b_.v = [B(q) for q in b_.v]
b_.build("Pot", pt.m)
so = M("Soil")
so.done(so.bsdf(color=(0.022, 0.014, 0.009), rough=0.95, normal=so.bump(so.noise(14.0, 5.0), 0.8, 0.05)))
bpy.ops.mesh.primitive_circle_add(vertices=60, radius=0.72, fill_type="NGON")
q = bpy.context.object
q.location = B((px, TT + 1.13, pz))
q.data.materials.append(so.m)
q.name = "Soil"
r = np.random.default_rng(23)
lv = Batch()
st_ = Batch()


def leaf(p, d, ln, idn):
    d = d / np.linalg.norm(d)
    sd = np.cross(d, [0, 1, 0])
    sd /= np.linalg.norm(sd)
    up_ = np.cross(sd, d)
    U, V = np.meshgrid(np.linspace(0, 1, 18), np.linspace(-1, 1, 11), indexing="ij")
    w = ln * 0.30 * (np.sin(np.pi * U**0.82) ** 0.75) * (1 - 0.25 * U**3)
    dro = r.uniform(0.15, 0.45)
    fo = r.uniform(0.10, 0.30)
    tw = r.normal(0, 0.25)
    q = (
        p
        + (U * ln)[..., None] * d
        - (dro * ln * U**2)[..., None] * np.array([0, 1, 0])
        + (V * w)[..., None] * (sd * np.cos(tw) + up_ * np.sin(tw))
        + ((np.abs(V) ** 1.5 * w * fo) + 0.012 * np.sin(U * 14 + idn * 9) * np.abs(V))[..., None] * up_
    )
    lv.sheet(q, keep=[0, 3, 6, 9, 12, 15, 17], every=5, mid=np.abs(V).ravel(), u=U.ravel(), id=idn)


for i in range(7):
    a = i * 2.4 + r.uniform(-0.3, 0.3)
    s0 = np.array([px + 0.25 * np.cos(a), TT + 1.1, pz + 0.25 * np.sin(a)])
    tall = r.uniform(2.6, 4.9)
    tip = s0 + [np.cos(a) * tall * 0.30, tall, np.sin(a) * tall * 0.24]
    t = np.linspace(0, 1, 24)[:, None]
    mid_ = (s0 + tip) / 2 + [np.cos(a) * 0.25, tall * 0.12, 0]
    stem = (1 - t) ** 2 * s0 + 2 * t * (1 - t) * mid_ + t * t * tip
    st_.tube(stem, np.linspace(0.055, 0.022, 24), 8)
    for j, k in enumerate(range(5, 24, 2)):
        b2 = a + j * 2.399 + r.uniform(-0.3, 0.3)
        d = np.array([np.cos(b2), r.uniform(0.15, 0.65) + 0.5 * (k > 20), np.sin(b2)])
        d /= np.linalg.norm(d)
        pe = stem[k] + d * r.uniform(0.10, 0.20)
        st_.tube(np.stack([stem[k], pe]), 0.016, 6)
        leaf(
            pe,
            d,
            r.uniform(0.70, 1.10) * (1 - 0.25 * (k / 24)),
            min(1, max(0, (k / 24) ** 3 + r.normal(0, 0.15))),
        )
lv.v = [B(q) for q in lv.v]
lv.build("Leaves", lf.m)
st_.v = [B(q) for q in st_.v]
st_.build("Stems", wd.m)
# a lit floor lamp at the far side, soft in the distance
sh = M("Shade")
sh.done(sh.n("Emission", {"Color": (1.0, 0.56, 0.24), "Strength": 2.6}))
b_ = Batch()
b_.tube(
    np.stack([np.full(10, -8.3), np.linspace(5.0, 6.9, 10), np.full(10, -5.4)], 1),
    np.linspace(1.15, 0.75, 10),
    48,
)
b_.v = [B(q) for q in b_.v]
b_.build("Shade", sh.m)
b_ = Batch()
b_.tube(np.stack([np.full(5, -8.3), np.linspace(-8, 5.6, 5), np.full(5, -5.4)], 1), 0.05, 14)
b_.v = [B(q) for q in b_.v]
b_.build("Pole", black.m)


def warm(loc, e, size):
    d = bpy.data.lights.new("Warm", "POINT")
    d.energy = e
    d.color = (1.0, 0.60, 0.30)
    d.shadow_soft_size = size
    o = bpy.data.objects.new("Warm", d)
    o.location = B(loc)
    bpy.context.scene.collection.objects.link(o)
    o.visible_camera = False


warm((-8.3, 7.6, -5.3), 900, 0.5)
warm((-8.3, 4.4, -5.2), 700, 0.5)
save("room")
