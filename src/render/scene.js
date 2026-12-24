/**
 * The picture: everything that is drawn, assembled around one renderer.
 * All motion of the animals comes from the simulation; this module only
 * shows it.
 */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { FOOD_DROPS } from '../sim/layout.js';
import { createAnemone } from './anemone.js';
import { FLAKE_AIR_TIME, createBottle } from './bottle.js';
import { createCameraRig } from './camera.js';
import { createCast } from './cast.js';
import { createEnvironment } from './environment.js';
import { createFlakes } from './flakes.js';
import { createGarden } from './garden/index.js';
import { createLighting } from './lighting.js';
import { createPicker } from './picking.js';
import { createRockwork } from './rockwork.js';
import { createRoom } from './room.js';
import { createWater } from './water.js';

/** Where the food jar stands on the table, to the right of the tank. */
const BOTTLE_HOME = [3.02, 1.85];

/** Lets the browser see to other things, such as a finger on the screen. */
const breathe = () => new Promise((resolve) => setTimeout(resolve));
/** The next frame; or soon, if the page is hidden and draws none. */
const nextFrame = () =>
  new Promise((resolve) => {
    requestAnimationFrame(resolve);
    setTimeout(resolve, 100);
  });

/**
 * Builds the tank piece by piece, so that the page never freezes, and
 * resolves when it can be drawn without a hitch.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {() => object} getLife   the current simulation (it can be swapped when a save arrives)
 * @param {object} on              `name({ sciName, anchor } | null)`, `feed({ x, z, delay })` -> boolean
 */
export async function createScene(canvas, getLife, on) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const rig = createCameraRig(canvas, renderer);
  createLighting(scene);

  const pieces = []; // { object, compiled }: everything to be drawn, in the order it was built

  /**
   * Builds one part of the tank. Its shaders are compiled in the background,
   * by the graphics driver, while the next part is being built.
   */
  async function add(build) {
    const before = scene.children.length;
    const part = build();
    for (const object of scene.children.slice(before)) {
      pieces.push({ object, compiled: renderer.compileAsync(object, rig.camera, scene) });
    }
    await breathe();
    return part;
  }

  const life = getLife();
  const environment = await add(() => createEnvironment(renderer));
  const water = await add(() => createWater(scene));
  await add(() => createRockwork(scene, environment));
  const garden = await add(() => createGarden(scene));
  const anemone = await add(() => createAnemone(scene));
  const cast = createCast(scene);
  for (const animal of life.animals) await add(() => cast.add(animal));
  await add(() => cast.syncSpareShells(life.spareShells));
  const flakes = await add(() => createFlakes(scene));
  const room = await add(() => createRoom(scene, environment));
  const bottle = await add(() =>
    createBottle(scene, {
      home: new THREE.Vector3(BOTTLE_HOME[0], room.tableTop, BOTTLE_HOME[1]),
      environment,
    }),
  );

  const feederMouth = new THREE.Vector3(
    -TANK.halfWidth + 0.3,
    TANK.height + 0.1,
    FOOD_DROPS.feeder.z,
  );
  /** Where a flake that is still in the air was shaken out: the jar or the feeder. */
  const flakeSource = (food) =>
    food.position.x > (FOOD_DROPS.bottle.x + FOOD_DROPS.feeder.x) / 2 ? bottle.mouth : feederMouth;

  function feedFromBottle() {
    if (bottle.busy) return;
    bottle.pour(() => {
      const fed = on.feed({ ...FOOD_DROPS.bottle, delay: FLAKE_AIR_TIME });
      if (!fed) bottle.refuse();
    });
  }

  createPicker({
    canvas,
    camera: rig.camera,
    getLife,
    bottleTarget: bottle.hitTarget,
    scenery: [...garden.named, anemone.named],
    on: {
      bottle: feedFromBottle,
      name: on.name,
      nothing: () => on.name(null),
      home: rig.goHome,
    },
  });

  const anchor = new THREE.Vector3();
  let frames = 0;

  /**
   * A shader costs a moment more when it is first drawn with. Drawing the
   * pieces one by one, a few pixels small, spreads those moments out: at most
   * a few new shaders to a frame.
   */
  async function warmUp() {
    const drawn = new Set();
    /** True if `object` shows a shader that nothing before it has used. */
    const isNew = (object) => {
      const known = drawn.size;
      object.traverse(({ material }) => {
        for (const each of material ? [material].flat() : []) {
          drawn.add(renderer.properties.get(each).currentProgram);
        }
      });
      return drawn.size > known;
    };

    for (const { object } of pieces) object.visible = false;
    renderer.setViewport(0, 0, 4, 4);
    for (const { object, compiled } of pieces) {
      await compiled;
      object.visible = true;
      renderer.render(scene, rig.camera);
      object.visible = false;
      if (isNew(object)) await nextFrame();
    }
    for (const { object } of pieces) object.visible = true;
    renderer.shadowMap.autoUpdate = false; // from here on `frame` says when
    rig.resize();
  }

  rig.camera.updateMatrixWorld();
  await warmUp();

  return {
    /** Internals, for tests and tinkering only. */
    debug: { renderer, scene, camera: rig.camera, controls: rig.controls },

    /** Sets the water's clock, in seconds. */
    setTime: water.setTime,

    /** Draws one frame, `dt` seconds after the last. */
    frame(dt) {
      const life = getLife();
      water.update(dt);
      room.update(dt);
      bottle.update(dt);
      cast.update(life, dt);
      anemone.update(dt, life);
      flakes.update(life.foods, flakeSource);
      rig.update(dt);
      rig.watchFrameTime(dt);
      // Nothing here moves so fast that its shadow must be drawn afresh in every frame.
      renderer.shadowMap.needsUpdate = frames++ % 2 === 0;
      renderer.render(scene, rig.camera);
    },

    /** The automatic feeder's drum makes its turn. */
    feederTurns() {
      room.feeder.turn();
    },

    /**
     * Screen position, in CSS pixels, of a world point given by `place(out)`;
     * null when it is behind the camera.
     */
    toScreen(place) {
      place(anchor).project(rig.camera);
      if (anchor.z > 1) return null;
      return [
        (anchor.x * 0.5 + 0.5) * canvas.clientWidth,
        (0.5 - anchor.y * 0.5) * canvas.clientHeight,
      ];
    },
  };
}
