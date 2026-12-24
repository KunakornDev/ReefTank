/**
 * The bodies that are drawn against the rock that is drawn: whatever the fish
 * do, no part of them may pass through stone or glass. Each fish's real mesh
 * is posed the way the renderer poses it and compared with the rock.
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { TANK } from '../src/config.js';
import { buildFishGeometry, FIN } from '../src/render/fish/geometry.js';
import { clownfish } from '../src/render/fish/species/clownfish.js';
import { firefish } from '../src/render/fish/species/firefish.js';
import { royalGramma } from '../src/render/fish/species/royalGramma.js';
import { createLife } from '../src/sim/life.js';
import { rockDistance } from '../src/sim/terrain.js';

const ANATOMY = { clown: clownfish, gramma: royalGramma, firefish };
const STEP = 1 / 30;
const DAY = 1440;
/** Steps between two looks, and how many of a body's vertices are looked at: one in so many. */
const LOOK_EVERY = 15;
const VERTEX_EVERY = 7;
/** A millimetre: the shaders fold that much of a fin flat. */
const SLACK = 0.01;

/** Vertices of the body and the tail fin at rest, for a fish one unit long. */
function outlineOf(anatomy) {
  const { position, aFin } = buildFishGeometry(anatomy).attributes;
  const outline = [];
  for (let i = 0; i < position.count; i += VERTEX_EVERY) {
    const part = aFin.getZ(i);
    if (part !== FIN.body && part !== FIN.tail) continue;
    outline.push(new Vector3().fromBufferAttribute(position, i).divideScalar(anatomy.totalLength));
  }
  return outline;
}

const outlines = Object.fromEntries(
  Object.entries(ANATOMY).map(([species, anatomy]) => [species, outlineOf(anatomy)]),
);

/** How deep the fish is in the rock, and how far through the glass. */
function trespass({ species, length, view }) {
  const turn = new Quaternion().setFromRotationMatrix(
    new Matrix4().lookAt(view.forward, new Vector3(), new Vector3(0, 1, 0)),
  );
  const point = new Vector3();
  let inRock = 0;
  let inGlass = 0;
  for (const vertex of outlines[species]) {
    point.copy(vertex).multiplyScalar(length).applyQuaternion(turn).add(view.position);
    inRock = Math.max(inRock, -rockDistance(point.x, point.y, point.z));
    inGlass = Math.max(
      inGlass,
      Math.abs(point.x) - TANK.halfWidth,
      Math.abs(point.z) - TANK.halfDepth,
      point.y - TANK.waterLevel,
    );
  }
  return { inRock, inGlass };
}

for (const seed of [1, 2024, 77777]) {
  test(`no fish passes through rock, glass or surface (seed ${seed})`, () => {
    const life = createLife({ ...createLife().save(), seed });
    const fish = life.animals.filter((animal) => animal.species in ANATOMY);

    for (let step = 0; step * STEP < 2 * DAY; step++) {
      // A keeper with a heavy hand: food draws the fish into every corner.
      if (step % (300 / STEP) === 0) life.feed({ x: 1.15, z: 1.2, delay: 0.4 });
      life.step(STEP);
      if (step % LOOK_EVERY !== 0) continue;

      for (const animal of fish) {
        const { inRock, inGlass } = trespass(animal);
        const when = `${animal.id}, ${animal.activity}, at ${(step * STEP).toFixed(1)} s`;
        assert.ok(inRock < SLACK, `${when}: ${inRock.toFixed(3)} deep in the rock`);
        assert.ok(inGlass < SLACK, `${when}: ${inGlass.toFixed(3)} through the glass`);
      }
    }
  });
}
