/**
 * The cleaner shrimp (Lysmata amboinensis).
 *
 * It keeps a cleaning station on top of the shelf: it stands there waving
 * its white antennae until a fish comes and poses, then goes over and picks
 * it clean. Between clients it works the rock for scraps, and it sleeps
 * under the ledge of the upper pillar.
 */

import {
  choose,
  chooseFavourite,
  createGoal,
  isNearOnGround,
  lookAlong,
  lookAt,
} from '../goals.js';
import { growFond, nourish } from '../memory.js';
import { isKeptOut, SHRIMP_PATCHES, SHRIMP_REST, STATION_PERCHES } from '../places.js';
import { canWalkTo, findClient, mayNap, nap } from './shared.js';

/** At its perch the shrimp stops walking this close, and waves from a little farther. */
const PERCH = Object.freeze({ arrived: 0.05, inPlace: 0.12 });
/** From the station it looks out over the front of the shelf, toward the viewer. */
const OUTLOOK = Object.freeze({ x: 0.25, z: 1 });
/** Working a patch: how far it shuffles from the middle and how long it picks at one spot. */
const PATCH = Object.freeze({ radius: 0.14, arrived: 0.05, minPick: 1.5, maxPick: 3.5 });
/** A session with a client: how long before it looks up, and how it closes in. */
const CLEANING = Object.freeze({ seconds: 11, near: 0.5, creep: 0.15 });
/** How far it will walk for a flake that has settled on its shelf. */
const FOOD_RANGE = 1.7;
/** Under the ledge, this close to its resting place is in bed. */
const BED_REACH = 0.2;

/** Stands at one of its perches and waves for clients. */
function tendStation(animal, world) {
  const { random, station } = world;
  // Not the perch it has just left: a shrimp at its station keeps shifting about.
  station.perch =
    (station.perch + 1 + Math.floor(random.next() * (STATION_PERCHES.length - 1))) %
    STATION_PERCHES.length;
  const perch = STATION_PERCHES[station.perch];

  return createGoal('work', random.range(14, 24), () => {
    const { intent } = animal;
    intent.aim.copy(perch);
    intent.pace = isNearOnGround(animal, PERCH.arrived) ? 0 : 0.9;
    if (!isNearOnGround(animal, PERCH.inPlace)) return false;

    intent.display = true;
    lookAlong(animal, OUTLOOK.x, 0, OUTLOOK.z);
    const client = findClient(world);
    return client !== null && client.intent.posing;
  });
}

/** Goes over to the posing fish and picks it clean. */
function clean(animal, world, client) {
  const goal = createGoal('work', CLEANING.seconds, () => {
    const { intent } = animal;
    intent.aim.copy(client.position);
    intent.pace = isNearOnGround(animal, CLEANING.near) ? CLEANING.creep : 1;
    intent.display = true;
    intent.client = client;
    lookAt(animal, client.position);
    // The client has had enough, or was frightened off.
    return client.goal === null || client.goal.kind !== 'cleaning';
  });
  goal.client = client;
  return goal;
}

function pickSpotIn(patch, random, out) {
  out.set(
    patch.x + random.range(-PATCH.radius, PATCH.radius),
    patch.y,
    patch.z + random.range(-PATCH.radius, PATCH.radius),
  );
  if (isKeptOut(out.x, out.z)) out.copy(patch);
}

/** Works one of its patches of rock for scraps: a few picks here, a shuffle, a few there. */
function forage(animal, world) {
  const { random } = world;
  const id = chooseFavourite(animal, world, SHRIMP_PATCHES);
  const patch = SHRIMP_PATCHES[id].position;
  const spot = patch.clone();
  let pickFor = random.range(PATCH.minPick, PATCH.maxPick);
  let picked = 0;

  return createGoal(
    'food',
    random.range(14, 22),
    (dt) => {
      const { intent } = animal;
      intent.aim.copy(spot);
      intent.pace = 0.8;
      intent.picking = true;
      if (!isNearOnGround(animal, PATCH.arrived)) return;

      picked += dt;
      if (picked < pickFor) return;
      picked = 0;
      pickFor = random.range(PATCH.minPick, PATCH.maxPick);
      pickSpotIn(patch, random, spot);
    },
    () => {
      nourish(animal, 4);
      growFond(animal, id, 0.5);
    },
  );
}

function napUnderLedge(animal, world) {
  const settle = (intent) => {
    intent.aim.copy(SHRIMP_REST);
    intent.pace = isNearOnGround(animal, PERCH.arrived) ? 0 : 0.6;
  };
  return nap(animal, world, settle, BED_REACH);
}

function plan(animal, world) {
  const { traits, needs } = animal.mind;
  // A client comes first: stay at the station while one is on its way.
  const client = findClient(world);
  if (client !== null) {
    return client.intent.posing ? clean(animal, world, client) : tendStation(animal, world);
  }
  if (mayNap(animal, world)) return napUnderLedge(animal, world);

  const hunger = (70 - needs.fullness) * 0.03;
  return choose(animal, world, [
    [tendStation, 3 + traits.social],
    [forage, 1.4 + traits.active + hunger],
  ]);
}

function wantsFlake(animal, flake) {
  return canWalkTo(animal, flake, FOOD_RANGE);
}

/** How a cleaner shrimp behaves: see `life.js` for how these are used. */
export const shrimpHabits = Object.freeze({ plan, wantsFlake });
