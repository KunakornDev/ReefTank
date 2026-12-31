"""Flat pictures of the wall and the table as the room lights them, and the blue film behind the tank.

    work/baked/wall.npy, table.npy, front.npy   amounts of light, seen square on
    work/baked/film.npz                         the film, point by point
"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from light import ROOT, B, Vector, bake_points, bpy, by_name, grid_faces, keep, mesh, np, prepare, remove
from stage import use_cycles

WALL = dict(x=(-15.0, 15.0), y=(-7.0, 13.0), z=-6.3)
TABLE = dict(x=(-6.35, 7.15), z=(-3.7, 3.9), y=-0.10)


def picture(sc, middle, look, up, width, height, pixels, shown, samples, name):
    """What a camera that sees everything at the same size shows of `shown` alone. The rest still casts its light."""
    c = bpy.data.cameras.new(name)
    o = bpy.data.objects.new(name, c)
    sc.collection.objects.link(o)
    c.type, c.ortho_scale = "ORTHO", max(width, height)
    c.clip_start, c.clip_end = 0.01, 60
    o.location = Vector(B(middle)) - Vector(B(look)) * 3
    z, y = -Vector(B(look)), Vector(B(up))
    o.rotation_euler = __import__("mathutils").Matrix((y.cross(z), y, z)).transposed().to_euler()
    sc.camera = o
    for each in bpy.data.objects:
        if each.type == "MESH":
            each.visible_camera = each in shown
    r = sc.render
    r.resolution_x, r.resolution_y = pixels, round(pixels * height / width)
    r.image_settings.file_format, r.image_settings.color_depth = "OPEN_EXR", "16"
    r.filepath = ROOT + f"baked/{name}.exr"
    sc.cycles.samples = samples
    bpy.ops.render.render(write_still=True)
    image = bpy.data.images.load(r.filepath)
    out = np.empty(image.size[0] * image.size[1] * image.channels, np.float32)
    image.pixels.foreach_get(out)
    out = out.reshape(image.size[1], image.size[0], image.channels)[::-1, :, :3]
    np.save(ROOT + f"baked/{name}.npy", out)
    print(name, out.shape, out.mean((0, 1)), out.max(), flush=True)


def main():
    what = sys.argv[1:] or ["film", "wall", "table"]
    sc = prepare()
    remove(by_name("Hard"))
    use_cycles(sc, 64, 6)
    # the film, as a sheet with enough points to hold its light
    old = by_name("BackFilm")[0]
    film_paint = old.data.materials[0]
    n = 25
    X, Y = np.meshgrid(np.linspace(-2.5, 2.5, n), np.linspace(0, 5.25, n))
    points = np.stack([X, Y, np.full_like(X, -2.184)], -1).reshape(-1, 3)
    remove([old])
    film = mesh("BackFilm", B(points), grid_faces(n, n), film_paint)
    if "film" in what:
        keep("film", film, ["Film"], all=bake_points(sc, film, 400))

    x0, x1 = WALL["x"]
    y0, y1 = WALL["y"]
    wall = by_name("Wall", "Skirt", "Frame", "Print")
    if "wall" in what:
        middle = ((x0 + x1) / 2, (y0 + y1) / 2, WALL["z"])
        picture(sc, middle, (0, 0, -1), (0, 1, 0), x1 - x0, y1 - y0, 1024, wall, 160, "wall")
    if "table" not in what:
        return
    x0, x1 = TABLE["x"]
    z0, z1 = TABLE["z"]
    table = by_name("Table")
    middle = ((x0 + x1) / 2, TABLE["y"], (z0 + z1) / 2)
    picture(sc, middle, (0, -1, 0), (0, 0, -1), x1 - x0, z1 - z0, 2048, table, 40, "table")
    front = (middle[0], TABLE["y"] - 0.16, z1)
    picture(sc, front, (0, 0, -1), (0, 1, 0), x1 - x0, 0.32, 2048, table, 40, "front")


if __name__ == "__main__":
    main()
