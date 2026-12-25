/**
 * The clownfish pair (Amphiprion ocellaris).
 *
 * They live in the anemone and never leave it unguarded. One of them may go
 * out (to explore, to the food, to the cleaner, to look at the keeper) only
 * while the other is at home, and they take turns. Whoever is at home weaves
 * through the tentacles, patrols, sees off intruders and, when it is full
 * itself, brings the anemone a flake.
 */

import { Vector3 } from 'three';
import { smoothstep } from '../../util/math.js';
import {
  boxAround,
  choose,
  createGoal,
  DONE,
  dropGoal,
  findOpenWater,
  isNear,
  lookAt,
} from '../goals.js';
import { bondBetween, growTrait, warm } from '../memory.js';
import { ANEMONE_CROWN, isByAnemone } from '../places.js';
import { hasAppetite } from '../reflexes.js';
import {
  expectedMealSpot,
  isNapping,
  mayNap,
  nap,
  stationIsOpen,
  visitCleaner,
  visitKeeper,
  waitForMeal,
} from './shared.js';

/** Where each of the pair sleeps and hides, measured from the middle of the crown: side by side. */
const BED = Object.freeze({
  female: Object.freeze(new Vector3(0.2, 0.1, -0.12)),
  male: Object.freeze(new Vector3(-0.28, 0.16, 0.24)),
});
/** The part of the crown they weave through: half widths, and the heights above the middle. */
const CROWN = Object.freeze({ halfX: 0.42, minY: 0.05, maxY: 0.3, minZ: -0.32, maxZ: 0.44 });
/** A spot in the crown should be this far from the mate and from its bed; the best of a few will do. */
const ELBOW_ROOM = 0.62;
const SPOT_TRIES = 6;
/** The patrol: a ring round the anemone, a little above it, rising and falling. */
const PATROL = Object.freeze({ radius: 0.68, height: 0.42, swell: 0.16, turnRate: 0.6 });
/** Home activities stay within this distance of the middle of the crown. */
const TETHER = 0.8;
/** Keeping the mate company: to one side of it, a little behind and above. */
const FLANK = Object.freeze({ aside: 0.42, behind: 0.12, above: 0.08 });
/** The male quivers this far from the middle of the female, at her flank. */
const QUIVER = Object.freeze({ aside: 0.46, above: 0.02 });
/** Coming home ends this close to the point above the crown. */
const HOME_AGAIN = 0.7;
const ABOVE_CROWN = Object.freeze(new Vector3(0, 0.35, 0).add(ANEMONE_CROWN));

/** Away at the food, a clownfish takes this many flakes and then lets its mate have a turn. */
const BITES_PER_OUTING = 3;

/** Guarding: who counts as an intruder how close, and how readily each of the pair charges. */
const GUARD_RADIUS = Object.freeze({ swimmer: 1, walker: 0.85 });
const CHARGE_CHANCE = Object.freeze({ swimmer: 0.4, walker: 0.05 });
const TEMPER = Object.freeze({ female: 1.2, male: 0.7 });
const CHASE_TIME = 1.8;

const fromMate = new Vector3();
const spotTried = new Vector3();

const isFemale = (animal, world) => animal === world.cast.clownFemale;
const mateOf = (animal, world) =>
  isFemale(animal, world) ? world.cast.clownMale : world.cast.clownFemale;
const bedOf = (animal, world) => (isFemale(animal, world) ? BED.female : BED.male);
const isHome = (clown) => isByAnemone(clown.position);
const isOut = (clown) => clown.intent.outing || !isHome(clown);

/** An excursion is allowed while the mate is at home, awake, and staying there. */
function mayGoOut(animal, world) {
  const mate = mateOf(animal, world);
  return isHome(animal) && !isOut(mate) && !isNapping(mate);
}

/**
 * Whether the animal may leave the anemone for food that fell far away. The
 * pair take it in turns, a few flakes each, unless the other is not hungry.
 */
function mayForageAway(animal, world) {
  const mate = mateOf(animal, world);
  if (isOut(mate)) return false;

  const mateWantsATurn = hasAppetite(mate) && mate.startled <= 0;
  if (!mateWantsATurn) return true;
  if (animal.wasOut) return animal.bitesThisOuting < BITES_PER_OUTING;
  return world.state.turn === animal.id;
}

/** Marks a goal that takes a clownfish away from the anemone. */
function asOuting(animal, goal) {
  const { run } = goal;
  goal.run = (dt) => {
    animal.intent.outing = true;
    // It has had its share of a meal: home, so that the mate can go.
    if (animal.bitesThisOuting >= BITES_PER_OUTING) return DONE;
    return run(dt);
  };
  return goal;
}

function tetherToHome(point) {
  point.sub(ANEMONE_CROWN).clampLength(0, TETHER).add(ANEMONE_CROWN);
}

/** Picks a spot in the crown where the mate is not, measured from its middle, into `out`. */
function pickSpotInCrown(animal, world, lift, out) {
  const { random } = world;
  const mate = mateOf(animal, world);
  let most = -Infinity;

  for (let attempt = 0; attempt < SPOT_TRIES && most < ELBOW_ROOM; attempt++) {
    spotTried.set(
      random.range(-CROWN.halfX, CROWN.halfX),
      random.range(CROWN.minY, CROWN.maxY) + lift,
      random.range(CROWN.minZ, CROWN.maxZ),
    );
    fromMate.copy(ANEMONE_CROWN).add(spotTried).sub(mate.position);
    const room = isNapping(mate)
      ? Math.min(fromMate.length(), spotTried.distanceTo(bedOf(mate, world)))
      : fromMate.length();
    if (room <= most) continue;
    most = room;
    out.copy(spotTried);
  }
}

/** Weaves through the tentacles: a new spot in the crown every couple of seconds. */
function nestle(animal, world) {
  const { random } = world;
  const lift = isFemale(animal, world) ? 0 : 0.06;
  const spot = new Vector3();
  let untilNextSpot = 0;

  return createGoal('home', random.range(8, 15), (dt) => {
    const { intent } = animal;
    intent.aim.copy(ANEMONE_CROWN).add(spot);
    intent.pace = 0.55;
    intent.hovering = true;

    untilNextSpot -= dt;
    if (untilNextSpot > 0 && !isNear(animal, 0.1)) return;
    untilNextSpot = random.range(1.2, 3);
    pickSpotInCrown(animal, world, lift, spot);
  });
}

/** Circles the anemone, one way or the other, keeping an eye on the neighbours. */
function patrol(animal, world) {
  const { random } = world;
  const direction = random.chance(0.5) ? 1 : -1;
  let angle = random.range(0, 6);

  return createGoal('guard', random.range(9, 14), (dt) => {
    const { intent } = animal;
    angle += dt * PATROL.turnRate * direction;
    intent.aim.set(
      ANEMONE_CROWN.x + Math.cos(angle) * PATROL.radius,
      ANEMONE_CROWN.y + PATROL.height + Math.sin(angle * 2) * PATROL.swell,
      ANEMONE_CROWN.z + Math.sin(angle) * PATROL.radius,
    );
    intent.pace = 0.8;
  });
}

/** Swims at the mate's flank, as far as the anemone's neighbourhood goes. */
function swimTogether(animal, world) {
  const mate = mateOf(animal, world);
  const side = world.random.chance(0.5) ? FLANK.aside : -FLANK.aside;

  return createGoal(
    'social',
    world.random.range(8, 13),
    () => {
      const { intent } = animal;
      const { forward } = mate;
      intent.aim.copy(mate.position);
      intent.aim.x += forward.z * side - forward.x * FLANK.behind;
      intent.aim.y += FLANK.above;
      intent.aim.z += -forward.x * side - forward.z * FLANK.behind;
      tetherToHome(intent.aim);
      intent.pace = 0.9;
    },
    () => warm(world.state, animal, mate, 0.004),
  );
}

/** The male's quiver: a shiver of the whole body beside the female. */
function quiver(animal, world) {
  const mate = mateOf(animal, world);
  // At whichever flank he is on already.
  fromMate.copy(animal.position).sub(mate.position);
  const isOnLeft = fromMate.x * mate.forward.z - fromMate.z * mate.forward.x > 0;
  const side = isOnLeft ? QUIVER.aside : -QUIVER.aside;

  return createGoal(
    'social',
    world.random.range(4, 6),
    () => {
      const { intent } = animal;
      intent.aim.copy(mate.position);
      intent.aim.x += mate.forward.z * side;
      intent.aim.y += QUIVER.above;
      intent.aim.z -= mate.forward.x * side;
      tetherToHome(intent.aim);
      intent.pace = 0.7;
      if (!isNear(animal, 0.35)) return;
      intent.display = true;
      lookAt(animal, mate.position);
    },
    () => warm(world.state, animal, mate, 0.005),
  );
}

/** A tour of two spots in open water and back, while the mate keeps house. */
function explore(animal, world) {
  const stops = [
    findOpenWater(animal, world, boxAround(0.3, 0.5, 1.5, 2.2, 4.1), new Vector3()),
    findOpenWater(animal, world, boxAround(-0.2, 0.6, 1.3, 1.7, 3.9), new Vector3()),
    ABOVE_CROWN,
  ];
  let stop = 0;

  const goal = createGoal(
    'explore',
    24,
    () => {
      const { intent } = animal;
      intent.aim.copy(stops[stop]);
      intent.pace = 0.85;
      if (isNear(animal, 0.22)) stop++;
      return stop === stops.length;
    },
    () => growTrait(animal, 'curious', 0.001),
  );
  return asOuting(animal, goal);
}

/** Straight back to the anemone from wherever it has ended up. */
function comeHome(animal) {
  return createGoal('return', 12, () => {
    const { intent } = animal;
    intent.aim.copy(ABOVE_CROWN);
    intent.pace = 1.2;
    return isNear(animal, HOME_AGAIN);
  });
}

function napInAnemone(animal, world) {
  const bed = bedOf(animal, world);
  const settle = (intent) => {
    intent.aim.copy(ANEMONE_CROWN).add(bed);
    intent.pace = 0.3;
    intent.hovering = true;
  };
  return nap(animal, world, settle, 0.25);
}

const goToCleaner = (animal, world) => asOuting(animal, visitCleaner(animal, world));
const goToKeeper = (animal, world) => asOuting(animal, visitKeeper(animal, world));
const goWaitForMeal = (animal, world) => asOuting(animal, waitForMeal(animal, world));

function plan(animal, world) {
  const { traits, needs, memory } = animal.mind;
  const mate = mateOf(animal, world);
  if (!isHome(animal)) return comeHome(animal);
  // One of the pair stays awake and on guard.
  if (mayNap(animal, world) && !isNapping(mate) && !isOut(mate)) {
    return napInAnemone(animal, world);
  }

  const options = [
    [nestle, 3],
    [patrol, isFemale(animal, world) ? 3.4 : 1.3],
    [swimTogether, 1.2 + traits.social],
  ];
  if (!isFemale(animal, world)) options.push([quiver, 0.8]);

  if (mayGoOut(animal, world)) {
    // A rattled fish stays close to home.
    const ease = smoothstep(50, 85, needs.calm);
    if (world.state.turn === animal.id)
      options.push([explore, (1.6 + traits.curious * 2.4) * ease]);
    if (stationIsOpen(world)) options.push([goToCleaner, 0.35]);
    if (memory.trust > 0.4) options.push([goToKeeper, memory.trust * 0.9 * ease]);
    if (expectedMealSpot(animal, world)) options.push([goWaitForMeal, 9]);
  }
  return choose(animal, world, options);
}

/** After a fright a clownfish dives into its own corner of the anemone. */
function refuge(animal, world, out) {
  return out.copy(ANEMONE_CROWN).add(bedOf(animal, world));
}

/** Food near the anemone is always fair game; food far away only in turn. */
function wantsFlake(animal, flake, world) {
  return isByAnemone(flake.spot) || mayForageAway(animal, world);
}

/** How a clownfish behaves: see `life.js` for how these are used. */
export const clownfishHabits = Object.freeze({ plan, refuge, wantsFlake });

function settleOuting(clown, mate, state) {
  const out = isOut(clown);
  if (clown.wasOut && !out) {
    // Back from an outing: next time it is the other one's turn.
    state.turn = mate.id;
    clown.bitesThisOuting = 0;
  }
  clown.wasOut = out;

  const busy = clown.intent.outing || clown.startled > 0 || clown.chase.target !== null;
  const strayed = !isHome(clown) && !busy;
  // A nap or the way home lead back by themselves; anything else is cut short.
  const leadsHome = clown.goal !== null && (clown.goal.kind === 'return' || isNapping(clown));
  if (strayed && clown.goal !== null && !leadsHome) dropGoal(clown);
}

/**
 * Keeps the pair's turns straight, and sends home a clownfish that finds
 * itself away from the anemone for no reason. Call once per step.
 */
export function keepOneClownHome(world) {
  const { clownFemale, clownMale } = world.cast;
  settleOuting(clownFemale, clownMale, world.state);
  settleOuting(clownMale, clownFemale, world.state);
}

function isIntruding(animal) {
  const radius = animal.kind.swims ? GUARD_RADIUS.swimmer : GUARD_RADIUS.walker;
  return animal.startled <= 0 && animal.position.distanceTo(ANEMONE_CROWN) < radius;
}

function standGuard(clown, world) {
  const onGuard =
    isHome(clown) &&
    !clown.intent.outing &&
    !clown.intent.feeding &&
    !isNapping(clown) &&
    clown.startled <= 0 &&
    clown.chase.target === null;
  if (!onGuard) return;

  const temper = isFemale(clown, world) ? TEMPER.female : TEMPER.male;
  for (const intruder of world.animals) {
    if (intruder.kind.hosted || !isIntruding(intruder)) continue;
    const chance = intruder.kind.swims ? CHARGE_CHANCE.swimmer : CHARGE_CHANCE.walker;
    const dislike = 1.3 - bondBetween(world.state, clown, intruder);
    if (!world.random.chance(chance * dislike * temper)) continue;

    clown.chase.target = intruder;
    clown.chase.timeLeft = CHASE_TIME;
    clown.chase.struck = false;
    return;
  }
}

/**
 * Lets whichever of the pair is on guard notice a neighbour that has come
 * too close to the anemone, and charge it. Call about twice a second.
 */
export function watchTheAnemone(world) {
  standGuard(world.cast.clownFemale, world);
  standGuard(world.cast.clownMale, world);
}
