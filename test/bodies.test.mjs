/**
 * The bodies that are drawn against the rock that is drawn, and against each
 * other: whatever the fish do, no part of them may pass through stone, glass or
 * another fish. Each fish's real mesh is posed the way the renderer poses it.
 */

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { TANK } from '../src/config.js';
import { createBody } from '../src/render/fish/anatomy.js';
import { buildFishGeometry, FIN } from '../src/render/fish/geometry.js';
import { readMesh } from '../src/render/fish/sculpted.js';
import { clownfish } from '../src/render/fish/species/clownfish.js';
import { firefish } from '../src/render/fish/species/firefish.js';
import { royalGramma } from '../src/render/fish/species/royalGramma.js';
import { createLife } from '../src/sim/life.js';
import { rockDistance } from '../src/sim/terrain.js';

const ANATOMY = { clown: clownfish, gramma: royalGramma, firefish };
const STEP = 1 / 30;
const DAY = 1440;
/** Steps between two looks, and about how many of a body's vertices are looked at. */
const LOOK_EVERY = 15;
const VERTICES = 300;
/** A millimetre: the shaders fold that much of a fin flat. */
const SLACK = 0.01;

const sculpted = readMesh(
  new Uint8Array(await readFile(new URL('../assets/clown.bin', import.meta.url))).buffer,
);

/** Vertices of the body and the tail fin at rest, for a fish one unit long. */
function outlineOf(anatomy) {
  const geometry = anatomy.isSculpted ? sculpted : buildFishGeometry(anatomy);
  const { position, aFin } = geometry.attributes;
  const outline = [];
  for (let i = 0; i < position.count; i++) {
    const part = aFin.getZ(i);
    if (part !== FIN.body && part !== FIN.tail) continue;
    outline.push(new Vector3().fromBufferAttribute(position, i).divideScalar(anatomy.totalLength));
  }
  // A step that has nothing in common with the rings of the mesh, so as to look all over it.
  const every = Math.max(1, Math.floor(outline.length / VERTICES) | 1);
  return outline.filter((_, i) => i % every === 0);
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

const flesh = Object.fromEntries(
  Object.entries(ANATOMY).map(([species, { profile, snout, totalLength }]) => [
    species,
    { ...createBody(profile, snout), totalLength },
  ]),
);

/** How far aside a fish holds its body at a station, in body lengths: the renderer bends it into a turn. */
const bendAt = ({ motion }, station) => motion.bend * 0.2 * station ** 2;

/** How far one fish reaches into the flesh of another, in tank units. */
function overlap(visitor, host) {
  const reach = (visitor.length + host.length) * 0.65;
  if (visitor.view.position.distanceTo(host.view.position) > reach) return 0;

  const turnOf = ({ view }) =>
    new Quaternion().setFromRotationMatrix(
      new Matrix4().lookAt(view.forward, new Vector3(), new Vector3(0, 1, 0)),
    );
  const turn = turnOf(visitor);
  const back = turnOf(host).invert();
  const body = flesh[host.species];
  const { totalLength } = flesh[visitor.species];
  const point = new Vector3();
  let deepest = 0;
  for (const vertex of outlines[visitor.species]) {
    point.copy(vertex);
    point.x += bendAt(visitor, 0.5 - vertex.z * totalLength) / totalLength;
    point.multiplyScalar(visitor.length).applyQuaternion(turn);
    point.add(visitor.view.position).sub(host.view.position).applyQuaternion(back);
    point.multiplyScalar(body.totalLength / host.length);
    const station = 0.5 - point.z;
    if (station <= 0 || station >= 1) continue;
    const wide = body.halfWidth(station);
    const share = Math.hypot(
      (point.x - bendAt(host, station)) / wide,
      (point.y - body.middle(station)) / body.halfDepth(station),
    );
    deepest = Math.max(deepest, ((1 - share) * wide * host.length) / body.totalLength);
  }
  return deepest;
}

for (const seed of [1, 2024, 77777]) {
  test(`no fish passes through rock, glass, surface or another fish (seed ${seed})`, () => {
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
        for (const other of fish) {
          if (other === animal) continue;
          const inOther = overlap(animal, other);
          assert.ok(inOther < SLACK, `${when}: ${inOther.toFixed(3)} deep in the ${other.id}`);
        }
      }
    }
  });
}
