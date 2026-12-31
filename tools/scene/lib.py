"""Shared helpers of the scene scripts: noise, meshes, materials.

Each script fills an empty Blender scene and saves it as a part (work/parts).
Tank coordinates (x right, y up, z to the viewer) become Blender's
(x, -z, y).
"""

import bpy, numpy as np, math, json, os, sys
from mathutils import Vector, Matrix
from scipy.spatial import cKDTree

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "work", "")  # everything made on the way; not in git
ASSETS = os.path.join(HERE, "..", "..", "assets", "")
for folder in ("parts", "tex", "anim"):
    os.makedirs(ROOT + folder, exist_ok=True)
os.chdir(ROOT)
LAY = json.load(open(ROOT + "layout.json"))
rng = np.random.default_rng(7)


def B(p):
    p = np.asarray(p, float)
    return np.stack([p[..., 0], -p[..., 2], p[..., 1]], -1)


# ---- noise -------------------------------------------------------------
_perm = np.random.default_rng(3).permutation(256)
_perm = np.concatenate([_perm, _perm, _perm])
_g = np.random.default_rng(4).normal(size=(256, 3))
_g /= np.linalg.norm(_g, axis=1, keepdims=True)


def perlin(p):
    p = np.asarray(p, np.float64)
    i = np.floor(p).astype(int)
    f = p - i
    i &= 255
    u = f * f * f * (f * (f * 6 - 15) + 10)
    out = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1):
                h = _perm[_perm[_perm[i[:, 0] + a] + i[:, 1] + b] + i[:, 2] + c]
                d = (_g[h] * (f - np.array([a, b, c]))).sum(1)
                w = (
                    (u[:, 0] if a else 1 - u[:, 0])
                    * (u[:, 1] if b else 1 - u[:, 1])
                    * (u[:, 2] if c else 1 - u[:, 2])
                )
                out = out + w * d
    return out * 1.5


def fbm(p, octaves=4, gain=0.5, lac=2.03):
    p = np.asarray(p, float)
    s = 0
    a = 1
    for o in range(octaves):
        s = s + a * perlin(p + o * 17.3)
        p = p * lac
        a *= gain
    return s


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


# ---- meshes ------------------------------------------------------------
def mesh(name, verts, faces, mat=None, smooth_shade=True, attrs=None, uv=None, coll=None):
    """verts Nx3 in Blender space; faces MxK array (K=3|4) or list of arrays."""
    me = bpy.data.meshes.new(name)
    groups = [np.asarray(f) for f in (faces if isinstance(faces, (list, tuple)) else [faces]) if len(f)]
    loops = np.concatenate([g.ravel() for g in groups]).astype(np.int32)
    sizes = np.concatenate([np.full(len(g), g.shape[1]) for g in groups])
    starts = np.concatenate([[0], np.cumsum(sizes)[:-1]]).astype(np.int32)
    me.vertices.add(len(verts))
    me.vertices.foreach_set("co", np.asarray(verts, np.float32).ravel())
    me.loops.add(len(loops))
    me.loops.foreach_set("vertex_index", loops)
    me.polygons.add(len(sizes))
    me.polygons.foreach_set("loop_start", starts)
    me.update(calc_edges=True)
    me.validate(clean_customdata=False)
    if smooth_shade:
        me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), bool))
    for k, v in (attrs or {}).items():
        v = np.asarray(v, np.float32)
        if v.ndim == 1:
            a = me.attributes.new(k, "FLOAT", "POINT")
            a.data.foreach_set("value", v)
        else:
            a = me.attributes.new(k, "FLOAT_COLOR", "POINT")
            if v.shape[1] == 3:
                v = np.concatenate([v, np.ones((len(v), 1), np.float32)], 1)
            a.data.foreach_set("color", v.ravel())
    if uv is not None:
        l = me.uv_layers.new(name="UV")
        vi = np.empty(len(me.loops), np.int32)
        me.loops.foreach_get("vertex_index", vi)
        l.data.foreach_set("uv", np.asarray(uv, np.float32)[vi].ravel())
    o = bpy.data.objects.new(name, me)
    if mat:
        me.materials.append(mat)
    (coll or bpy.context.scene.collection).objects.link(o)
    return o


def grid_faces(rows, cols, wrap=False, offset=0):
    r = np.arange(rows - 1)[:, None]
    c = np.arange(cols if wrap else cols - 1)[None]
    a = r * cols + c
    b = r * cols + (c + 1) % cols
    return np.stack([a, b, b + cols, a + cols], -1).reshape(-1, 4) + offset


def frames(path):
    """Parallel-transported frames along a polyline."""
    t = np.gradient(path, axis=0)
    t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9
    n = np.zeros_like(t)
    a = np.array([1.0, 0, 0]) if abs(t[0, 0]) < 0.8 else np.array([0, 1.0, 0])
    n[0] = np.cross(t[0], a)
    n[0] /= np.linalg.norm(n[0])
    for i in range(1, len(t)):
        v = n[i - 1] - t[i] * np.dot(n[i - 1], t[i])
        n[i] = v / (np.linalg.norm(v) + 1e-9)
    return t, n, np.cross(t, n)


COARSE = "--coarse" in sys.argv  # shapes that a web page can carry, from the same growth


def coarser(rows, sides):
    """Which rings of a tube, and how many sides, will do for the page."""
    if rows > 40:  # cables and the arms of the lamp
        return sorted({*range(0, rows, rows // 20), rows - 1}), 6
    if sides >= 14:  # the anemone: its bulbs need the rings
        return [r for r in range(rows) if r % 6 == 0 or (r > rows * 0.62 and r % 2 == 1) or r == rows - 1], 7
    if rows > 7:
        return sorted({*range(0, rows, max(2, rows // 6)), rows - 1}), 5
    if rows == 4:  # the cups of a staghorn coral
        return [0, 2], 4
    return ([0, rows // 2, rows - 1] if rows == 7 else [0, rows - 1]), (3 if sides == 5 and rows == 5 else 2)


class Batch:
    """Collects many tubes and sheets into one mesh."""

    def __init__(s):
        s.v = []
        s.f = []
        s.n = 0
        s.a = {}

    def add(s, v, f, **attrs):
        s.v.append(v)
        s.f.append(np.asarray(f) + s.n)
        for k in set(attrs) | set(s.a):
            if k not in s.a:
                s.a[k] = [np.zeros(s.n)] if s.n else []
            x = np.asarray(attrs.get(k, 0.0), float)
            s.a[k].append(x if x.ndim else np.full(len(v), float(x)))
        s.n += len(v)

    def tube(s, path, radius, sides=10, cap=True, lump=None, **attrs):
        path = np.asarray(path, float)
        t, n, b = frames(path)
        k = len(path)
        if COARSE and lump is None:
            keep, sides = coarser(k, sides)
            radius = np.broadcast_to(radius, (k,))[keep]
            attrs = {a: (v[keep] if np.ndim(v) == 1 and len(v) == k else v) for a, v in attrs.items()}
            along = np.linspace(0, 1, k)[keep]
            path, n, b, k = path[keep], n[keep], b[keep], len(keep)
        else:
            along = np.linspace(0, 1, k)
        ang = np.linspace(0, 2 * np.pi, sides, endpoint=False)
        r = np.broadcast_to(radius, (k,))[:, None] * np.ones((1, sides))
        if lump is not None:
            r = r * (1 + lump)
        v = path[:, None] + r[..., None] * (
            np.cos(ang)[None, :, None] * n[:, None] + np.sin(ang)[None, :, None] * b[:, None]
        )
        v = v.reshape(-1, 3)
        f = grid_faces(k, sides, True)
        at = dict(attrs)
        at["t"] = np.repeat(along, sides)
        at = {
            kk: (np.repeat(vv, sides) if np.ndim(vv) == 1 and len(vv) == k and kk != "t" else vv)
            for kk, vv in at.items()
        }
        s.add(v, f, **at)

    def sheet(s, grid, wrap=False, flip=False, keep=None, every=1, **attrs):
        """A grid of points, rows by columns. For the page only the rows `keep` and `every` column."""
        rows, columns = grid.shape[:2]
        if COARSE:
            keep = list(range(rows)) if keep is None else keep
            pick = lambda v: v.reshape(rows, columns, *v.shape[1:])[keep][:, ::every].reshape(-1, *v.shape[1:])
            attrs = {k: (pick(np.asarray(v)) if np.ndim(v) else v) for k, v in attrs.items()}
            grid = grid[keep][:, ::every]
        f = grid_faces(*grid.shape[:2], wrap)
        s.add(grid.reshape(-1, 3), f[:, ::-1] if flip else f, **attrs)

    def build(s, name, mat, **kw):
        quads = [f for f in s.f if f.shape[1] == 4]
        tris = [f for f in s.f if f.shape[1] == 3]
        fs = [np.concatenate(x) for x in (quads, tris) if x]
        return mesh(
            name, np.concatenate(s.v), fs, mat, attrs={k: np.concatenate(v) for k, v in s.a.items()}, **kw
        )


# ---- materials ---------------------------------------------------------
class M:
    """A material and short words for its nodes."""

    def __init__(s, name):
        s.m = bpy.data.materials.new(name)
        try:
            s.m.use_nodes = True
        except Exception:
            pass
        s.t = s.m.node_tree
        s.t.nodes.clear()
        s.out = s.t.nodes.new("ShaderNodeOutputMaterial")

    def n(s, kind, inputs=None, out=0, **props):
        x = s.t.nodes.new("ShaderNode" + kind)
        for k, v in props.items():
            setattr(x, k, v)
        for k, v in (inputs or {}).items():
            s.put(x, k, v)
        x_out = x.outputs[out] if out is not None else x
        return x_out

    def put(s, node, k, v):
        i = node.inputs[k]
        if isinstance(v, bpy.types.NodeSocket):
            s.t.links.new(v, i)
        else:
            if i.type == "RGBA" and len(v) == 3:
                v = (*v, 1)
            i.default_value = v

    def attr(s, name, out="Fac"):
        return s.n("Attribute", attribute_name=name, out=out)

    def math(s, op, a, b=0.0, c=None, clamp=False):
        x = s.t.nodes.new("ShaderNodeMath")
        x.operation = op
        x.use_clamp = clamp
        for i, v in enumerate((a, b) if c is None else (a, b, c)):
            s.put(x, i, v)
        return x.outputs[0]

    def mix(s, f, a, b, mode="MIX"):
        x = s.t.nodes.new("ShaderNodeMix")
        x.data_type = "RGBA"
        x.blend_type = mode
        x.clamp_factor = True
        s.put(x, 0, f)
        s.put(x, 6, a)
        s.put(x, 7, b)
        return x.outputs[2]

    def step(s, x, a, b, lo=0.0, hi=1.0):
        return s.n(
            "MapRange",
            {"Value": x, "From Min": a, "From Max": b, "To Min": lo, "To Max": hi},
            interpolation_type="SMOOTHSTEP",
        )

    def ramp(s, f, stops, interp="LINEAR"):
        x = s.t.nodes.new("ShaderNodeValToRGB")
        s.put(x, 0, f)
        r = x.color_ramp
        r.interpolation = interp
        while len(r.elements) < len(stops):
            r.elements.new(0.5)
        for e, (p, c) in zip(r.elements, stops):
            e.position = p
            e.color = (*c, 1) if len(c) == 3 else c
        return x.outputs[0]

    def pos(s):
        return s.n("NewGeometry", out="Position")

    def noise(s, scale, detail=4.0, rough=0.55, vec=None, dist=0.0, out=0):
        i = {"Scale": scale, "Detail": detail, "Roughness": rough, "Distortion": dist}
        i["Vector"] = vec or s.pos()
        return s.n("TexNoise", i, out=out)

    def voronoi(s, scale, vec=None, feature="F1", out="Distance", rand=1.0):
        i = {"Scale": scale, "Vector": vec or s.pos(), "Randomness": rand}
        return s.n("TexVoronoi", i, out=out, feature=feature)

    def bump(s, h, strength=0.5, dist=0.01, normal=None):
        i = {"Height": h, "Strength": strength, "Distance": dist}
        if normal:
            i["Normal"] = normal
        return s.n("Bump", i)

    def bsdf(s, **k):
        names = {
            "color": "Base Color",
            "rough": "Roughness",
            "normal": "Normal",
            "sss": "Subsurface Weight",
            "sss_r": "Subsurface Radius",
            "sss_scale": "Subsurface Scale",
            "spec": "Specular IOR Level",
            "coat": "Coat Weight",
            "coat_r": "Coat Roughness",
            "metal": "Metallic",
            "emit": "Emission Color",
            "emit_s": "Emission Strength",
            "alpha": "Alpha",
            "trans": "Transmission Weight",
            "ior": "IOR",
            "sheen": "Sheen Weight",
            "coat_ior": "Coat IOR",
        }
        return s.n("BsdfPrincipled", {names[a]: v for a, v in k.items()})

    def translucent(s, shader, color, amount, normal=None):
        i = {"Color": color}
        if normal:
            i["Normal"] = normal
        t = s.n("BsdfTranslucent", i)
        x = s.t.nodes.new("ShaderNodeMixShader")
        s.put(x, 0, amount)
        s.t.links.new(shader, x.inputs[1])
        s.t.links.new(t, x.inputs[2])
        return x.outputs[0]

    def mixs(s, f, a, b):
        x = s.t.nodes.new("ShaderNodeMixShader")
        s.put(x, 0, f)
        s.t.links.new(a, x.inputs[1])
        s.t.links.new(b, x.inputs[2])
        return x.outputs[0]

    def done(s, shader, volume=None):
        if shader:
            s.t.links.new(shader, s.out.inputs[0])
        if volume:
            s.t.links.new(volume, s.out.inputs[1])
        return s.m


def fresh():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def save(name):
    """Everything in the scene, as one collection in parts/name.blend."""
    sc = bpy.context.scene
    name = "coarse-" + name if COARSE else name
    c = bpy.data.collections.new(name)
    for o in list(sc.collection.objects):
        c.objects.link(o)
        sc.collection.objects.unlink(o)
    bpy.data.libraries.write(ROOT + f"parts/{name}.blend", {c}, fake_user=True, compress=False)
    print("saved", name, sum(len(o.data.polygons) for o in c.objects if o.type == "MESH"))


# ---- rock and sand as fields ------------------------------------------
_G = LAY["grid"]
_R = np.fromfile(ROOT + "rockgrid.f32", np.float32).reshape(_G["nz"], _G["ny"], _G["nx"])


def rock_sdf(p):
    p = np.atleast_2d(np.asarray(p, float))
    from scipy.ndimage import map_coordinates

    o = _G["origin"]
    c = _G["cell"]
    return map_coordinates(
        _R, [(p[:, 2] - o["z"]) / c, (p[:, 1] - o["y"]) / c, (p[:, 0] - o["x"]) / c], order=1, mode="nearest"
    )


_S = np.fromfile(ROOT + "sand.f32", np.float32).reshape(337, 401)


def sand_y(x, z):
    from scipy.ndimage import map_coordinates

    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float))
    return map_coordinates(
        _S, [((z + 2.1) / 4.2 * 336).ravel(), ((x + 2.5) / 5 * 400).ravel()], order=1, mode="nearest"
    ).reshape(x.shape)
