/**
 * Seats: where a coral stands on the rock or the sand and which way it leans,
 * and how far anything may reach before it comes too near the glass.
 */

import * as THREE from 'three';
import { TANK } from '../../config.js';
import { groundHeight, rockDistance, rockNormal, sandHeight } from '../../sim/terrain.js';
import { UP } from './shapes.js';

/** Nothing in the garden rests closer to a pane than this (1.2 cm). */
const GLASS_CLEARANCE = 0.12;

/** Rock this close under a point counts as standing on the rock, not on the sand. */
const ROCK_CONTACT = 0.08;

/** A point this close to the rock's surface is taken to be on it. */
const ROCK_SKIN = 0.004;

/** The panes stand at plus and minus these distances along x and z. */
const PANES = [
  ['x', TANK.halfWidth],
  ['z', TANK.halfDepth],
];

const tankOrigin = new THREE.Vector3();
const tankDirection = new THREE.Vector3();

/**
 * Finds the ground under (x, z) and the frame a coral grows in there. Its up
 * axis is the rock's normal pulled part of the way back to vertical, since a
 * real colony leans out of the rock and up toward the light.
 *
 * @param {{ x: number, z: number, fromY?: number, scale?: number }} site
 *   A place from the layout; `fromY` is the height to search down from.
 * @param {object} [seating]
 * @param {number} [seating.sink]     how deep the foot is buried, in tank units
 * @param {number} [seating.upright]  0 follows the rock, 1 stands straight up
 * @returns {object} `position` and `quaternion` of the seat, the `scale` of what
 *   stands on it, its `up` axis, and the `matrix` (with its `inverse`) that
 *   takes the coral's own space to tank space.
 */
export function findSeat({ x, z, fromY = 4, scale = 1 }, { sink = 0.04, upright = 0.5 } = {}) {
  const y = groundHeight(x, z, fromY);
  const up = rockNormal(x, y, z, new THREE.Vector3());
  if (rockDistance(x, y, z) > ROCK_CONTACT) up.copy(UP);
  up.lerp(UP, upright).normalize();

  const position = new THREE.Vector3(x, y - sink, z);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(UP, up);
  const matrix = new THREE.Matrix4().compose(
    position,
    quaternion,
    new THREE.Vector3(scale, scale, scale),
  );

  return { position, quaternion, scale, up, matrix, inverse: matrix.clone().invert() };
}

/** Puts an object, built around its own origin, on a seat. */
export function settle(object, seat) {
  object.position.copy(seat.position);
  object.quaternion.copy(seat.quaternion);
  object.scale.setScalar(seat.scale);
  return object;
}

/**
 * Moves `point` onto the nearest ground: the rock, or the sand straight below
 * if that is closer. The ground's normal there is written into `normal`.
 * Returns true if the point ended up on rock.
 */
export function settleOnGround(point, normal) {
  const heightOverSand = point.y - sandHeight(point.x, point.z);
  if (rockDistance(point.x, point.y, point.z) < heightOverSand) {
    // The field is only roughly a true distance, so close in over a few steps.
    for (let step = 0; step < 8; step++) {
      rockNormal(point.x, point.y, point.z, normal);
      point.addScaledVector(normal, -0.9 * rockDistance(point.x, point.y, point.z));
    }
    rockNormal(point.x, point.y, point.z, normal);
    if (point.y >= sandHeight(point.x, point.z)) return true;
  }

  point.y = sandHeight(point.x, point.z);
  normal.copy(UP);
  return false;
}

/**
 * Slides `point` along the unit vector `direction` until it meets the rock,
 * and writes the rock's normal there into `normal`. Returns false, leaving
 * the point somewhere on the way, if it finds no rock within `reach` or
 * comes out below the sand.
 */
export function castOntoRock(point, direction, reach, normal) {
  let travelled = 0;
  let distance = rockDistance(point.x, point.y, point.z);
  while (distance > ROCK_SKIN && travelled < reach) {
    // The field is only roughly a true distance: step short of it.
    const step = Math.max(distance * 0.7, ROCK_SKIN);
    point.addScaledVector(direction, step);
    travelled += step;
    distance = rockDistance(point.x, point.y, point.z);
  }
  rockNormal(point.x, point.y, point.z, normal);
  return distance <= ROCK_SKIN && point.y >= sandHeight(point.x, point.z);
}

/**
 * How far a point can travel from `origin` along the unit vector `direction`
 * (both in tank space) before it comes closer to a pane than the clearance.
 * `margin` widens the clearance, for things that sway.
 */
export function reachBeforeGlass(origin, direction, margin = 0) {
  let reach = Infinity;
  for (const [axis, half] of PANES) {
    const limit = half - GLASS_CLEARANCE - margin;
    const pace = direction[axis];
    if (pace > 1e-6) reach = Math.min(reach, (limit - origin[axis]) / pace);
    if (pace < -1e-6) reach = Math.min(reach, (-limit - origin[axis]) / pace);
  }
  return Math.max(reach, 0);
}

/**
 * The same limit for something that grows from a seat: `origin` and
 * `direction` are in the seat's own frame, and so is the length returned.
 */
export function reachFromSeat(seat, origin, direction, margin = 0) {
  tankOrigin.copy(origin).applyMatrix4(seat.matrix);
  tankDirection.copy(direction).transformDirection(seat.matrix);
  return reachBeforeGlass(tankOrigin, tankDirection, margin) / seat.scale;
}

/** True if (x, z) keeps the clearance, plus `margin`, from every pane. */
export function isClearOfGlass(x, z, margin = 0) {
  const room = GLASS_CLEARANCE + margin;
  return Math.abs(x) <= TANK.halfWidth - room && Math.abs(z) <= TANK.halfDepth - room;
}
