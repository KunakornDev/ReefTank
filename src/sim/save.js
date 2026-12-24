/**
 * The saved state: what a new tank starts with, and the careful reading and
 * compact writing of saves.
 *
 * A save holds the minds of the animals and the state of the tank, not where
 * anybody is: on loading, everyone simply starts from home. Reading trusts
 * nothing. A save with a missing part, a wrong type or a number that is not
 * finite is thrown away whole, and the tank starts fresh; a number that is
 * merely out of range is brought back into it.
 */

import { TANK } from '../config.js';
import { clamp } from '../util/math.js';
import { CAST, TRAITS } from './animals.js';
import { HUNGRY_AGAIN_AFTER } from './anemone.js';
import { ageInDays, HOURS_PER_DAY, mealsDueBy } from './clock.js';
import {
  bondAtFirst,
  bondLimits,
  FONDNESS_MAX,
  NEED_FLOORS,
  NEED_FULL,
  pairKey,
  SCARES_REMEMBERED,
  traitLimits,
} from './memory.js';
import { FAVOURITE_PLACES } from './places.js';

export const SAVE_VERSION = 1;

/** The tank opens on its first morning, half an hour before the feeder turns. */
const FIRST_HOUR = 8;
const FIRST_SEED = 20261224;

/** The shells in the tank: the hermit crab wears one, three lie on the sand. */
const SHELL_COUNT = 4;
/** The hermit crab moved into its first shell this many days before the tank is opened. */
const FIRST_SHELL_AGE = 1.5;

/** The keeper's feeding hours an animal can keep in mind. */
export const KEEPER_HOURS_REMEMBERED = 3;

/** Generous limits for numbers that have no natural top. */
const MAX_DAY = 1e9;
const MAX_COUNT = 1e9;
const MAX_SCARE = 4;
const LAST_HOUR = HOURS_PER_DAY - 1e-4;
const INT32 = Object.freeze({ min: -(2 ** 31), max: 2 ** 31 - 1 });

/** Decimal places kept when writing: plenty for behaviour, and it keeps a save small. */
const PRECISION = 1e4;

const CLOWN_IDS = CAST.filter((role) => role.species === 'clown').map((role) => role.id);

/** Every pair of animals, in cast order. */
const PAIRS = CAST.flatMap((first, index) =>
  CAST.slice(index + 1).map((second) => ({ key: pairKey(first.id, second.id), first, second })),
);

function freshMind(role) {
  return {
    id: role.id,
    traits: { ...role.traits },
    confidence: role.traits.bold,
    needs: { fullness: 72, rest: role.rest, calm: 88 },
    memory: {
      places: {},
      scares: [],
      meals: 0,
      feederSpot: null,
      keeperSpot: null,
      keeperHours: [],
      trust: 0.25,
    },
  };
}

/** The state of a tank that is opened for the first time. */
export function createFreshState() {
  const bonds = {};
  for (const { key, first, second } of PAIRS) bonds[key] = bondAtFirst(first, second);

  return {
    version: SAVE_VERSION,
    seed: FIRST_SEED,
    day: 1,
    hour: FIRST_HOUR,
    mealsServed: 0,
    turn: CLOWN_IDS[1],
    anemone: { sinceMeal: HUNGRY_AGAIN_AFTER },
    shells: { worn: 0, spare: [1, 2, 3], wornSince: FIRST_HOUR / HOURS_PER_DAY - FIRST_SHELL_AGE },
    bonds,
    animals: CAST.map(freshMind),
  };
}

function need(isFine) {
  if (!isFine) throw new Error('damaged save');
}

const isRecord = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

/** Reading: every number must be a real one, and is brought into its range. */
const checking = Object.freeze({
  number(value, min, max) {
    need(typeof value === 'number' && Number.isFinite(value));
    return clamp(value, min, max);
  },
  whole(value, min, max) {
    need(Number.isInteger(value));
    return clamp(value, min, max);
  },
});

/** Writing: the numbers are our own, so they are only rounded to keep the save small. */
const rounding = Object.freeze({
  number: (value, min, max) => clamp(Math.round(value * PRECISION) / PRECISION, min, max),
  whole: (value, min, max) => clamp(value, min, max),
});

function copySpot(source, take) {
  if (source === null) return null;
  need(isRecord(source));
  return {
    x: take.number(source.x, -TANK.halfWidth, TANK.halfWidth),
    z: take.number(source.z, -TANK.halfDepth, TANK.halfDepth),
  };
}

function copyScare(source, take) {
  need(isRecord(source));
  return {
    x: take.number(source.x, -TANK.halfWidth, TANK.halfWidth),
    z: take.number(source.z, -TANK.halfDepth, TANK.halfDepth),
    weight: take.number(source.weight, 0, MAX_SCARE),
  };
}

function copyList(source, longest, copyItem, take) {
  need(Array.isArray(source) && source.length <= longest);
  const list = [];
  for (let i = 0; i < source.length; i++) list.push(copyItem(source[i], take));
  return list;
}

function copyPlaces(source, role, take) {
  need(isRecord(source));
  const places = {};
  for (const id of FAVOURITE_PLACES[role.species]) {
    if (Object.hasOwn(source, id)) places[id] = take.number(source[id], 0, FONDNESS_MAX);
  }
  return places;
}

function copyMemory(source, role, take) {
  need(isRecord(source));
  return {
    places: copyPlaces(source.places, role, take),
    scares: copyList(source.scares, SCARES_REMEMBERED, copyScare, take),
    meals: take.whole(source.meals, 0, MAX_COUNT),
    feederSpot: copySpot(source.feederSpot, take),
    keeperSpot: copySpot(source.keeperSpot, take),
    keeperHours: copyList(
      source.keeperHours,
      KEEPER_HOURS_REMEMBERED,
      (hour) => take.number(hour, 0, LAST_HOUR),
      take,
    ),
    trust: take.number(source.trust, 0, 1),
  };
}

function copyTraits(source, role, take) {
  need(isRecord(source));
  const traits = {};
  for (const trait of TRAITS) {
    const { min, max } = traitLimits(role, trait);
    traits[trait] = take.number(source[trait], min, max);
  }
  return traits;
}

function copyNeeds(source, take) {
  need(isRecord(source));
  return {
    fullness: take.number(source.fullness, NEED_FLOORS.fullness, NEED_FULL),
    rest: take.number(source.rest, NEED_FLOORS.rest, NEED_FULL),
    calm: take.number(source.calm, NEED_FLOORS.calm, NEED_FULL),
  };
}

function copyMind(source, role, take) {
  need(isRecord(source) && source.id === role.id);
  return {
    id: role.id,
    traits: copyTraits(source.traits, role, take),
    confidence: take.number(source.confidence, 0, 1),
    needs: copyNeeds(source.needs, take),
    memory: copyMemory(source.memory, role, take),
  };
}

function copyBonds(source, take) {
  need(isRecord(source));
  const bonds = {};
  for (const { key, first, second } of PAIRS) {
    const { min, max } = bondLimits(first, second);
    bonds[key] = take.number(source[key], min, max);
  }
  return bonds;
}

function copyShells(source, age, take) {
  need(isRecord(source));
  need(Array.isArray(source.spare) && source.spare.length === SHELL_COUNT - 1);

  const worn = take.whole(source.worn, 0, SHELL_COUNT - 1);
  const spare = source.spare.map((shell) => take.whole(shell, 0, SHELL_COUNT - 1));
  need(new Set([worn, ...spare]).size === SHELL_COUNT);
  return { worn, spare, wornSince: take.number(source.wornSince, -MAX_DAY, age) };
}

/**
 * Copies a state part by part, so that the copy has exactly the known shape
 * and nothing else. `take` decides how each number is taken over.
 */
function copyState(source, take) {
  need(isRecord(source) && source.version === SAVE_VERSION);
  need(isRecord(source.anemone));
  need(CLOWN_IDS.includes(source.turn));
  need(Array.isArray(source.animals) && source.animals.length === CAST.length);

  const day = take.whole(source.day, 1, MAX_DAY);
  const hour = take.number(source.hour, 0, LAST_HOUR);
  return {
    version: SAVE_VERSION,
    seed: take.whole(source.seed, INT32.min, INT32.max),
    day,
    hour,
    mealsServed: take.whole(source.mealsServed, 0, mealsDueBy(day, hour)),
    turn: source.turn,
    anemone: { sinceMeal: take.number(source.anemone.sinceMeal, 0, HUNGRY_AGAIN_AFTER) },
    shells: copyShells(source.shells, ageInDays({ day, hour }), take),
    bonds: copyBonds(source.bonds, take),
    animals: CAST.map((role, index) => copyMind(source.animals[index], role, take)),
  };
}

/**
 * Reads a save.
 *
 * @param {*} saved whatever came back from storage
 * @returns {object | null} a state that is safe to run, or null if `saved` is not a sound save
 */
export function readSave(saved) {
  try {
    return copyState(saved, checking);
  } catch {
    return null;
  }
}

/**
 * Writes the state as plain JSON data, a few kilobytes at most.
 *
 * @param {object} state the live state of `createLife`
 */
export function writeSave(state) {
  return copyState(state, rounding);
}
