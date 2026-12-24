/**
 * Warming up: everything the graphics card must do once before the tank can be
 * drawn at full speed, done while nobody can see it.
 *
 * The card's process draws the opening picture as well, and whatever it does
 * here it does instead of that. A shader that is drawn with for the first time
 * stops it for a few hundredths of a second. One such stop goes unnoticed in
 * slow-moving water, several in a row do not. So the tank is drawn one new
 * shader at a time, very small, and after each the picture gets time to go on.
 */

/** Frames that are left to the opening picture after each new shader. */
const FRAMES_BETWEEN = 2;
/** The card is not waited for any longer than this, in milliseconds. */
const PATIENCE = 1500;
/** Whole frames drawn to see how long the card takes for one. */
const TRIAL_FRAMES = 5;

const channel = new MessageChannel();
const waiting = [];
channel.port1.onmessage = () => waiting.shift()();

/** Lets the page see to other things, such as a finger on the screen. */
export const breathe = () =>
  new Promise((resolve) => {
    waiting.push(resolve);
    channel.port2.postMessage(null);
  });

/** The next frame; or soon, if the page is hidden and draws none. */
const nextFrame = () =>
  new Promise((resolve) => {
    requestAnimationFrame(resolve);
    setTimeout(resolve, 100);
  });

/** Resolves when the graphics card has done all that was asked of it. */
async function settled(gl) {
  const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const start = performance.now();
  do await breathe();
  while (
    gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED &&
    performance.now() - start < PATIENCE
  );
  gl.deleteSync(fence);
}

/** Drawn, and not drawn, by a camera that sees layer 0. */
const SHOWN = 0;
const HIDDEN = 1;

const isDrawn = (object) => object.isMesh || object.isPoints;

export function createWarmUp(renderer, scene, rig) {
  const gl = renderer.getContext();
  const things = []; // { object, compiled }: everything that is drawn, in the order it was built
  const drawn = new Set(); // the shaders that have been used

  /** True if `object` shows a shader that nothing before it has used. */
  function isNew({ material }) {
    const known = drawn.size;
    for (const each of [material].flat()) {
      drawn.add(renderer.properties.get(each).currentProgram);
    }
    return drawn.size > known;
  }

  /** Draws every thing once, a few pixels small. */
  async function drawEach() {
    for (const { object } of things) object.layers.set(HIDDEN);
    renderer.setViewport(0, 0, 4, 4);
    for (const { object, compiled } of things) {
      await compiled;
      object.layers.set(SHOWN);
      renderer.render(scene, rig.camera);
      object.layers.set(HIDDEN);
      if (!isNew(object)) continue;
      await settled(gl);
      for (let i = 0; i < FRAMES_BETWEEN; i++) await nextFrame();
    }
    for (const { object } of things) object.layers.set(SHOWN);
  }

  /** The time the card takes for a whole frame, in milliseconds: the best of a few. */
  async function timeFrame() {
    let best = Infinity;
    for (let i = 0; i < TRIAL_FRAMES; i++) {
      await nextFrame();
      await settled(gl);
      const start = performance.now();
      renderer.render(scene, rig.camera);
      await settled(gl);
      // The first one still brings in what the small pictures did not need.
      if (i > 0) best = Math.min(best, performance.now() - start);
    }
    return best;
  }

  return {
    /**
     * Takes on a finished piece of the tank. Its shaders are compiled in the
     * background, by the graphics driver, while the next piece is being built.
     */
    add(piece) {
      const compiled = renderer.compileAsync(piece, rig.camera, scene);
      piece.traverse((object) => {
        if (isDrawn(object)) things.push({ object, compiled });
      });
    },

    /** Resolves when the tank can be drawn without a hitch, at a size the card can keep up with. */
    async run() {
      rig.camera.updateMatrixWorld();
      await drawEach();
      rig.fillCanvas();
      rig.fitTo(await timeFrame());
    },
  };
}
