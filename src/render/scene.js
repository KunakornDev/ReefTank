/**
 * The picture: everything that is drawn, assembled around one renderer.
 * All motion of the animals comes from the simulation; this module only
 * shows it.
 */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { seenFrom } from '../optics.js';
import { FOOD_DROPS } from '../sim/layout.js';
import { FLAKE_AIR_TIME, createBottle } from './bottle.js';
import { createCameraRig } from './camera.js';
import { createCast } from './cast.js';
import { adaptTo, loadFilm } from './film.js';
import { useModels } from './fish/index.js';
import { loadFish } from './fish/models.js';
import { createFlakes } from './flakes.js';
import { createLighting } from './lighting.js';
import { SCENERY } from './names.js';
import { createPanes } from './panes.js';
import { createPicker } from './picking.js';
import { createReef, loadReef } from './reef.js';
import { createRoom, loadRoom } from './room.js';
import { breathe, createWarmUp } from './warmUp.js';
import { createWater } from './water.js';

/** Where the food jar stands on the table, to the right of the tank. */
const BOTTLE_HOME = [3.02, 1.85];

/**
 * Builds the tank piece by piece, so that the page never freezes, and
 * resolves when it can be drawn without a hitch.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {() => object} getLife   the current simulation (it can be swapped when a save arrives)
 * @param {object} on              `name({ sciName, anchor } | null)`, `feed({ x, z, delay })` -> boolean
 * @param {(name: string) => string} assetUrl   where a file of assets/ is
 */
export async function createScene(canvas, getLife, on, assetUrl) {
  // Asked for first, so that all travels while the renderer is set up.
  const loadingReef = loadReef(assetUrl);
  const loadingRoom = loadRoom(assetUrl);
  const loadingFish = loadFish(assetUrl);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    stencil: true, // see panes.js
    powerPreference: 'high-performance',
  });
  loadFilm(renderer);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // `frame` says when

  // What stands in the water, what is seen before one looks into it, and what lies over it.
  const scenes = { tank: new THREE.Scene(), room: new THREE.Scene(), glass: new THREE.Scene() };
  const { tank, room, glass } = scenes;
  const rig = createCameraRig(canvas, renderer);
  createLighting(tank, room);

  function draw() {
    renderer.shadowMap.needsUpdate = true;
    panes.draw(rig.camera);
  }
  const warmUp = createWarmUp(renderer, rig, draw);

  /** Builds one part of the tank, then lets the page see to other things for a moment. */
  async function add(build) {
    const before = Object.values(scenes).map((scene) => scene.children.length);
    const part = build();
    Object.values(scenes).forEach((scene, i) => {
      for (const object of scene.children.slice(before[i])) warmUp.add(object, scene);
    });
    await breathe();
    return part;
  }

  const panes = await add(() => createPanes(renderer, scenes));
  const life = getLife();
  const water = await add(() => createWater(tank, glass));
  const reefFiles = await loadingReef;
  const reef = await add(() => createReef(tank, reefFiles));
  useModels(await loadingFish);
  const cast = createCast(tank);
  for (const animal of life.animals) await add(() => cast.add(animal));
  await add(() => cast.syncSpareShells(life.spareShells));
  const flakes = await add(() => createFlakes(scenes));
  const roomFiles = await loadingRoom;
  const surroundings = await add(() => createRoom(room, glass, roomFiles));
  const bottle = await add(() =>
    createBottle(room, {
      home: new THREE.Vector3(BOTTLE_HOME[0], surroundings.tableTop, BOTTLE_HOME[1]),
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
    if (getLife().hasPlenty) bottle.refuse();
    else bottle.pour(() => on.feed({ ...FOOD_DROPS.bottle, delay: FLAKE_AIR_TIME }));
  }

  createPicker({
    canvas,
    camera: rig.camera,
    getLife,
    bottleTarget: bottle.hitTarget,
    scenery: SCENERY,
    on: {
      bottle: feedFromBottle,
      name: on.name,
      nothing: () => on.name(null),
      home: rig.goHome,
    },
  });

  await warmUp.finish();

  const anchor = new THREE.Vector3();
  let frames = 0;

  return {
    /** Internals, for tests and tinkering only. */
    debug: { renderer, scenes, panes, camera: rig.camera, controls: rig.controls },

    /** Sets the water's clock, in seconds. */
    setTime: water.setTime,

    /**
     * Draws one frame. The tank moves on by `dt` seconds; the last frame was
     * `passed` seconds ago.
     */
    frame(dt, passed = dt) {
      const life = getLife();
      water.update(dt);
      bottle.update(dt);
      surroundings.update(dt, bottle.object.position);
      cast.update(life, dt);
      reef.update(dt, life);
      flakes.update(life.foods, flakeSource);
      rig.update(dt);
      rig.watchFrameTime(passed);
      // Nothing here moves so fast that its shadow must be drawn afresh in every frame.
      if (frames++ % 2 === 0) renderer.shadowMap.needsUpdate = true;
      adaptTo(renderer, rig.camera.position);
      panes.draw(rig.camera);
    },

    /** The automatic feeder's drum makes its turn. */
    feederTurns() {
      surroundings.feeder.turn();
    },

    /**
     * Screen position, in CSS pixels, of what stands at a point of the tank
     * given by `place(out)`; null when it is behind the camera.
     */
    toScreen(place) {
      const { x, y, z } = place(anchor);
      anchor.fromArray(seenFrom([x, y, z], rig.camera.position.toArray())).project(rig.camera);
      if (anchor.z > 1) return null;
      return [
        (anchor.x * 0.5 + 0.5) * canvas.clientWidth,
        (0.5 - anchor.y * 0.5) * canvas.clientHeight,
      ];
    },
  };
}
