"""Builds the whole tank in Blender and takes the target pictures.

    python3 tools/scene/make.py                  everything: about an hour on two cores
    python3 tools/scene/make.py --draft          small and grainy, in a few minutes
    python3 tools/scene/make.py --blend a.blend  also saves the scene, ready to open
    python3 tools/scene/make.py --pictures       only the pictures, of the parts made before

Needs node, and pip install bpy numpy scipy pillow zstandard playwright (with its Chromium).
The page must be built first (npm run build): the smaller animals are taken from it.
The pictures land in docs/target/, all else in tools/scene/work/, which git ignores.
"""

import argparse
import base64
import io
import os
import re
import subprocess
import sys
import tarfile
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(HERE, "work")
OUT = os.path.join(HERE, "..", "..", "docs", "target")

WOOD = "https://raw.githubusercontent.com/mrdoob/three.js/r180/examples/textures/hardwood2_%s.jpg"
ROOM = "https://registry.npmjs.org/@pmndrs/assets/-/assets-1.7.0.tgz"

VIEWS = {
    "tank": dict(w=1600, h=1200, spp=110),
    "close": dict(
        w=1440, h=960, spp=100, eye=".95,2.95,6.7", at=".42,1.62,.3", fov=27, f=7, focus="1.0,2.2,.7"
    ),
}


def fetch():
    """The wood of the table, and a photographed room to light the scene with."""
    tex = os.path.join(WORK, "tex")
    os.makedirs(tex, exist_ok=True)
    for kind in ("diffuse", "bump", "roughness"):
        path = os.path.join(tex, f"hardwood2_{kind}.jpg")
        if not os.path.exists(path):
            urllib.request.urlretrieve(WOOD % kind, path)
    path = os.path.join(tex, "apartment.exr")
    if not os.path.exists(path):
        with urllib.request.urlopen(ROOM) as reply:
            package = tarfile.open(fileobj=io.BytesIO(reply.read()))
        script = package.extractfile("package/hdri/apartment.exr.js").read().decode()
        with open(path, "wb") as f:
            f.write(base64.b64decode(re.search(r"base64,([A-Za-z0-9+/=]+)", script).group(1)))


def run(script, *args):
    print(script, *args, flush=True)
    program = "node" if script.endswith(".mjs") else sys.executable
    subprocess.run([program, os.path.join(HERE, script), *map(str, args)], check=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--draft", action="store_true")
    parser.add_argument("--blend")
    parser.add_argument("--pictures", action="store_true")
    options = parser.parse_args()

    os.makedirs(os.path.join(WORK, "parts"), exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    if not options.pictures:
        fetch()
        run("terrain.mjs")
        run("export.py")
        run("clownfish.py")
        for part in ("room.py", "rock.py", "corals.py", "animals.py"):  # the last two stand on the rock
            run(part)
    if options.blend:
        run("render.py", "--spp", 0, "--blend", os.path.abspath(options.blend))

    from PIL import Image

    for name, view in VIEWS.items():
        view = dict(view)
        if options.draft:
            view.update(w=view["w"] // 3, h=view["h"] // 3, spp=24)
        raw = os.path.join(WORK, name + ".png")
        run("render.py", *(f"--{key}={value}" for key, value in view.items()), "--out", raw)
        run("finish.py", raw, raw)
        folder = WORK if options.draft else OUT
        Image.open(raw).save(os.path.join(folder, name + ".jpg"), quality=92)


if __name__ == "__main__":
    main()
