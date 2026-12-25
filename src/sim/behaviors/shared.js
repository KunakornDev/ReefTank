/**
 * Goals that several species share: a nap, a visit to the keeper at the
 * front glass, waiting where the food falls, a visit to the cleaning
 * station and a look in on a neighbour.
 */

import { Vector3 } from 'three';
import { CLOCK, TANK } from '../../config.js';
import { clamp } from '../../util/math.js';
import { isComingUp } from '../clock.js';
import { createGoal, isNear, isNearOnGround, lookAlong, lookAt } from '../goals.js';
import { growTrait, NEED_FULL, soothe, warm } from '../memory.js';
import { ANEMONE_CROWN, ANEMONE_RADIUS, clientSpot, isKeptOut } from '../places.js';
import { rockDistance } from '../terrain.js';
import { canWalkNear } from '../walking.js';

/** An animal this rested or less wants a nap. */
const SLEEPY_BELOW = 30;
/** No more than this many animals sleep at the same time. */
const MOST_NAPPERS = 2;
/** A nap lasts between these many seconds, plus the time it takes to get to bed. */
const NAP = Object.freeze({ shortest: 60, longest: 150, travelTime: 20 });
/** Farther from bed than this, a sleepy animal goes there at a proper pace. */
const BEDTIME = Object.freeze({ far: 0.8, pace: 0.9 });
/** Once asleep, an animal may drift this many times farther before it counts as up. */
const DOZING_SLACK = 2;

/** The keeper is watched from just inside the front pane. */
const KEEPER_WATCH = Object.freeze({
  z: TANK.halfDepth - 0.38,
  spread: 1.2,
  low: 1.9,
  high: 3.2,
});

/** Animals wait for a meal at this height, milling this far to each side of where it falls. */
const MEAL_WAIT = Object.freeze({ height: 3.9, sway: 0.45, bob: 0.12, seconds: 14 });
const MEAL_WAIT_AREA = Object.freeze({ maxX: 1.6, minZ: -1, maxZ: 1.2 });
/** An animal needs this many meals behind it before it knows the hours. */
const MEALS_TO_LEARN = 2;

/** The cleaning station: how long it stays shut after a client, and what a good clean takes. */
const STATION_PAUSE = 35;
const CLEANING = Object.freeze({
  patience: 26, // seconds a client is willing to spend
  reach: 0.75, // the shrimp must be this close to be at work
  enough: 8, // seconds of cleaning that make a full session
  worthIt: 4, // seconds of cleaning that already feel good
  bond: 0.02,
  calm: 10,
});

/** A walker ignores a flake that is more than this far above or below it. */
const SAME_LEVEL = 0.5;

/** Visitors that do not live in the anemone stop this far short of it. */
const ANEMONE_BERTH = ANEMONE_RADIUS + 0.8;
const VISIT = Object.freeze({
  bond: 0.012,
  closeEnough: 1.2,
  rockClearance: 0.15,
  distance: 0.6, // from middle to middle, the nearest it comes
});

const fromCrown = new Vector3();

/** True while the animal is on a nap, on its way to bed or asleep. */
export function isNapping(animal) {
  return animal.goal !== null && animal.goal.kind === 'nap';
}

/** True if the animal is tired and a bed is free: the naps are kept staggered. */
export function mayNap(animal, world) {
  if (animal.mind.needs.rest >= SLEEPY_BELOW) return false;

  let nappers = 0;
  for (const other of world.animals) {
    if (isNapping(other)) nappers++;
  }
  return nappers < MOST_NAPPERS;
}

/**
 * A nap of one to two and a half minutes in the animal's resting place.
 *
 * @param {(intent: object) => void} settle called every step: aims the body
 *   at the resting place and tucks it in the way its species does
 * @param {number} reach how close to the aim counts as being in bed
 */
export function nap(animal, world, settle, reach) {
  const { needs } = animal.mind;
  const length = world.random.range(NAP.shortest, NAP.longest);
  const recovery = (NEED_FULL - needs.rest) / length;
  const isInBed = animal.kind.swims ? isNear : isNearOnGround;
  let asleep = false;
  let slept = 0;

  return createGoal('nap', length + NAP.travelTime, (dt) => {
    const { intent } = animal;
    settle(intent);
    asleep = isInBed(animal, asleep ? reach * DOZING_SLACK : reach);
    if (!asleep) {
      // On the way to bed, or back to it after a meal woke it: no dawdling.
      if (intent.pace > 0 && !isInBed(animal, BEDTIME.far)) intent.pace = BEDTIME.pace;
      return false;
    }

    intent.resting = true;
    needs.rest = Math.min(NEED_FULL, needs.rest + recovery * dt);
    slept += dt;
    return slept >= length;
  });
}

/** Comes to the front glass to look out at the keeper for a while. */
export function visitKeeper(animal, world) {
  const { random } = world;
  const x = random.range(-KEEPER_WATCH.spread, KEEPER_WATCH.spread);
  const y = random.range(KEEPER_WATCH.low, KEEPER_WATCH.high);

  return createGoal('keeper', random.range(7, 12), () => {
    const { intent, position } = animal;
    intent.aim.set(
      x + Math.sin(world.time * 0.7) * 0.12,
      y + Math.sin(world.time * 1.1) * 0.06,
      KEEPER_WATCH.z,
    );
    intent.pace = isNear(animal, 0.5) ? 0.3 : 0.9;
    if (isNear(animal, 0.4)) lookAlong(animal, position.x * 0.4, 0, 1);
  });
}

/**
 * Where the animal expects food to fall in the next few minutes, or null.
 * It needs a few meals behind it, and it only knows the places it has eaten at.
 */
export function expectedMealSpot(animal, world) {
  const { memory } = animal.mind;
  const { hour } = world.state;
  if (memory.meals <= MEALS_TO_LEARN) return null;

  if (memory.feederSpot && isComingUp(CLOCK.mealTimes, hour)) return memory.feederSpot;
  if (memory.keeperSpot && isComingUp(memory.keeperHours, hour)) return memory.keeperSpot;
  return null;
}

/**
 * Waits where the next meal is expected, milling about under the surface.
 *
 * @param {number} [height] how high in the water to wait
 * @param {{ center: Vector3, radius: number }} [tether] for a shy animal:
 *   the farthest it will go from its home
 */
export function waitForMeal(animal, world, height = MEAL_WAIT.height, tether = null) {
  const spot = expectedMealSpot(animal, world) ?? animal.position;
  const x = clamp(spot.x, -MEAL_WAIT_AREA.maxX, MEAL_WAIT_AREA.maxX);
  const z = clamp(spot.z, MEAL_WAIT_AREA.minZ, MEAL_WAIT_AREA.maxZ);
  const phase = animal.index * 2.4;

  return createGoal('wait', MEAL_WAIT.seconds, () => {
    const { intent } = animal;
    intent.aim.set(
      x + Math.sin(world.time * 0.5 + phase) * MEAL_WAIT.sway,
      height + Math.sin(world.time * 0.8 + phase) * MEAL_WAIT.bob,
      z,
    );
    if (tether) intent.aim.sub(tether.center).clampLength(0, tether.radius).add(tether.center);
    intent.pace = isNear(animal, 0.4) ? 0.4 : 0.9;
  });
}

/** The fish that is on its way to the cleaning station or posing there, if any. */
export function findClient(world) {
  for (const animal of world.animals) {
    if (animal.goal !== null && animal.goal.kind === 'cleaning') return animal;
  }
  return null;
}

/** True while the shrimp is at its station waving for clients, and none has come. */
export function stationIsOpen(world) {
  const { shrimp } = world.cast;
  const waving = shrimp.goal !== null && shrimp.goal.kind === 'work' && shrimp.intent.display;
  const rested = world.time - world.station.lastVisit > STATION_PAUSE;
  return waving && rested && findClient(world) === null;
}

/**
 * Goes to the cleaning station and holds still, head up, while the shrimp
 * works. A good clean settles the nerves and makes friends of the two.
 */
export function visitCleaner(animal, world) {
  const { shrimp } = world.cast;
  const spot = clientSpot(animal.length, new Vector3());
  let cleaned = 0;
  world.station.lastVisit = world.time;

  return createGoal(
    'cleaning',
    CLEANING.patience,
    (dt) => {
      const { intent, position } = animal;
      intent.aim.copy(spot);
      intent.pace = isNear(animal, 0.4) ? 0.35 : 0.85;
      if (!isNear(animal, 0.3)) return false;

      intent.posing = true;
      const attended = shrimp.goal !== null && shrimp.goal.client === animal;
      if (attended && shrimp.position.distanceTo(position) < CLEANING.reach) cleaned += dt;
      return cleaned > CLEANING.enough;
    },
    () => {
      if (cleaned <= CLEANING.worthIt) return;
      warm(world.state, animal, shrimp, CLEANING.bond);
      soothe(animal, CLEANING.calm);
      growTrait(shrimp, 'social', 0.001);
    },
  );
}

/**
 * True if a walker can get to a flake: it lies within `range`, on ground the
 * walker may tread, and about on the walker's own level (not still sinking
 * overhead, nor down a cliff).
 */
export function canWalkTo(animal, flake, range) {
  const { position } = animal;
  if (isKeptOut(flake.spot.x, flake.spot.z)) return false;
  if (Math.abs(flake.spot.y - position.y) > SAME_LEVEL) return false;
  return flake.spot.distanceTo(position) < range && canWalkNear(animal, flake.spot);
}

/** Moves a point out of the anemone's reach, for visitors that do not live there. */
function keepClearOfAnemone(point) {
  fromCrown.copy(point).sub(ANEMONE_CROWN);
  if (fromCrown.length() >= ANEMONE_BERTH) return;
  point.copy(ANEMONE_CROWN).add(fromCrown.setLength(ANEMONE_BERTH));
}

/** Swims over to a neighbour and keeps it company for a few seconds. */
export function visitNeighbour(animal, world, neighbour) {
  const { random } = world;
  const beside = new Vector3(
    random.range(-0.5, 0.5),
    random.range(0.05, 0.35),
    random.range(0.2, 0.6),
  ).clampLength(VISIT.distance, Infinity);

  return createGoal(
    'social',
    random.range(6, 11),
    () => {
      const { intent } = animal;
      intent.aim.copy(neighbour.position).add(beside);
      // If the spot beside it is in the rock, this side of the neighbour will have to do.
      if (rockDistance(intent.aim.x, intent.aim.y, intent.aim.z) < VISIT.rockClearance) {
        intent.aim.copy(animal.position).sub(neighbour.position).setLength(VISIT.distance);
        intent.aim.add(neighbour.position);
      }
      if (!animal.kind.hosted) keepClearOfAnemone(intent.aim);
      intent.pace = isNear(animal, 0.4) ? 0.35 : 0.75;
      if (isNear(animal, 0.6)) lookAt(animal, neighbour.position);
    },
    () => {
      const together = animal.position.distanceTo(neighbour.position) < VISIT.closeEnough;
      if (together) warm(world.state, animal, neighbour, VISIT.bond);
    },
  );
}
