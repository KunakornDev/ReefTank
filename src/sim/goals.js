/**
 * Goals: every movement an animal makes belongs to one.
 *
 * A goal is a small piece of purpose with a time limit, such as "patrol
 * round the anemone for twelve seconds". While it runs it tells the body
 * where to go. When it is over, the animal's species picks the next one by
 * weighing what this individual likes, needs and remembers. Nothing here is
 * random wandering: the dice only choose between things worth doing.
 */

import { Vector3 } from 'three';
import { scareAt, fondnessOf } from './memory.js';
import { ANEMONE_CROWN, ANEMONE_RADIUS, CORAL_HEADS } from './places.js';
import { rockDistance } from './terrain.js';

/** What a goal's `run` returns when it has nothing left to do. */
export const DONE = true;

/** A walker that finds its way barred gives its goal this many more seconds. */
const GIVE_UP_AFTER = 2;
/** Doing the same thing twice in a row is this much less likely. */
const REPEAT_DISCOUNT = 0.25;
/** No option is ever quite ruled out. */
const LEAST_WEIGHT = 0.02;

/** Choosing a favourite place: what fondness, a recent visit and a fright are worth. */
const FONDNESS_PULL = 0.06;
const RECENT_VISIT_PENALTY = 0.7;
const PLACES_KEPT_IN_MIND = 2;

/** Looking for a point in open water. */
const OPEN_WATER = Object.freeze({
  tries: 30,
  pickyTries: 24, // after this many, a spot with a bad memory will do
  unease: 0.5,
  maxX: 2.05,
  maxZ: 1.7,
  rockClearance: 0.32,
  coralClearance: 0.25,
  anemoneClearance: 0.4,
});
const OPEN_WATER_FALLBACK = Object.freeze(new Vector3(0, 3.4, 0.9));

/**
 * @param {string} kind what sort of thing this is: 'home', 'explore', 'nap' and so on
 * @param {number} seconds the longest it may take
 * @param {(dt: number) => (boolean | void)} run called every step to set the
 *   animal's intent; returns `DONE` to finish early
 * @param {() => void} [finish] called when the goal has run its course (not
 *   when a fright cuts it short): the place to keep what was learned
 */
export function createGoal(kind, seconds, run, finish = null) {
  return {
    kind,
    timeLeft: seconds,
    run,
    finish,
    client: null, // the fish a cleaning shrimp is attending to
  };
}

/** One step of the animal's routine: carry on with the goal, or pick the next. */
export function followRoutine(animal, world, dt) {
  if (!animal.goal) animal.goal = animal.habits.plan(animal, world);
  const { goal } = animal;

  animal.activity = goal.kind;
  goal.timeLeft -= dt;
  if (animal.blocked) goal.timeLeft = Math.min(goal.timeLeft, GIVE_UP_AFTER);

  const isOver = goal.run(dt) === DONE || goal.timeLeft <= 0;
  if (isOver && animal.goal === goal) {
    animal.goal = null;
    if (goal.finish) goal.finish();
  }
}

/** Abandons the goal in progress without its reward. */
export function dropGoal(animal) {
  animal.goal = null;
}

/**
 * Picks one of `options` by weight and starts it.
 *
 * @param {object} animal
 * @param {object} world
 * @param {Array<[Function, number]>} options pairs of a goal maker
 *   `(animal, world) => goal` and how much the animal feels like it
 */
export function choose(animal, world, options) {
  const weightOf = ([make, weight]) =>
    Math.max(LEAST_WEIGHT, weight) * (make === animal.lastChoice ? REPEAT_DISCOUNT : 1);

  let total = 0;
  for (const option of options) total += weightOf(option);

  let roll = world.random.next() * total;
  let chosen = options[options.length - 1];
  for (const option of options) {
    roll -= weightOf(option);
    if (roll <= 0) {
      chosen = option;
      break;
    }
  }

  const [make] = chosen;
  animal.lastChoice = make;
  return make(animal, world);
}

/**
 * Picks one of the animal's places: mostly a favourite, not one it has just
 * been to, and not one where it was frightened lately.
 *
 * @param {object} places id -> `{ position }`
 * @returns {string} the id of the chosen place
 */
export function chooseFavourite(animal, world, places) {
  let best = null;
  let bestScore = -Infinity;

  for (const id in places) {
    const { position } = places[id];
    const visitedLately = animal.recentPlaces.includes(id);
    const score =
      fondnessOf(animal, id) * FONDNESS_PULL +
      world.random.next() -
      scareAt(animal, position.x, position.z) -
      (visitedLately ? RECENT_VISIT_PENALTY : 0);
    if (score > bestScore) {
      bestScore = score;
      best = id;
    }
  }

  animal.recentPlaces.unshift(best);
  animal.recentPlaces.length = Math.min(animal.recentPlaces.length, PLACES_KEPT_IN_MIND);
  return best;
}

/** True when the body is within `radius` of where it means to go. */
export function isNear(animal, radius) {
  return animal.position.distanceTo(animal.intent.aim) < radius;
}

/** The same for a walker, which can only close in along the ground. */
export function isNearOnGround(animal, radius) {
  const { position, intent } = animal;
  return Math.hypot(intent.aim.x - position.x, intent.aim.z - position.z) < radius;
}

/** Asks the body to face along a direction while it holds still. */
export function lookAlong(animal, x, y, z) {
  animal.intent.gaze.set(x, y, z);
  animal.intent.gazing = true;
}

/** Asks the body to face a point while it holds still. */
export function lookAt(animal, target) {
  animal.intent.gaze.copy(target).sub(animal.position);
  animal.intent.gazing = true;
}

/** A box of water to look for a spot in: `spread` to each side of (x, z), between two heights. */
export function boxAround(x, z, spread, minY, maxY) {
  return { minX: x - spread, maxX: x + spread, minY, maxY, minZ: z - spread, maxZ: z + spread };
}

/** The whole swimming space between two heights. */
export function wholeTank(minY, maxY) {
  return { minX: -2, maxX: 2, minY, maxY, minZ: -1.5, maxZ: 1.6 };
}

function isOpenWater(animal, point) {
  if (Math.abs(point.x) > OPEN_WATER.maxX || Math.abs(point.z) > OPEN_WATER.maxZ) return false;
  if (rockDistance(point.x, point.y, point.z) < OPEN_WATER.rockClearance) return false;

  const anemoneBerth = ANEMONE_RADIUS + OPEN_WATER.anemoneClearance;
  if (!animal.kind.hosted && point.distanceTo(ANEMONE_CROWN) < anemoneBerth) return false;

  for (const head of CORAL_HEADS) {
    if (point.distanceTo(head.center) < head.radius + OPEN_WATER.coralClearance) return false;
  }
  return true;
}

/**
 * Finds a point of open water inside `box` for a swimmer to visit: clear of
 * rock, coral and (for fish that do not live there) the anemone, and not
 * where the animal remembers a fright.
 *
 * @param {Vector3} out receives the point
 */
export function findOpenWater(animal, world, box, out) {
  const { random } = world;

  for (let attempt = 0; attempt < OPEN_WATER.tries; attempt++) {
    out.set(
      random.range(box.minX, box.maxX),
      random.range(box.minY, box.maxY),
      random.range(box.minZ, box.maxZ),
    );
    if (!isOpenWater(animal, out)) continue;
    const uneasy = scareAt(animal, out.x, out.z) > OPEN_WATER.unease;
    if (uneasy && attempt < OPEN_WATER.pickyTries) continue;
    return out;
  }
  return out.copy(OPEN_WATER_FALLBACK);
}
