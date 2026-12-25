/**
 * Room between animals: no two bodies ever share the same water.
 *
 * `bodies.js` keeps a fish out of all that stands still. This does the same
 * for what moves. Every animal has an envelope here, a row of oval sections
 * that takes in its fins, the beat of its tail and the bend of its body in a
 * turn. For every two animals that are near each other it knows the plane
 * that parts them best, and how much water is left between them there.
 *
 * The fish steer by that (`swimming.js`) and mostly keep their distance by
 * themselves. If two of them touch all the same, `keepApart` slides and
 * turns them until they do not.
 */

import { Vector3 } from 'three';
import { clamp, damp, lerp, smoothstep } from '../util/math.js';
import { keepClear, nudge, section, setAxes } from './bodies.js';

/**
 * The envelopes, from nose to tail in body lengths, fins and all. Those of
 * the walkers are measured from the ground under the body. Whiskers and legs
 * do not count: they give way by themselves.
 */
const ENVELOPES = Object.freeze({
  clown: Object.freeze([
    section(0.41, 0.07, 0.08, 0.05),
    section(0.33, 0.16, 0.14, 0.09),
    section(0.2, 0.225, 0.2, 0.15),
    section(0.08, 0.26, 0.25, 0.18),
    section(-0.04, 0.26, 0.25, 0.14),
    section(-0.18, 0.24, 0.24, 0.1),
    section(-0.32, 0.2, 0.21, 0.08),
    section(-0.44, 0.15, 0.165, 0.07),
    section(-0.55, 0.13, 0.14, 0.06),
    section(-0.62, 0.08, 0.08, 0.04),
  ]),
  gramma: Object.freeze([
    section(0.41, 0.06, 0.06, 0.04),
    section(0.33, 0.1, 0.1, 0.065),
    section(0.2, 0.135, 0.14, 0.11),
    section(0.08, 0.17, 0.17, 0.13),
    section(-0.04, 0.17, 0.17, 0.12),
    section(-0.18, 0.16, 0.18, 0.09),
    section(-0.32, 0.15, 0.17, 0.065),
    section(-0.44, 0.14, 0.17, 0.06),
    section(-0.55, 0.16, 0.18, 0.06),
    section(-0.64, 0.14, 0.15, 0.04),
  ]),
  firefish: Object.freeze([
    section(0.41, 0.06, 0.06, 0.04),
    section(0.33, 0.095, 0.09, 0.055),
    section(0.2, 0.16, 0.12, 0.1),
    section(0.08, 0.3, 0.14, 0.1),
    section(-0.04, 0.25, 0.135, 0.07),
    section(-0.18, 0.14, 0.14, 0.06),
    section(-0.32, 0.12, 0.14, 0.06),
    section(-0.44, 0.1, 0.12, 0.055),
    section(-0.55, 0.09, 0.11, 0.05),
    section(-0.63, 0.07, 0.07, 0.04),
  ]),
  shrimp: Object.freeze([
    section(0.42, 0.26, 0, 0.08),
    section(0.2, 0.3, 0, 0.16),
    section(-0.1, 0.28, 0, 0.16),
    section(-0.45, 0.24, 0, 0.1),
    section(-0.75, 0.16, 0, 0.1),
  ]),
  hermit: Object.freeze([
    section(0.5, 0.2, 0, 0.2),
    section(0.2, 0.3, 0, 0.28),
    section(-0.3, 0.42, 0, 0.24),
    section(-0.75, 0.45, 0, 0.24),
    section(-0.95, 0.4, 0, 0.12),
  ]),
});

/**
 * How the drawn body leaves its axis, by the square of the distance from the
 * snout (`render/fish/`): the bend into a turn, and the beat of the tail.
 */
const SNOUT = 0.4;
const BEND = 0.25;
const BEAT = 0.16;
/** The bend follows the turn: how much for each radian per second, and how quickly. */
const BEND_PER_TURN = 0.4;
const FASTEST_BEND = 4;
const BEND_RATE = 6;

/** Water that always stays between two animals, in tank units. */
const SKIN = 0.025;
/** Beyond this gap two animals take no notice of each other, and it need not be known exactly. */
const NOTICE = 0.35;
/** Rounds of pushing apart in one step; after the first of them the fish only slide. */
const ROUNDS = Object.freeze({ turning: 5, all: 9 });
/** How readily an animal gives way: asleep or holding still for the shrimp, and with rock behind it. */
const GIVE = Object.freeze({ settled: 0.15, cornered: 0.3 });
/** The search for the best plane: how far it tilts at first, and how often that is halved. */
const TILT = Object.freeze({ first: 0.45, halvings: 4 });
/** A new plane must part the two this much better than the last one, or that one is kept. */
const LOYALTY = 0.015;

const tangent = new Vector3();
const cotangent = new Vector3();
const trial = new Vector3();
const between = new Vector3();
const before = new Vector3();

/** What this module keeps about one animal. */
function createBody(animal) {
  const sections = ENVELOPES[animal.species].map((part) => ({
    ...part,
    fromSnout: (SNOUT - part.at) ** 2,
    offset: 0, // how far the bend carries it to the left
    width: part.aside, // half its width with the beat of the tail
  }));
  return {
    animal,
    sections,
    radius: animal.length * Math.max(...ENVELOPES[animal.species].map(({ at }) => Math.abs(at))),
    nose: new Vector3(),
    above: new Vector3(),
    left: new Vector3(),
    give: 1,
    reachAt: 0, // where along the body the last `reachToward` ended
  };
}

/** Takes up the way an animal lies in the water now. */
function follow(body) {
  const { animal, nose, above, left } = body;
  if (animal.kind.swims) {
    setAxes(body, animal.motion.yaw, animal.motion.pitch);
  } else {
    nose.copy(animal.forward);
    above.copy(animal.up);
    left.crossVectors(above, nose);
  }
}

/** Takes up how it bends and beats its tail; that hardly changes within one step. */
function flex({ animal, sections }) {
  if (!animal.kind.swims) return;
  const { bend } = animal.motion;
  for (const part of sections) {
    part.offset = bend * BEND * part.fromSnout;
    part.width = part.aside + (0.1 + 0.9 * animal.effort) * BEAT * part.fromSnout;
  }
}

/** How far a body reaches from its middle in the direction (x, y, z). */
function reachToward(body, x, y, z) {
  const { nose, above, left, sections } = body;
  const ahead = nose.x * x + nose.y * y + nose.z * z;
  const up = above.x * x + above.y * y + above.z * z;
  const aside = left.x * x + left.y * y + left.z * z;

  let farthest = -Infinity;
  for (const part of sections) {
    const tall = up * (up > 0 ? part.above : part.below);
    const wide = aside * part.width;
    const reach = part.at * ahead + part.offset * aside + Math.sqrt(tall * tall + wide * wide);
    if (reach > farthest) {
      farthest = reach;
      body.reachAt = part.at;
    }
  }
  return farthest * body.animal.length;
}

/** The water left between two bodies along a plane's normal; negative if they overlap there. */
function gapAlong({ a, b }, normal) {
  const { x, y, z } = normal;
  const p = a.animal.position;
  const q = b.animal.position;
  const apart = (p.x - q.x) * x + (p.y - q.y) * y + (p.z - q.z) * z;
  return apart - reachToward(a, -x, -y, -z) - reachToward(b, x, y, z);
}

/** Tries a direction as the normal of the parting plane; keeps it if it parts the two better. */
function consider(pair, direction, advantage = 0) {
  if (direction.dot(between) < 0) direction.negate();
  const gap = gapAlong(pair, direction);
  if (gap <= pair.gap + advantage) return false;
  pair.gap = gap;
  pair.normal.copy(direction);
  return true;
}

/** Tilts the plane this way and that until no tilt parts the two better. */
function refine(pair) {
  let tilt = TILT.first;
  for (let halving = 0; halving <= TILT.halvings; halving++, tilt /= 2) {
    const { normal } = pair;
    tangent.set(Math.abs(normal.y) < 0.8 ? 0 : 1, Math.abs(normal.y) < 0.8 ? 1 : 0, 0);
    tangent.cross(normal).normalize();
    cotangent.crossVectors(normal, tangent);
    for (const direction of [tangent, cotangent]) {
      trial.copy(normal).addScaledVector(direction, tilt).normalize();
      if (consider(pair, trial)) continue;
      trial.copy(normal).addScaledVector(direction, -tilt).normalize();
      consider(pair, trial);
    }
  }
}

/** Finds the plane that parts two animals best, and the gap that is left there. */
function measure(pair) {
  const { a, b, normal } = pair;
  between.copy(a.animal.position).sub(b.animal.position);
  const distance = between.length();
  if (distance > a.radius + b.radius + NOTICE) {
    pair.gap = Infinity;
    return;
  }

  // Start from the plane of a moment ago, so that the two do not change their mind all the time.
  pair.gap = normal.lengthSq() > 0 ? gapAlong(pair, normal) : -Infinity;
  if (distance > 1e-4) consider(pair, trial.copy(between).divideScalar(distance), LOYALTY);
  if (pair.gap > NOTICE) return;
  for (const { left, above } of [a, b]) {
    consider(pair, trial.copy(left), LOYALTY);
    consider(pair, trial.copy(above), LOYALTY);
  }
  refine(pair);
}

/** Pushes two animals apart along their plane, each as far as it gives way. */
function part(pair, overlap, mayTurn) {
  const { a, b, normal } = pair;
  gapAlong(pair, normal); // tells where along each body the two touch
  const share = a.give / (a.give + b.give);
  if (a.give > 0) nudge(a.animal, a, normal, overlap * share, a.reachAt, mayTurn);
  trial.copy(normal).negate();
  if (b.give > 0) nudge(b.animal, b, trial, overlap * (1 - share), b.reachAt, mayTurn);
}

/** The heavier of two gives way less, one that has settled down hardly at all, a walker never. */
function giveOf({ kind, length, intent }) {
  if (!kind.swims) return 0;
  return (intent.resting || intent.posing ? GIVE.settled : 1) / length ** 2;
}

/**
 * @param {Array<object>} animals the cast, in order
 */
export function createCrowd(animals) {
  const bodies = animals.map(createBody);
  const pairs = [];
  /** For each animal, its pairs: with whom, and which way leads away from the other. */
  const company = new Map(animals.map((animal) => [animal, []]));
  bodies.forEach((a, index) => {
    for (const b of bodies.slice(index + 1)) {
      if (!a.animal.kind.swims && !b.animal.kind.swims) continue;
      const pair = { a, b, normal: new Vector3(), gap: Infinity };
      pairs.push(pair);
      company.get(a.animal).push({ other: b.animal, pair, side: 1 });
      company.get(b.animal).push({ other: a.animal, pair, side: -1 });
    }
  });

  /** Slides a fish out of the rock again, and sees whether that undid the push. */
  function settle(body) {
    before.copy(body.animal.position);
    keepClear(body.animal);
    if (before.distanceToSquared(body.animal.position) > 1e-8) body.give *= GIVE.cornered;
    follow(body);
  }

  return {
    /** Who is near `animal`: `{ other, pair: { normal, gap }, side }` each. */
    near: (animal) => company.get(animal),

    /** After everybody has moved: parts those that touch. */
    keepApart() {
      for (const body of bodies) {
        follow(body);
        flex(body);
        body.give = giveOf(body.animal);
      }
      for (let round = 0; round < ROUNDS.all; round++) {
        const pushed = new Set();
        for (const pair of pairs) {
          if (round > 0 && pair.gap === Infinity) continue;
          measure(pair);
          if (pair.gap >= SKIN) continue;
          part(pair, SKIN - pair.gap, round < ROUNDS.turning);
          for (const body of [pair.a, pair.b]) {
            if (body.give === 0) continue;
            follow(body);
            pushed.add(body);
          }
        }
        if (pushed.size === 0) break;
        for (const body of pushed) settle(body);
      }
    },
  };
}

/** Bends the body of a fish into its turn, the way it is drawn. */
export function bendInto(motion, turned, dt) {
  const turn = clamp(turned / dt, -FASTEST_BEND, FASTEST_BEND);
  motion.turning = lerp(motion.turning, turn, damp(BEND_RATE, dt));
  motion.bend = clamp(motion.turning * BEND_PER_TURN, -1, 1);
}
