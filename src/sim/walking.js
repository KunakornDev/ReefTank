/**
 * How a walker moves.
 *
 * The shrimp and the hermit crab keep their feet on rock and sand. They know
 * their ways over it (`walkways.js`) and go from point to point. A step that
 * the ground does not allow (too steep, off an edge, into a coral or the
 * glass) is tried again a little to one side. If they get nowhere for a few
 * seconds they back out to the nearest level spot and start again from there.
 */

import { Vector3 } from 'three';
import { clamp, damp, lerp, TAU } from '../util/math.js';
import { isKeptOut, WALK_LIMIT } from './places.js';
import { groundHeight, rockDistance } from './terrain.js';
import { createWalkways } from './walkways.js';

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
/** On its way over rough rock the body may be this much short of room: the map only samples the ground. */
const BRUSH = 0.012;
/** Directions to try when the straight step fails, in radians off the line to the aim. */
const DETOURS = Object.freeze([0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9]);
/** Chance per second to forget which side a detour went, and try straight on again. */
const DETOUR_FORGET = 0.5;
/** The hermit crab heaves its shell along: the gait swings between these shares of full speed. */
const LURCH = Object.freeze({ slowest: 0.55, swing: 0.45, rate: 1.3 });
/** With more than this much of it in the shell, a crab cannot walk. */
const TUCKED_IN = 0.15;

/**
 * A walker that wants to move and has not got `headway` farther for the first
 * of these many seconds finds its way barred (it will soon try something
 * else); after the second it is stuck, and backs out.
 */
const HEADWAY = 0.04;
const BARRED_AFTER = 1;
const STUCK_AFTER = 4;
/**
 * Finding the way: it looks again every `checkEvery` seconds, at once when its
 * aim has moved by `aimShift`, and when it comes within `reached` of the point
 * it was heading for.
 */
const WAY = Object.freeze({ checkEvery: 0.5, aimShift: 0.1, reached: 0.04 });
/** An aim that moves this far at once is a new one, with a new chance to get there. */
const NEW_AIM = 0.3;
/**
 * How quickly the body follows its feet over small bumps, per second; it is
 * never farther above or below them than `slack`.
 */
const RIDE = Object.freeze({ rate: 12, slack: 0.045 });
/**
 * Where the ground rises between its feet it stands taller, so that head and
 * tail clear the stone: the water that every point of its `spine` needs, the
 * most it can rise, and how quickly.
 */
const STAND_TALL = Object.freeze({ room: 0.03, most: 0.1, rate: 7 });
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
export function createWalker(animal) {
  if (!maps.has(animal.species)) learnTheGround(animal);
  return {
    yaw: animal.role.heading,
    yawRate: 0,
    ground: animal.position.y, // the height of its feet
    height: animal.position.y, // the body follows more smoothly
    lift: 0, // how much taller it stands over a bump
    detour: 0, // the side step that worked last, in radians
    way: {
      isOpen: true, // there is a way to the aim
      point: new Vector3(), // the next point on it
      aim: new Vector3(), // the aim this was worked out for
      checkIn: 0, // seconds until the next look
    },
    stuckFor: 0, // seconds of wanting to move and getting nowhere
    passed: new Vector3(Infinity, 0, 0), // where it last got ahead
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

  const distance = Math.hypot(intent.aim.x - position.x, intent.aim.z - position.z);
  const walking = distance > ARRIVED && intent.pace > 0 && !tucked && !legs.backingOut;
  let moved = false;
  if (walking) {
    findWay(animal, dt);
    course.set(legs.way.point.x - position.x, 0, legs.way.point.z - position.z);
    const toPoint = course.length();
    if (legs.way.isOpen && toPoint > 1e-4) {
      course.divideScalar(toPoint);
      const speed = animal.kind.stride * intent.pace * gait(animal, world.time);
      moved = stepAlong(animal, world.random, Math.min(toPoint, speed * dt), dt);
    }
  }

  const striving =
    distance > STRIVING.distance && intent.pace > STRIVING.pace && !tucked && !legs.backingOut;
  const gotAhead = position.distanceTo(legs.passed) > HEADWAY;
  if (gotAhead) legs.passed.copy(position);
  legs.stuckFor = striving && !gotAhead ? legs.stuckFor + dt : 0;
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

/** The maps of the ground, one for each species, drawn when its first walker is born. */
const maps = new Map();

/** Draws the map for a walker that stands at home now. */
function learnTheGround(animal) {
  const tread = (x, from, z, aheadX, aheadZ) => {
    if (Math.abs(x) > WALK_LIMIT.x || Math.abs(z) > WALK_LIMIT.z || isKeptOut(x, z)) return null;
    const y = footing(x, z, from);
    if (y === null || Math.abs(y - from) > animal.kind.stepUp) return null;
    return bodyRoom(animal, x, y, z, aheadX, aheadZ) < 0 ? null : y;
  };
  maps.set(animal.species, createWalkways(animal.position, tread));
}

/** True if a walker can get to a point, or near enough to reach it. */
export function canWalkNear({ species }, point) {
  return maps.get(species).serves(point);
}

/** Works out the next point to head for, now and then. */
function findWay(animal, dt) {
  const { intent, position, species } = animal;
  const { way } = animal.motion;

  way.checkIn -= dt;
  const shift = way.aim.distanceTo(intent.aim);
  if (shift > NEW_AIM) animal.motion.stuckFor = 0;
  const atPoint = Math.hypot(way.point.x - position.x, way.point.z - position.z) < WAY.reached;
  if (way.checkIn > 0 && shift < WAY.aimShift && !atPoint) return;

  way.checkIn = WAY.checkEvery;
  way.aim.copy(intent.aim);
  const map = maps.get(species);
  way.isOpen = true;
  if (map.isWalkClear(position, intent.aim)) way.point.copy(intent.aim);
  else way.isOpen = map.findWay(position, intent.aim, way.point);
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
  const { motion: legs, position, velocity, up } = animal;
  const { ground } = legs;
  const reach = animal.kind.stepUp + stride * STEEPNESS;
  const startsKeptOut = isKeptOut(position.x, position.z);
  const roomNow = bodyRoom(animal, position.x, ground, position.z, course.x, course.z);

  // First the side that worked last time, then straight on, then wider and wider.
  for (let attempt = -1; attempt < DETOURS.length; attempt++) {
    const angle = attempt < 0 ? legs.detour : DETOURS[attempt];
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const aheadX = course.x * cos - course.z * sin;
    const aheadZ = course.x * sin + course.z * cos;
    const x = clamp(position.x + aheadX * stride, -WALK_LIMIT.x, WALK_LIMIT.x);
    const z = clamp(position.z + aheadZ * stride, -WALK_LIMIT.z, WALK_LIMIT.z);
    const y = footing(x, z, ground);
    if (y === null || Math.abs(y - ground) > reach) continue;
    if (isKeptOut(x, z) && !startsKeptOut) continue;
    // The body needs room as well as the feet; out of a squeeze any gain will do.
    const room = bodyRoom(animal, x, y, z, aheadX, aheadZ);
    if (room < -BRUSH && room <= roomNow) continue;

    // The feet cover the same ground on a slope as on the flat: a climb is slower across.
    velocity.set(x - position.x, 0, z - position.z).divideScalar(dt);
    velocity.y = -(velocity.x * up.x + velocity.z * up.z) / up.y;
    const across = Math.hypot(velocity.x, velocity.z);
    velocity.multiplyScalar(across / Math.max(velocity.length(), 1e-9));
    position.x += velocity.x * dt;
    position.z += velocity.z * dt;
    legs.detour = random.chance(DETOUR_FORGET * dt) ? 0 : angle;
    return true;
  }
  return false;
}

/**
 * How much room a walker's body would have at a point if it faced a way,
 * beyond what it needs: open water round its middle, and none of its head in
 * a wall. The head rises and falls with the ground ahead.
 */
function bodyRoom({ kind, length }, x, y, z, aheadX, aheadZ) {
  const room = rockDistance(x, y + kind.carriage, z) - kind.girth;
  const ahead = length * HEAD.reach;
  const headX = x + aheadX * ahead;
  const headZ = z + aheadZ * ahead;
  const ground = footing(headX, headZ, y);
  if (ground === null) return -Infinity;
  const most = LEAN.steepest * ahead;
  const headY = y + clamp(ground - y, -most, most) + kind.carriage;
  return Math.min(room, rockDistance(headX, headY, headZ) - HEAD.room);
}

/**
 * Looks for the nearest spot with level ground around it, preferring one on
 * the way to the aim. Writes it into `out`; returns false if there is none.
 */
function findLevelSpot(animal, out) {
  const { intent, position, forward } = animal;

  for (let radius = SEARCH.ringStep; radius < SEARCH.radius; radius += SEARCH.ringStep) {
    let best = Infinity;
    for (let k = 0; k < SEARCH.points; k++) {
      const angle = (k / SEARCH.points) * TAU;
      const x = clamp(position.x + Math.cos(angle) * radius, -WALK_LIMIT.x, WALK_LIMIT.x);
      const z = clamp(position.z + Math.sin(angle) * radius, -WALK_LIMIT.z, WALK_LIMIT.z);
      const y = footing(x, z, position.y + 0.1);
      if (y === null || Math.abs(y - position.y) > SEARCH.maxClimb) continue;
      if (isKeptOut(x, z) || !isLevel(x, y, z)) continue;
      if (bodyRoom(animal, x, y, z, forward.x, forward.z) < 0) continue;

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

/** Puts the feet on the ground, and lets the body ride over its bumps gently. */
function settle(animal, dt) {
  const { motion: legs, position } = animal;
  if (legs.backingOut) {
    legs.ground = position.y;
    legs.height = position.y;
    legs.lift = 0;
    return;
  }
  const found = footing(position.x, position.z, legs.ground);
  if (found !== null) legs.ground = found;
  const ridden = lerp(legs.height, legs.ground, damp(RIDE.rate, dt));
  legs.height = clamp(ridden, legs.ground - RIDE.slack, legs.ground + RIDE.slack);
  legs.lift = lerp(legs.lift, bumpUnder(animal), damp(STAND_TALL.rate, dt));
  position.y = legs.height + legs.lift;
}

/** How much taller a walker has to stand to keep head and tail out of the stone under them. */
function bumpUnder({ motion: legs, position, forward, up, length, kind }) {
  let most = 0;
  for (const [at, tall] of kind.spine) {
    const x = position.x + forward.x * at * length + up.x * tall;
    const y = legs.height + forward.y * at * length + up.y * tall;
    const z = position.z + forward.z * at * length + up.z * tall;
    const short = STAND_TALL.room - rockDistance(x, y, z);
    // Under a ledge to stand taller would only make it worse.
    if (short > most && rockDistance(x, y + STAND_TALL.most, z) > STAND_TALL.room) most = short;
  }
  return Math.min(most, STAND_TALL.most);
}

/** How far the ground rises from the walker to a point `reach` away in a direction. */
function riseToward({ motion: { ground }, position }, x, z, reach) {
  const height = footing(position.x + x * reach, position.z + z * reach, ground);
  const most = LEAN.steepest * reach;
  return height === null ? 0 : clamp(height - ground, -most, most);
}

/** Leans the body to the ground it stands on, from head to tail and from side to side. */
function lean(animal, dt) {
  const { motion: legs, up, length } = animal;
  const reach = length * LEAN.reach;
  const x = Math.sin(legs.yaw);
  const z = Math.cos(legs.yaw);

  const climb = riseToward(animal, x, z, reach) - riseToward(animal, -x, -z, reach);
  const tilt = riseToward(animal, z, -x, reach) - riseToward(animal, -z, x, reach);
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
