/**
 * How a walker moves.
 *
 * The shrimp and the hermit crab keep their feet on rock and sand. A step
 * that the ground does not allow (too steep, off an edge, into a coral or
 * the glass) is tried again a little to one side, so they find their own way
 * round. If nothing works for a few seconds they back out to the nearest
 * level spot and start again from there.
 */

import { Vector3 } from 'three';
import { clamp, damp, lerp, TAU } from '../util/math.js';
import { isKeptOut, WALK_LIMIT } from './places.js';
import { groundHeight, rockDistance } from './terrain.js';

/** Closer to its aim than this, a walker stands still. */
const ARRIVED = 0.03;
/** How high a foot can reach for the next hold, tried in turn. */
const FOOT_LIFTS = Object.freeze([0.06, 0.14, 0.24]);
/** Closer to the rock than this counts as inside it. */
const SOLID = 0.014;
/** A step may rise or fall by the species' `stepUp` plus this many times its length. */
const STEEPNESS = 3;
/** How far ahead of the middle the head is, in body lengths, and the open water it needs. */
const HEAD = Object.freeze({ reach: 0.38, room: 0.02 });
/** Directions to try when the straight step fails, in radians off the line to the aim. */
const DETOURS = Object.freeze([0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9]);
/** Chance per second to forget which side a detour went, and try straight on again. */
const DETOUR_FORGET = 0.5;
/** The hermit crab heaves its shell along: the gait swings between these shares of full speed. */
const LURCH = Object.freeze({ slowest: 0.55, swing: 0.45, rate: 1.3 });
/** With more than this much of it in the shell, a crab cannot walk. */
const TUCKED_IN = 0.15;

/**
 * A walker that wants to move and has not for the first of these many
 * seconds finds its way barred (it will soon try something else); after the
 * second it is stuck, and backs out.
 */
const BARRED_AFTER = 0.5;
const STUCK_AFTER = 4;
/** It only counts as wanting to move this far from its aim and at this pace. */
const STRIVING = Object.freeze({ distance: 0.15, pace: 0.2 });
/** The search for a level spot: rings of points out to this radius. */
const SEARCH = Object.freeze({ ringStep: 0.06, radius: 0.6, points: 12, maxClimb: 0.4 });
/** A spot is level when most of the ground around it is about as high. */
const LEVEL = Object.freeze({ probes: 8, radius: 0.05, tolerance: 0.06, enough: 6 });
/** Backing out of a tight corner, in tank units per second. */
const BACK_OUT_SPEED = 0.2;
const BACK_OUT_ARRIVED = 0.015;

/**
 * Turning to face the way it walks or what it looks at: how eagerly the
 * heading closes in, and how the turn eases in. The species sets the top speed.
 */
const TURN = Object.freeze({ gain: 3, ease: 10 });
/**
 * How quickly the body leans to the ground under it, per second. The ground is
 * felt this many body lengths ahead, behind and to each side; it counts as
 * rising or falling at most `steepest` over that distance.
 */
const LEAN = Object.freeze({ rate: 4, reach: 0.4, steepest: 1.1 });

const course = new Vector3();
const toSpot = new Vector3();
const along = new Vector3();
const sideways = new Vector3();
const normal = new Vector3();

const wrapAngle = (angle) => angle - TAU * Math.round(angle / TAU);

/** The moving parts of a walker, on top of the body every animal has. */
export function createWalker(heading) {
  return {
    yaw: heading,
    yawRate: 0,
    detour: 0, // the side step that worked last, in radians
    stuckFor: 0, // seconds of wanting to move and getting nowhere
    backingOut: false,
    wayOut: new Vector3(), // the level spot it is backing out to
  };
}

/**
 * The height of the ground that a walker standing at height `y` can reach
 * at (x, z), or null where there is only rock.
 */
function footing(x, z, y) {
  for (const lift of FOOT_LIFTS) {
    if (rockDistance(x, y + lift, z) > SOLID) return groundHeight(x, z, y + lift);
  }
  return null;
}

/**
 * Moves a walker by one step toward `animal.intent.aim` (only x and z count).
 *
 * @param {object} animal a walker from `createAnimal`
 * @param {object} world the shared world of `createLife`
 * @param {number} dt seconds
 */
export function walk(animal, world, dt) {
  const { motion: legs, intent, position, velocity } = animal;
  const tucked = animal.withdrawn > TUCKED_IN;

  course.set(intent.aim.x - position.x, 0, intent.aim.z - position.z);
  const distance = course.length();
  const walking = distance > ARRIVED && intent.pace > 0 && !tucked && !legs.backingOut;
  let moved = false;
  if (walking) {
    course.divideScalar(distance);
    const speed = animal.kind.stride * intent.pace * gait(animal, world.time);
    moved = stepAlong(animal, world.random, Math.min(distance, speed * dt), dt);
  }

  const striving =
    distance > STRIVING.distance && intent.pace > STRIVING.pace && !tucked && !legs.backingOut;
  legs.stuckFor = striving && !moved ? legs.stuckFor + dt : 0;
  animal.blocked = legs.stuckFor > BARRED_AFTER;
  if (legs.stuckFor > STUCK_AFTER) {
    legs.stuckFor = 0;
    legs.backingOut = findLevelSpot(animal, legs.wayOut);
  }
  if (legs.backingOut) moved = backOut(animal, dt);
  if (!moved) velocity.multiplyScalar(0.8);

  settle(animal, dt);
  lean(animal, dt);
  face(animal, moved, dt);
}

function gait(animal, time) {
  if (!animal.kind.lurches) return 1;
  return LURCH.slowest + LURCH.swing * Math.max(0, Math.sin(time * LURCH.rate));
}

/**
 * Takes one step of length `stride` along `course`, or as near to it as the
 * ground allows. Returns false if every direction is barred.
 */
function stepAlong(animal, random, stride, dt) {
  const { motion: legs, position, velocity } = animal;
  const reach = animal.kind.stepUp + stride * STEEPNESS;
  const startsKeptOut = isKeptOut(position.x, position.z);
  const roomNow = bodyRoom(animal, position.x, position.y, position.z);

  // First the side that worked last time, then straight on, then wider and wider.
  for (let attempt = -1; attempt < DETOURS.length; attempt++) {
    const angle = attempt < 0 ? legs.detour : DETOURS[attempt];
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const x = clamp(
      position.x + (course.x * cos - course.z * sin) * stride,
      -WALK_LIMIT.x,
      WALK_LIMIT.x,
    );
    const z = clamp(
      position.z + (course.x * sin + course.z * cos) * stride,
      -WALK_LIMIT.z,
      WALK_LIMIT.z,
    );
    const y = footing(x, z, position.y);
    if (y === null || Math.abs(y - position.y) > reach) continue;
    if (isKeptOut(x, z) && !startsKeptOut) continue;
    // The body needs room as well as the feet; out of a squeeze any gain will do.
    const room = bodyRoom(animal, x, y, z);
    if (room < 0 && room <= roomNow) continue;

    // The feet cover the same ground on a slope as on the flat: a climb is slower across.
    const across = Math.hypot(x - position.x, z - position.z);
    const share = across / Math.max(Math.hypot(across, y - position.y), 1e-9);
    velocity.set(x - position.x, y - position.y, z - position.z).multiplyScalar(share / dt);
    position.addScaledVector(velocity, dt);
    legs.detour = random.chance(DETOUR_FORGET * dt) ? 0 : angle;
    return true;
  }
  return false;
}

/**
 * How much room a walker's body would have at a point, beyond what it needs:
 * open water round its middle, and none of its head in a wall.
 */
function bodyRoom(animal, x, y, z) {
  const { kind, forward, length } = animal;
  const height = y + kind.carriage;
  const ahead = length * HEAD.reach;
  const head = rockDistance(
    x + forward.x * ahead,
    height + forward.y * ahead,
    z + forward.z * ahead,
  );
  return Math.min(rockDistance(x, height, z) - kind.girth, head - HEAD.room);
}

/**
 * Looks for the nearest spot with level ground around it, preferring one on
 * the way to the aim. Writes it into `out`; returns false if there is none.
 */
function findLevelSpot(animal, out) {
  const { intent, position } = animal;

  for (let radius = SEARCH.ringStep; radius < SEARCH.radius; radius += SEARCH.ringStep) {
    let best = Infinity;
    for (let k = 0; k < SEARCH.points; k++) {
      const angle = (k / SEARCH.points) * TAU;
      const x = clamp(position.x + Math.cos(angle) * radius, -WALK_LIMIT.x, WALK_LIMIT.x);
      const z = clamp(position.z + Math.sin(angle) * radius, -WALK_LIMIT.z, WALK_LIMIT.z);
      const y = footing(x, z, position.y + 0.1);
      if (y === null || Math.abs(y - position.y) > SEARCH.maxClimb) continue;
      if (isKeptOut(x, z) || !isLevel(x, y, z)) continue;
      if (bodyRoom(animal, x, y, z) < 0) continue;

      const detour = Math.hypot(x - intent.aim.x, z - intent.aim.z) + radius;
      if (detour < best) {
        best = detour;
        out.set(x, y, z);
      }
    }
    if (best < Infinity) return true;
  }
  return false;
}

function isLevel(x, y, z) {
  let level = 0;
  for (let k = 0; k < LEVEL.probes; k++) {
    const angle = (k / LEVEL.probes) * TAU;
    const height = footing(
      x + Math.cos(angle) * LEVEL.radius,
      z + Math.sin(angle) * LEVEL.radius,
      y,
    );
    if (height !== null && Math.abs(height - y) < LEVEL.tolerance) level++;
  }
  return level >= LEVEL.enough;
}

/** Creeps straight to the level spot found by `findLevelSpot`. Returns false once there. */
function backOut(animal, dt) {
  const { motion: legs, position, velocity } = animal;

  toSpot.copy(legs.wayOut).sub(position);
  const distance = toSpot.length();
  if (distance < BACK_OUT_ARRIVED) {
    legs.backingOut = false;
    return false;
  }
  const step = Math.min(distance, BACK_OUT_SPEED * dt);
  velocity.copy(toSpot).setLength(step / dt);
  position.addScaledVector(toSpot, step / distance);
  return true;
}

/** Lets the feet follow the ground down or up, gently. */
function settle(animal, dt) {
  const { position } = animal;
  if (animal.motion.backingOut) return;

  const height = footing(position.x, position.z, position.y);
  if (height !== null) position.y += clamp(height - position.y, -dt, dt);
}

/** How far the ground rises from the walker to a point `reach` away in a direction. */
function riseToward(position, x, z, reach) {
  const height = footing(position.x + x * reach, position.z + z * reach, position.y);
  const most = LEAN.steepest * reach;
  return height === null ? 0 : clamp(height - position.y, -most, most);
}

/** Leans the body to the ground it stands on, from head to tail and from side to side. */
function lean(animal, dt) {
  const { motion: legs, position, up, length } = animal;
  const reach = length * LEAN.reach;
  const x = Math.sin(legs.yaw);
  const z = Math.cos(legs.yaw);

  const climb = riseToward(position, x, z, reach) - riseToward(position, -x, -z, reach);
  const tilt = riseToward(position, z, -x, reach) - riseToward(position, -z, x, reach);
  along.set(x, climb / (2 * reach), z);
  sideways.set(z, tilt / (2 * reach), -x);
  normal.crossVectors(along, sideways).normalize();
  up.lerp(normal, damp(LEAN.rate, dt)).normalize();
}

/** Turns the body to the way it walks or, standing still, to what it looks at. */
function face(animal, moved, dt) {
  const { motion: legs, intent, velocity, forward, up } = animal;

  let wish = legs.yaw;
  if (moved && Math.hypot(velocity.x, velocity.z) > 1e-6) {
    wish = Math.atan2(velocity.x, velocity.z);
  } else if (intent.gazing) {
    wish = Math.atan2(intent.gaze.x, intent.gaze.z);
  }
  const limit = animal.kind.turnRate;
  const wanted = clamp(wrapAngle(wish - legs.yaw) * TURN.gain, -limit, limit);
  legs.yawRate = lerp(legs.yawRate, wanted, damp(TURN.ease, dt));
  legs.yaw = wrapAngle(legs.yaw + legs.yawRate * dt);

  // The heading lies flat on the slope, so that `forward` and `up` stay square.
  forward.set(Math.sin(legs.yaw), 0, Math.cos(legs.yaw));
  forward.addScaledVector(up, -forward.dot(up)).normalize();
}
