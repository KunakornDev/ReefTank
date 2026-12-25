/**
 * How a swimmer moves.
 *
 * A fish heads for its aim in pushes and glides: a short stroke of the tail,
 * then a coast while the speed bleeds away. It turns with an eased sweep
 * instead of a flip, sculls gently when it holds a spot, and keeps clear of
 * rock, coral, glass and its neighbours on the way.
 */

import { Vector3 } from 'three';
import { TANK, WATER } from '../config.js';
import { clamp, damp, lerp, smoothstep, TAU } from '../util/math.js';
import { noise } from '../util/noise.js';
import { keepClear, roomToRock } from './bodies.js';
import { bendInto } from './crowding.js';
import { ANEMONE_CROWN, anemoneDistance, CORAL_HEADS, ovalDistance } from './places.js';
import { rockNormal, sandHeight } from './terrain.js';
import { findWayRound, isWayClear } from './waterways.js';

/** Cruising speed: the species' pace in body lengths per second, times this. */
const CRUISE_SCALE = 1.15;
/** A fish always creeps at least this fast toward its aim, in tank units per second. */
const CREEP = 0.02;
/** Close to its aim a fish slows down: its speed is at most the distance times this. */
const ARRIVAL = 1.6;
/** The first rush of an escape, in body lengths per second for a species that cruises at 1. */
const DASH = 5;
/** How quickly the fins follow a change of mind, per second: at ease and in a hurry. */
const STEER_RATE = Object.freeze({ relaxed: 2.4, hurried: 6 });
/** A pace this far above cruising counts as a full hurry. */
const HURRY_SPAN = 1.2;

/** Below the first speed (in body lengths per second) a fish only sculls; above the second it swims. */
const SCULLING = Object.freeze({ below: 0.3, above: 0.8 });
/** An aim farther than this (in body lengths) is a journey, not a correction: nose first. */
const JOURNEY = Object.freeze({ from: 0.6, fully: 1.6 });
/**
 * Finding the way: a fish looks again every `checkEvery` seconds, at once
 * when its aim has moved by `aimShift`, and when it comes within `reached`
 * of the point it was heading for.
 */
const WAY = Object.freeze({ checkEvery: 0.25, aimShift: 0.3, reached: 0.2 });
/** Sculling sideways or backwards, a fish manages no more than this many body lengths per second. */
const SCULL_SPEED = 0.35;
/** How firmly a swimming fish goes where it points instead of sliding sideways. */
const HEADING_GRIP = 0.85;
/** While it turns round, a fish keeps at least this share of its speed. */
const MIN_HEADWAY = 0.25;

/** The stroke: seconds of push and of glide, and the glide of a fish in a hurry. */
const PUSH_TIME = Object.freeze({ min: 0.25, max: 0.4 });
const GLIDE_TIME = Object.freeze({ min: 0.5, max: 1.5 });
const HURRIED_GLIDE = 0.15;
/** The speed a stroke works toward, as a share of the wanted speed: at ease and in a hurry. */
const SURGE = Object.freeze({
  relaxed: Object.freeze({ push: 1.6, glide: 0.5 }),
  hurried: Object.freeze({ push: 1.15, glide: 0.95 }),
});
/** How quickly the speed builds in a push and bleeds away in a glide, per second. */
const SURGE_RATE = Object.freeze({ push: 7, glide: 1.6 });
/** How quickly the effort shows at the start of a push and fades in the glide, per second. */
const EFFORT_RATE = Object.freeze({ push: 18, glide: 2.5 });
/** The share of the stroke that still shows on a fish holding its place. */
const IDLE_EFFORT = 0.2;

/** Turning: how eagerly the heading closes on the course, and how the turn eases in. */
const TURN_GAIN = Object.freeze({ relaxed: 4, hurried: 7, startled: 12 });
const TURN_EASE = 16;
/** The fastest turn in radians per second. Only a fright makes a fish whip round. */
const TURN_LIMIT = Object.freeze({ relaxed: 2.8, hurried: 5, startled: 14 });
/** Below the first speed (in body lengths per second) a fish keeps its heading; above the second it faces its course. */
const FACING = Object.freeze({ below: 0.15, above: 0.6 });
/** A fish holding still may look where it likes; faster than this it faces its course. */
const GAZE_BELOW = 0.55;
/** The nose tips at most this far up or down (radians), and follows a climb only partly. */
const PITCH_LIMIT = 0.58;
const PITCH_FOLLOW = 0.6;
const PITCH_GAIN = 3;
const PITCH_RATE = 2;
/** Looking at something above or below, a fish tips toward it only this much. */
const GAZE_PITCH = Object.freeze({ follow: 0.4, limit: 0.3 });
/** Posing for the cleaner shrimp, it hangs nose up at this angle. */
const POSE_PITCH = 0.3;

/** Holding a spot: how far the water carries a fish off it (body lengths) and how often. */
const DRIFT = Object.freeze({ reach: 0.12, rate: 0.45 });
/** The sideways push of the current on every fish at full flow, in tank units per second. */
const CURRENT_SWAY = 0.05;

/** A fish pulls away from things at least this hard, in tank units per second. */
const MIN_SHOVE = 0.3;
/** Water kept between flank and rock, in body lengths: in the open, and tucked in at home. */
const ROCK_CLEARANCE = Object.freeze({ open: 0.2, snug: 0.05, extra: 0.03 });
/** How far ahead a fish looks for rock, in body lengths. */
const LOOK_AHEAD = 0.5;
/** Clearance kept from the coral heads: body lengths plus a fixed part. */
const CORAL_CLEARANCE = Object.freeze({ lengths: 0.25, extra: 0.05 });
/** Fish that do not live in the anemone stay this far from its tentacles. */
const ANEMONE_BERTH = 0.25;
/**
 * The water a fish likes to have between itself and another animal, in tank
 * units; a pair in its anemone sits closer. `push` is how hard it moves away
 * and `pass` how readily it goes over or under whoever is in its way.
 */
const PERSONAL_SPACE = Object.freeze({ neighbours: 0.32, pair: 0.17, push: 1.1, pass: 0.7 });

/** Margins at which a fish turns back from the glass, the surface and the sand. */
const GLASS_MARGIN = Object.freeze({ fixed: 0.16, lengths: 0.35 });
const SURFACE_MARGIN = 0.3;
const SAND_MARGIN = Object.freeze({ fixed: 0.1, lengths: 0.2, snug: 0.05 });
const WALL_PUSH = 4;

const want = new Vector3();
const offset = new Vector3();
const closest = new Vector3();
const normal = new Vector3();

const wrapAngle = (angle) => angle - TAU * Math.round(angle / TAU);

/** The moving parts of a swimmer, on top of the body every animal has. */
export function createSwimmer(heading, index) {
  return {
    drive: new Vector3(), // where the fins are taking it: the wanted velocity, smoothed
    travelling: 0, // 0 holding a spot .. 1 on its way somewhere
    way: {
      direct: true, // the straight line to the aim is clear
      point: new Vector3(), // otherwise: the next point on the way round
      aim: new Vector3(), // the aim this was worked out for
      checkIn: 0, // seconds until the next look
    },
    yaw: heading,
    pitch: 0,
    yawRate: 0,
    turning: 0, // how fast the heading really swings round, smoothed
    bend: 0, // how far the body bends into the turn, -1 .. 1, left positive
    pushing: false,
    strokeTime: 0, // seconds left of the push or glide in progress
    surge: 1, // the stroke's effect on the speed
    power: 0, // how hard the tail is working
    driftPhase: index * 17.3, // so that no two fish drift alike
  };
}

/** Sets a swimmer's fins and heading to match the way its body is moving already. */
export function steady({ motion, forward, velocity }) {
  motion.drive.copy(velocity);
  motion.yaw = Math.atan2(forward.x, forward.z);
  motion.pitch = 0;
  motion.yawRate = 0;
  motion.turning = 0;
  motion.bend = 0;
}

/**
 * Moves a swimmer by one step toward `animal.intent.aim`.
 *
 * @param {object} animal a swimmer from `createAnimal`
 * @param {object} world the shared world of `createLife`
 * @param {number} dt seconds
 */
export function swim(animal, world, dt) {
  const { motion: body, intent, position, velocity, length } = animal;
  const hurry = clamp((intent.pace - 1) / HURRY_SPAN, 0, 1);
  const snug = intent.hovering || animal.startled > 0;

  steer(animal, world, snug, dt);
  body.drive.lerp(want, damp(lerp(STEER_RATE.relaxed, STEER_RATE.hurried, hurry), dt));
  animal.dash = Math.max(0, animal.dash - dt);

  const { drive } = body;
  const flatSpeed = Math.hypot(drive.x, drive.z);
  const gazing = intent.gazing && drive.length() < GAZE_BELOW * length;
  const underWay = smoothstep(SCULLING.below * length, SCULLING.above * length, flatSpeed);
  const swimming = gazing ? 0 : Math.max(underWay, body.travelling);

  beat(body, world.random, hurry, dt);
  turn(animal, gazing, hurry, dt);

  // A swimming fish goes where it points; a sculling one may slip any way, slowly.
  const headingX = Math.sin(body.yaw);
  const headingZ = Math.cos(body.yaw);
  const headway = Math.max(drive.x * headingX + drive.z * headingZ, flatSpeed * MIN_HEADWAY);
  const scull = Math.min(1, (SCULL_SPEED * length) / Math.max(flatSpeed, 1e-9));
  const grip = swimming * HEADING_GRIP;
  const surge = lerp(1, body.surge, swimming);
  velocity.set(
    lerp(drive.x * scull, headingX * headway, grip) * surge,
    drive.y,
    lerp(drive.z * scull, headingZ * headway, grip) * surge,
  );
  position.addScaledVector(velocity, dt);
  keepClear(animal);
  animal.effort = body.power * lerp(IDLE_EFFORT, 1, Math.max(swimming, hurry));
}

/**
 * Ends the step of a swimmer, after others may have pushed it aside: the body
 * points along its heading and bends as far as that has swung round.
 */
export function straighten({ motion: body, forward, before }, dt) {
  const { x, z } = before.forward;
  bendInto(body, wrapAngle(body.yaw - Math.atan2(x, z)), dt);
  body.yaw = wrapAngle(body.yaw);

  const level = Math.cos(body.pitch);
  forward.set(Math.sin(body.yaw) * level, Math.sin(body.pitch), Math.cos(body.yaw) * level);
}

/**
 * Decides whether the fish can head straight for its aim and, if rock is in
 * the way, finds the next point on the way round. A fish with no way at all
 * is `blocked`.
 */
function findWay(animal, dt) {
  const { intent, position } = animal;
  const { way } = animal.motion;

  way.checkIn -= dt;
  const aimMoved = way.aim.distanceTo(intent.aim) > WAY.aimShift;
  const atPoint = !way.direct && position.distanceTo(way.point) < WAY.reached;
  if (way.checkIn > 0 && !aimMoved && !atPoint) return;

  way.checkIn = WAY.checkEvery;
  way.aim.copy(intent.aim);
  const { hosted } = animal.kind;
  if (isWayClear(position, intent.aim, hosted)) {
    way.direct = true;
    animal.blocked = false;
    return;
  }
  const found = findWayRound(position, intent.aim, way.point, hosted);
  way.direct = !found;
  animal.blocked = !found;
}

/** Works out the velocity the fish would like, into `want`. */
function steer(animal, world, snug, dt) {
  const { motion: body, intent, position, length } = animal;
  const cruise = animal.kind.cruise * length;
  const speed = cruise * CRUISE_SCALE * intent.pace + CREEP;
  const shove = Math.max(speed, MIN_SHOVE);

  findWay(animal, dt);
  if (body.way.direct) {
    want.copy(intent.aim);
    if (intent.hovering) addDrift(want, animal, world.time);
  } else {
    want.copy(body.way.point);
  }
  want.sub(position);
  const distance = body.way.direct ? want.length() : position.distanceTo(intent.aim);
  body.travelling = smoothstep(JOURNEY.from * length, JOURNEY.fully * length, distance);
  want.setLength(Math.min(speed, distance * ARRIVAL));
  if (animal.dash > 0) want.setLength(cruise * DASH);

  want.x += Math.sin(world.time * 0.37 + position.z) * CURRENT_SWAY * WATER.flow;
  avoidNeighbours(animal, world.crowd.near(animal), shove);
  avoidRock(animal, shove, snug);
  avoidCorals(animal, shove);
  if (!animal.kind.hosted) avoidAnemone(position);
  stayOffGlass(animal, snug);
}

/** The water never lets a fish hang perfectly still: its aim wanders a little. */
function addDrift(target, animal, time) {
  const reach = animal.length * DRIFT.reach;
  const t = time * DRIFT.rate;
  const phase = animal.motion.driftPhase;

  target.x += (noise(t, phase, 0.5) - 0.5) * 2 * reach;
  target.y += (noise(t, phase, 7.5) - 0.5) * reach;
  target.z += (noise(t, phase, 13.5) - 0.5) * 2 * reach;
}

/** Turns the wish away from animals that are close by, and round those that are in the way. */
function avoidNeighbours(animal, company, shove) {
  for (const { other, pair, side } of company) {
    // Whoever sees off an intruder goes for it.
    if (other === animal.chase.target) continue;
    const isMate = animal.kind.hosted && other.kind.hosted;
    const room = isMate ? PERSONAL_SPACE.pair : PERSONAL_SPACE.neighbours;
    if (pair.gap >= room) continue;

    const closeness = clamp(1 - pair.gap / room, 0, 1);
    normal.copy(pair.normal).multiplyScalar(side); // away from the other
    const approach = -want.dot(normal);
    want.addScaledVector(normal, closeness * closeness * shove * PERSONAL_SPACE.push);
    if (approach <= 0) continue;
    want.addScaledVector(normal, approach * closeness);
    const isAbove = animal.position.y - other.position.y || animal.index - other.index;
    want.y += Math.sign(isAbove) * approach * closeness * PERSONAL_SPACE.pass;
  }
}

/** Turns the wish away from rock that is close by or just ahead. */
function avoidRock(animal, shove, snug) {
  const { intent, position, length } = animal;
  const clearance =
    length * (snug ? ROCK_CLEARANCE.snug : ROCK_CLEARANCE.open) + ROCK_CLEARANCE.extra;
  const gap = Math.max(0, roomToRock(animal, LOOK_AHEAD, closest));
  if (gap >= clearance) return;

  rockNormal(closest.x, closest.y, closest.z, normal);
  want.addScaledVector(normal, ((clearance - gap) / clearance) * shove * 2.2);
  const intoRock = want.dot(normal);
  if (intoRock < 0) want.addScaledVector(normal, -intoRock * 0.8);
  // Slide over or under the obstacle, whichever way the aim lies.
  want.y += 0.05 * Math.sign(intent.aim.y - position.y || 1);
}

function avoidCorals(animal, shove) {
  const { position, length } = animal;
  const clearance = length * CORAL_CLEARANCE.lengths + CORAL_CLEARANCE.extra;

  for (const head of CORAL_HEADS) {
    const room = ovalDistance(head, position.x, position.y, position.z, clearance);
    if (room >= clearance) continue;
    offset.copy(position).sub(head.center).normalize();
    want.addScaledVector(offset, (1 - room / clearance) * shove * 1.5);
  }
}

function avoidAnemone(position) {
  const room = anemoneDistance(position.x, position.y, position.z);
  if (room >= ANEMONE_BERTH) return;
  offset.copy(position).sub(ANEMONE_CROWN).normalize();
  want.addScaledVector(offset, (ANEMONE_BERTH - room) * 0.9);
}

/** Turns the wish back from the glass, the surface and the sand. */
function stayOffGlass(animal, snug) {
  const { position, length } = animal;
  const sideways = GLASS_MARGIN.fixed + length * GLASS_MARGIN.lengths;
  const maxX = TANK.halfWidth - sideways;
  const maxZ = TANK.halfDepth - sideways;
  const ceiling = TANK.waterLevel - SURFACE_MARGIN;
  const lift = snug ? SAND_MARGIN.snug : SAND_MARGIN.fixed + length * SAND_MARGIN.lengths;
  const floor = sandHeight(position.x, position.z) + lift;

  if (Math.abs(position.x) > maxX) {
    want.x -= Math.sign(position.x) * (Math.abs(position.x) - maxX) * WALL_PUSH;
  }
  if (Math.abs(position.z) > maxZ) {
    want.z -= Math.sign(position.z) * (Math.abs(position.z) - maxZ) * WALL_PUSH;
  }
  if (position.y > ceiling) want.y -= (position.y - ceiling) * WALL_PUSH;
  if (position.y < floor) want.y += (floor - position.y) * WALL_PUSH;
}

/** One step of the push-and-glide rhythm. */
function beat(body, random, hurry, dt) {
  body.strokeTime -= dt;
  if (body.strokeTime <= 0) {
    body.pushing = !body.pushing;
    body.strokeTime = body.pushing
      ? random.range(PUSH_TIME.min, PUSH_TIME.max)
      : lerp(random.range(GLIDE_TIME.min, GLIDE_TIME.max), HURRIED_GLIDE, hurry);
  }

  const phase = body.pushing ? 'push' : 'glide';
  const target = lerp(SURGE.relaxed[phase], SURGE.hurried[phase], hurry);
  body.surge = lerp(body.surge, target, damp(SURGE_RATE[phase], dt));
  body.power = lerp(body.power, body.pushing ? 1 : hurry, damp(EFFORT_RATE[phase], dt));
}

/** How far a fish tips its nose up or down to look along a direction. */
export function gazePitch({ x, y, z }) {
  const rise = Math.atan2(y, Math.hypot(x, z)) * GAZE_PITCH.follow;
  return clamp(rise, -GAZE_PITCH.limit, GAZE_PITCH.limit);
}

/** Swings the heading toward the course (or the gaze) with an eased, limited turn. */
function turn(animal, gazing, hurry, dt) {
  const { motion: body, intent, length } = animal;
  const { drive } = body;
  const flatSpeed = Math.hypot(drive.x, drive.z);
  const poise = (intent.resting ? 0 : animal.kind.tilt) + (intent.posing ? POSE_PITCH : 0);

  let wishYaw = body.yaw;
  let wishPitch = 0;
  let keenness = 1;
  if (gazing) {
    const { gaze } = intent;
    wishYaw = Math.atan2(gaze.x, gaze.z);
    wishPitch = poise + gazePitch(gaze);
  } else {
    // A fish that barely moves keeps its heading instead of chasing every little drift,
    // but one with somewhere to go turns to face the way before it sets off.
    const moving = smoothstep(FACING.below * length, FACING.above * length, flatSpeed);
    keenness = Math.max(moving, body.travelling);
    if (flatSpeed > 1e-6) wishYaw = Math.atan2(drive.x, drive.z);
    const climbing = smoothstep(FACING.below * length, FACING.above * length, drive.length());
    wishPitch = lerp(poise, Math.atan2(drive.y * PITCH_FOLLOW, flatSpeed), climbing);
  }

  const startled = animal.dash > 0;
  const gain = startled ? TURN_GAIN.startled : lerp(TURN_GAIN.relaxed, TURN_GAIN.hurried, hurry);
  const limit = startled
    ? TURN_LIMIT.startled
    : lerp(TURN_LIMIT.relaxed, TURN_LIMIT.hurried, hurry);
  const wanted = clamp(wrapAngle(wishYaw - body.yaw) * gain * keenness, -limit, limit);
  body.yawRate = startled ? wanted : lerp(body.yawRate, wanted, damp(TURN_EASE, dt));
  body.yaw = wrapAngle(body.yaw + body.yawRate * dt);

  const pitchError = clamp(wishPitch, -PITCH_LIMIT, PITCH_LIMIT) - body.pitch;
  body.pitch += clamp(pitchError * PITCH_GAIN, -PITCH_RATE, PITCH_RATE) * dt;
}
