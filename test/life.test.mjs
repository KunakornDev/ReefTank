/**
 * The life simulation, watched from outside: only what the renderer and the
 * page can see (`view`, `foods`, `anemone`, `save()`), plus each animal's
 * `activity` label for the summary.
 *
 * Run with `node --test test/`. The long runs print a short account of what
 * every animal did, so that a change in behaviour shows up in the numbers.
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CLOCK, TANK } from '../src/config.js';
import { FLAKE_LIFETIME } from '../src/sim/food.js';
import { CORALS, FOOD_DROPS } from '../src/sim/layout.js';
import { createLife } from '../src/sim/life.js';
import {
  HERMIT_LOOKOUTS,
  ROUTE_ALONG_PANE,
  ROUTE_PAST_ANEMONE,
  SHRIMP_PATCHES,
  SHRIMP_REST,
  STATION_PERCHES,
} from '../src/sim/places.js';
import { ANEMONE_SITE, groundHeight, rockDistance, sandHeight } from '../src/sim/terrain.js';

const STEP = CLOCK.step;
const SECONDS_PER_DAY = (24 * 60) / CLOCK.tankMinutesPerSecond;
const TICKS_PER_DAY = Math.round(SECONDS_PER_DAY / STEP);
const MEALS_PER_DAY = CLOCK.mealTimes.length;

/** A clownfish this close to the middle of the crown is within reach of the anemone. */
const ANEMONE_REACH = 1.3;
/** Walkers stand on the rock, so the field may read a hair below zero under them. */
const WALKER_ROCK_TOLERANCE = -0.06;
/** Moving less than this in a tenth of a second counts as holding still. */
const STILL = 0.0008;
/** A heading that swings more than this in a tenth of a second is a jerk. */
const JERK = 0.6;

const isWalker = (animal) => animal.species === 'shrimp' || animal.species === 'hermit';
const crownDistance = ({ x, y, z }) =>
  Math.hypot(x - ANEMONE_SITE.x, y - ANEMONE_SITE.crownY, z - ANEMONE_SITE.z);

/** How deep a point is in the oval that a coral is drawn in: 0 at its rim, 1 in its middle. */
function depthInCoral({ x, y, z }, { spread: { size, offset }, ...coral }) {
  const foot = groundHeight(coral.x, coral.z, coral.fromY ?? 4);
  const middle = [coral.x + offset[0], foot + coral.keepOut + offset[1], coral.z + offset[2]];
  return 1 - Math.hypot(...[x, y, z].map((at, axis) => (at - middle[axis]) / size[axis]));
}

/** Steps a tank by whole simulation steps (a hair more, so that rounding never skips one). */
function run(life, seconds) {
  const ticks = Math.round(seconds / STEP);
  for (let i = 0; i < ticks; i++) life.step(STEP + 1e-9);
}

/** Everything about one animal's `view` that must hold at every moment. */
function checkView(animal, problems) {
  const { view } = animal;
  const { position, forward, up, velocity } = view;
  const numbers = [
    position.x,
    position.y,
    position.z,
    forward.x,
    forward.y,
    forward.z,
    up.x,
    up.y,
    up.z,
    velocity.x,
    velocity.y,
    velocity.z,
    view.effort,
    view.alarm,
    view.display,
    view.picking,
    view.withdrawn,
  ];
  if (!numbers.every(Number.isFinite)) {
    problems.add(`${animal.id}: a number is not finite`);
    return;
  }

  const inGlass = Math.abs(position.x) < TANK.halfWidth && Math.abs(position.z) < TANK.halfDepth;
  if (!inGlass) problems.add(`${animal.id}: through the glass`);
  if (position.y >= TANK.waterLevel) problems.add(`${animal.id}: out of the water`);
  if (position.y < sandHeight(position.x, position.z) - 0.02)
    problems.add(`${animal.id}: in the sand`);

  const rock = rockDistance(position.x, position.y, position.z);
  if (rock < (isWalker(animal) ? WALKER_ROCK_TOLERANCE : 0))
    problems.add(`${animal.id}: in the rock`);

  if (Math.abs(forward.length() - 1) > 1e-3)
    problems.add(`${animal.id}: forward is not a unit vector`);
  if (Math.abs(up.length() - 1) > 1e-3) problems.add(`${animal.id}: up is not a unit vector`);
  for (const name of ['effort', 'alarm', 'display', 'picking', 'withdrawn']) {
    if (view[name] < 0 || view[name] > 1) problems.add(`${animal.id}: ${name} outside 0..1`);
  }
  if (typeof view.feeding !== 'boolean' || typeof view.resting !== 'boolean') {
    problems.add(`${animal.id}: feeding and resting must be booleans`);
  }
  if (!Number.isInteger(view.shell) || view.shell < 0 || view.shell > 3) {
    problems.add(`${animal.id}: shell outside 0..3`);
  }

  if (isWalker(animal)) {
    const onCoral = CORALS.some(
      (coral) => Math.hypot(position.x - coral.x, position.z - coral.z) < coral.keepOut,
    );
    if (onCoral) problems.add(`${animal.id}: walking on a coral`);
  } else {
    if (CORALS.some((coral) => depthInCoral(position, coral) > 0.03))
      problems.add(`${animal.id}: swimming through a coral`);
  }
}

/**
 * Runs a tank for some days, looking at it ten times a second, and keeps
 * count of everything the tests ask about.
 *
 * @param {object} life
 * @param {number} days
 * @param {(life: object, tick: number) => void} [keeper] called every step, to feed by hand
 */
function observe(life, days, keeper = null) {
  const problems = new Set();
  const tally = new Map();
  for (const animal of life.animals) {
    tally.set(animal.id, {
      distance: 0,
      lastPosition: animal.view.position.clone(),
      lastForward: animal.view.forward.clone(),
      stillFor: 0,
      longestStill: 0,
      calmJerks: 0,
      frights: 0,
      wasAlarmed: false,
      naps: [],
      napStarted: null,
      activities: {},
      samples: 0,
      nearAnemone: 0,
    });
  }

  const record = {
    days,
    problems,
    tally,
    samples: 0,
    mostNappers: 0,
    bothClownsAsleep: 0,
    anemoneUnguarded: 0,
    meals: 0,
    mealHours: [],
    flakesEaten: 0,
    flakesDissolved: 0,
    shellChanges: 0,
    anemoneMin: Infinity,
    anemoneMax: -Infinity,
    anemoneDrawnIn: 0,
    waitedForMeal: 0,
  };

  const flakes = new Map(); // flake -> its age when last seen
  let shell = life.animals[5].view.shell;
  const [clownFemale, clownMale] = life.animals;

  for (let tick = 0; tick < days * TICKS_PER_DAY; tick++) {
    if (keeper) keeper(life, tick);
    life.step(STEP + 1e-9);

    for (const event of life.drainEvents()) {
      if (event.type !== 'meal') continue;
      record.meals++;
      record.mealHours.push(life.save().hour);
    }

    // A flake that is gone was eaten, unless it had reached the end of its time.
    for (const [flake, age] of flakes) {
      if (life.foods.includes(flake)) continue;
      if (age >= FLAKE_LIFETIME - 2 * STEP) record.flakesDissolved++;
      else record.flakesEaten++;
      flakes.delete(flake);
    }
    for (const flake of life.foods) {
      flakes.set(flake, flake.age);
      const sound = [
        flake.age,
        flake.delay,
        flake.tumble,
        flake.lying,
        ...flake.position.toArray(),
      ];
      if (!sound.every(Number.isFinite)) problems.add('a flake has a number that is not finite');
    }

    if (life.animals[5].view.shell !== shell) {
      shell = life.animals[5].view.shell;
      record.shellChanges++;
    }

    if (tick % 3 !== 0) continue;
    record.samples++;
    let nappers = 0;
    for (const animal of life.animals) {
      const { view } = animal;
      const seen = tally.get(animal.id);
      checkView(animal, problems);

      const moved = view.position.distanceTo(seen.lastPosition);
      seen.distance += moved;
      seen.lastPosition.copy(view.position);

      const excused = view.resting || view.posing || view.withdrawn > 0.5;
      seen.stillFor = moved < STILL && !excused ? seen.stillFor + 0.1 : 0;
      seen.longestStill = Math.max(seen.longestStill, seen.stillFor);

      // A fright makes a fish whip round; anything else should turn smoothly.
      const swing = seen.lastForward.angleTo(view.forward);
      if (swing > JERK && view.alarm < 0.5) seen.calmJerks++;
      seen.lastForward.copy(view.forward);
      if (view.alarm > 0.9 && !seen.wasAlarmed) seen.frights++;
      seen.wasAlarmed = view.alarm > 0.9;

      if (view.resting) {
        nappers++;
        seen.napStarted ??= tick;
      } else if (seen.napStarted !== null) {
        seen.naps.push((tick - seen.napStarted) * STEP);
        seen.napStarted = null;
      }

      seen.samples++;
      seen.activities[animal.activity] = (seen.activities[animal.activity] ?? 0) + 1;
      if (animal.activity === 'wait') record.waitedForMeal++;
      if (animal.species === 'clown' && crownDistance(view.position) < ANEMONE_REACH) {
        seen.nearAnemone++;
      }
    }

    record.mostNappers = Math.max(record.mostNappers, nappers);
    if (clownFemale.view.resting && clownMale.view.resting) record.bothClownsAsleep++;
    const guarded =
      crownDistance(clownFemale.view.position) < ANEMONE_REACH ||
      crownDistance(clownMale.view.position) < ANEMONE_REACH;
    if (!guarded) record.anemoneUnguarded++;

    const { openness } = life.anemone;
    if (!Number.isFinite(openness)) problems.add('the anemone has lost its shape');
    record.anemoneMin = Math.min(record.anemoneMin, openness);
    record.anemoneMax = Math.max(record.anemoneMax, openness);
    if (openness < 0.86) record.anemoneDrawnIn++;
  }
  return record;
}

/** Prints what every animal did: how far it went, and where its time went. */
function printSummary(title, record, life) {
  const minds = life.save().animals;
  console.log(`\n${title}`);
  for (const animal of life.animals) {
    const seen = record.tally.get(animal.id);
    const mind = minds.find((saved) => saved.id === animal.id);
    const metres = (seen.distance / 10 / record.days).toFixed(1);
    const shares = Object.entries(seen.activities)
      .sort((a, b) => b[1] - a[1])
      .map(([kind, count]) => `${kind} ${Math.round((count / seen.samples) * 100)}%`)
      .join(', ');
    const naps = seen.naps.map((seconds) => Math.round(seconds)).join(' ');
    console.log(
      `  ${animal.id.padEnd(13)} ${metres.padStart(5)} m/day | ${shares}\n` +
        `  ${''.padEnd(13)} still ${seen.longestStill.toFixed(0)} s at most, jerks ${seen.calmJerks}, ` +
        `frights ${seen.frights}, naps (s) ${naps || 'none'}, ` +
        `fullness ${mind.needs.fullness.toFixed(0)}, confidence ${mind.confidence.toFixed(2)}, ` +
        `trust ${mind.memory.trust.toFixed(2)}`,
    );
  }
  const flakes = record.flakesEaten + record.flakesDissolved;
  console.log(
    `  meals ${record.meals}, flakes eaten ${record.flakesEaten} of ${flakes}, ` +
      `shell changes ${record.shellChanges}, most nappers at once ${record.mostNappers}, ` +
      `anemone openness ${record.anemoneMin.toFixed(2)}..${record.anemoneMax.toFixed(2)}`,
  );
}

// ----- a quiet tank: four days with nobody but the feeder -----

const QUIET_DAYS = 4;
let quietRun = null;

/** The long run is shared by the tests below; the first one to ask pays for it. */
function quietTank() {
  if (quietRun) return quietRun;
  const life = createLife();
  const confidenceAtFirst = life.save().animals[3].confidence;
  const record = observe(life, QUIET_DAYS);
  printSummary(`A quiet tank, ${QUIET_DAYS} days:`, record, life);
  quietRun = { life, record, confidenceAtFirst };
  return quietRun;
}

test('four days: everyone stays in the water, out of the rock and in one piece', () => {
  const { record } = quietTank();
  assert.deepEqual([...record.problems], []);
});

test('nobody freezes: swimmers keep moving, walkers get somewhere', () => {
  const { life, record } = quietTank();
  for (const animal of life.animals) {
    const { longestStill } = record.tally.get(animal.id);
    const limit = isWalker(animal) ? 150 : 20;
    assert.ok(longestStill <= limit, `${animal.id} held still for ${longestStill.toFixed(0)} s`);
  }
});

test('turning is eased: no heading flips outside a fright', () => {
  const { life, record } = quietTank();
  let jerks = 0;
  for (const animal of life.animals) jerks += record.tally.get(animal.id).calmJerks;
  assert.ok(jerks <= QUIET_DAYS, `${jerks} jerks in ${QUIET_DAYS} days`);
});

test('the feeder turns three times a day, and the meal is mostly eaten', () => {
  const { record } = quietTank();
  assert.equal(record.meals, QUIET_DAYS * MEALS_PER_DAY);
  record.mealHours.forEach((hour, index) => {
    const due = CLOCK.mealTimes[index % MEALS_PER_DAY];
    assert.ok(Math.abs(hour - due) < 0.01, `meal ${index} fell at ${hour}, not at ${due}`);
  });

  const flakes = record.flakesEaten + record.flakesDissolved;
  assert.ok(flakes >= record.meals * 17, 'every meal is a full pinch of flakes');
  assert.ok(
    record.flakesDissolved / flakes < 0.25,
    `${record.flakesDissolved} of ${flakes} flakes were left to dissolve`,
  );
});

test('animals that know the hours gather before a meal', () => {
  const { record } = quietTank();
  assert.ok(record.waitedForMeal > 0);
});

test('naps are staggered: two at most, and never both clownfish', () => {
  const { life, record } = quietTank();
  assert.ok(record.mostNappers <= 2, `${record.mostNappers} animals asleep at once`);
  assert.equal(record.bothClownsAsleep, 0);
  for (const animal of life.animals) {
    const { naps } = record.tally.get(animal.id);
    assert.ok(naps.length > 0, `${animal.id} never slept`);
    assert.ok(Math.max(...naps) <= 151, `${animal.id} slept ${Math.max(...naps).toFixed(0)} s`);
    assert.ok(Math.max(...naps) >= 60, `${animal.id} never had a proper nap`);
  }
});

test('the clownfish keep to the anemone, and one of them is always near it', () => {
  const { life, record } = quietTank();
  assert.equal(record.anemoneUnguarded, 0);
  for (const clown of life.animals.slice(0, 2)) {
    const seen = record.tally.get(clown.id);
    const share = seen.nearAnemone / seen.samples;
    assert.ok(
      share > 0.75,
      `${clown.id} was near the anemone ${Math.round(share * 100)}% of the time`,
    );
  }
});

test('the anemone stays open, and draws in for a while when it is fed', () => {
  const { record } = quietTank();
  assert.ok(record.anemoneMin > 0.75 && record.anemoneMax < 1.08);
  assert.ok(record.anemoneDrawnIn > 0, 'a clownfish fed it at least once');
  assert.ok(record.anemoneDrawnIn / record.samples < 0.25, 'it is open most of the time');
});

test('the firefish grows more confident, and the hermit crab changes shell', () => {
  const { life, record, confidenceAtFirst } = quietTank();
  const confidence = life.save().animals[3].confidence;
  assert.ok(confidence > confidenceAtFirst + 0.05, `${confidenceAtFirst} -> ${confidence}`);
  assert.ok(record.shellChanges >= 1, 'no new shell within a week');

  const { shells } = life.save();
  assert.deepEqual([shells.worn, ...shells.spare].sort(), [0, 1, 2, 3]);
  assert.deepEqual(
    life.spareShells.map((spare) => spare.shell),
    shells.spare,
  );
});

// ----- the two that walk -----

/** Sends a walker somewhere and returns the seconds it takes, or null if it does not get there. */
function secondsToWalk(life, walker, spot, patience) {
  const goal = {
    kind: 'explore',
    client: null,
    finish: null,
    run() {
      walker.intent.aim.copy(spot);
    },
  };
  for (let step = 0; step * STEP < patience; step++) {
    walker.goal = Object.assign(goal, { timeLeft: Infinity });
    walker.mind.needs.fullness = 100; // no flake on the way is worth a stop
    life.step(STEP + 1e-9);
    const across = Math.hypot(walker.position.x - spot.x, walker.position.z - spot.z);
    if (across < 0.06) return Math.abs(walker.position.y - spot.y) < 0.12 ? step * STEP : null;
  }
  return null;
}

test('the shrimp and the hermit crab can walk to every one of their places', () => {
  const positions = (places) => Object.values(places).map(({ position }) => position);
  const errands = [
    [4, [...positions(SHRIMP_PATCHES), SHRIMP_REST, ...STATION_PERCHES]],
    [5, [...positions(HERMIT_LOOKOUTS), ...ROUTE_ALONG_PANE, ...ROUTE_PAST_ANEMONE]],
  ];
  for (const [index, spots] of errands) {
    const life = createLife();
    const walker = life.animals[index];
    for (const spot of spots) {
      const where = `${walker.id} to ${spot.toArray().map((at) => at.toFixed(2))}`;
      assert.notEqual(secondsToWalk(life, walker, spot, 70), null, where);
    }
  }
});

test('nobody marches on the spot, and the crab goes round the empty shells', () => {
  const life = createLife();
  const walkers = life.animals.filter(isWalker);
  const from = new Map(walkers.map((walker) => [walker, walker.position.clone()]));
  let idle = 0;
  for (let second = 0; second < SECONDS_PER_DAY; second += 2) {
    const wasStriving = new Map(walkers.map((walker) => [walker, isStriving(walker)]));
    run(life, 2);
    for (const walker of walkers) {
      const moved = walker.position.distanceTo(from.get(walker));
      if (wasStriving.get(walker) && isStriving(walker) && moved < 0.04) idle += 2;
      from.get(walker).copy(walker.position);
    }
    for (const { position } of life.spareShells) {
      assert.ok(
        position.distanceTo(life.animals[5].position) > 0.18,
        'the crab walks over a shell',
      );
    }
  }
  assert.ok(idle < SECONDS_PER_DAY * 0.02, `${idle} s of marching on the spot in a day`);
});

/** True while a walker means to get somewhere that is not right beside it. */
function isStriving({ intent, position, withdrawn }) {
  const distance = Math.hypot(intent.aim.x - position.x, intent.aim.z - position.z);
  return distance > 0.2 && intent.pace > 0.3 && withdrawn < 0.1;
}

// ----- a tank with a keeper: a day of feeding by hand -----

test('a day with a keeper: hand feeding is safe, builds trust and teaches the hour', () => {
  const life = createLife();
  const trustAtFirst = life.save().animals.map((mind) => mind.memory.trust);
  const everyTwoHours = Math.round(SECONDS_PER_DAY / 12 / STEP);
  let accepted = 0;
  let refused = 0;
  const keeper = (tank, tick) => {
    if (tick % everyTwoHours !== everyTwoHours - 1) return;
    if (tank.feed({ ...FOOD_DROPS.bottle, delay: 0.4 })) accepted++;
    else refused++;
  };

  const record = observe(life, 1, keeper);
  printSummary('A day with a keeper who feeds every two tank hours:', record, life);

  assert.deepEqual([...record.problems], []);
  assert.ok(accepted > 0 && accepted + refused === 12);
  assert.ok(record.mostNappers <= 2);
  assert.equal(record.anemoneUnguarded, 0);

  const minds = life.save().animals;
  const trusting = minds.filter((mind, index) => mind.memory.trust > trustAtFirst[index]);
  assert.ok(trusting.length >= 3, 'the fish that ate from the keeper trust the keeper more');
  assert.ok(
    minds.some((mind) => mind.memory.keeperHours.length > 0),
    'somebody learned the hour',
  );
  for (const mind of minds) {
    assert.ok(mind.needs.fullness >= 38 && mind.needs.fullness <= 100);
  }
});

test('feed: the flakes are in the air first, and a full tank gets no more', () => {
  const life = createLife();
  assert.equal(life.feed({ x: 0.5, z: 0.4, delay: 1 }), true);
  assert.equal(life.foods.length, 20);
  for (const flake of life.foods) {
    assert.ok(flake.delay >= 1 && flake.age === 0);
    assert.ok(Math.hypot(flake.position.x - 0.5, flake.position.z - 0.4) < 0.6);
    assert.ok(Math.abs(flake.position.y - TANK.waterLevel) < 0.1);
  }

  run(life, 0.9);
  assert.ok(
    life.foods.every((flake) => flake.age === 0),
    'nothing is in the water yet',
  );
  assert.ok(
    life.animals.every((animal) => !animal.view.feeding),
    'and nobody goes for it',
  );
  run(life, 3);
  assert.ok(life.foods.some((flake) => flake.age > 0 && flake.position.y < TANK.waterLevel - 0.1));

  // Whatever is passed in, the jar never breaks the tank.
  const crowded = createLife();
  for (const drop of [undefined, null, {}, { x: NaN, z: Infinity, delay: -5 }, 'here', 7]) {
    crowded.feed(drop);
  }
  assert.equal(crowded.feed({ x: 0, z: 0 }), false, 'plenty of food is still about');
  run(crowded, 5);
  for (const flake of crowded.foods) {
    assert.ok(
      Math.abs(flake.position.x) < TANK.halfWidth && Math.abs(flake.position.z) < TANK.halfDepth,
    );
  }
});

test('flakes come to rest on something: rock, sand or a coral', () => {
  const life = createLife();
  for (let minute = 0; minute < 20; minute++) {
    life.feed({ ...FOOD_DROPS.bottle, delay: 0 });
    run(life, 60);
    for (const flake of life.foods) {
      if (flake.lying < 1) continue;
      const { x, y, z } = flake.position;
      const onGround = y - groundHeight(x, z, y + 0.1) < 0.06;
      const onCoral = CORALS.some((coral) => Math.abs(depthInCoral(flake.position, coral)) < 0.12);
      assert.ok(onGround || onCoral, `a flake hangs in the water at ${[x, y, z]}`);
    }
  }
});

test('a fish takes its food with its mouth', () => {
  const life = createLife();
  let bites = 0;
  let clumsy = 0;
  for (let step = 0; step * STEP < SECONDS_PER_DAY; step++) {
    if (step % 3600 === 0) life.feed({ ...FOOD_DROPS.bottle, delay: 0 });
    const chewing = life.animals.map((animal) => animal.chewing);
    const flakes = life.foods.map((flake) => ({ flake, spot: flake.spot.clone() }));
    life.step(STEP + 1e-9);
    life.animals.forEach((animal, index) => {
      if (isWalker(animal) || animal.chewing <= chewing[index]) return;
      const mouth = animal.position.clone().addScaledVector(animal.forward, animal.length * 0.4);
      const taken = flakes.filter(({ flake }) => flake.eaten);
      bites++;
      if (Math.min(...taken.map(({ spot }) => spot.distanceTo(mouth))) > 0.25) clumsy++;
    });
  }
  assert.ok(bites > 50, `${bites} bites`);
  assert.ok(clumsy < bites * 0.15, `${clumsy} of ${bites} flakes vanished far from the mouth`);
});

test('a tank that was out of sight for hours has no old flakes in it', () => {
  const life = createLife();
  life.feed({ ...FOOD_DROPS.bottle, delay: 0 });
  life.feed({ ...FOOD_DROPS.bottle, delay: 0 });
  assert.equal(life.hasPlenty, true, 'the jar can tell that there is plenty');
  run(life, 8);
  life.elapse(5);
  assert.equal(life.foods.length, 0);
  assert.equal(life.hasPlenty, false);
  assert.ok(life.animals.every((animal) => animal.carrying === null));
  run(life, 5);
});

// ----- replaying, saving, loading -----

/** A fixed, uneven sequence of frames with two hand feeds in it. */
function playScript(life, seconds) {
  const frames = [1 / 60, 1 / 30, 1 / 144, 0.05, 1 / 75];
  let time = 0;
  for (let frame = 0; time < seconds; frame++) {
    if (frame === 400 || frame === 9000) life.feed({ x: 1.1, z: 1.2, delay: 0.4 });
    const dt = frames[frame % frames.length];
    life.step(dt);
    time += dt;
  }
}

const poses = (life) =>
  life.animals.map(({ view }) => [...view.position.toArray(), ...view.forward.toArray()]);

test('the same seed and the same input give the same life', () => {
  const first = createLife();
  const second = createLife();
  playScript(first, 400);
  playScript(second, 400);
  assert.deepEqual(first.save(), second.save());
  assert.deepEqual(poses(first), poses(second));
  assert.equal(first.foods.length, second.foods.length);
});

test('the same save and the same input replay the same life', () => {
  const original = createLife();
  playScript(original, 300);
  const saved = JSON.parse(JSON.stringify(original.save()));

  const first = createLife(saved);
  const second = createLife(saved);
  playScript(first, 300);
  playScript(second, 300);
  assert.deepEqual(first.save(), second.save());
  assert.deepEqual(poses(first), poses(second));
});

test('save and load: the round trip keeps every memory', () => {
  const { life } = quietTank();
  const saved = life.save();
  const text = JSON.stringify(saved);

  assert.equal(saved.version, 1);
  assert.ok(text.length < 4096, `a save is ${text.length} bytes`);
  assert.deepEqual(JSON.parse(text), saved, 'a save is plain JSON');

  const reopened = createLife(JSON.parse(text));
  assert.deepEqual(reopened.save(), saved);
  assert.ok(saved.animals.every((mind) => mind.memory.meals >= 0));
  assert.ok(saved.animals[0].memory.meals > 0, 'the meals of four days are remembered');
  assert.ok(Object.keys(saved.animals[2].memory.places).length > 0, 'and the favourite caves');
  assert.deepEqual(reopened.save().bonds, saved.bonds);

  run(reopened, 20);
  const problems = new Set();
  for (const animal of reopened.animals) checkView(animal, problems);
  assert.deepEqual([...problems], []);
});

test('a damaged save opens a fresh tank instead', () => {
  const fresh = createLife().save();
  const good = () => JSON.parse(JSON.stringify(quietTank().life.save()));
  const broken = (damage) => {
    const save = good();
    damage(save);
    return save;
  };
  const throwing = new Proxy(
    {},
    {
      get() {
        throw new Error('no');
      },
    },
  );
  const circular = good();
  circular.animals[0].memory = circular;

  const damaged = [
    undefined,
    null,
    0,
    42,
    NaN,
    'a string',
    '{"version":1}',
    true,
    [],
    {},
    () => {},
    throwing,
    circular,
    { version: 1 },
    broken((save) => (save.version = 2)),
    broken((save) => delete save.seed),
    broken((save) => (save.seed = 1.5)),
    broken((save) => (save.day = '3')),
    broken((save) => (save.hour = NaN)),
    broken((save) => (save.hour = Infinity)),
    broken((save) => (save.mealsServed = null)),
    broken((save) => (save.turn = 'gramma')),
    broken((save) => (save.anemone = null)),
    broken((save) => (save.anemone.sinceMeal = 'long ago')),
    broken((save) => (save.shells.spare = [1, 1, 2])),
    broken((save) => (save.shells.worn = 9.5)),
    broken((save) => delete save.shells.wornSince),
    broken((save) => (save.bonds = [])),
    broken((save) => delete save.bonds['gramma+firefish']),
    broken((save) => (save.animals = {})),
    broken((save) => save.animals.pop()),
    broken((save) => save.animals.reverse()),
    broken((save) => (save.animals[1] = null)),
    broken((save) => (save.animals[2].traits.bold = undefined)),
    broken((save) => (save.animals[3].confidence = -Infinity)),
    broken((save) => (save.animals[0].needs = { fullness: 80 })),
    broken((save) => (save.animals[4].needs.rest = '50')),
    broken((save) => (save.animals[0].memory.scares = 'none')),
    broken((save) => (save.animals[0].memory.scares = [{ x: 0, z: 0 }])),
    broken(
      (save) => (save.animals[0].memory.scares = new Array(1000).fill({ x: 0, z: 0, weight: 1 })),
    ),
    broken((save) => (save.animals[2].memory.places = null)),
    broken((save) => (save.animals[2].memory.places.arch = NaN)),
    broken((save) => (save.animals[0].memory.meals = 1.5)),
    broken((save) => (save.animals[0].memory.feederSpot = { x: 'left', z: 0 })),
    broken((save) => (save.animals[0].memory.keeperHours = [1, 2, 3, 4, 5])),
    broken((save) => (save.animals[5].memory.trust = {})),
  ];

  for (const [index, save] of damaged.entries()) {
    let life;
    assert.doesNotThrow(() => (life = createLife(save)), `damaged save ${index}`);
    assert.deepEqual(life.save(), fresh, `damaged save ${index} should open a fresh tank`);
  }

  // One of them, run for a while, is a tank like any other.
  const life = createLife(damaged[20]);
  run(life, 30);
  const problems = new Set();
  for (const animal of life.animals) checkView(animal, problems);
  assert.deepEqual([...problems], []);
});

test('a sound save with numbers out of range is kept, and brought back into range', () => {
  const save = JSON.parse(JSON.stringify(quietTank().life.save()));
  save.animals[0].needs.fullness = 5000;
  save.animals[3].confidence = 7;
  save.animals[0].memory.trust = -2;
  save.hour = 99;
  save.extra = 'ignored';

  const reopened = createLife(save).save();
  assert.equal(reopened.day, save.day, 'it is still the same tank');
  assert.equal(reopened.animals[0].needs.fullness, 100);
  assert.equal(reopened.animals[3].confidence, 1);
  assert.equal(reopened.animals[0].memory.trust, 0);
  assert.ok(reopened.hour < 24);
  assert.equal('extra' in reopened, false);
});

test('elapse: the hours away pass, the feeder has kept its times', () => {
  const life = createLife();
  run(life, 120);
  const before = life.save();

  life.elapse(30);
  const after = life.save();
  const hoursBefore = (before.day - 1) * 24 + before.hour;
  const hoursAfter = (after.day - 1) * 24 + after.hour;
  assert.ok(Math.abs(hoursAfter - hoursBefore - 30) < 0.01);
  assert.ok(after.mealsServed > before.mealsServed, 'the meals in between were served');
  assert.ok(after.animals[3].confidence >= before.animals[3].confidence);
  for (const mind of after.animals) {
    assert.ok(mind.needs.fullness >= 38 && mind.needs.fullness <= 100);
    assert.ok(mind.memory.meals >= before.animals.find((old) => old.id === mind.id).memory.meals);
  }

  // The missed meals do not all fall into the water at once.
  life.drainEvents();
  run(life, 1);
  assert.deepEqual(life.drainEvents(), []);
  assert.equal(life.foods.length, 0);

  // Nonsense and absurd absences are harmless; a long one counts as three days.
  for (const hours of [NaN, -5, 0, 0.1, undefined, 'soon', Infinity]) life.elapse(hours);
  assert.deepEqual(life.save(), createLife(life.save()).save());
  const dayBefore = life.save().day;
  life.elapse(1e9);
  assert.equal(life.save().day, dayBefore + 3);
  run(life, 10);
  const problems = new Set();
  for (const animal of life.animals) checkView(animal, problems);
  assert.deepEqual([...problems], []);
});

// ----- what the renderer sees -----

test('every animal offers what the renderer reads', () => {
  const life = createLife();
  assert.deepEqual(
    life.animals.map((animal) => animal.id),
    ['clown-female', 'clown-male', 'gramma', 'firefish', 'shrimp', 'hermit'],
  );
  assert.deepEqual(
    life.animals.map((animal) => animal.species),
    ['clown', 'clown', 'gramma', 'firefish', 'shrimp', 'hermit'],
  );
  const fields = [
    'position',
    'forward',
    'up',
    'velocity',
    'effort',
    'alarm',
    'feeding',
    'resting',
    'display',
    'posing',
    'picking',
    'withdrawn',
    'shell',
    'client',
  ];
  for (const animal of life.animals) {
    assert.ok(animal.length > 0.2 && animal.length < 1);
    for (const field of fields) assert.ok(field in animal.view, `${animal.id} lacks view.${field}`);
  }
  assert.equal(life.spareShells.length, 3);
  assert.equal(typeof life.anemone.openness, 'number');
  assert.equal(life.time, 0);

  life.step(0.25);
  assert.ok(Math.abs(life.time - 0.25) < 1e-9);
  for (const dt of [NaN, -1, undefined, Infinity]) life.step(dt);
  assert.ok(Math.abs(life.time - 0.25) < 1e-9, 'a bad frame time changes nothing');
});

test('motion is smooth at any frame rate: no thirty-a-second stair steps', () => {
  const life = createLife();
  run(life, 25); // the first meal falls while this test watches
  const dt = STEP / 8;

  // For each moving thing: its largest move in one call, and in one whole step (eight calls).
  const watched = new Map();
  const watch = (thing, position) => {
    let track = watched.get(thing);
    if (!track) {
      track = { last: position.clone(), start: position.clone(), jump: 0, stride: 0 };
      watched.set(thing, track);
    }
    track.jump = Math.max(track.jump, position.distanceTo(track.last));
    track.last.copy(position);
    return track;
  };

  for (let call = 1; call <= 8 * 30 * 30; call++) {
    life.step(dt);
    const things = [...life.animals, ...life.foods.filter((flake) => flake.age > 0)];
    for (const thing of things) {
      const position = thing.view ? thing.view.position : thing.position;
      const track = watch(thing, position);
      if (call % 8 !== 0) continue;
      track.stride = Math.max(track.stride, position.distanceTo(track.start));
      track.start.copy(position);
    }
  }

  // If steps were drawn as they come, the largest jump would be a whole stride.
  let flakes = 0;
  for (const [thing, track] of watched) {
    const name = thing.id ?? 'a flake';
    if (thing.id) assert.ok(track.stride > 0.002, `${name} moved`);
    else if (track.stride < 0.002) continue;
    else flakes++;
    assert.ok(
      track.jump < track.stride * 0.4,
      `${name}: a jump of ${track.jump.toFixed(4)} in strides of ${track.stride.toFixed(4)}`,
    );
    assert.ok(track.jump < 0.06, `${name}: a jump of ${track.jump.toFixed(4)}`);
  }
  assert.ok(flakes > 0, 'flakes were watched too');
});

test('a simulated day takes well under two seconds', () => {
  const life = createLife();
  const started = performance.now();
  run(life, SECONDS_PER_DAY);
  const milliseconds = performance.now() - started;
  console.log(`  one tank day simulated in ${milliseconds.toFixed(0)} ms`);
  assert.ok(milliseconds < 2000);
});
