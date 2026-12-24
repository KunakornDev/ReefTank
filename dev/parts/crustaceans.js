/**
 * Stage part: the cleaner shrimp and the hermit crab on their rounds over
 * rock and sand, and the four empty shells.
 *
 *   dev/stage.html?part=crustaceans            both animals, each running through what it can do
 *   ...&solo=shrimp | hermit | shells          only one of them, with the camera close
 *   ...&act=walk | pick | wave | clean | scare | hide | stand
 *                                              hold one behaviour instead of the usual round
 *   ...&shell=0..3                             the shell the crab wears (default: a new one each lap)
 *   ...&spot=x,z                               with `solo`: walk round this point instead
 *
 * From the console or a screenshot script:
 *
 *   stage.closeUp('shrimp', 'side', 1.2)       look at an animal from 'side', 'front', 'rear',
 *                                              'top' or 'quarter', from a distance in body lengths
 *   stage.cast.shrimp.view                     the hand-made view that drives it
 */

import * as THREE from 'three';
import { createHermitCrab } from '../../src/render/crustaceans/hermitCrab.js';
import { SHELL_COUNT, createShell } from '../../src/render/crustaceans/shell.js';
import { createShrimp } from '../../src/render/crustaceans/shrimp.js';
import { groundHeight, rockDistance, rockNormal, sandHeight } from '../../src/sim/terrain.js';
import { TAU, damp, lerp } from '../../src/util/math.js';

const params = new URLSearchParams(location.search);
const WORLD_UP = new THREE.Vector3(0, 1, 0);

/** What an animal does on its round, one scene after another. `pace` is a share of its top speed. */
const ROUNDS = {
  shrimp: [
    { seconds: 7, pace: 1 },
    { seconds: 4, pace: 0, picking: true },
    { seconds: 5, pace: 0.8, picking: true },
    { seconds: 5, pace: 0, display: true },
    { seconds: 6, pace: 0, display: true, client: true },
    { seconds: 4, pace: 1 },
    { seconds: 4, pace: 0, scare: true },
    { seconds: 5, pace: 1.5 },
  ],
  hermit: [
    { seconds: 6, pace: 0.85 },
    { seconds: 2, pace: 0 },
    { seconds: 5, pace: 0.85, picking: true },
    { seconds: 4, pace: 0, picking: true },
    { seconds: 5, pace: 0.85 },
    { seconds: 3, pace: 0, scare: true, withdrawn: true },
    { seconds: 3.5, pace: 0 },
  ],
};

/** One behaviour held for ever, chosen with `?act=`. */
const ACTS = {
  walk: { pace: 1 },
  stand: { pace: 0 },
  pick: { pace: 0, picking: true },
  wave: { pace: 0, display: true },
  clean: { pace: 0, display: true, client: true },
  scare: { pace: 0, scare: true, withdrawn: true, repeat: 5 },
  hide: { pace: 0, withdrawn: true },
};

/** The same fields as the simulation's `view` (see docs/architecture.md). */
function createView() {
  return {
    position: new THREE.Vector3(),
    forward: new THREE.Vector3(0, 0, 1),
    up: new THREE.Vector3(0, 1, 0),
    velocity: new THREE.Vector3(),
    effort: 0,
    alarm: 0,
    feeding: false,
    resting: false,
    display: 0,
    posing: false,
    picking: 0,
    withdrawn: 0,
    shell: 0,
    client: null,
  };
}

/**
 * Walks a view round an ellipse on the ground and plays a list of scenes,
 * easing the signals the way the simulation does.
 */
function createRound({ centre, radii, stride, lurches, scenes, startAngle = 0 }) {
  const view = createView();
  const normal = new THREE.Vector3();
  const previous = new THREE.Vector3();
  const client = new THREE.Vector3();
  let angle = startAngle;
  let scene = 0;
  let sceneTime = 0;
  let speed = 0;
  let laps = 0;
  let scared = false;

  const place = (at, out) => {
    const x = centre[0] + Math.cos(at) * radii[0];
    const z = centre[1] + Math.sin(at) * radii[1];
    return out.set(x, groundHeight(x, z, view.position.y + 0.3), z);
  };
  view.position.y = 1.2;
  place(angle, view.position);

  return {
    view,
    get laps() {
      return laps;
    },

    update(dt, time) {
      const now = scenes[scene];
      sceneTime += dt;
      if (sceneTime > (now.seconds ?? Infinity)) {
        sceneTime = 0;
        scared = false;
        scene = (scene + 1) % scenes.length;
      }
      if (now.repeat && sceneTime > now.repeat) {
        sceneTime = 0;
        scared = false;
      }

      // The hermit crab heaves its shell along in surges, as in src/sim/walking.js.
      const surge = lurches ? 0.55 + 0.45 * Math.max(0, Math.sin(time * 1.3)) : 1;
      const tucked = view.withdrawn > 0.15;
      speed = lerp(speed, tucked ? 0 : now.pace * stride * surge, damp(6, dt));

      previous.copy(view.position);
      const radius = Math.hypot(Math.sin(angle) * radii[0], Math.cos(angle) * radii[1]);
      angle += (speed * dt) / radius;
      if (angle > startAngle + TAU) {
        angle -= TAU;
        laps++;
      }
      place(angle, view.position);
      view.velocity.subVectors(view.position, previous).divideScalar(dt);

      // Lean to the slope, though never all the way; sand counts as level.
      const { x, y, z } = view.position;
      if (rockDistance(x, y, z) > 0.1) normal.copy(WORLD_UP);
      else
        rockNormal(x, y + 0.05, z, normal)
          .lerp(WORLD_UP, 0.4)
          .normalize();
      view.up.lerp(normal, Math.min(1, 3 * dt)).normalize();

      view.forward.set(-Math.sin(angle) * radii[0], 0, Math.cos(angle) * radii[1]);
      view.forward.addScaledVector(view.up, -view.forward.dot(view.up)).normalize();

      if (now.scare && !scared) {
        scared = true;
        view.alarm = 1;
      }
      view.alarm = Math.max(0, view.alarm - dt / 4);
      view.display = lerp(view.display, now.display ? 1 : 0, damp(6, dt));
      view.picking = lerp(view.picking, now.picking ? 1 : 0, damp(5, dt));
      const hiding = now.withdrawn && sceneTime < (now.seconds ?? now.repeat ?? Infinity) - 0.5;
      view.withdrawn = lerp(view.withdrawn, hiding ? 1 : 0, damp(hiding ? 14 : 1.1, dt));

      // A fish to clean: a point hanging ahead of the animal and a little above it.
      if (now.client) {
        client
          .copy(view.position)
          .addScaledVector(view.forward, 0.3)
          .addScaledVector(WORLD_UP, 0.22);
        client.y += 0.02 * Math.sin(time * 0.8);
        view.client = client;
      } else {
        view.client = null;
      }
    },
  };
}

const CAMERA_SIDES = {
  side: [1, 0.25, 0.1],
  front: [0.12, 0.25, 1],
  rear: [-0.2, 0.35, -1],
  top: [0.02, 1, 0.12],
  quarter: [0.7, 0.5, 0.75],
  low: [0.9, 0.05, 0.5],
};

export default function setup(stage) {
  const solo = params.get('solo');
  const act = ACTS[params.get('act')];
  const cast = {};

  const spot = params.has('spot') ? params.get('spot').split(',').map(Number) : null;

  const add = (name, part, round, length) => {
    stage.scene.add(part.object);
    cast[name] = { part, round, view: round.view, length };
  };

  if (!solo || solo === 'shrimp') {
    const length = 0.5;
    const round = createRound({
      centre: spot ?? [-0.55, 0.95],
      radii: [0.4, 0.32],
      stride: 0.24,
      lurches: false,
      scenes: act ? [act] : ROUNDS.shrimp,
      startAngle: 1.2,
    });
    add('shrimp', createShrimp({ length }), round, length);
  }

  if (!solo || solo === 'hermit') {
    const length = 0.34;
    const round = createRound({
      centre: spot ?? [0.35, 1.25],
      radii: [0.55, 0.28],
      stride: 0.17,
      lurches: true,
      scenes: act ? [act] : ROUNDS.hermit,
      startAngle: 0.6,
    });
    add('hermit', createHermitCrab({ length }), round, length);
  }

  if (!solo || solo === 'shells') {
    for (let index = 0; index < SHELL_COUNT; index++) {
      const shell = createShell(index, { length: 0.3 });
      const x = 1.15 + index * 0.3;
      const z = 1.55 - (index % 2) * 0.2;
      shell.position.set(x, sandHeight(x, z), z);
      shell.rotation.y = index * 2.1 + 0.5;
      stage.scene.add(shell);
    }
  }

  const offset = new THREE.Vector3();
  const target = new THREE.Vector3();
  const from = new THREE.Vector3();

  /** Puts the camera beside an animal, `distance` body lengths away. */
  stage.closeUp = (name, side = 'side', distance = 2.5) => {
    const { part, length } = cast[name];
    part.object.updateWorldMatrix(true, false);
    offset
      .fromArray(CAMERA_SIDES[side])
      .normalize()
      .multiplyScalar(distance * length);
    target.set(0, length * 0.2, 0).applyMatrix4(part.object.matrixWorld);
    from
      .copy(offset)
      .transformDirection(part.object.matrixWorld)
      .multiplyScalar(offset.length())
      .add(target);
    stage.look(from.toArray(), target.toArray());
  };
  stage.cast = cast;

  if (solo === 'shells') stage.look([1.6, 0.95, 2.5], [1.6, 0.38, 1.5]);
  else if (solo === 'hermit') stage.look([0.6, 0.8, 2.3], [0.4, 0.4, 1.3]);
  else if (solo === 'shrimp') stage.look([-0.3, 0.9, 2.1], [-0.55, 0.5, 0.95]);
  else stage.look([0.1, 1.0, 2.9], [0, 0.45, 1.1]);

  const forcedShell = params.has('shell') ? Number(params.get('shell')) : null;
  return (dt, time) => {
    for (const { part, round, view } of Object.values(cast)) {
      round.update(dt, time);
      view.shell = forcedShell ?? round.laps % SHELL_COUNT;
      part.update(view, dt);
    }
  };
}
