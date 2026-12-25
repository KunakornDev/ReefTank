/**
 * The blue-legged hermit crab (Clibanarius tricolor).
 *
 * The slow one that gets everywhere. It sifts the sand at the front for
 * food, climbs the low rocks for a look round, plods past the anemone's rock
 * and along the left pane, and every couple of days moves into another of the
 * shells that lie on the sand.
 */

import { Vector3 } from 'three';
import { ageInDays } from '../clock.js';
import { choose, chooseFavourite, createGoal, isNearOnGround, lookAt } from '../goals.js';
import { growFond, nourish } from '../memory.js';
import {
  HERMIT_LOOKOUTS,
  HERMIT_START,
  isKeptOut,
  ROUTE_ALONG_PANE,
  ROUTE_PAST_ANEMONE,
  SAND_STRIP,
  SHELL_SPOTS,
} from '../places.js';
import { canWalkNear } from '../walking.js';
import { canWalkTo, mayNap, nap } from './shared.js';

/** A waypoint counts as reached this close; at the end of a walk it lingers a few seconds. */
const WAYPOINT = Object.freeze({ reached: 0.12, minLinger: 1, maxLinger: 4 });
const WALKING_PACE = 0.85;
/** Spots it sifts on one round of the sand, and tries at finding a clear one. */
const SIFTING = Object.freeze({ spots: 3, tries: 12 });
/** Lookouts it climbs on one outing. */
const CLIMB = 2;

/** A shell fits for this many days; then the crab wants another. */
const SHELL_FITS_FOR = 1.8;
/**
 * Moving house: it stops beside the spare shell, feels it over, then pulls
 * in and changes shells out of sight.
 */
const MOVING = Object.freeze({
  beside: Object.freeze({ x: 0.22, z: 0.14 }),
  arrived: 0.05,
  inspectTime: 5,
  swapAfter: 0.6,
  outAfter: 1.2,
});
/** How far it will walk for a flake that has settled on the bottom. */
const FOOD_RANGE = 3;

/**
 * Walks a route point by point and lingers at the end.
 *
 * @param {string} kind the kind of goal
 * @param {number} seconds the longest it may take
 * @param {Array<Vector3>} route the waypoints, in order
 * @param {boolean} picking whether it works the ground as it goes
 * @param {(stop: number) => void} [reach] called as each waypoint is reached
 * @param {() => void} [finish] called when the walk has run its course
 */
function followRoute(animal, world, kind, seconds, route, picking, reach = null, finish = null) {
  const { random } = world;
  let stop = 0;
  let lingerFor = -1;

  return createGoal(
    kind,
    seconds,
    (dt) => {
      const { intent } = animal;
      intent.picking = picking;
      if (stop === route.length) {
        intent.pace = 0;
        lingerFor -= dt;
        return lingerFor < 0;
      }

      intent.aim.copy(route[stop]);
      intent.pace = WALKING_PACE;
      if (!isNearOnGround(animal, WAYPOINT.reached)) return false;
      if (reach) reach(stop);
      stop++;
      if (stop === route.length) lingerFor = random.range(WAYPOINT.minLinger, WAYPOINT.maxLinger);
      return false;
    },
    finish,
  );
}

/** A route walked from whichever end is nearer. */
function fromNearerEnd(animal, route) {
  const first = route[0];
  const last = route[route.length - 1];
  const { position } = animal;
  const startsAtFirst = position.distanceTo(first) <= position.distanceTo(last);
  return startsAtFirst ? route : [...route].reverse();
}

function pickSandSpot(animal, random) {
  const spot = new Vector3();
  for (let attempt = 0; attempt < SIFTING.tries; attempt++) {
    const x = random.range(SAND_STRIP.minX, SAND_STRIP.maxX);
    const z = random.range(SAND_STRIP.minZ, SAND_STRIP.maxZ);
    spot.set(x, HERMIT_START.y, z);
    if (!isKeptOut(x, z) && canWalkNear(animal, spot)) return spot;
  }
  return HERMIT_START;
}

/** Sifts the sand at the front for food, from one spot to the next. */
function siftSand(animal, world) {
  const route = [];
  for (let i = 0; i < SIFTING.spots; i++) route.push(pickSandSpot(animal, world.random));
  return followRoute(animal, world, 'food', 40, route, true, null, () => nourish(animal, 5));
}

/** Climbs two of its lookouts, one after the other. */
function climb(animal, world) {
  const ids = [];
  for (let i = 0; i < CLIMB; i++) ids.push(chooseFavourite(animal, world, HERMIT_LOOKOUTS));
  const route = ids.map((id) => HERMIT_LOOKOUTS[id].position);
  const reach = (stop) => growFond(animal, ids[stop], 0.5);
  return followRoute(animal, world, 'explore', 40, route, false, reach);
}

function walkPastAnemone(animal, world) {
  const route = fromNearerEnd(animal, ROUTE_PAST_ANEMONE);
  return followRoute(animal, world, 'explore', 60, route, false);
}

function walkAlongPane(animal, world) {
  const route = fromNearerEnd(animal, ROUTE_ALONG_PANE);
  return followRoute(animal, world, 'explore', 70, route, false);
}

/** The spare shells that the crab can walk up to. */
function reachableShells() {
  const reachable = [];
  for (let i = 0; i < SHELL_SPOTS.length; i++) {
    const spot = SHELL_SPOTS[i];
    if (!isKeptOut(spot.x + MOVING.beside.x, spot.z + MOVING.beside.z)) reachable.push(i);
  }
  return reachable;
}

function wantsNewShell(state) {
  return ageInDays(state) - state.shells.wornSince > SHELL_FITS_FOR;
}

/** Walks to one of the spare shells, feels it over and moves in, leaving the old one there. */
function changeShell(animal, world) {
  const { shells } = world.state;
  const index = world.random.pick(reachableShells());
  const spot = SHELL_SPOTS[index];
  let inspected = 0;
  let tucked = 0;
  let swapped = false;

  return createGoal('home', 70, (dt) => {
    const { intent } = animal;
    intent.aim.set(spot.x + MOVING.beside.x, spot.y, spot.z + MOVING.beside.z);
    intent.pace = 0.95;
    if (!isNearOnGround(animal, MOVING.arrived)) return false;

    intent.pace = 0;
    lookAt(animal, spot);
    if (inspected < MOVING.inspectTime) {
      inspected += dt;
      intent.picking = true;
      return false;
    }

    intent.withdrawn = true;
    tucked += dt;
    if (!swapped && tucked > MOVING.swapAfter) {
      swapped = true;
      const old = shells.worn;
      shells.worn = shells.spare[index];
      shells.spare[index] = old;
      shells.wornSince = ageInDays(world.state);
    }
    return tucked > MOVING.outAfter;
  });
}

/** A nap wherever it happens to be: it only has to pull in. */
function dozeInShell(animal, world) {
  const settle = (intent) => {
    intent.pace = 0;
    intent.withdrawn = true;
  };
  return nap(animal, world, settle, 0.1);
}

function plan(animal, world) {
  const { traits, needs } = animal.mind;
  if (mayNap(animal, world)) return dozeInShell(animal, world);

  const hunger = (70 - needs.fullness) * 0.03;
  const options = [
    [siftSand, 3 + hunger],
    [walkPastAnemone, 0.9],
    [walkAlongPane, 0.7],
  ];
  if (Object.keys(HERMIT_LOOKOUTS).length >= CLIMB) options.push([climb, 1 + traits.curious * 1.4]);
  if (wantsNewShell(world.state) && reachableShells().length > 0) options.push([changeShell, 14]);
  return choose(animal, world, options);
}

function wantsFlake(animal, flake) {
  return canWalkTo(animal, flake, FOOD_RANGE);
}

/** How a hermit crab behaves: see `life.js` for how these are used. */
export const hermitCrabHabits = Object.freeze({ plan, wantsFlake });
