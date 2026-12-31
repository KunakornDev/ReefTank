# What the tank should look like

The whole tank, staged and lit in Blender as if it were being photographed. The
website gets its light, its room and its reef from this scene: see "Light from
Blender" in [architecture.md](../architecture.md).

![The whole tank, rendered in Blender](tank.jpg)

![Close to the reef](close.jpg)

The website before, the website now, and the scene in Blender:

![Before, now and the target side by side](before-now-target.jpg)

## The scene

[reef-tank.blend](https://github.com/KunakornDev/ReefTank/blob/target-scene/docs/target/reef-tank.blend)
is the whole scene in one file of 94 MB, the most detail that GitHub's limit of
100 MB leaves room for. It is kept on the branch `target-scene`, so that the
website stays small. Open it in Blender 5.3 or later and press F12. It has two
cameras, `Camera` and `Camera close`, and needs about 6 GB of free memory to
render.

## Making it again

    pip install bpy numpy scipy pillow zstandard playwright && playwright install chromium
    python3 tools/scene/make.py --blend reef-tank.blend

It takes a little over an hour on two processor cores; `--draft` gives small
pictures in about ten minutes. The scene follows `src/sim/terrain.js`,
`src/sim/layout.js`, `src/render/fish/species/` and `tools/rock/rock.bin`, so
everything stands where the animals expect it. `tools/scene/render.py` takes a
picture from any other place.

Two things in the scene come from elsewhere: the wood of the table, from the
examples of [three.js](https://github.com/mrdoob/three.js) (MIT licence), and the
photographed room that lights the scene, from
[@pmndrs/assets](https://github.com/pmndrs/assets) (CC0, by way of Poly Haven).
