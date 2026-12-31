/**
 * Warming up: everything the graphics card must do once before the tank can be
 * drawn at full speed, done while nobody can see it.
 *
 * The opening picture is drawn meanwhile, by the same card and the same few
 * processor cores, and whatever is done here is taken from it. So the shaders
 * are compiled a few at a time, not all at once. And as a new shader stops the
 * card for a few hundredths of a second when it is first drawn with, whatever
 * its size, the tank is drawn one new shader at a time, very small, and after
 * each the picture gets time to go on.
 */

/** Pieces of the tank whose shaders are compiled at the same time. */
const AT_ONCE = 3;
/** Work that takes the card less than this, in milliseconds, goes unnoticed. */
const UNNOTICED = 12;
/** After more than that it is left to the opening picture for so many frames. */
const REST = 2;
/** The card is not waited for any longer than this, in milliseconds. */
const PATIENCE = 1500;
/** Whole frames drawn to see how long the card takes for one. */
const TRIAL_FRAMES = 3;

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

const pause = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

/**
 * Resolves when the graphics card has done all that was asked of it. To ask
 * whether it has is a little work for it too, so it is not asked all the time.
 */
async function settled(gl) {
  const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const start = performance.now();
  do await pause(1);
  while (
    gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED &&
    performance.now() - start < PATIENCE
  );
  gl.deleteSync(fence);
}

/** Runs jobs that return a promise, `limit` of them at a time. */
function createQueue(limit) {
  const jobs = [];
  let running = 0;
  const next = () => {
    while (running < limit && jobs.length > 0) {
      running++;
      const { job, resolve } = jobs.shift();
      job().then(() => {
        running--;
        resolve();
        next();
      });
    }
  };
  return (job) =>
    new Promise((resolve) => {
      jobs.push({ job, resolve });
      next();
    });
}

/** Drawn, and not drawn, by a camera that sees layer 0. */
const SHOWN = 0;
const HIDDEN = 1;

const isDrawn = (object) => object.isMesh || object.isPoints;

/** Every picture that a material shows. */
const texturesOf = (material) =>
  [
    ...Object.values(material),
    ...Object.values(material.uniforms ?? {}).map((uniform) => uniform.value),
  ].filter((value) => value?.isTexture);

/**
 * @param {THREE.WebGLRenderer} renderer
 * @param {object} rig       the camera, from camera.js
 * @param {() => void} draw  draws a whole frame
 */
export function createWarmUp(renderer, rig, draw) {
  const gl = renderer.getContext();
  const compile = createQueue(AT_ONCE);
  const things = []; // everything that is drawn
  const loaded = new Set(); // the textures that the card has
  const used = new Set(); // the shaders that have been drawn with
  let drawing = Promise.resolve(); // ends when all that was added has been drawn once

  /** True if `object` shows a shader that nothing before it has used. */
  function isNew({ material }) {
    const known = used.size;
    for (const each of [material].flat()) {
      used.add(renderer.properties.get(each).currentProgram);
    }
    return used.size > known;
  }

  /** Has the card do some work, and lets it rest if that took long. */
  async function atEase(work) {
    const start = performance.now();
    work();
    await settled(gl);
    if (performance.now() - start < UNNOTICED) return;
    for (let i = 0; i < REST; i++) await nextFrame();
  }

  /** Hands the card the pictures on `object`, one at a time. */
  async function loadTextures({ material }) {
    for (const each of [material].flat()) {
      for (const texture of texturesOf(each)) {
        if (loaded.has(texture)) continue;
        loaded.add(texture);
        await atEase(() => renderer.initTexture(texture));
      }
    }
  }

  /** Draws one thing for the first time, a few pixels small. */
  async function drawFirst(object, scene) {
    await loadTextures(object);
    const drawAlone = () => {
      object.layers.set(SHOWN);
      renderer.setViewport(0, 0, 4, 4);
      renderer.shadowMap.needsUpdate = true;
      renderer.render(scene, rig.camera);
      object.layers.set(HIDDEN);
    };
    if (isNew(object)) await atEase(drawAlone);
    else drawAlone();
  }

  /** The time the card takes for a whole frame, in milliseconds: the best of a few. */
  async function timeFrame() {
    const pixel = new Uint8Array(4);
    // To ask for a pixel is to wait until the card is done, to the point.
    const wait = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    let best = Infinity;
    for (let i = 0; i < TRIAL_FRAMES; i++) {
      await nextFrame();
      wait();
      const start = performance.now();
      draw();
      wait();
      // The first one still brings in what the small pictures did not need.
      if (i > 0) best = Math.min(best, performance.now() - start);
    }
    return best;
  }

  rig.camera.updateMatrixWorld();

  return {
    /** Takes on a finished piece of `scene`: compiles its shaders, then draws it once. */
    add(piece, scene) {
      const compiled = compile(() => renderer.compileAsync(piece, rig.camera, scene));
      piece.traverse((object) => {
        if (!isDrawn(object)) return;
        object.layers.set(HIDDEN);
        things.push(object);
        drawing = drawing.then(() => compiled).then(() => drawFirst(object, scene));
      });
    },

    /**
     * Resolves when the tank can be drawn without a hitch, at a size that the
     * card can keep up with.
     */
    async finish() {
      await drawing;
      for (const object of things) object.layers.set(SHOWN);
      await settled(gl);
      rig.fillCanvas();
      rig.fitTo(await timeFrame());
    },
  };
}
