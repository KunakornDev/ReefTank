"""Pictures of the royal gramma and the firefish for the page, from their fine models.

    python3 tools/fish/skins.py

Needs Blender's Python module (pip install bpy), scipy, matplotlib and Pillow. The fine
models are in tools/scene/fish.py; their colours, how solid each spot of a fin
is, and every scale and fin ray are laid flat here as the page unfolds a fish:
seen from the side (src/render/fish/sideView.js).

    assets/gramma-color.webp,  firefish-color.webp
    assets/gramma-normal.webp, firefish-normal.webp
"""

import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "scene"))

import numpy as np
from matplotlib.tri import LinearTriInterpolator, Triangulation
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter

import fish

ASSETS = os.path.join(HERE, "..", "..", "assets") + "/"
# as in sideView.js
S_MIN, S_MAX, Y_MIN, Y_MAX = -0.06, 1.46, -0.62, 0.62
PECTORAL_PATCH = (0.03, -0.43)
WIDTH = 1280
HEIGHT = round(WIDTH * (Y_MAX - Y_MIN) / (S_MAX - S_MIN))
PIXEL = (S_MAX - S_MIN) / WIDTH


def spread(place, values, shape):
    """Values given on a sheet of points, for every pixel of the picture; and which pixels it covers."""
    at = np.stack([(place[..., 0] - S_MIN) / PIXEL - 0.5, (Y_MAX - place[..., 1]) / PIXEL - 0.5], -1).reshape(-1, 2)
    x0, y0 = np.maximum(np.floor(at.min(0)).astype(int), 0)
    x1, y1 = np.minimum(np.ceil(at.max(0)).astype(int) + 1, (WIDTH, HEIGHT))
    X, Y = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1))
    # the sheet is a grid: cut it into triangles itself, for a fin is not convex
    rows, columns = shape
    full = np.zeros((HEIGHT, WIDTH, values.shape[-1]))
    inside = np.zeros((HEIGHT, WIDTH), bool)
    i = np.arange(rows * columns).reshape(rows, columns)
    a, b, c, d = (v.ravel() for v in (i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]))
    triangles = np.concatenate([np.stack([a, b, c], 1), np.stack([a, c, d], 1)])
    p = at[triangles]
    e, g = p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]
    area = e[:, 0] * g[:, 1] - e[:, 1] * g[:, 0]
    mesh = Triangulation(at[:, 0], at[:, 1], triangles[np.abs(area) > 1e-9])
    find = mesh.get_trifinder()
    for k in range(values.shape[-1]):
        got = LinearTriInterpolator(mesh, values.reshape(-1, values.shape[-1])[:, k], find)(X, Y)
        ok = ~np.ma.getmaskarray(got)
        full[y0:y1, x0:x1, k][ok] = got[ok]
    inside[y0:y1, x0:x1] = ok
    return full, inside


def lay_flat(name, model):
    species = fish.read({"gramma": "royalGramma.js"}.get(name, name + ".js"), {"gramma": "royalGramma"}.get(name, name))
    size, relief, body, fins = model
    parts = fish.sculpt(species, body, size, relief)
    names = [n for n in fish.FIN if n in species["fins"]]
    parts += [fish.fin(species, n, fins) for n in names]

    color, height = np.zeros((HEIGHT, WIDTH, 4)), np.zeros((HEIGHT, WIDTH))
    taken = np.zeros((HEIGHT, WIDTH), bool)
    sheets = []
    for part in parts:
        flat, look = part[5], part[4]
        place, high = flat["place"], flat["height"]
        shape = high.shape
        values = np.concatenate([look.reshape(*shape, 4), high[..., None]], -1)
        if "name" not in flat:  # of the body only the left flank
            half = slice(0, shape[1] // 2 + 1)
            place, values = place[:, half], values[:, half]
        elif flat["name"] == "pectoral":
            root = species["fins"]["pectoral"]["root"]
            place = place + [PECTORAL_PATCH[0] - root[0], PECTORAL_PATCH[1] - root[1]]
        sheets.append(spread(place, values, place.shape[:2]))
    # the fins first, the body over them; then every colour runs out over its edge
    for got, inside in sheets[1:] + sheets[:1]:
        color[inside], height[inside] = got[inside][:, :4], got[inside][:, 4]
        taken |= inside
    nearest = distance_transform_edt(~taken, return_distances=False, return_indices=True)
    color, height = color[tuple(nearest)], height[tuple(nearest)]

    encoded = np.where(color[..., :3] < 0.0031308, color[..., :3] * 12.92, 1.055 * np.maximum(color[..., :3], 1e-9) ** (1 / 2.4) - 0.055)
    # The page's fins are single sheets, and it sorts nothing: a little more solid looks like the model.
    solid = 1 - (1 - np.clip(color[..., 3], 0, 1)) ** 1.6
    picture = np.dstack([encoded, solid])
    Image.fromarray(np.round(np.clip(picture, 0, 1) * 255).astype(np.uint8), "RGBA").save(
        ASSETS + f"{name}-color.webp", quality=90, alpha_quality=80, method=6, exact=True
    )
    height = gaussian_filter(height, 0.7)
    down, right = np.gradient(height, PIXEL)
    normal = np.dstack([-right, down, np.ones_like(right)])
    normal /= np.linalg.norm(normal, axis=-1, keepdims=True)
    Image.fromarray(np.round((normal * 0.5 + 0.5) * 255).astype(np.uint8)).save(
        ASSETS + f"{name}-normal.webp", quality=88, method=6
    )
    print(name, WIDTH, HEIGHT, [os.path.getsize(ASSETS + f"{name}-{k}.webp") // 1000 for k in ("color", "normal")], "kB")


if __name__ == "__main__":
    lay_flat("gramma", (0.027, 0.0016, fish.gramma_body, fish.gramma_fins))
    lay_flat("firefish", (0.0135, 0.0008, fish.firefish_body, fish.firefish_fins))
