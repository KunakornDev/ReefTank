#!/usr/bin/env python3
"""Make the pictures that the page opens with, from the living tank itself.

    npm run build && python3 tools/still.py && npm run build

Run it after any change to how the tank looks. For each shape of screen in
src/framing.js it makes

    assets/tank-*.webp   a photograph of the tank without its fish, under a
                         lamp that does not flicker
    assets/maps-*.webp   what src/opening/picture.js needs to set that
                         photograph in motion: three grey pictures, one above
                         the other, that say how far away each point is, how
                         much of its light is the lamp's, and how far it gives
                         way to the water

and, for all of them, assets/fish.webp, the strokes of each kind of fish seen
from the side. The numbers that go with them end up in src/opening/pictures.js.

Start the server first:  python3 -m http.server 8124
"""
import base64
import io
import json

import numpy as np
from PIL import Image, ImageFilter
from playwright.sync_api import sync_playwright

from shot import BASE, GL_FLAGS

RIPPLE = 0.47  # the light on the bottom, held at its average (see rippledLight() in water.js)
TAKEN_AT = 3.0  # seconds on the water's clock
MAP_SCALE = 3  # the maps are this much smaller than the photograph
STRONGEST = 1.8  # what white stands for in the second map: brightening per unit of ripple
SOFTEST = 0.4  # and in the third: tank units moved per unit of current

FRAMES, COLUMNS, FRAME_WIDTH = 8, 8, 168  # one stroke of the tail
SPRITE = {"width": 1.25, "height": 0.8}  # in body lengths, and as a share of the width
STROKE_SECONDS = 0.46

# The page's shaders get a few switches of their own, by which the pictures are taken:
# the ripple of the light is set by hand, and instead of its colour a surface can show
# its distance (1) or how far it leans with the current (2).
SWITCHES = r"""
(() => {
  const gl = WebGL2RenderingContext.prototype;
  window.studio = { ripple: %f, show: 0 };
  const { shaderSource, useProgram, linkProgram } = gl;
  gl.shaderSource = function (shader, source) {
    if (/out highp vec4 pc_fragColor/.test(source)) {
      const softness = /varying float vPath, vFlesh, vSoft/.test(source) ? 'vSoft' : '0.0'; // see reef.js
      source = source
        .replace(/float ripple = caustics\([^;]*;/, 'float ripple = studioRipple;')
        .replace(/.*out highp vec4 pc_fragColor.*/, `$&\nuniform highp float studioRipple, studioShow;`)
        .replace(/}\s*$/, `
          if (studioShow > 0.5) {
            float shown = studioShow < 1.5 ? gl_FragCoord.z : (${softness}) / %f;
            vec3 packed = fract(shown * vec3(1.0, 255.0, 65025.0));
            pc_fragColor = vec4(packed - packed.yzz * vec3(1.0 / 255.0, 1.0 / 255.0, 0.0), 1.0);
          }
        }`);
    }
    return shaderSource.call(this, shader, source);
  };
  const places = new WeakMap();
  gl.useProgram = function (program) {
    useProgram.call(this, program);
    if (!program) return;
    if (!places.has(program)) {
      places.set(program, ['studioRipple', 'studioShow'].map((name) => this.getUniformLocation(program, name)));
    }
    const [ripple, show] = places.get(program);
    if (ripple) this.uniform1f(ripple, window.studio.ripple);
    if (show) this.uniform1f(show, window.studio.show);
  };
  if (%s) {
    const { getContext } = HTMLCanvasElement.prototype;
    HTMLCanvasElement.prototype.getContext = function (kind, options) {
      return getContext.call(this, kind, /webgl/.test(kind) ? { ...options, antialias: false } : options);
    };
  }
  window.requestAnimationFrame = (draw) => setTimeout(() => window.studio.paused || draw(performance.now()), 16);
})();
"""

# Stops the page's own loop, frames the tank for one photograph and hides what is not in it.
PREPARE = """async ([name, takenAt]) => {
    studio.paused = true;
    const { frameTank, STILLS } = await import('/src/framing.js');
    const { renderer, scenes, panes, camera } = reef.scene.debug;
    const { position, target, slope } = STILLS[name];
    camera.position.set(...position);
    camera.fov = (Math.atan(slope) * 360) / Math.PI;
    camera.lookAt(...target);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(window.devicePixelRatio); // without a graphics card the page draws fewer
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.shadowMap.autoUpdate = true;
    reef.scene.setTime(takenAt);
    const fish = [];
    scenes.tank.traverse((object) => {
      if (object.isPoints) object.visible = false; // specks drift
      if ([object.material].flat().some((m) => /submerged:fish/.test(m?.customProgramCacheKey?.()))) fish.push(object.parent);
    });
    for (const each of fish) {
      delete each.userData.box; // by which panes.js would show it again
      each.visible = false;
    }
    window.studio.fish = fish;
    window.studio.take = () => {
      panes.draw(camera);
      return renderer.domElement.toDataURL('image/png');
    };
}"""

HIDE_CLEAR = """() => {
    const { room, tank, glass } = reef.scene.debug.scenes;
    glass.visible = false;
    for (const scene of [room, tank]) scene.traverse((object) => {
      const [material] = [object.material].flat();
      if (material?.transparent && !/chitin/.test(material.customProgramCacheKey())) object.visible = false;
    });
}"""


def picture(data_url):
    return np.asarray(Image.open(io.BytesIO(base64.b64decode(data_url.split(",")[1]))).convert("RGBA"))


def unpacked(pixels):
    return (pixels[..., :3].astype(np.float64) / 255) @ [1, 1 / 255, 1 / 65025]


TO_WIDE = np.array([[0.6274, 0.0691, 0.0164], [0.3293, 0.9195, 0.0880], [0.0433, 0.0113, 0.8956]])
FILM_IN = np.array(
    [[0.856627153, 0.137318973, 0.111898213], [0.095121241, 0.761241991, 0.076799419], [0.048251606, 0.101439036, 0.811302368]]
)
FILM_OUT = np.array(
    [[1.127100582, -0.141329763, -0.141329763], [-0.110606643, 1.157823702, -0.110606643], [-0.016493939, -0.016493939, 1.251936407]]
)


def linear(pixels):
    """Amounts of light, with undone what the tank's film does to them: src/render/filmCurve.js, backwards."""
    color = (pixels[..., :3].astype(np.float64) / 255) ** 2.2
    y = np.maximum(color @ TO_WIDE, 0) ** (1 / 2.2) @ np.linalg.inv(FILM_OUT)
    luma = (y @ [0.2126, 0.7152, 0.0722])[..., None]
    y = np.clip(luma + (y - luma) / 1.0415, 0, 1)
    used = np.linspace(0, 1, 4096)
    curve = np.maximum(np.polyval([15.5, -40.14, 31.96, -6.868, 0.4298, 0.1191, -0.00232], used), 0) ** 0.5718
    used = (np.interp(y, curve, used) - 0.6502) / 1.5057 + 0.6502
    light = 2 ** (used * 16.499999 - 12.47393)
    return np.maximum(light @ np.linalg.inv(FILM_IN) @ np.linalg.inv(TO_WIDE) / 0.4822, 0)


def grey(values, size):
    """Values from 0 to 1 as a grey picture, reduced to `size`."""
    values = np.clip(values, 0, 1).astype(np.float32)
    return Image.fromarray(values, "F").resize(size, Image.BOX)


def open_tank(browser, size, scale, smooth=True):
    page = browser.new_page(viewport={"width": size[0], "height": size[1]}, device_scale_factor=scale)
    page.on("pageerror", lambda error: print("PAGE ERROR", error))
    page.add_init_script(SWITCHES % (RIPPLE, SOFTEST, "false" if smooth else "true"))
    page.goto(BASE + "index.html?debug")
    page.wait_for_function("window.ready", timeout=180000)
    page.wait_for_timeout(300)
    return page


def take_still(browser, name, size):
    half = [size[0] // 2, size[1] // 2]
    page = open_tank(browser, half, 2)
    page.evaluate(PREPARE, [name, TAKEN_AT])
    calm = picture(page.evaluate("studio.take()"))
    page.evaluate("studio.ripple = 0")
    dark = picture(page.evaluate("studio.take()"))
    page.close()
    Image.fromarray(calm[..., :3]).save(f"assets/tank-{name}.webp", quality=84, method=6)

    page = open_tank(browser, half, 1, smooth=False)
    page.evaluate(PREPARE, [name, TAKEN_AT])
    page.evaluate(HIDE_CLEAR)
    page.evaluate("studio.show = 1")
    screen_depth = unpacked(picture(page.evaluate("studio.take()")))
    page.evaluate("studio.show = 2")
    softness = unpacked(picture(page.evaluate("studio.take()")))
    near, far = page.evaluate("[reef.scene.debug.camera.near, reef.scene.debug.camera.far]")
    page.close()

    small = (size[0] // MAP_SCALE, size[1] // MAP_SCALE)
    depth = near * far / (far - screen_depth * (far - near))
    # Only the tank matters: everything beyond it counts as its back pane.
    tank = depth < np.percentile(depth, 5) + 7
    limits = [round(float(depth.min()), 2), round(float(depth[tank].max()), 2)]
    depth = (np.minimum(depth, limits[1]) - limits[0]) / (limits[1] - limits[0])

    share = (linear(calm) - linear(dark)).sum(-1) / np.maximum(linear(calm).sum(-1), 0.02) / RIPPLE
    # What moves draws its surroundings along, so that its edges do not tear.
    softness = Image.fromarray((np.clip(softness, 0, 1) * 255).astype(np.uint8))
    softness = softness.resize(small, Image.BOX).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2))

    maps = Image.new("L", (small[0], small[1] * 3))
    for row, layer in enumerate([grey(depth, small), grey(share / STRONGEST, small)]):
        maps.paste(Image.fromarray((np.asarray(layer) * 255).round().astype(np.uint8)), (0, small[1] * row))
    maps.paste(softness, (0, small[1] * 2))
    maps.convert("RGB").save(f"assets/maps-{name}.webp", quality=80, method=6)
    return limits


# Poses one fish at one moment of its stroke, alone in front of the lens.
POSE = """async ([index, frame, frames, width, height, pixels, behind]) => {
    const { SWIMMERS, swimIn } = await import('/src/opening/swimmers.js');
    const { seenFrom } = await import('/src/optics.js');
    const { renderer, scenes, camera } = reef.scene.debug;
    const swimmer = SWIMMERS[index];
    const { x, y, z, heading } = swimIn(swimmer, 3);
    // Of the room only the marks stay, which open the panes (see panes.js); they go unseen.
    for (const { children } of Object.values(scenes)) {
      for (const object of children) {
        const isMark = object.material?.stencilRef > 0 && scenes.room.children.includes(object);
        object.visible = Boolean(object.isLight) || isMark;
        delete object.userData.box;
        if (isMark) object.material.colorWrite = false;
      }
    }
    const fish = studio.fish[reef.life.animals.findIndex(({ id }) => id === swimmer.id)];
    fish.visible = true;
    fish.position.set(x, y, z);
    fish.rotation.set(0, (heading * Math.PI) / 2, 0);

    const turn = (2 * Math.PI * frame) / frames;
    const { uniforms } = renderer.properties.get(fish.children[0].material);
    uniforms.uBeat.value = turn;
    uniforms.uStroke.value = 0.42;
    uniforms.uCurl.value = 0;
    uniforms.uTailSpread.value = 0.9;
    uniforms.uFinWave.value = 1;
    uniforms.uBreath.value = turn;
    const row = (phase) => 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(turn + phase));
    uniforms.uRow.value.set(row(0), row(2.8), row(-0.6), row(2.2));
    uniforms.uErect.value.set(swimmer.species === 'firefish' ? 0.65 : 0.85, 0.95, 0.95, 0.75);

    // A window of the camera's view, just as wide as the picture of this fish.
    camera.aspect = 1;
    camera.updateProjectionMatrix();
    // Where the fish is seen, not where it is; the same goes for how wide it seems.
    const seen = (x, y, z) =>
      fish.position.clone().fromArray(seenFrom([x, y, z], camera.position.toArray())).project(camera);
    const at = seen(x, y, z);
    const share = seen(x + (swimmer.length * width) / 2, y, z).x - at.x; // of the whole view
    const full = pixels / share;
    renderer.setPixelRatio(1);
    renderer.setSize(pixels, pixels * height, false);
    camera.setViewOffset(full, full, (at.x * 0.5 + 0.5) * full - pixels / 2,
      (0.5 - at.y * 0.5) * full - (pixels * height) / 2, pixels, pixels * height);
    renderer.setClearColor(behind);
    const taken = studio.take();
    camera.clearViewOffset();
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    return [taken, heading];
}"""


def take_fish(browser):
    """Each kind of fish through its stroke, cut out by photographing it on black and on white."""
    kinds = {"clown": 0, "gramma": 2, "firefish": 3}  # its place among the SWIMMERS
    height = round(FRAME_WIDTH * SPRITE["height"])
    rows = -(-FRAMES * len(kinds) // COLUMNS)
    sheet = Image.new("RGBA", (FRAME_WIDTH * COLUMNS, height * rows))
    page = open_tank(browser, [450, 1070], 1)
    page.evaluate(PREPARE, ["tall", TAKEN_AT])
    cell = 0
    for index in kinds.values():
        for frame in range(FRAMES):
            shots = []
            for behind in (0x000000, 0xFFFFFF):
                data, heading = page.evaluate(POSE, [index, frame, FRAMES, SPRITE["width"], SPRITE["height"], FRAME_WIDTH * 4, behind])
                shots.append(picture(data)[..., :3].astype(np.float64) / 255)
            on_black, on_white = shots
            alpha = np.clip(1 - (on_white - on_black).mean(-1), 0, 1)
            color = on_black / np.maximum(alpha, 1e-3)[..., None]
            cut = np.dstack([np.clip(color, 0, 1), alpha])
            cut = Image.fromarray((cut * 255).round().astype(np.uint8), "RGBA")
            cut = cut.convert("RGBa").resize((FRAME_WIDTH, height), Image.LANCZOS).convert("RGBA")
            if heading < 0:
                cut = cut.transpose(Image.FLIP_LEFT_RIGHT)
            sheet.paste(cut, (cell % COLUMNS * FRAME_WIDTH, cell // COLUMNS * height))
            cell += 1
    page.close()
    sheet.save("assets/fish.webp", quality=82, alpha_quality=90, method=6)
    species = {kind: {"first": i * FRAMES, **SPRITE} for i, kind in enumerate(kinds)}
    return {"frames": FRAMES, "columns": COLUMNS, "rows": rows, "seconds": STROKE_SECONDS, "species": species}


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(args=GL_FLAGS)
        page = browser.new_page()
        page.goto(BASE + "docs/architecture.md")
        sizes = page.evaluate("""async () => Object.entries((await import('/src/framing.js')).STILLS)
            .map(([name, { size }]) => [name, size])""")
        page.close()
        depths = {name: take_still(browser, name, size) for name, size in sizes}
        sprites = take_fish(browser)
        browser.close()

    taken = {"time": TAKEN_AT, "ripple": RIPPLE, "strongest": STRONGEST, "softest": SOFTEST}
    with open("src/opening/pictures.js", "w", encoding="utf8") as file:
        file.write(f"""/** Written by tools/still.py together with the pictures in assets/. Do not edit. */

/** The water's clock and the ripple of the light in the photographs, and what white means in the maps. */
export const TAKEN = {json.dumps(taken)};

/** For each photograph, the distances that black and white stand for. */
export const DEPTHS = {json.dumps(depths)};

/** The sheet of fish: `seconds` for all `frames` of one kind; sizes in body lengths. */
export const SPRITES = {json.dumps(sprites)};
""")


if __name__ == "__main__":
    main()
