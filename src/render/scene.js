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
import { useBakedSkin } from './fish/index.js';
import { createFlakes } from './flakes.js';
import { createGarden } from './garden/index.js';
import { createLighting } from './lighting.js';
import { createPicker } from './picking.js';
import { createRockwork } from './rockwork.js';
import { createRoom } from './room.js';
import { breathe, createWarmUp } from './warmUp.js';
import { createShadows } from './shadows.js';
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
 * @param {(name: string) => URL} assetUrl   where a file of assets/ is
 */
/** A picture from assets/, ready to be made a texture of. */
async function picture(url) {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
}

export async function createScene(canvas, getLife, on, assetUrl) {
  // Asked for first, so that it travels while the renderer is set up.
  const rockData = fetch(assetUrl('rock.bin')).then((response) => {
    if (!response.ok) throw new Error(`reef-tank: no rock (${response.status})`);
    return response.arrayBuffer();
  });
  const clownSkin = Promise.all(['clown-color.webp', 'clown-normal.webp'].map((n) => picture(assetUrl(n))));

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
  const { lamp } = createLighting(scene);
  const shadows = createShadows(renderer, scene, lamp);

  const warmUp = createWarmUp(renderer, scene, rig);

  /** Builds one part of the tank, then lets the page see to other things for a moment. */
  async function add(build) {
    const before = scene.children.length;
    const part = build();
    for (const object of scene.children.slice(before)) warmUp.add(object);
    await breathe();
    return part;
  }

  const life = getLife();
  const water = await add(() => createWater(scene));
  const rock = await rockData;
  await add(() => createRockwork(scene, rock));
  const garden = await add(() => createGarden(scene));
  const anemone = await add(() => createAnemone(scene));
  useBakedSkin('clown', ...(await clownSkin));
  const cast = createCast(scene);
  for (const animal of life.animals) await add(() => cast.add(animal));
  await add(() => cast.syncSpareShells(life.spareShells));
  const flakes = await add(() => createFlakes(scene));
  const room = await add(() => createRoom(scene));
  const bottle = await add(() =>
    createBottle(scene, {
      home: new THREE.Vector3(BOTTLE_HOME[0], room.tableTop, BOTTLE_HOME[1]),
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

  renderer.shadowMap.autoUpdate = false; // `frame` says when
  const keepShadows = () => shadows.keep([...cast.objects, bottle.object], rig.camera);
  await warmUp.finish(keepShadows);

  // A phone may take the graphics card away from a page in the background. When it gives it
  // back three.js brings everything in again, except for the shadows that were kept.
  let shadowsAreLost = false;
  canvas.addEventListener('webglcontextrestored', () => (shadowsAreLost = true));

  return {
    /** Internals, for tests and tinkering only. */
    debug: { renderer, scene, camera: rig.camera, controls: rig.controls },

    /** Sets the water's clock, in seconds. */
    setTime: water.setTime,

    /**
     * Draws one frame. The tank moves on by `dt` seconds; the last frame was
     * `passed` seconds ago.
     */
    frame(dt, passed = dt) {
      const life = getLife();
      water.update(dt);
      room.update(dt);
      bottle.update(dt);
      if (cast.update(life, dt) || shadowsAreLost) {
        shadowsAreLost = false;
        keepShadows();
      }
      anemone.update(dt, life);
      flakes.update(life.foods, flakeSource);
      rig.update(dt);
      rig.watchFrameTime(passed);
      // Nothing here moves so fast that its shadow must be drawn afresh in every frame;
      // but if `keepShadows` has asked for it, this one cannot do without.
      if (frames++ % 2 === 0) renderer.shadowMap.needsUpdate = true;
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
