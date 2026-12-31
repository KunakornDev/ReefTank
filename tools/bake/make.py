"""Brings the light of the tank that is staged in Blender to the page.

    python3 tools/scene/make.py --draft    first: the tank itself (its parts stay in tools/scene/work)
    python3 tools/bake/make.py             then this: an hour or two on two processor cores
    python3 tools/bake/make.py --write     only packs again what was baked before

Needs pip install bpy numpy scipy scikit-image pillow xatlas. Writes assets/reef*, room* and
around.webp. Take the opening pictures again afterwards: see tools/still.py.
"""

import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCENE = os.path.join(HERE, "..", "scene")


def run(folder, script, *args):
    print(script, *args, flush=True)
    subprocess.run([sys.executable, os.path.join(folder, script), *args], check=True, cwd=SCENE)


def main():
    if "--write" not in sys.argv:
        run(SCENE, "room.py", "--coarse")
        run(SCENE, "corals.py", "--coarse")
        run(HERE, "shapes.py")
        run(HERE, "light.py")
        run(HERE, "room.py")
    run(HERE, "write.py")


if __name__ == "__main__":
    main()
