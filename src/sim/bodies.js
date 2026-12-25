/**
 * The room a fish takes up in the water, and keeping that room its own.
 *
 * To its mind a fish is a point with a heading. Its body is not: turn a point
 * round beside a stone and the tail sweeps through the stone. So every fish
 * has a hull here, a row of oval sections from nose to tail, and after each
 * step `keepClear` slides and turns it until no section overlaps rock, sand,
 * coral or glass.
 */

import { Vector3 } from 'three';
import { TANK } from '../config.js';
import { anemoneDistance, coralDistance, pumpDistance } from './places.js';
import { rockDistance, sandHeight } from './terrain.js';

/** One section: how far ahead of the middle it lies, and its reach above, below and to each side. */
export const section = (at, above, below, aside) => Object.freeze({ at, above, below, aside });

/**
 * The hulls, from the tip of the nose to the end of the tail fin, in body
 * lengths. They cover the body and the stiff part of the fins; `aside` leaves
 * the tail some room to beat.
 */
const HULLS = Object.freeze({
  clown: Object.freeze([
    section(0.4, 0.03, 0.03, 0.03),
    section(0.35, 0.15, 0.14, 0.08),
    section(0.2, 0.22, 0.2, 0.09),
    section(0, 0.23, 0.2, 0.09),
    section(-0.2, 0.2, 0.19, 0.075),
    section(-0.36, 0.15, 0.15, 0.06),
    section(-0.47, 0.12, 0.12, 0.05),
    section(-0.56, 0.11, 0.11, 0.04),
  ]),
  gramma: Object.freeze([
    section(0.4, 0.03, 0.03, 0.03),
    section(0.35, 0.09, 0.09, 0.055),
    section(0.2, 0.13, 0.14, 0.065),
    section(0, 0.145, 0.145, 0.065),
    section(-0.2, 0.135, 0.135, 0.055),
    section(-0.36, 0.11, 0.11, 0.045),
    section(-0.47, 0.12, 0.12, 0.04),
    section(-0.57, 0.15, 0.15, 0.03),
  ]),
  firefish: Object.freeze([
    section(0.4, 0.03, 0.03, 0.03),
    section(0.35, 0.08, 0.08, 0.052),
    section(0.2, 0.09, 0.1, 0.052),
    section(0, 0.11, 0.11, 0.05),
    section(-0.2, 0.105, 0.105, 0.045),
    section(-0.36, 0.09, 0.09, 0.045),
    section(-0.47, 0.09, 0.09, 0.04),
    section(-0.57, 0.09, 0.09, 0.03),
  ]),
});

/** Half the width of the broadest hull, in body lengths. */
const HALF_WIDTH = 0.09;
/** Where on a section's rim to feel for contact: how far aside, and how far up. */
const RIM = Object.freeze([
  Object.freeze([0, 1]),
  Object.freeze([0, -1]),
  Object.freeze([1, 0]),
  Object.freeze([-1, 0]),
]);
/** Water that always stays between a hull and anything solid, in tank units. */
const SKIN = 0.02;
/** A body resists turning like an even rod: its length squared over this. */
const ROD = 12;
/** Rounds of pushing apart in one step. The last ones only slide the fish, which always helps. */
const ROUNDS = Object.freeze({ turning: 5, sliding: 3 });
/** What is left of a turn when something solid stops it. */
const STOPPED = 0.4;
/** The sand is only looked up for points lower than this. */
const SAND_BELOW = 0.8;
/** On rough rock the distance field climbs up to this many times faster than the real distance. */
const STEEPEST = 2.2;
/** Step for feeling which way a surface faces, in tank units. */
const FEEL = 0.04;

const nose = new Vector3();
const above = new Vector3();
const left = new Vector3();
const axes = Object.freeze({ nose, above, left });
const middle = new Vector3();
const point = new Vector3();
const away = new Vector3();

/** Distance from a point to the nearest thing a fish cannot swim through; negative inside it. */
function solidDistance(x, y, z, hosted) {
  let distance = Math.min(
    rockDistance(x, y, z),
    TANK.halfWidth - Math.abs(x),
    TANK.halfDepth - Math.abs(z),
    TANK.waterLevel - y,
  );
  if (y < SAND_BELOW) distance = Math.min(distance, y - sandHeight(x, z));
  distance = Math.min(distance, coralDistance(x, y, z), pumpDistance(x, y, z));
  // Only the clownfish may touch the anemone.
  return hosted ? distance : Math.min(distance, anemoneDistance(x, y, z));
}

/**
 * The direction that leads away from the nearest solid thing, into `out`.
 * Returns how fast the distance grows that way: 1, or more over rough rock.
 */
function awayFromSolid({ x, y, z }, hosted, out) {
  out
    .set(
      solidDistance(x + FEEL, y, z, hosted) - solidDistance(x - FEEL, y, z, hosted),
      solidDistance(x, y + FEEL, z, hosted) - solidDistance(x, y - FEEL, z, hosted),
      solidDistance(x, y, z + FEEL, hosted) - solidDistance(x, y, z - FEEL, hosted),
    )
    .divideScalar(2 * FEEL);
  const slope = out.length();
  out.normalize();
  return Math.max(slope, 1);
}

/** Works out which way nose, back and left flank point for a heading, into `axes`. */
export function setAxes({ nose, above, left }, yaw, pitch) {
  const level = Math.cos(pitch);
  nose.set(Math.sin(yaw) * level, Math.sin(pitch), Math.cos(yaw) * level);
  above.set(-Math.sin(yaw) * Math.sin(pitch), level, -Math.cos(yaw) * Math.sin(pitch));
  left.set(Math.cos(yaw), 0, -Math.sin(yaw));
}

/**
 * Pushes a fish by `amount` in a direction, at the point `at` along its body
 * (0 is the middle). Near the nose or the tail a rod turns more and slides less.
 */
export function nudge(animal, { left, above }, direction, amount, at, mayTurn) {
  const { position, length, motion } = animal;
  const leverage = mayTurn ? at * ROD : 0;
  const push = amount / (1 + leverage * at);
  position.addScaledVector(direction, push);
  motion.yaw += (direction.dot(left) * leverage * push) / length;
  motion.pitch += (direction.dot(above) * leverage * push) / length;
}

/** Pushes the fish off whatever one point of its rim is touching. Returns false if it is free. */
function pushOff(animal, part, mayTurn) {
  const { hosted } = animal.kind;
  const overlap = SKIN - solidDistance(point.x, point.y, point.z, hosted);
  if (overlap <= 0) return false;

  const slope = awayFromSolid(point, hosted, away);
  nudge(animal, axes, away, overlap / slope, part.at, mayTurn);
  return true;
}

/**
 * Slides and turns a fish until its whole body is clear. Nudges `position`
 * and the `yaw` and `pitch` of its motion; between two steps they are tiny.
 */
export function keepClear(animal) {
  const { position, length, motion } = animal;
  const { hosted } = animal.kind;
  const yawBefore = motion.yaw;

  for (let round = 0; round < ROUNDS.turning + ROUNDS.sliding; round++) {
    let touching = false;
    setAxes(axes, motion.yaw, motion.pitch);

    for (const part of HULLS[animal.species]) {
      middle.copy(position).addScaledVector(nose, part.at * length);
      const widest = Math.max(part.above, part.below, part.aside) * length + SKIN;
      if (solidDistance(middle.x, middle.y, middle.z, hosted) > widest * STEEPEST) continue;

      for (const [aside, up] of RIM) {
        point
          .copy(position)
          .addScaledVector(nose, part.at * length)
          .addScaledVector(left, aside * part.aside * length)
          .addScaledVector(above, up * (up > 0 ? part.above : part.below) * length);
        if (pushOff(animal, part, round < ROUNDS.turning)) touching = true;
      }
    }
    if (!touching) break;
  }

  // A turn that runs into rock ends there, instead of trying again at every step.
  if ((motion.yaw - yawBefore) * motion.yawRate < 0) motion.yawRate *= STOPPED;
}

/**
 * How much water there is between the rock and the flank of the fish where it
 * comes closest, looking also a little way ahead. `out` receives the point.
 */
export function roomToRock(animal, lookAhead, out) {
  const { position, length, motion } = animal;
  let least = Infinity;
  setAxes(axes, motion.yaw, motion.pitch);

  for (const part of HULLS[animal.species]) {
    point.copy(position).addScaledVector(nose, part.at * length);
    const room = rockDistance(point.x, point.y, point.z) - part.aside * length;
    if (room >= least) continue;
    least = room;
    out.copy(point);
  }

  point.copy(animal.velocity).setLength(length * lookAhead);
  point.add(position);
  const roomAhead = rockDistance(point.x, point.y, point.z) - HALF_WIDTH * length;
  return Math.min(least, roomAhead);
}
