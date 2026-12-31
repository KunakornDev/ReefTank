/** How the tank bends light, and that the reef that is drawn is the one that the animals steer by. */

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { TANK } from '../src/config.js';
import { FACES, WATER_INDEX, enterWater, mirrorIn, seenAt, seenFrom } from '../src/optics.js';
import { readAsset } from '../src/render/assetFile.js';
import { coralDistance } from '../src/sim/places.js';
import { rockDistance, sandHeight } from '../src/sim/terrain.js';

const minus = (a, b) => a.map((value, i) => value - b[i]);
const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const unit = (a) => a.map((value) => value / Math.hypot(...a));

const EYES = [
  [1.6, 4.3, 12],
  [9, 4, 6],
  [-7, 2, 1],
  [0.5, 9, 4],
  [14, 3.5, 2.6],
];
const POINTS = [
  [0, 1, 0],
  [2.3, 0.3, -2],
  [-2.4, 5, 2],
  [-1.6, 3.4, -0.5],
  [1.3, 0.6, 1.9],
];

test('what is seen at a place really is on the bent line of sight to it', () => {
  for (const eye of EYES) {
    for (const point of POINTS) {
      const towards = unit(minus(seenFrom(point, eye), eye));
      const ray = enterWater(eye, towards);
      if (!ray) continue; // hidden behind the edge of the tank
      const along = dot(minus(point, ray.from), ray.towards);
      const nearest = ray.from.map((value, i) => value + ray.towards[i] * along);
      const miss = Math.hypot(...minus(nearest, point));
      assert.ok(miss < 0.002, `from ${eye} to ${point}: off by ${miss.toFixed(4)}`);
    }
  }
});

test('seen square on, the tank is a quarter less deep than it is', () => {
  const [front] = FACES;
  const [x, y, z] = seenAt([0, 2, -2], [0, 2, 20], front);
  assert.ok(Math.abs(x) + Math.abs(y - 2) < 1e-6);
  assert.ok(Math.abs(front.at - z - (front.at + 2) / WATER_INDEX) < 1e-6);
});

test('a mirror image of a mirror image is the thing itself, and lies beyond the pane', () => {
  for (const face of FACES) {
    const { scale, shift } = mirrorIn(face);
    const point = [0.4, 1.2, -0.7];
    const image = point.map((value, i) => value * scale[i] + shift[i]);
    assert.ok(dot(image, face.normal) > dot(point, face.normal));
    const back = image.map((value, i) => value * scale[i] + shift[i]);
    assert.ok(Math.hypot(...minus(back, point)) < 1e-9);
  }
});

test('the reef that is drawn is the one that the animals steer by', async () => {
  const file = await readFile(new URL('../assets/reef.bin', import.meta.url));
  const { arrays, scale, parts } = await readAsset(new Response(file));
  const { position, uv, index } = arrays;
  const length = parts.reduce((sum, { count }) => sum + count, 0);
  assert.equal(length, index.length);

  let checked = 0;
  let astray = 0;
  for (let i = 0; i < position.length / 3; i += 7) {
    // Rock, sand and broad corals have their light in a picture; the rest shares one white spot of it.
    if (uv[i * 2] > 65200 && uv[i * 2 + 1] > 65200) continue;
    const [x, y, z] = [0, 1, 2].map((axis) => (position[i * 3 + axis] / 32767) * scale);
    assert.ok(Math.abs(x) < TANK.halfWidth + 0.01 && Math.abs(z) < TANK.halfDepth + 0.01);
    checked++;
    const isRock = Math.abs(rockDistance(x, y, z)) < 0.07;
    const isSand = y < sandHeight(x, z) + 0.06;
    if (!isRock && !isSand && coralDistance(x, y, z) > 0.12) astray++;
  }
  assert.ok(checked > 5000);
  assert.ok(
    astray < checked * 0.01,
    `${astray} of ${checked} points are neither rock, sand nor coral`,
  );
});
