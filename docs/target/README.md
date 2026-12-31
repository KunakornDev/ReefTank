# What the tank should look like

The whole tank, staged and lit in Blender as if it were being photographed.
**This is not the website yet.** It is the picture that the website is to be
brought closer to: first its light, room, glass and water, then the anemone,
corals and rock, then the smaller animals.

![The whole tank](tank.jpg)

![Close to the reef](close.jpg)

The website as of December 2026, and the target:

![The website and the target side by side](now-and-target.jpg)

## Making it again

    pip install bpy numpy scipy pillow playwright && playwright install chromium
    python3 tools/scene/make.py --blend reef-tank.blend

It takes about an hour on two processor cores; `--draft` gives small pictures in
a few minutes. The scene follows `src/sim/terrain.js`, `src/sim/layout.js` and
`assets/rock.bin`, so everything stands where it does in the living tank.
`tools/scene/render.py` takes a picture from any other place.

The scripts fetch two things that are not in this repository: the wood of the
table, from the examples of [three.js](https://github.com/mrdoob/three.js), and
the photographed room that lights the scene, from
[@pmndrs/assets](https://github.com/pmndrs/assets).
