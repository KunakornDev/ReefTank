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

/**
 * @param {HTMLCanvasElement} canvas
 * @param {() => object} getLife   the current simulation (it can be swapped when a save arrives)
 * @param {object} on              `name({ sciName, anchor } | null)`, `feed({ x, z, delay })` -> boolean
 */
export function createScene(canvas, getLife, on) {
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
  const environment = createEnvironment(renderer);

  const room = createRoom(scene, environment);
  const water = createWater(scene);
  createLighting(scene);
  createRockwork(scene);
  const garden = createGarden(scene);
  const anemone = createAnemone(scene);
  const cast = createCast(scene);
  const flakes = createFlakes(scene);
  const bottle = createBottle(scene, {
    home: new THREE.Vector3(BOTTLE_HOME[0], room.tableTop, BOTTLE_HOME[1]),
    environment,
  });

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

  // Build every animal and compile every shader before the first frame, so
  // the tank does not stutter while it opens.
  cast.update(getLife(), 0);
  const ready = renderer.compileAsync(scene, rig.camera).catch(() => {});

  return {
    /** Resolves when the first frame can be drawn without a hitch. */
    ready,

    /** Internals, for tests and tinkering only. */
    debug: { renderer, scene, camera: rig.camera, controls: rig.controls },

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
