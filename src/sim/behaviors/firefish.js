/**
 * The firefish (Nemateleotris magnifica).
 *
 * The shy one. It hovers over its bolt-hole flicking its long dorsal fin and
 * dives into the hole at any fright. Every quiet day and every trip that
 * ends well makes it a little surer of itself, so week by week it hovers
 * higher, ventures farther and comes out sooner for food.
 */

import { Vector3 } from 'three';
import { clamp, smoothstep } from '../../util/math.js';
import { boxAround, choose, createGoal, findOpenWater, isNear, lookAlong } from '../goals.js';
import { bondBetween, growConfidence, growTrait } from '../memory.js';
import { BURROW } from '../places.js';
import {
  expectedMealSpot,
  mayNap,
  nap,
  stationIsOpen,
  visitCleaner,
  visitKeeper,
  visitNeighbour,
  waitForMeal,
} from './shared.js';

/** How its confidence grows, and where that stops. */
const CONFIDENCE = Object.freeze({
  max: 0.95,
  perQuietDay: 0.006,
  perTrip: 0.003,
  perHourAway: 0.001,
});

/** Hovering over the burrow: the height, with confidence, and the slow sway. */
const HOVER = Object.freeze({ height: 0.42, withConfidence: 0.75, sway: 0.16, bob: 0.06 });
/** While it hovers it watches the open sand toward the front of the tank. */
const WATCH = Object.freeze({ x: -0.75, y: 0.12, z: 0.55 });
/** A trip: how far from the burrow, and how high in the water, it dares to go. */
const TRIP = Object.freeze({
  range: 0.6,
  rangeWithConfidence: 1.5,
  low: 1.1,
  high: 1.5,
  highWithConfidence: 2.2,
});
/** Where it lies when it sleeps or hides, measured from the burrow, and which way it faces: out. */
const IN_BURROW = Object.freeze(new Vector3(0, 0.08, 0).add(BURROW));
const FACING_OUT = Object.freeze(new Vector3(-0.15, 0, 1));
/** How far from the burrow it will go for food: farther with confidence, and when hungry. */
const FOOD_RANGE = Object.freeze({ fixed: 1, withConfidence: 2.2, whenHungry: 0.9 });
const HUNGRY = Object.freeze({ below: 70, starved: 40 });
/** It waits for a meal lower in the water than the bolder fish. */
const MEAL_WAIT_HEIGHT = 2.1;

const hoverHeight = (animal) => HOVER.height + animal.mind.confidence * HOVER.withConfidence;
const tripRange = (animal) => TRIP.range + animal.mind.confidence * TRIP.rangeWithConfidence;

/** Hangs over the burrow, swaying a little and flicking its dorsal fin. */
function hover(animal, world) {
  const height = hoverHeight(animal);
  const phase = world.random.range(0, 6);

  return createGoal('home', world.random.range(11, 18), () => {
    const { intent } = animal;
    intent.aim.set(
      BURROW.x + Math.sin(world.time * 0.35 + phase) * HOVER.sway,
      BURROW.y + height + Math.sin(world.time * 0.9) * HOVER.bob,
      BURROW.z + 0.05,
    );
    intent.pace = 0.5;
    intent.hovering = true;
    intent.display = true;
    if (isNear(animal, 0.3)) lookAlong(animal, WATCH.x, WATCH.y, WATCH.z);
  });
}

/** Ventures out to a spot in open water, as far as it dares, and hurries back. */
function venture(animal, world) {
  const { confidence } = animal.mind;
  const ceiling = TRIP.high + confidence * TRIP.highWithConfidence;
  const there = findOpenWater(
    animal,
    world,
    boxAround(BURROW.x, BURROW.z, tripRange(animal), TRIP.low, ceiling),
    new Vector3(),
  );
  const back = new Vector3(BURROW.x, BURROW.y + hoverHeight(animal), BURROW.z);
  let returning = false;

  return createGoal(
    'explore',
    18,
    () => {
      const { intent } = animal;
      intent.aim.copy(returning ? back : there);
      intent.pace = returning ? 1 : 0.6;
      intent.display = true;
      if (!isNear(animal, 0.2)) return false;
      if (returning) return true;
      returning = true;
      return false;
    },
    () => {
      growConfidence(animal, CONFIDENCE.perTrip, 0, CONFIDENCE.max);
      growTrait(animal, 'bold', 0.002);
    },
  );
}

function napInBurrow(animal, world) {
  const settle = (intent) => {
    intent.aim.copy(IN_BURROW);
    intent.pace = 0.5;
    intent.hovering = true;
    if (isNear(animal, 0.3)) lookAlong(animal, FACING_OUT.x, FACING_OUT.y, FACING_OUT.z);
  };
  return nap(animal, world, settle, 0.2);
}

const visitGramma = (animal, world) => visitNeighbour(animal, world, world.cast.gramma);

/** It gathers for a meal too, but no farther from its burrow than it dares. */
function waitNearBurrow(animal, world) {
  const tether = { center: BURROW, radius: tripRange(animal) };
  return waitForMeal(animal, world, MEAL_WAIT_HEIGHT, tether);
}

function plan(animal, world) {
  const { traits, needs, memory, confidence } = animal.mind;
  if (mayNap(animal, world)) return napInBurrow(animal, world);

  // A rattled fish keeps to its burrow.
  const ease = smoothstep(50, 85, needs.calm);
  const liking = bondBetween(world.state, animal, world.cast.gramma);
  const options = [
    [hover, 3.6 - confidence],
    [venture, (0.7 + confidence * 2 + traits.curious * 0.6) * ease],
    [visitGramma, liking * confidence * 1.6 * ease],
  ];
  if (confidence > 0.4 && stationIsOpen(world)) options.push([visitCleaner, 0.5]);
  if (memory.trust > 0.6 && confidence > 0.5) options.push([visitKeeper, 0.5 * ease]);
  if (expectedMealSpot(animal, world)) options.push([waitNearBurrow, 5]);
  return choose(animal, world, options);
}

/** After a fright: straight down into the burrow. */
function refuge(animal, world, out) {
  return out.copy(IN_BURROW);
}

/** Hunger makes it braver: an empty stomach reaches for flakes it would otherwise let go. */
function wantsFlake(animal, flake) {
  const { confidence, needs } = animal.mind;
  const hunger = clamp((HUNGRY.below - needs.fullness) / (HUNGRY.below - HUNGRY.starved), 0, 1);
  const range =
    FOOD_RANGE.fixed + confidence * FOOD_RANGE.withConfidence + hunger * FOOD_RANGE.whenHungry;
  return flake.spot.distanceTo(BURROW) < range;
}

/** A quiet day in the tank makes it a little surer of itself. */
function newDay(animal) {
  growConfidence(animal, CONFIDENCE.perQuietDay, 0, CONFIDENCE.max);
}

/** So do the hours that passed while nobody was looking. */
function whileAway(animal, hours) {
  growConfidence(animal, CONFIDENCE.perHourAway * hours, 0, CONFIDENCE.max);
}

/** How a firefish behaves: see `life.js` for how these are used. */
export const firefishHabits = Object.freeze({ plan, refuge, wantsFlake, newDay, whileAway });
