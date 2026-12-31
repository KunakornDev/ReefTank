# What the tank should look like

The whole tank, staged and lit in Blender as if it were being photographed.
**This is not the website yet.** It is the picture that the website is to be
brought closer to: first its light, room, glass and water, then the anemone,
corals and rock, then the smaller animals.

![The whole tank](tank.jpg)

![Close to the reef](close.jpg)

The website as of December 2026, and the target:

![The website and the target side by side](now-and-target.jpg)

## The scene

[reef-tank.blend](reef-tank.blend) is the whole scene in one file of 94 MB, the
most detail that GitHub's limit of 100 MB leaves room for. Open it in Blender
5.3 or later and press F12. It has two cameras, `Camera` and `Camera close`. It
needs about 6 GB of free memory to render.

## Making it again

    pip install bpy numpy scipy pillow zstandard playwright && playwright install chromium
    python3 tools/scene/make.py --blend docs/target/reef-tank.blend

It takes a little over an hour on two processor cores; `--draft` gives small
pictures in about ten minutes. The scene follows `src/sim/terrain.js`,
`src/sim/layout.js`, `src/render/fish/species/` and `assets/rock.bin`, so
everything stands where it does in the living tank, and the fish are the same
fish. `tools/scene/render.py` takes a picture from any other place.

Two things in the scene come from elsewhere: the wood of the table, from the
examples of [three.js](https://github.com/mrdoob/three.js) (MIT licence), and the
photographed room that lights the scene, from
[@pmndrs/assets](https://github.com/pmndrs/assets) (CC0, by way of Poly Haven).
