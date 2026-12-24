/**
 * What experience does to an animal: its needs through the day, how its
 * personality drifts, which places it grows fond of, where it was frightened
 * and how it feels about its neighbours.
 *
 * Everything here changes the saved mind, slowly and within gentle limits:
 * nobody in this tank ever starves, wears out or lives in fear.
 */

import { clamp } from '../util/math.js';

/** The needs run from these floors up to `NEED_FULL`. */
export const NEED_FLOORS = Object.freeze({ fullness: 38, rest: 20, calm: 45 });
export const NEED_FULL = 100;

/** A personality may drift this far below and above what the animal was born with. */
const TRAIT_DRIFT = Object.freeze({ down: 0.15, up: 0.25 });
const TRAIT_RANGE = Object.freeze({ min: 0.05, max: 0.98 });

/** Fondness for a place grows from 0 to this. */
export const FONDNESS_MAX = 40;

/** How many frights an animal remembers, how far one reaches and how long it lasts. */
export const SCARES_REMEMBERED = 5;
const SCARE_REACH = 0.9;
const SCARE_FADES_IN = 900;

/** How warm two animals start out, and how cold they can ever get. */
const BOND_START = Object.freeze({ pair: 0.92, neighbours: 0.35 });
const BOND_FLOOR = Object.freeze({ pair: 0.8, neighbours: 0.12 });

/** Per second: appetite returns, energy runs down, nerves settle. */
const HUNGER_RATE = 0.05;
const TIRING_RATE = 0.13;
const CALMING_RATE = 0.35;
const CALMING_RATE_AT_HOME = 0.9;

const isPair = (a, b) => a.species === 'clown' && b.species === 'clown';

/** The lowest and highest value a trait of this animal may reach. */
export function traitLimits(role, trait) {
  const born = role.traits[trait];
  return {
    min: Math.max(TRAIT_RANGE.min, born - TRAIT_DRIFT.down),
    max: Math.min(TRAIT_RANGE.max, born + TRAIT_DRIFT.up),
  };
}

/** Nudges one side of the personality, never far from what the animal was born with. */
export function growTrait(animal, trait, amount) {
  const { traits } = animal.mind;
  const { min, max } = traitLimits(animal.role, trait);
  traits[trait] = clamp(traits[trait] + amount, min, max);
}

/** Moves the confidence of a shy animal up or down, between `min` and `max`. */
export function growConfidence(animal, amount, min = 0, max = 1) {
  const { mind } = animal;
  mind.confidence = clamp(mind.confidence + amount, min, max);
}

/** Makes a place a little more of a favourite. */
export function growFond(animal, placeId, amount) {
  const { places } = animal.mind.memory;
  places[placeId] = clamp((places[placeId] ?? 0) + amount, 0, FONDNESS_MAX);
}

/** How fond the animal is of a place, 0 if it has never cared for it. */
export function fondnessOf(animal, placeId) {
  return animal.mind.memory.places[placeId] ?? 0;
}

/** Remembers a fright at a spot on the floor plan; old ones drop off the end. */
export function rememberScare(animal, x, z, weight) {
  const { scares } = animal.mind.memory;
  scares.unshift({ x, z, weight });
  scares.length = Math.min(scares.length, SCARES_REMEMBERED);
}

/** How uneasy the animal feels about a spot, from the frights it remembers nearby. */
export function scareAt(animal, x, z) {
  let unease = 0;
  for (const scare of animal.mind.memory.scares) {
    const distance = Math.hypot(scare.x - x, scare.z - z);
    unease += scare.weight * clamp(1 - distance / SCARE_REACH, 0, 1);
  }
  return unease;
}

/** Lets the remembered frights fade as `seconds` go by. */
export function fadeScares(animal, seconds) {
  const { scares } = animal.mind.memory;
  for (let i = scares.length - 1; i >= 0; i--) {
    scares[i].weight -= seconds / SCARE_FADES_IN;
    if (scares[i].weight <= 0) scares.splice(i, 1);
  }
}

/** The name under which the bond of two animals is saved: their ids, in cast order. */
export function pairKey(firstId, secondId) {
  return `${firstId}+${secondId}`;
}

function bondKey(a, b) {
  return a.index < b.index ? pairKey(a.id, b.id) : pairKey(b.id, a.id);
}

/** How warm the bond of two animals is when they first meet. */
export function bondAtFirst(a, b) {
  return isPair(a, b) ? BOND_START.pair : BOND_START.neighbours;
}

/** The limits a bond between these two can move between. */
export function bondLimits(a, b) {
  return { min: isPair(a, b) ? BOND_FLOOR.pair : BOND_FLOOR.neighbours, max: 1 };
}

/** How much two animals like each other, 0..1. */
export function bondBetween(state, a, b) {
  return state.bonds[bondKey(a, b)];
}

/**
 * Warms (or, with a negative amount, cools) the bond of two animals. The
 * closer they already are, the less a kindness adds.
 */
export function warm(state, a, b, amount) {
  const key = bondKey(a, b);
  const bond = state.bonds[key];
  const change = amount > 0 ? amount * (1.05 - bond) * 0.8 : amount;
  const { min, max } = bondLimits(a, b);
  state.bonds[key] = clamp(bond + change, min, max);
}

/** Feeds the animal by `amount` points of fullness. */
export function nourish(animal, amount) {
  const { needs } = animal.mind;
  needs.fullness = Math.min(NEED_FULL, needs.fullness + amount);
}

/** Settles the animal's nerves by `amount` points, or rattles them if negative. */
export function soothe(animal, amount) {
  const { needs } = animal.mind;
  needs.calm = clamp(needs.calm + amount, NEED_FLOORS.calm, NEED_FULL);
}

/** How restless the animal is: lively ones stay up longer between naps. */
function tiringRate(animal) {
  return TIRING_RATE * (1.3 - 0.6 * animal.mind.traits.active);
}

/** One step of ordinary life: a little hungrier, a little more tired, a little calmer. */
export function feelNeeds(animal, dt) {
  const { needs } = animal.mind;
  const atHome = animal.activity === 'home' || animal.activity === 'nap';

  needs.fullness = Math.max(NEED_FLOORS.fullness, needs.fullness - HUNGER_RATE * dt);
  if (!animal.intent.resting) {
    needs.rest = Math.max(NEED_FLOORS.rest, needs.rest - tiringRate(animal) * dt);
  }
  needs.calm = Math.min(
    NEED_FULL,
    needs.calm + (atHome ? CALMING_RATE_AT_HOME : CALMING_RATE) * dt,
  );
  fadeScares(animal, dt);
}
