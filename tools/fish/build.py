"""Models the clownfish in Blender and writes what the page needs of it.

    python3 tools/fish/build.py [--blend clownfish.blend]

Needs Blender's Python module (pip install bpy) and Pillow. It makes

    assets/clown.bin           the mesh, light enough for a phone
    assets/clown-color.webp    its skin: colours, and how solid the fins are
    assets/clown-normal.webp   every scale, fin ray and pore, as directions

The form is in shape.py, the colours are in skin.py. Blender builds the fine
model (some 3 million points), works out where little light gets in, and with
--blend saves the fish, ready to open, look at and render.
"""
import math
import os
import struct
import sys

import bpy
import numpy as np
from mathutils import Vector
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import shape as S  # noqa: E402
import skin as K  # noqa: E402

ASSETS = os.path.join(HERE, "..", "..", "assets")
SIZE = 2048
BODY_ROWS = 1344  # of the picture; the fins share what is left
PAD = 6
RINGS, SIDES = 112, 96
PELVIC_SPLAY, PECTORAL_REST = 0.42, 0.32
CODES = {"body": 0, "dorsal": 1, "anal": 3, "tail": 4, "pelvic": 5, "pectoral": 6}  # as in geometry.js

# Where each fin lies in the picture: left, top, width, height; its root is at the top.
STRIP = (SIZE - BODY_ROWS) // 2
PLACES = {
    "dorsal": (0, BODY_ROWS, 1040, STRIP),
    "pectoral": (1040, BODY_ROWS, 640, STRIP),
    "pelvic": (1680, BODY_ROWS, 368, STRIP),
    "tail": (0, BODY_ROWS + STRIP, 1240, STRIP),
    "anal": (1240, BODY_ROWS + STRIP, 808, STRIP),
}
#            columns, rows of the light mesh
FIN_GRID = {"dorsal": (75, 9), "anal": (39, 9), "tail": (49, 10), "pelvic": (16, 9), "pectoral": (39, 10)}


# ----- grids -----

def bilinear(grid, i, j):
    """Values between the points of a grid, at fractional rows `i` and columns `j`."""
    i0 = np.clip(np.floor(i).astype(int), 0, grid.shape[0] - 2)
    j0 = np.clip(np.floor(j).astype(int), 0, grid.shape[1] - 2)
    u, v = (i - i0)[..., None], (j - j0)[..., None]
    return ((grid[i0, j0] * (1 - v) + grid[i0, j0 + 1] * v) * (1 - u)
            + (grid[i0 + 1, j0] * (1 - v) + grid[i0 + 1, j0 + 1] * v) * u)


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)


def grid_normals(points):
    return unit(np.cross(np.gradient(points, axis=0), np.gradient(points, axis=1)))


def face_normals(points):
    """Normals of a closed tube, each the sum of its faces: steady even where rings shrink to a point."""
    a, b, c, d = points[:-1, :-1], points[1:, :-1], points[1:, 1:], points[:-1, 1:]
    faces = np.cross(c - a, d - b)
    total = np.zeros_like(points)
    for rows, columns in ((slice(0, -1), slice(0, -1)), (slice(1, None), slice(0, -1)),
                          (slice(1, None), slice(1, None)), (slice(0, -1), slice(1, None))):
        total[rows, columns] += faces
    total[:, 0] = total[:, -1] = total[:, 0] + total[:, -1]
    total[0] = total[0].sum(0)
    return unit(total)


def tangent_map(fine, light, light_normal, sign):
    """The normals of `fine` as seen from the light mesh, in the frame that three.js
    works out for itself from the slopes of the texture coordinates.

    All on the grid of the picture: axis 0 runs along +u or +v as `sign` says."""
    n = grid_normals(fine) * sign["out"]
    N = light_normal
    du, dv = (np.gradient(light, axis=axis) * way for axis, way in (sign["u"], sign["v"]))
    det = (N * np.cross(du, dv)).sum(-1, keepdims=True)
    det = np.where(np.abs(det) < 1e-14, 1e-14, det)
    gu, gv = np.cross(dv, N) / det, np.cross(N, du) / det
    size = np.maximum(np.linalg.norm(gu, axis=-1, keepdims=True), np.linalg.norm(gv, axis=-1, keepdims=True))
    T, B = gu / np.maximum(size, 1e-9), gv / np.maximum(size, 1e-9)
    z = (n * N).sum(-1)
    t = n - N * z[..., None]
    tt, bb, tb = (T * T).sum(-1), (B * B).sum(-1), (T * B).sum(-1)
    nt, nb = (t * T).sum(-1), (t * B).sum(-1)
    d = np.maximum(tt * bb - tb * tb, 1e-6)
    x, y = (nt * bb - nb * tb) / d, (nb * tt - nt * tb) / d
    return unit(np.stack([x, y, np.maximum(z, 0.15)], -1))


def pad(picture, place):
    """Repeats the rim of a patch outwards, so that no neighbour bleeds in."""
    left, top, width, height = place
    patch = picture[top:top + height, left:left + width]
    inner = patch[PAD:-PAD, PAD:-PAD]
    patch[:] = np.pad(inner, ((PAD, PAD), (PAD, PAD), (0, 0)), "edge")


# ----- the light mesh -----

class Mesh:
    def __init__(self):
        self.position, self.normal, self.uv, self.base, self.fin, self.index = [], [], [], [], [], []
        self.count = 0

    def add(self, points, normals, uv, base, fin, closed=None):
        rows, columns = points.shape[:2]
        first = self.count
        for store, values, width in ((self.position, points, 3), (self.normal, normals, 3), (self.uv, uv, 2),
                                     (self.base, base, 3), (self.fin, fin, 4)):
            store.append(np.broadcast_to(values, (rows, columns, width)).reshape(-1, width).astype(float))
        self.count += rows * columns
        i = first + np.arange(rows * columns).reshape(rows, columns)
        a, b, c, d = i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]
        triangles = np.concatenate([np.stack([a, b, c], -1).reshape(-1, 3), np.stack([a, c, d], -1).reshape(-1, 3)])
        # Outward is where the normals point.
        P, N = points.reshape(-1, 3), np.broadcast_to(normals, points.shape).reshape(-1, 3)
        t = triangles - first
        face = np.cross(P[t[:, 1]] - P[t[:, 0]], P[t[:, 2]] - P[t[:, 0]])
        if (face * N[t].sum(1)).sum() < 0:
            triangles = triangles[:, ::-1]
        area = np.linalg.norm(face, axis=1)
        self.index.append(triangles[area > 1e-12])

    def finish(self):
        for name in ("position", "normal", "uv", "base", "fin", "index"):
            setattr(self, name, np.concatenate(getattr(self, name)))


def light_body():
    """Ring by ring, close together on the face. Small dents are averaged into the
    rings on either side, all but the slit of the mouth."""
    spread = np.linspace(0, 1, RINGS)
    q = 0.52 * spread + 0.48 * spread ** 2.4
    turn = np.linspace(0, 1, SIDES + 1)
    over = 5
    fine_q = np.interp(np.linspace(0, RINGS - 1, (RINGS - 1) * over + 1), np.arange(RINGS), q)
    fine_t = np.linspace(0, 1, SIDES * over + 1)
    dense, _, _ = S.body(fine_q, fine_t, fine=False)
    exact = dense[::over, ::over]
    r = over // 2
    wide = np.concatenate([dense[:, -1 - r:-1], dense, dense[:, 1:1 + r]], 1)
    wide = np.pad(wide, ((r, r), (0, 0), (0, 0)), "edge")
    soft = sum(wide[r + i:wide.shape[0] - r + i, r + j:wide.shape[1] - r + j]
               for i in range(-r, r + 1) for j in range(-r, r + 1)) / over ** 2
    soft = soft[::over, ::over]
    keep = 1 - S.smooth(0.07, 0.12, S.station(q))[:, None, None]
    keep = np.maximum(keep, np.isin(np.arange(RINGS), (0, RINGS - 1))[:, None, None])
    points = exact * keep + soft * (1 - keep)
    points[:, -1] = points[:, 0]
    points[0] = points[0].mean(0)
    normals = face_normals(points)
    centre = points.mean(1, keepdims=True)
    if ((points - centre) * normals)[10:].sum() < 0:
        normals = -normals
    return q, turn, points, normals


def body_weights(points, q):
    """How much each point moves with the gill covers and with the lower jaw."""
    s, y = 0.5 - points[..., 2], points[..., 1]
    d, along, side = S.to_polyline(s, y, S.GILL)
    lid = (side <= 0) * S.smooth(0.075, 0.0, d) * S.smooth(0.05, 0.35, along) * (1 - S.smooth(0.85, 1, along))
    below = S.smooth(0.0, -0.004, y - S.mouth_height(np.minimum(s, S.MOUTH_CORNER)))
    jaw = below * (1 - S.smooth(0.03, 0.125, s))
    return lid, jaw


# ----- the fins, standing where they grow -----

def stand(name, side, sheet, fin, a, r, fine):
    """One face of one fin in space: its points, and the root of each ray."""
    s, y, s0, y0 = fin.place(a, r)
    half = fin.thickness(a, r, fine) * sheet
    z, z0 = 0.5 - s, 0.5 - s0
    if name == "pelvic":
        x0 = np.full_like(z, side * 0.019)
        down = y0 - y
        out = down * math.sin(PELVIC_SPLAY)
        x = x0 + side * out + half
        return np.stack([x, y0 - down * math.cos(PELVIC_SPLAY), z], -1), np.stack([x0, y0, z0], -1)
    if name == "pectoral":
        level = np.clip((y0 - S.middle(s0)) / S.half_depth(s0), -1, 1)
        x0 = side * (S.half_width(s0) * np.sqrt(1 - level ** 2) * 1.0 + 0.001)
        back = s - s0
        cup = 0.024 * np.sin(np.pi * a) * r * r - 0.010 * r
        x = x0 + side * (back * math.sin(PECTORAL_REST) + cup) + half * math.cos(PECTORAL_REST)
        z = z0 - back * math.cos(PECTORAL_REST) + half * side * math.sin(PECTORAL_REST)
        return np.stack([x, y, z], -1), np.stack([x0, y0, z0], -1)
    return np.stack([half, y, z], -1), np.stack([np.zeros_like(z), y0, z0], -1)


def fin_uv(name, a, r):
    left, top, width, height = PLACES[name]
    u = (left + PAD + a * (width - 2 * PAD)) / SIZE
    v = 1 - (top + PAD + r * (height - 2 * PAD)) / SIZE
    return u, v


# ----- Blender -----

def blender_grid(name, points, color=None, alpha=None, uv=None):
    rows, columns = points.shape[:2]
    mesh = bpy.data.meshes.new(name)
    co = np.stack([points[..., 0], -points[..., 2], points[..., 1]], -1).reshape(-1, 3).astype(np.float32)
    i = np.arange(rows * columns).reshape(rows, columns)
    faces = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4).astype(np.int32)
    mesh.vertices.add(len(co))
    mesh.vertices.foreach_set("co", co.ravel())
    mesh.loops.add(faces.size)
    mesh.loops.foreach_set("vertex_index", faces.ravel())
    mesh.polygons.add(len(faces))
    mesh.polygons.foreach_set("loop_start", np.arange(0, faces.size, 4, dtype=np.int32))
    mesh.polygons.foreach_set("use_smooth", np.ones(len(faces), bool))
    if uv is not None:
        layer = mesh.uv_layers.new()
        layer.uv.foreach_set("vector", uv.reshape(-1, 2)[faces.ravel()].astype(np.float32).ravel())
    mesh.update(calc_edges=True)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def bake_occlusion(points, q_share, turn):
    """How open to the light each spot of the body is, by Cycles."""
    uv = np.stack(np.broadcast_arrays(q_share[:, None], turn[None, :]), -1)
    body = blender_grid("body for occlusion", points, uv=uv)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 48
    world = bpy.data.worlds.new("sky")
    scene.world = world
    world.light_settings.distance = 0.09
    material = bpy.data.materials.new("plain")
    material.use_nodes = True
    size = (1024, 672)
    picture = bpy.data.images.new("occlusion", *size, alpha=False, float_buffer=True)
    holder = material.node_tree.nodes.new("ShaderNodeTexImage")
    holder.image = picture
    material.node_tree.nodes.active = holder
    body.data.materials.append(material)
    # Normals must point outwards.
    bpy.context.view_layer.objects.active = body
    body.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    scene.render.bake.margin = 4
    bpy.ops.object.bake(type="AO")
    pixels = np.empty(size[0] * size[1] * 4, np.float32)
    picture.pixels.foreach_get(pixels)
    bpy.data.objects.remove(body)
    return pixels.reshape(size[1], size[0], 4)[..., 0]  # rows: turn, columns: along


# ----- all of it -----

def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    color = np.zeros((SIZE, SIZE, 4))
    normal = np.zeros((SIZE, SIZE, 3))
    normal[:] = (0, 0, 1)
    mesh = Mesh()

    # The body: along the picture, round it from the top down.
    q, turn, points, normals = light_body()
    at_q = np.clip((np.arange(SIZE) - PAD + 0.5) / (SIZE - 2 * PAD), 0, 1)
    at_t = np.clip((np.arange(BODY_ROWS) - PAD + 0.5) / (BODY_ROWS - 2 * PAD), 0, 1)
    fine, s, across = S.body(at_q, at_t)
    skin = K.paint_body(fine, s, across)
    open_ = bake_occlusion(fine[PAD:-PAD:3, PAD:-PAD:3], at_q[PAD:-PAD:3], at_t[PAD:-PAD:3])
    rows = np.clip(at_t * open_.shape[0] - 0.5, 0, open_.shape[0] - 1)
    columns = np.clip(at_q * open_.shape[1] - 0.5, 0, open_.shape[1] - 1)
    light = bilinear(open_[..., None], *np.meshgrid(rows, columns, indexing="ij"))[..., 0].T
    light = np.clip(light * 1.03, 0, 1) ** 0.85
    # Light that bounces about in a coloured hollow takes on its colour.
    linear = np.where(skin <= 0.04045, skin / 12.92, ((skin + 0.055) / 1.055) ** 2.4)
    linear *= (light[..., None] / (1 - linear * (1 - light[..., None]))) ** 0.9
    skin = np.where(linear <= 0.0031308, linear * 12.92, 1.055 * linear ** (1 / 2.4) - 0.055)
    color[:BODY_ROWS, :, :3] = skin.transpose(1, 0, 2)
    color[:BODY_ROWS, :, 3] = 1

    rings = np.interp(at_q, q, np.arange(len(q)))
    sides = at_t * SIDES
    I, J = np.meshgrid(rings, sides, indexing="ij")
    flat, flat_normal = bilinear(points, I, J), unit(bilinear(normals, I, J))
    out = np.sign((grid_normals(fine)[400:1600] * flat_normal[400:1600]).sum())
    directions = tangent_map(fine, flat, flat_normal, {"out": out, "u": (0, 1), "v": (1, -1)})
    # At the tip of the snout all lines run together, and slopes mean nothing.
    sure = S.smooth(0.012, 0.045, at_q)[:, None, None]
    directions = unit(directions * sure + np.array([0, 0, 1]) * (1 - sure))
    normal[:BODY_ROWS] = directions.transpose(1, 0, 2)
    for picture in (color, normal):
        pad(picture, (0, 0, SIZE, BODY_ROWS))
    lid, jaw = body_weights(points, q)
    Q, T = np.meshgrid(q, turn, indexing="ij")
    uv = np.stack([(PAD + Q * (SIZE - 2 * PAD)) / SIZE, 1 - (PAD + T * (BODY_ROWS - 2 * PAD)) / SIZE], -1)
    mesh.add(points, normals, uv, np.zeros(3), np.stack([lid, jaw, 0 * lid, 0 * lid], -1))
    body_triangles = len(mesh.index[0])

    for name, fin in S.FINS.items():
        left, top, width, height = place = PLACES[name]
        at_a = np.clip((np.arange(width) - PAD + 0.5) / (width - 2 * PAD), 0, 1)
        at_r = np.clip((np.arange(height) - PAD + 0.5) / (height - 2 * PAD), 0, 1)
        A, R = np.meshgrid(at_a, at_r, indexing="ij")
        ink, alpha = K.paint_fin(fin, A, R)
        color[top:top + height, left:left + width] = np.concatenate([ink, alpha[..., None]], -1).transpose(1, 0, 2)

        n_a, n_r = FIN_GRID[name]
        la, lr = np.linspace(0, 1, n_a), np.linspace(0, 1, n_r) ** 1.15
        LA, LR = np.meshgrid(la, lr, indexing="ij")
        I, J = A * (n_a - 1), np.interp(R, lr, np.arange(n_r))
        for side in ((1, -1) if name in ("pelvic", "pectoral") else (1,)):
            for sheet in (1, -1):
                points, roots = stand(name, side, sheet, fin, LA, LR, False)
                normals = grid_normals(points)
                if normals[..., 0].sum() * sheet < 0:
                    normals = -normals
                if side == 1 and sheet == 1:
                    fine, _ = stand(name, side, sheet, fin, A, R, True)
                    flat, flat_normal = bilinear(points, I, J), unit(bilinear(normals, I, J))
                    out = np.sign((grid_normals(fine) * flat_normal).sum())
                    directions = tangent_map(fine, flat, flat_normal, {"out": out, "u": (0, 1), "v": (1, -1)})
                    normal[top:top + height, left:left + width] = directions.transpose(1, 0, 2)
                u, v = fin_uv(name, LA, LR)
                sign = side if name in ("pelvic", "pectoral") else (-1 if name == "anal" else 1)
                reach = fin.length(LA) * LR
                mesh.add(points, normals, np.stack([u, v], -1), roots,
                         np.stack([reach, LA, np.full_like(LA, CODES[name]), np.full_like(LA, sign)], -1))
        for picture in (color, normal):
            pad(picture, place)

    mesh.finish()
    write(mesh)
    save_pictures(color, normal)
    eye = S.EYE
    at = np.array([eye["s"]])
    level = (eye["y"] - S.middle(at)) / S.half_depth(at)
    print("eye at x", (S.half_width(at) * np.sqrt(1 - level ** 2))[0], "y", eye["y"], "s", eye["s"])
    print(f"{mesh.count} points, {len(mesh.index)} triangles, {body_triangles} of them the body")
    if "--blend" in sys.argv:
        save_blend(sys.argv[sys.argv.index("--blend") + 1])


def write(mesh):
    """uint32 points, indices; then positions, roots (int16, 1/20000), fin (int16, 1/4096),
    texture coordinates (uint16), normals (int8 x 4), indices (uint16)."""
    assert mesh.count < 65536
    path = os.path.join(ASSETS, "clown.bin")
    normals = np.concatenate([np.round(unit(mesh.normal) * 127), np.zeros((mesh.count, 1))], 1)
    with open(path, "wb") as file:
        file.write(struct.pack("<II", mesh.count, mesh.index.size))
        file.write(np.round(mesh.position * 20000).astype("<i2").tobytes())
        file.write(np.round(mesh.base * 20000).astype("<i2").tobytes())
        file.write(np.round(mesh.fin * 4096).astype("<i2").tobytes())
        file.write(np.round(mesh.uv * 65535).astype("<u2").tobytes())
        file.write(normals.astype("<i1").tobytes())
        file.write(mesh.index.astype("<u2").tobytes())
    print("clown.bin", os.path.getsize(path) // 1024, "KB")


def save_pictures(color, normal):
    for name, values, options in (
        ("clown-color", color, dict(quality=88, alpha_quality=92, exact=True)),
        ("clown-normal", normal * 0.5 + 0.5, dict(quality=86)),
    ):
        path = os.path.join(ASSETS, name + ".webp")
        Image.fromarray(np.round(np.clip(values, 0, 1) * 255).astype(np.uint8)).save(path, method=6, use_sharp_yuv=True, **options)
        print(name, os.path.getsize(path) // 1024, "KB")


def save_blend(path):
    """The fine model with its colours, eyes, lamp and camera: open it and press F12."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    picture = bpy.data.images.load(os.path.join(ASSETS, "clown-color.webp"))
    picture.pack()

    def material(name, solid):
        made = bpy.data.materials.new(name)
        made.use_nodes = True
        tree = made.node_tree
        skin = tree.nodes["Principled BSDF"]
        texture = tree.nodes.new("ShaderNodeTexImage")
        texture.image = picture
        tree.links.new(texture.outputs["Color"], skin.inputs["Base Color"])
        skin.inputs["Roughness"].default_value = 0.42
        skin.inputs["Specular IOR Level"].default_value = 0.3
        if solid:
            skin.inputs["Subsurface Weight"].default_value = 0.3
            skin.inputs["Subsurface Radius"].default_value = (1, 0.35, 0.15)
            skin.inputs["Subsurface Scale"].default_value = 0.012
        else:
            tree.links.new(texture.outputs["Alpha"], skin.inputs["Alpha"])
            through = tree.nodes.new("ShaderNodeBsdfTranslucent")
            both = tree.nodes.new("ShaderNodeMixShader")
            tree.links.new(texture.outputs["Color"], through.inputs["Color"])
            clear = tree.nodes.new("ShaderNodeBsdfTransparent")
            glowing = tree.nodes.new("ShaderNodeMixShader")
            tree.links.new(texture.outputs["Alpha"], glowing.inputs["Fac"])
            tree.links.new(clear.outputs[0], glowing.inputs[1])
            tree.links.new(through.outputs[0], glowing.inputs[2])
            both.inputs["Fac"].default_value = 0.35
            tree.links.new(skin.outputs[0], both.inputs[1])
            tree.links.new(glowing.outputs[0], both.inputs[2])
            tree.links.new(both.outputs[0], tree.nodes["Material Output"].inputs["Surface"])
        return made

    flesh, web = material("Skin", True), material("Fins", False)
    at_q, at_t = np.linspace(0, 1, 900), np.linspace(0, 1, 601)
    points, _, _ = S.body(at_q, at_t)
    Q, T = np.meshgrid(at_q, at_t, indexing="ij")
    uv = np.stack([(PAD + Q * (SIZE - 2 * PAD)) / SIZE, 1 - (PAD + T * (BODY_ROWS - 2 * PAD)) / SIZE], -1)
    blender_grid("Body", points, uv=uv).data.materials.append(flesh)
    for name, fin in S.FINS.items():
        A, R = np.meshgrid(np.linspace(0, 1, fin.rays * 14), np.linspace(0, 1, 90), indexing="ij")
        for side in ((1, -1) if name in ("pelvic", "pectoral") else (1,)):
            for sheet in (1, -1):
                points, _ = stand(name, side, sheet, fin, A, R, True)
                label = f"{name.capitalize()} fin{'' if name in ('dorsal', 'anal', 'tail') else ' L' if side > 0 else ' R'}"
                blender_grid(label, points, uv=np.stack(fin_uv(name, A, R), -1)).data.materials.append(web)

    # Eyes: a ball with its iris painted by distance from the pupil, under a clear dome.
    iris = bpy.data.materials.new("Eye")
    iris.use_nodes = True
    tree = iris.node_tree
    where = tree.nodes.new("ShaderNodeTexCoord")
    apart = tree.nodes.new("ShaderNodeVectorMath")
    apart.operation = "MULTIPLY"
    apart.inputs[1].default_value = (1, 1, 0)
    size = tree.nodes.new("ShaderNodeVectorMath")
    size.operation = "LENGTH"
    ramp = tree.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.002, 0.002, 0.003, 1)
    ramp.color_ramp.elements[0].position = 0.50
    ramp.color_ramp.elements[1].color = (0.02, 0.006, 0.003, 1)
    for position, tint in ((0.53, (0.45, 0.20, 0.06, 1)), (0.58, (0.24, 0.06, 0.012, 1)), (0.88, (0.05, 0.012, 0.004, 1))):
        ramp.color_ramp.elements.new(position).color = tint
    tree.links.new(where.outputs["Object"], apart.inputs[0])
    tree.links.new(apart.outputs[0], size.inputs[0])
    tree.links.new(size.outputs["Value"], ramp.inputs[0])
    skin = tree.nodes["Principled BSDF"]
    tree.links.new(ramp.outputs[0], skin.inputs["Base Color"])
    skin.inputs["Roughness"].default_value = 0.35
    skin.inputs["Coat Weight"].default_value = 1
    skin.inputs["Coat Roughness"].default_value = 0.02
    for side in (1, -1):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, location=(side * 0.0735, S.EYE["s"] - 0.5, S.EYE["y"]))
        eye = bpy.context.object
        eye.name = "Eye L" if side > 0 else "Eye R"
        eye.scale = (0.0402, 0.0402, 0.0221)
        eye.rotation_mode = "QUATERNION"
        eye.rotation_quaternion = Vector((side, -0.22, 0.1)).to_track_quat("Z", "Y")
        bpy.ops.object.shade_smooth()
        eye.data.materials.append(iris)

    world = bpy.data.worlds.new("Water")
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.03, 0.14, 0.24, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 1.1

    def lamp(name, place, energy, size):
        light = bpy.data.lights.new(name, "AREA")
        light.energy, light.size = energy, size
        obj = bpy.data.objects.new(name, light)
        obj.location = place
        obj.rotation_euler = (-Vector(place)).to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(obj)
        return obj

    lamp("Tank lamp", (0.4, -0.3, 2.0), 42, 0.8)
    lamp("Room", (2.4, -1.4, 0.4), 16, 1.4).visible_glossy = False  # it would fog the eye
    camera = bpy.data.objects.new("Camera", bpy.data.cameras.new("Camera"))
    camera.data.lens = 85
    place = Vector((2.9, -1.5, 0.35))
    camera.location = place
    camera.rotation_euler = (Vector((0, 0.08, 0)) - place).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(camera)
    scene.camera = camera
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 96
    scene.cycles.use_denoising = True
    scene.cycles.transparent_max_bounces = 24
    scene.render.resolution_x, scene.render.resolution_y = 1600, 1100
    scene.view_settings.view_transform = "AgX"
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(path), compress=True)
    print(path, os.path.getsize(path) // 1024 // 1024, "MB")


if __name__ == "__main__":
    main()
