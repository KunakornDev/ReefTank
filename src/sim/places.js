/**
 * Where the animals live, rest and like to go, and the ground they must
 * leave alone.
 *
 * The places are picked by hand on the rockwork of `terrain.js`; heights come
 * from the terrain itself. Everything here is shared and read-only: copy a
 * position before changing it.
 */

import { Vector3 } from 'three';
import { TANK } from '../config.js';
import { CORALS } from './layout.js';
import { ANEMONE_SITE, groundHeight } from './terrain.js';

/** A fixed point that nothing may move by accident. */
function point(x, y, z) {
  return Object.freeze(new Vector3(x, y, z));
}

/** The middle of the anemone's crown of tentacles, where the clownfish hover. */
export const ANEMONE_CROWN = point(ANEMONE_SITE.x, ANEMONE_SITE.crownY, ANEMONE_SITE.z);

/** How far the tentacles reach from the middle of the crown. */
export const ANEMONE_RADIUS = 0.5;

/** A clownfish this close to the crown is at home, near enough to guard it. */
const HOME_RADIUS = 1.15;

/** True for a point close enough to the anemone to count as the clownfish's home. */
export function isByAnemone(point) {
  return point.distanceTo(ANEMONE_CROWN) < HOME_RADIUS;
}

/** How close to a pane a walking animal's body centre may come. */
const WALL_MARGIN = 0.2;

/** The part of the floor that walkers may use: x within +-x, z within +-z. */
export const WALK_LIMIT = Object.freeze({
  x: TANK.halfWidth - WALL_MARGIN,
  z: TANK.halfDepth - WALL_MARGIN,
});

/** Circles on the floor plan that walkers stay out of: the corals and the anemone. */
const KEEP_OUTS = Object.freeze([
  ...CORALS.map((coral) => Object.freeze({ x: coral.x, z: coral.z, radius: coral.keepOut })),
  Object.freeze({ x: ANEMONE_SITE.x, z: ANEMONE_SITE.z, radius: ANEMONE_RADIUS }),
]);

/** True where a walker may not stand. */
export function isKeptOut(x, z) {
  for (const zone of KEEP_OUTS) {
    if (Math.hypot(x - zone.x, z - zone.z) < zone.radius) return true;
  }
  return false;
}

/**
 * The corals as swimmers meet them: a ball of the keep-out radius sitting on
 * the ground where the coral grows.
 */
export const CORAL_HEADS = Object.freeze(
  CORALS.map((coral) => {
    const base = groundHeight(coral.x, coral.z, coral.fromY ?? 4);
    return Object.freeze({
      center: point(coral.x, base + coral.keepOut, coral.z),
      radius: coral.keepOut,
    });
  }),
);

/** A point on the first surface found below `fromY`. */
function onGround(x, z, fromY) {
  return point(x, groundHeight(x, z, fromY), z);
}

/** Named spots on the ground, minus any that a coral has grown over. */
function groundSpots(spots) {
  const clear = {};
  for (const [id, [x, z]] of Object.entries(spots)) {
    if (!isKeptOut(x, z)) clear[id] = Object.freeze({ position: onGround(x, z) });
  }
  return Object.freeze(clear);
}

/** A list of ground points, minus any that a coral has grown over. */
function groundRoute(points) {
  const clear = points.filter(([x, z]) => !isKeptOut(x, z));
  return Object.freeze(clear.map(([x, z]) => onGround(x, z)));
}

function cave(x, y, z, outX, outY, outZ) {
  return Object.freeze({
    position: point(x, y, z),
    outward: Object.freeze(new Vector3(outX, outY, outZ).normalize()),
  });
}

/**
 * The royal gramma's hiding places: a point just inside each hollow and the
 * direction that leads out of it.
 */
export const CAVES = Object.freeze({
  arch: cave(-0.5, 1.72, -0.3, 0.25, -0.1, 1), // under the shelf, in the middle
  shelf: cave(-0.45, 1.83, 0.17, 0.1, 0, 1), // under the front lip of the shelf
  nook: cave(-1.93, 2.03, -0.2, -0.2, 0.1, 1), // the crevice high on the left
  back: cave(-1.16, 1.74, -1.13, 0.3, 0.1, -1), // the hollow behind the left pillar
  gate: cave(-1.1, 1.55, 0, 0.5, 0, 1), // the cave mouth beside the left pillar
  gap: cave(0.45, 1, -0.67, -0.2, 0.2, 0.8), // the gap behind the anemone's rock
});

/** The firefish's bolt-hole: the dip in the sand beside the small stone at the front. */
export const BURROW = onGround(0.15, 1.02);

/** The cleaner shrimp's station on top of the shelf. */
export const STATION = onGround(-0.62, -0.22);

/** Where the shrimp stands while it waits for clients, facing open water. */
export const STATION_PERCHES = groundRoute([
  [-0.62, -0.22],
  [-0.5, -0.06],
  [-0.78, -0.1],
  [-0.7, -0.38],
]);

/** Where a fish hovers to be cleaned, for a body of the given length. */
export function clientSpot(length, out) {
  return out.set(STATION.x - 0.08, STATION.y + 0.34 + length * 0.2, STATION.z + 0.18);
}

/**
 * The shrimp's resting place: under the ledge where the upper pillar
 * overhangs the shelf. The height is searched from below the overhang.
 */
export const SHRIMP_REST = onGround(-1.46, -0.23, 2.55);

/** Patches of rock on the shelf where the shrimp picks for scraps. */
export const SHRIMP_PATCHES = groundSpots({
  'pillar-foot': [-1.0, -0.42],
  'shelf-tip': [0, -0.05],
  'shelf-back': [-0.45, -0.75],
  'shelf-left': [-1.1, -0.1],
  'shelf-lip': [-0.3, 0],
  'shelf-middle': [-0.75, -0.55],
});

/** Where the hermit crab starts out, on the sand at the front. */
export const HERMIT_START = onGround(0.3, 1.35);

/** The strip of open sand at the front where the hermit crab sifts for food. */
export const SAND_STRIP = Object.freeze({ minX: -1.9, maxX: 0.85, minZ: 1, maxZ: 1.65 });

/** Low rocks that the hermit crab likes to climb. */
export const HERMIT_LOOKOUTS = groundSpots({
  'left-foot': [-1.1, 0.55],
  'left-shoulder': [-1.3, 0.3],
  'front-stone': [-0.35, 0.95],
  'right-foot': [0.35, 0.3],
  'right-step': [0.6, 0.25],
  'anemone-rock': [0.56, 0.06],
});

/** The hermit crab's walk along the sand in front of the anemone's rock. */
export const ROUTE_PAST_ANEMONE = groundRoute([
  [0.2, 0.95],
  [0.95, 0.95],
  [1.7, 0.95],
]);

/** The hermit crab's walk along the left pane to the back of the tank. */
export const ROUTE_BEHIND_ROCK = groundRoute([
  [-2.2, 1],
  [-2.22, -0.4],
  [-1.9, -1.6],
]);

/** Where the three spare shells lie on the sand. */
export const SHELL_SPOTS = Object.freeze([
  onGround(-0.95, 1.45),
  onGround(0.55, 1.5),
  onGround(1.75, 1.05),
]);

/** The ids of the places each species can grow fond of. */
export const FAVOURITE_PLACES = Object.freeze({
  clown: Object.freeze([]),
  gramma: Object.freeze(Object.keys(CAVES)),
  firefish: Object.freeze([]),
  shrimp: Object.freeze(Object.keys(SHRIMP_PATCHES)),
  hermit: Object.freeze(Object.keys(HERMIT_LOOKOUTS)),
});
