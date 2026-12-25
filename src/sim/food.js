/**
 * Flake food: how a pinch of it falls into the water, sinks with a flutter,
 * settles on the bottom and, if nobody eats it, dissolves.
 */

import { Vector3 } from 'three';
import { TANK, WATER } from '../config.js';
import { clamp, TAU } from '../util/math.js';
import { CORAL_HEADS, ovalDistance } from './places.js';
import { groundHeight } from './terrain.js';

/** Seconds a flake lasts in the water before it dissolves. */
export const FLAKE_LIFETIME = 120;

/** Flakes in one meal, from the keeper's bottle and from the automatic feeder. */
const PINCH = Object.freeze({ keeper: 20, feeder: 18 });
/** With more flakes than this still about, the keeper's bottle gives nothing. */
const PLENTY = 24;
/** A pinch spreads over a circle of this radius, one flake after the other this far apart. */
const SCATTER = 0.42;
const SPRINKLE_GAP = 0.12;
/** Flakes stay this far inside the glass. */
const GLASS_MARGIN = 0.2;
/** Where a flake touches the water, just under the surface. */
const ENTRY_DEPTH = 0.05;

/** Sinking speed in tank units per second, and how much one flake differs from the next. */
const SINK_RATE = 0.16;
const SINK_SPREAD = 0.25;
/** The flutter: how fast a flake rocks, how far it slides sideways and how it brakes the fall. */
const FLUTTER = Object.freeze({ rate: 2.3, slide: 0.06, brake: 0.3 });
/** How fast the current carries a flake at full flow, in tank units per second. */
const CURRENT_DRIFT = 0.22;
/** How fast a sinking flake turns over, radians per second. */
const TUMBLE_RATE = 1.3;
/** A settled flake lies this far above the ground, and takes this long to come to rest flat. */
const LYING_HEIGHT = 0.02;
const LIE_DOWN_TIME = 0.6;
/** A carried flake sits this many body lengths ahead of the fish, at its mouth. */
const MOUTH = 0.55;

const LIMIT_X = TANK.halfWidth - GLASS_MARGIN;
const LIMIT_Z = TANK.halfDepth - GLASS_MARGIN;

const offset = new Vector3();

/**
 * @param {number} delay seconds until this flake touches the water
 * @param {'keeper' | 'feeder'} source who dropped it
 */
function createFlake(random, x, z, delay, source) {
  const angle = random.range(0, TAU);
  const reach = SCATTER * Math.sqrt(random.next());
  const spot = new Vector3(
    clamp(x + Math.cos(angle) * reach, -LIMIT_X, LIMIT_X),
    TANK.waterLevel - ENTRY_DEPTH,
    clamp(z + Math.sin(angle) * reach, -LIMIT_Z, LIMIT_Z),
  );

  return {
    // What the renderer reads.
    position: spot.clone(),
    age: 0, // seconds in the water
    delay,
    tumble: random.range(0, TAU), // how far it has turned over, radians; each starts at its own angle
    lying: 0, // 0 sinking .. 1 lying flat on the bottom
    look: random.next(), // 0..1, for the renderer to pick its size and colour by

    // What the simulation keeps.
    spot, // where it is at the latest step
    lastSpot: spot.clone(), // and one step earlier
    sinkRate: SINK_RATE * random.range(1 - SINK_SPREAD, 1 + SINK_SPREAD),
    phase: random.range(0, TAU),
    source,
    origin: Object.freeze({ x, z }), // the middle of the pinch it came from
    settled: false,
    shunnedBy: [], // the animals that tried to get to it and could not
    carrier: null, // the clownfish taking it to the anemone
    eaten: false,
  };
}

/** A flutter makes the flake slide sideways and fall more slowly; the current nudges it. */
function sink(flake, dt, time) {
  const { spot, phase } = flake;
  const tilt = Math.sin(flake.age * FLUTTER.rate + phase);
  const drift = CURRENT_DRIFT * WATER.flow;

  spot.x +=
    (Math.sin(time * 0.5 + phase) * drift + Math.cos(phase * 3) * tilt * FLUTTER.slide) * dt;
  spot.z +=
    (Math.cos(time * 0.6 + phase) * drift + Math.sin(phase * 3) * tilt * FLUTTER.slide) * dt;
  spot.x = clamp(spot.x, -LIMIT_X, LIMIT_X);
  spot.z = clamp(spot.z, -LIMIT_Z, LIMIT_Z);
  spot.y -= flake.sinkRate * (1 - FLUTTER.brake * Math.abs(tilt)) * dt;
  flake.tumble += TUMBLE_RATE * dt;

  const bottom = groundHeight(spot.x, spot.z, spot.y + 0.1) + LYING_HEIGHT;
  if (spot.y <= bottom) {
    spot.y = bottom;
    flake.settled = true;
  }
  catchOnCoral(flake);
}

/** A flake that sinks onto a coral head stays lying on it. */
function catchOnCoral(flake) {
  const { spot } = flake;
  for (const head of CORAL_HEADS) {
    if (ovalDistance(head, spot.x, spot.y, spot.z, 0) >= 0) continue;

    // Out of the oval again, straight up from where it has come in.
    offset.copy(spot).sub(head.center);
    const across = (offset.x / head.a) ** 2 + (offset.z / head.c) ** 2;
    spot.y = head.center.y + head.b * Math.sqrt(Math.max(0, 1 - across));
    flake.settled = true;
    return;
  }
}

function rideAlong(flake) {
  const { carrier } = flake;
  flake.spot.copy(carrier.position).addScaledVector(carrier.forward, carrier.length * MOUTH);
}

/**
 * The food in the tank.
 *
 * `pieces` is the live list the renderer draws: each has `position`, `age`,
 * `delay` (above zero while it is still on its way to the water; `position`
 * is then the spot where it will land), `tumble`, `lying` and `look`.
 *
 * @param {object} random the seeded generator of `createLife`
 */
export function createFood(random) {
  const pieces = [];

  return {
    pieces,

    /** True while so much food is about that more would only be wasted. */
    isPlentiful: () => pieces.length > PLENTY,

    /**
     * Sprinkles one meal around (x, z).
     *
     * @param {number} x
     * @param {number} z
     * @param {number} delay seconds until the first flake reaches the water
     * @param {'keeper' | 'feeder'} source
     */
    drop(x, z, delay, source) {
      for (let i = 0; i < PINCH[source]; i++) {
        const turn = (i + random.next()) * SPRINKLE_GAP;
        pieces.push(createFlake(random, x, z, delay + turn, source));
      }
    },

    /** Whatever was left has long dissolved. */
    clear() {
      pieces.length = 0;
    },

    /** Keeps every flake's place, to blend from after the next step. */
    remember() {
      for (const flake of pieces) flake.lastSpot.copy(flake.spot);
    },

    /** One step: flakes arrive, sink, ride along with a fish, and go. */
    step(dt, time) {
      for (let i = pieces.length - 1; i >= 0; i--) {
        const flake = pieces[i];
        if (flake.delay > 0) {
          flake.delay = Math.max(0, flake.delay - dt);
          continue;
        }

        flake.age += dt;
        if (flake.carrier) rideAlong(flake);
        else if (!flake.settled) sink(flake, dt, time);
        else flake.lying = Math.min(1, flake.lying + dt / LIE_DOWN_TIME);

        if (flake.eaten || flake.age > FLAKE_LIFETIME) {
          if (flake.carrier) flake.carrier.carrying = null;
          pieces.splice(i, 1);
        }
      }
    },

    /** Places every flake for a moment between the last two steps. */
    refreshView(blend) {
      for (const flake of pieces) flake.position.lerpVectors(flake.lastSpot, flake.spot, blend);
    },
  };
}
