/** The opening: that its fish swim where fish can, and that the picture, the page and dist/ agree. */

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { CLOCK, TANK } from '../src/config.js';
import { STILLS, frameTank, stillFor } from '../src/framing.js';
import { DEPTHS, SPRITES } from '../src/opening/pictures.js';
import { SWIMMERS, swimIn } from '../src/opening/swimmers.js';
import { CAST } from '../src/sim/animals.js';
import { createLife } from '../src/sim/life.js';
import { CORAL_HEADS } from '../src/sim/places.js';
import { rockDistance, sandHeight } from '../src/sim/terrain.js';
import { build } from '../tools/build.mjs';

const file = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('the opening shows every fish of the cast, at its own length', () => {
  const fish = CAST.filter(({ species }) => species !== 'shrimp' && species !== 'hermit');
  assert.deepEqual(
    SWIMMERS.map(({ id, species, length }) => ({ id, species, length })),
    fish.map(({ id, species, length }) => ({ id, species, length })),
  );
  for (const { species } of SWIMMERS) assert.ok(SPRITES.species[species]);
});

test('the fish swim in through open water, however long the tank takes', () => {
  for (const swimmer of SWIMMERS) {
    for (let time = 0; time < 90; time += 0.25) {
      const { x, y, z, heading } = swimIn(swimmer, time);
      for (const along of [-0.6, -0.3, 0, 0.4]) {
        const at = x + heading * along * swimmer.length;
        const where = `${swimmer.id} at ${time} s`;
        assert.ok(Math.abs(at) < TANK.halfWidth - 0.05, `${where}: glass`);
        assert.ok(rockDistance(at, y, z) > swimmer.length * 0.1, `${where}: rock`);
        assert.ok(y > sandHeight(at, z) + swimmer.length * 0.25, `${where}: sand`);
        for (const { center, radius } of CORAL_HEADS) {
          const clear = Math.hypot(at - center.x, y - center.y, z - center.z) - radius;
          assert.ok(clear > 0, `${where}: coral`);
        }
      }
    }
  }
});

test('the simulation carries on from the opening without a jump', () => {
  for (const openFor of [1, 4, 20]) {
    const life = createLife();
    for (const swimmer of SWIMMERS) life.place(swimmer.id, swimIn(swimmer, openFor));

    let before = life.animals.map(({ view }) => ({
      position: view.position.clone(),
      forward: view.forward.clone(),
    }));
    for (let step = 0; step < 60; step++) {
      life.step(CLOCK.step);
      life.animals.forEach(({ id, view }, index) => {
        const moved = view.position.distanceTo(before[index].position);
        const turned = view.forward.angleTo(before[index].forward);
        assert.ok(moved < 0.05, `${id} jumped ${moved.toFixed(3)} after ${openFor} s`);
        assert.ok(turned < 0.2, `${id} spun ${turned.toFixed(2)} after ${openFor} s`);
      });
      before = life.animals.map(({ view }) => ({
        position: view.position.clone(),
        forward: view.forward.clone(),
      }));
    }
  }
});

test('index.html picks the same photograph as the picture and the living tank', async () => {
  const page = await file('index.html');
  const limits = [
    ...page.matchAll(/min-aspect-ratio: (\d+)\/(\d+)\)" srcset="assets\/tank-(\w+)/g),
  ];
  assert.equal(limits.length, 3);
  for (const [, wide, high, name] of limits) {
    assert.equal(STILLS[name].narrowest, wide / high);
    assert.equal(stillFor(wide / high), name);
  }
  assert.equal(stillFor(0.4), 'tall');
  assert.deepEqual(Object.keys(DEPTHS), Object.keys(STILLS));
});

test('the opening view never shows more than the photograph holds', () => {
  for (let aspect = 0.35; aspect < 3; aspect += 0.01) {
    const still = STILLS[stillFor(aspect)];
    const { slope } = frameTank(aspect);
    assert.ok(slope <= still.slope + 1e-9);
    assert.ok(slope * aspect <= still.slope * still.aspect + 1e-9);
  }
});

test('dist/ is up to date: run "npm run build" after a change', async () => {
  for (const [path, text] of Object.entries(await build())) {
    assert.ok((await file(path)) === text, `${path} is out of date`);
  }
});
