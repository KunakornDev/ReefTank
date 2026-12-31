"""The clownfish in more detail than a web page can carry.

It is the model of tools/fish, made with a mesh nine times as fine and pictures
half as large again, and kept in work/ instead of assets/.
"""

import importlib.util
import os
import sys

import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(HERE, "work")

spec = importlib.util.spec_from_file_location("clown_build", os.path.join(HERE, "../fish/build.py"))
build = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build)

FINER = 3
LARGER = 1.5  # twice the size takes more than 8 GB of memory


def keep_mesh(mesh):
    np.savez(
        os.path.join(WORK, "clown.npz"),
        position=mesh.position,
        base=mesh.base,
        fin=mesh.fin,
        uv=mesh.uv,
        index=np.asarray(mesh.index).reshape(-1, 3),
    )


def keep_pictures(color, normal):
    for name, values in (("clown-color", color), ("clown-normal", normal * 0.5 + 0.5)):
        picture = Image.fromarray(np.round(np.clip(values, 0, 1) * 255).astype(np.uint8))
        path = os.path.join(WORK, "tex", name + ".webp")
        picture.save(path, method=4, quality=93, alpha_quality=95, exact=True)


build.SIZE, build.BODY_ROWS, build.PAD = (int(v * LARGER) for v in (build.SIZE, build.BODY_ROWS, build.PAD))
build.PLACES = {name: tuple(int(v * LARGER) for v in place) for name, place in build.PLACES.items()}
build.RINGS, build.SIDES = build.RINGS * FINER, build.SIDES * FINER
build.FIN_GRID = {name: tuple(FINER * (n - 1) + 1 for n in grid) for name, grid in build.FIN_GRID.items()}
build.write, build.save_pictures = keep_mesh, keep_pictures
sys.argv = sys.argv[:1]
build.main()
