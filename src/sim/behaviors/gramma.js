/**
 * The royal gramma (Gramma loreto).
 *
 * A cave fish. It lurks at the mouth of one of its hollows, peeping out and
 * slipping back, makes the round of the others, and darts into open water to
 * pick at plankton when it feels sure of itself. The caves it uses most
 * become its favourites: that is where it sleeps, and where it bolts to.
 */

import { Vector3 } from 'three';
import { smoothstep } from '../../util/math.js';
import {
  choose,
  chooseFavourite,
  createGoal,
  findOpenWater,
  isNear,
  lookAlong,
  wholeTank,
} from '../goals.js';
import { bondBetween, fondnessOf, growConfidence, growFond, growTrait } from '../memory.js';
import { CAVES } from '../places.js';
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

/** How far it peeps out of a cave, in tank units: a fixed part plus more with confidence. */
const PEEP = Object.freeze({ reach: 0.18, withConfidence: 0.4, rate: 0.9 });
/** Caves on one round. */
const ROUND = 3;
/** A known cave pulls a frightened gramma as if it were this much closer per point of fondness. */
const FAMILIAR_PULL = 0.02;
/** It notices food this far off, and farther as its confidence grows. */
const FOOD_SIGHT = Object.freeze({ fixed: 2.6, withConfidence: 1.5 });

/** Hangs at the mouth of a favourite cave, peeping out now and then. */
function lurk(animal, world) {
  const id = chooseFavourite(animal, world, CAVES);
  const { position: mouth, outward } = CAVES[id];
  const reach = PEEP.reach + animal.mind.confidence * PEEP.withConfidence;
  let time = 0;

  return createGoal(
    'home',
    world.random.range(12, 20),
    (dt) => {
      const { intent } = animal;
      time += dt;
      const peep = Math.max(0, Math.sin(time * PEEP.rate - 1)) * reach;
      intent.aim.copy(mouth).addScaledVector(outward, peep);
      intent.pace = isNear(animal, 0.6) ? 0.5 : 0.85;
      intent.hovering = true;
      if (animal.position.distanceTo(mouth) < 0.7)
        lookAlong(animal, outward.x, outward.y, outward.z);
    },
    () => growFond(animal, id, 1),
  );
}

/** Makes the round of three caves, looking into each. */
function tourCaves(animal, world) {
  const round = [];
  for (let i = 0; i < ROUND; i++) round.push(chooseFavourite(animal, world, CAVES));
  let stop = 0;

  return createGoal(
    'explore',
    28,
    () => {
      const { intent } = animal;
      intent.aim.copy(CAVES[round[stop]].position);
      intent.pace = 0.8;
      // Close to a cave it may brush the rock, as it does when it lives there.
      intent.hovering = isNear(animal, 0.6);
      if (!isNear(animal, 0.22)) return false;
      growFond(animal, round[stop], 0.4);
      stop++;
      return stop === ROUND;
    },
    () => growTrait(animal, 'curious', 0.001),
  );
}

/** Two darts into open water after plankton. Each trip makes the next one easier. */
function huntPlankton(animal, world) {
  const stops = [
    findOpenWater(animal, world, wholeTank(2.7, 4.2), new Vector3()),
    findOpenWater(animal, world, wholeTank(2.4, 4.4), new Vector3()),
  ];
  let stop = 0;

  return createGoal(
    'explore',
    18,
    () => {
      const { intent } = animal;
      intent.aim.copy(stops[stop]);
      intent.pace = 0.75;
      if (isNear(animal, 0.22)) stop++;
      return stop === stops.length;
    },
    () => growConfidence(animal, 0.003),
  );
}

function favouriteCave(animal) {
  let favourite = 'arch';
  let most = 0;
  for (const id in CAVES) {
    const fondness = fondnessOf(animal, id);
    if (fondness > most) {
      most = fondness;
      favourite = id;
    }
  }
  return CAVES[favourite];
}

function napInCave(animal, world) {
  const cave = favouriteCave(animal);
  const settle = (intent) => {
    intent.aim.copy(cave.position);
    intent.pace = 0.3;
    intent.hovering = true;
  };
  return nap(animal, world, settle, 0.25);
}

const visitFirefish = (animal, world) => visitNeighbour(animal, world, world.cast.firefish);

function plan(animal, world) {
  const { traits, needs, memory, confidence } = animal.mind;
  if (mayNap(animal, world)) return napInCave(animal, world);

  // A rattled fish keeps to its caves.
  const ease = smoothstep(50, 85, needs.calm);
  const options = [
    [lurk, 3.4 - traits.active],
    [tourCaves, 1 + traits.curious * 1.8],
    [huntPlankton, (0.5 + confidence * 1.8) * ease],
    [visitFirefish, 0.3 + bondBetween(world.state, animal, world.cast.firefish)],
  ];
  if (stationIsOpen(world)) options.push([visitCleaner, 0.9]);
  if (memory.trust > 0.45) options.push([visitKeeper, memory.trust * 0.8 * ease]);
  if (expectedMealSpot(animal, world)) options.push([waitForMeal, 8]);
  return choose(animal, world, options);
}

/** After a fright: the nearest cave, with a pull toward the ones it knows best. */
function refuge(animal, world, out) {
  let nearest = CAVES.arch;
  let least = Infinity;
  for (const id in CAVES) {
    const cave = CAVES[id];
    const felt = cave.position.distanceTo(animal.position) - fondnessOf(animal, id) * FAMILIAR_PULL;
    if (felt < least) {
      least = felt;
      nearest = cave;
    }
  }
  return out.copy(nearest.position);
}

function wantsFlake(animal, flake) {
  const sight = FOOD_SIGHT.fixed + animal.mind.confidence * FOOD_SIGHT.withConfidence;
  return flake.spot.distanceTo(animal.position) < sight;
}

/** How a royal gramma behaves: see `life.js` for how these are used. */
export const grammaHabits = Object.freeze({ plan, refuge, wantsFlake });
