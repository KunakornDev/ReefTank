/**
 * What cuts across an animal's routine: a fright, an intruder to see off,
 * and food.
 *
 * `react` runs before the routine on every step. If one of the reflexes
 * takes the animal over, it sets the intent itself and the goal in progress
 * simply waits (or, after a fright, is forgotten).
 */

import { Vector3 } from 'three';
import { CLOCK } from '../config.js';
import { clamp } from '../util/math.js';
import { feedAnemone, isAnemoneHungry } from './anemone.js';
import { MOUTH, mouthOf } from './animals.js';
import { dropGoal, isNear, lookAt } from './goals.js';
import { growConfidence, growTrait, nourish, rememberScare, soothe, warm } from './memory.js';
import { ANEMONE_CROWN, isByAnemone } from './places.js';
import { KEEPER_HOURS_REMEMBERED } from './save.js';
import { gazePitch } from './swimming.js';

/** A fright: how long the animal hides, how long its first rush lasts and what it costs. */
const HIDING_TIME = Object.freeze({ min: 2.2, max: 4.5 });
const DASH_TIME = 0.5;
const FRIGHT_COST = Object.freeze({ calm: 9, confidence: 0.006, bold: 0.001 });
/** The firefish never loses quite all of its confidence. */
const LEAST_CONFIDENCE = 0.12;

/** A chase: how fast, how close counts as a hit, and how it sours the mood. */
const CHASE = Object.freeze({ pace: 2.7, strike: 0.55, weight: 2, grudge: 0.012 });
/** A charge is aimed a little past a fish, so that it does not slow down, and over a walker's back. */
const CHARGE = Object.freeze({ past: 0.6, overWalker: 0.3 });
/** The chaser lets go once the intruder is this far from the anemone. */
const CHASED_OFF = 1.6;
/** It turns back this far from the anemone itself: at full speed it takes a while to stop. */
const CHASE_LEASH = 0.85;

/** Fuller than this, an animal ignores food. */
const APPETITE_UNTIL = 96;
/** What one flake is worth, and how the animal hurries for it. */
const BITE = Object.freeze({ fullness: 3.5, calm: 1, chewTime: 0.6 });
const FOOD_PACE = Object.freeze({ swimmer: 1.9, walker: 1.5 });
/**
 * How close the mouth of a swimmer must come to suck a flake in. If it cannot
 * get there for `awkwardAfter` seconds, because the flake lies in a corner,
 * then it is enough for the fish to be near: tank units plus body lengths.
 */
const SWIMMER_REACH = Object.freeze({ mouth: 0.09, awkwardAfter: 2.5, fixed: 0.1, lengths: 0.45 });
/** How close a walker must come, across the ground and up. */
const WALKER_REACH = Object.freeze({ across: 0.14, up: 0.3 });
/**
 * Seconds before an animal gives up on a flake it cannot get: a walker that
 * is stuck on the way, a swimmer that has been after the same one too long.
 */
const PATIENCE = Object.freeze({ walker: 3, swimmer: 8 });
/** Bites more than this many seconds apart belong to different meals. */
const MEAL_GAP = 30;
/** A meal from the keeper's hand: what it does for trust and boldness. */
const KEEPER_MEAL = Object.freeze({ trust: 0.02, bold: 0.003 });
/** The keeper's hours are remembered to the half hour, unless the feeder turns then anyway. */
const FEEDER_HOUR_MARGIN = 1;

/** A clownfish this full offers its next flake to the anemone instead. */
const SHARES_ABOVE = 78;
const DELIVERY = Object.freeze({ height: 0.25, reach: 0.3 });

/** Food less than this to one side is right above or below: the fish keeps its heading. */
const OVERHEAD = 0.08;

const toTarget = new Vector3();
const mouth = new Vector3();

/** True while the animal would still eat. */
export function hasAppetite(animal) {
  return animal.mind.needs.fullness < APPETITE_UNTIL;
}

/**
 * Gives the animal a fright. Bold and confident ones may shrug it off.
 *
 * @param {number} weight how bad it is: 1 is a shadow, 2 a charging clownfish
 * @returns {boolean} whether it took fright
 */
export function startle(animal, world, weight) {
  const { mind, position } = animal;
  const nerve = mind.traits.bold * 0.55 + mind.confidence * 0.35;
  if (world.random.next() > weight * (1.25 - nerve)) return false;

  animal.startled = world.random.range(HIDING_TIME.min, HIDING_TIME.max) * (1.35 - nerve);
  animal.dash = DASH_TIME;
  animal.alarm = 1;
  if (animal.carrying) {
    animal.carrying.carrier = null;
    animal.carrying = null;
  }
  dropGoal(animal);

  soothe(animal, -FRIGHT_COST.calm * weight);
  rememberScare(animal, position.x, position.z, weight);
  growTrait(animal, 'bold', -FRIGHT_COST.bold);
  if (animal.species === 'firefish') {
    growConfidence(animal, -FRIGHT_COST.confidence, LEAST_CONFIDENCE);
  }
  return true;
}

/** Hiding after a fright: swimmers bolt for cover, walkers pull in and wait. */
function hide(animal, world, dt) {
  if (animal.startled <= 0) return false;
  animal.startled -= dt;
  animal.activity = 'hide';

  const { intent } = animal;
  if (animal.kind.swims) {
    animal.habits.refuge(animal, world, intent.aim);
    intent.pace = animal.kind.fleePace;
  } else {
    intent.pace = 0;
    intent.withdrawn = true;
  }
  return true;
}

/** Seeing off an intruder: a rush at it, and a nip if it does not get away. */
function chase(animal, world, dt) {
  const { chase: pursuit, intent, position } = animal;
  const { target } = pursuit;
  if (!target) return false;

  pursuit.timeLeft -= dt;
  const gone = target.position.distanceTo(ANEMONE_CROWN) > CHASED_OFF;
  const farFromHome = position.distanceTo(ANEMONE_CROWN) > CHASE_LEASH;
  if (pursuit.timeLeft < 0 || gone || farFromHome) {
    pursuit.target = null;
    return false;
  }

  animal.activity = 'chase';
  intent.aim.copy(target.position);
  if (target.kind.swims) {
    toTarget.copy(target.position).sub(position).setLength(CHARGE.past);
    intent.aim.add(toTarget);
  } else {
    intent.aim.y += CHARGE.overWalker;
  }
  intent.pace = CHASE.pace;
  if (
    !pursuit.struck &&
    position.distanceTo(intent.aim) < CHASE.strike + (target.kind.swims ? CHARGE.past : 0)
  ) {
    pursuit.struck = true;
    startle(target, world, CHASE.weight);
    warm(world.state, animal, target, -CHASE.grudge);
  }
  return true;
}

/** A clownfish with a flake for the anemone: straight home, and push it in. */
function carryHome(animal, world) {
  if (!animal.carrying) return false;

  const { intent } = animal;
  animal.activity = 'feed-anemone';
  intent.feeding = true;
  intent.aim.copy(ANEMONE_CROWN);
  intent.aim.y += DELIVERY.height;
  intent.pace = 1;
  if (isNear(animal, DELIVERY.reach)) {
    animal.carrying.eaten = true;
    feedAnemone(world.state);
  }
  return true;
}

function nearestFlake(animal, world) {
  let nearest = null;
  let nearestDistance = Infinity;

  for (const flake of world.food.pieces) {
    if (flake.delay > 0 || flake.eaten || flake.carrier) continue;
    if (flake.shunnedBy.includes(animal)) continue;
    if (!animal.habits.wantsFlake(animal, flake, world)) continue;
    const distance = flake.spot.distanceTo(animal.position);
    if (distance < nearestDistance) {
      nearest = flake;
      nearestDistance = distance;
    }
  }
  return nearest;
}

function canBite(animal, flake) {
  const { position, length } = animal;
  if (animal.kind.swims) {
    if (flake.spot.distanceTo(mouthOf(animal, mouth)) < SWIMMER_REACH.mouth) return true;
    const isAwkward = animal.quarry === flake && animal.quarryFor > SWIMMER_REACH.awkwardAfter;
    const near = SWIMMER_REACH.fixed + length * SWIMMER_REACH.lengths;
    return isAwkward && flake.spot.distanceTo(position) < near;
  }
  const across = Math.hypot(flake.spot.x - position.x, flake.spot.z - position.z);
  return across < WALKER_REACH.across && flake.spot.y - position.y < WALKER_REACH.up;
}

/** True once the animal should stop trying for this flake: it cannot get there. */
function hasGivenUp(animal, flake, dt) {
  if (!animal.kind.swims) return animal.motion.stuckFor > PATIENCE.walker;

  animal.quarryFor = animal.quarry === flake ? animal.quarryFor + dt : 0;
  animal.quarry = flake;
  return animal.blocked || animal.quarryFor > PATIENCE.swimmer;
}

/** True if this clownfish should take its catch to the anemone instead of eating it. */
function sharesWithAnemone(animal, world) {
  if (!animal.kind.hosted || animal.mind.needs.fullness <= SHARES_ABOVE) return false;
  if (!isAnemoneHungry(world.state)) return false;
  for (const other of world.animals) {
    if (other.carrying) return false;
  }
  return true;
}

/** A meal from the keeper's hand builds trust and teaches the hour. */
function thankKeeper(animal, world) {
  const { memory } = animal.mind;
  memory.trust = clamp(memory.trust + KEEPER_MEAL.trust, 0, 1);
  growTrait(animal, 'bold', KEEPER_MEAL.bold);

  const hour = Math.round(world.state.hour * 2) / 2;
  const known = memory.keeperHours.includes(hour);
  const feederTurnsThen = CLOCK.mealTimes.some(
    (time) => Math.abs(time - hour) < FEEDER_HOUR_MARGIN,
  );
  if (known || feederTurnsThen) return;
  memory.keeperHours.unshift(hour);
  memory.keeperHours.length = Math.min(memory.keeperHours.length, KEEPER_HOURS_REMEMBERED);
}

/** Remembers where the food came from and, at the first bite of a meal, counts it. */
function rememberMeal(animal, flake, world) {
  const { memory } = animal.mind;
  const fromKeeper = flake.source === 'keeper';
  const spot = { x: flake.origin.x, z: flake.origin.z };

  if (fromKeeper) memory.keeperSpot = spot;
  else memory.feederSpot = spot;

  if (world.time - animal.lastMealAt > MEAL_GAP) {
    memory.meals += 1;
    if (fromKeeper) thankKeeper(animal, world);
  }
  animal.lastMealAt = world.time;
}

function bite(animal, flake, world) {
  if (animal.intent.outing) animal.bitesThisOuting += 1;
  if (sharesWithAnemone(animal, world)) {
    animal.carrying = flake;
    flake.carrier = animal;
    return;
  }

  flake.eaten = true;
  animal.chewing = BITE.chewTime;
  nourish(animal, BITE.fullness);
  soothe(animal, BITE.calm);
  rememberMeal(animal, flake, world);
}

/** Aims a fish so that not its middle but its mouth comes to a point, and has it look there. */
function mouthTo(animal, spot) {
  const { intent, position, forward } = animal;
  lookAt(animal, spot);
  const { gaze, aim } = intent;
  const across = Math.hypot(gaze.x, gaze.z);
  if (across > OVERHEAD) toTarget.set(gaze.x / across, 0, gaze.z / across);
  else toTarget.set(forward.x, 0, forward.z).normalize();

  const tip = gazePitch(gaze);
  toTarget.multiplyScalar(Math.cos(tip)).setY(Math.sin(tip));
  aim.copy(spot).addScaledVector(toTarget, -animal.length * MOUTH);
}

/** Food beats almost everything: go for the nearest flake this animal dares to take. */
function eat(animal, world, dt) {
  if (!hasAppetite(animal)) return false;
  const flake = nearestFlake(animal, world);
  if (!flake) return false;

  const { intent, kind } = animal;
  animal.activity = 'food';
  intent.feeding = true;
  if (kind.swims) mouthTo(animal, flake.spot);
  else intent.aim.copy(flake.spot);
  intent.pace = kind.swims ? FOOD_PACE.swimmer : FOOD_PACE.walker;
  intent.picking = !kind.swims;
  intent.outing = kind.hosted && !isByAnemone(flake.spot);

  if (canBite(animal, flake)) bite(animal, flake, world);
  else if (hasGivenUp(animal, flake, dt)) flake.shunnedBy.push(animal);
  return true;
}

/**
 * Runs the reflexes for one step, most urgent first.
 *
 * @returns {boolean} true if a reflex has taken the animal over for this step
 */
export function react(animal, world, dt) {
  return (
    hide(animal, world, dt) ||
    chase(animal, world, dt) ||
    carryHome(animal, world) ||
    eat(animal, world, dt)
  );
}
