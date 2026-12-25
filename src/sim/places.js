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
import { lengthOf } from '../util/math.js';
import { ANEMONE_SPREAD, CORALS, PUMP } from './layout.js';
import { ANEMONE_SITE, groundHeight } from './terrain.js';

/** A fixed point that nothing may move by accident. */
function point(x, y, z) {
  return Object.freeze(new Vector3(x, y, z));
}

/** An oval from the layout, in tank space. */
function createOval(from, { size, offset }) {
  const [x, y, z] = offset;
  const [a, b, c] = size;
  return Object.freeze({
    center: point(from.x + x, from.y + y, from.z + z),
    a,
    b,
    c,
    longest: Math.max(a, b, c),
    shortest: Math.min(a, b, c),
  });
}

/**
 * About how far a point is from an oval; negative inside. If it is farther
 * away than `enough`, that is what it returns, mostly without much work.
 */
export function ovalDistance({ center, a, b, c, longest, shortest }, x, y, z, enough) {
  const dx = x - center.x;
  const dy = y - center.y;
  const dz = z - center.z;
  if (lengthOf(dx, dy, dz) - longest >= enough) return enough;
  const share = lengthOf(dx / a, dy / b, dz / c);
  const slope = lengthOf(dx / (a * a), dy / (b * b), dz / (c * c));
  return slope > 1e-6 ? Math.min((share * (share - 1)) / slope, enough) : -shortest;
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

/** Where the three spare shells lie on the sand, and how near to one a walker may tread. */
export const SHELL_SPOTS = Object.freeze([
  onGround(-0.95, 1.45),
  onGround(0.55, 1.5),
  onGround(1.75, 1.05),
]);
const SHELL_BERTH = 0.24;

/** Circles on the floor plan that walkers stay out of: the corals, the anemone and the shells. */
const KEEP_OUTS = Object.freeze([
  ...CORALS.map((coral) => Object.freeze({ x: coral.x, z: coral.z, radius: coral.keepOut })),
  Object.freeze({ x: ANEMONE_SITE.x, z: ANEMONE_SITE.z, radius: ANEMONE_RADIUS }),
  ...SHELL_SPOTS.map(({ x, z }) => Object.freeze({ x, z, radius: SHELL_BERTH })),
]);

/** True where a walker may not stand. */
export function isKeptOut(x, z) {
  for (const zone of KEEP_OUTS) {
    if (Math.hypot(x - zone.x, z - zone.z) < zone.radius) return true;
  }
  return false;
}

/** The corals as swimmers and flakes of food meet them: the ovals that they are drawn in. */
export const CORAL_HEADS = Object.freeze(
  CORALS.map(({ x, z, fromY = 4, keepOut, spread }) =>
    createOval(point(x, groundHeight(x, z, fromY) + keepOut, z), spread),
  ),
);
const ANEMONE_OVAL = createOval(ANEMONE_CROWN, ANEMONE_SPREAD);

/** Distance to the nearest coral; negative inside it. */
export function coralDistance(x, y, z) {
  let distance = Infinity;
  for (let i = 0; i < CORAL_HEADS.length; i++) {
    distance = ovalDistance(CORAL_HEADS[i], x, y, z, distance);
  }
  return distance;
}

/** Distance to the anemone, tentacles and all. */
export function anemoneDistance(x, y, z) {
  const { x: cx, y: cy, z: cz } = ANEMONE_CROWN;
  const toBall = lengthOf(x - cx, y - cy, z - cz) - ANEMONE_RADIUS;
  return ovalDistance(ANEMONE_OVAL, x, y, z, toBall);
}

/** Distance to the circulation pump, a short cylinder on the left pane. */
export function pumpDistance(x, y, z) {
  const ahead = x + TANK.halfWidth - PUMP.length;
  const aside = lengthOf(0, y - PUMP.y, z - PUMP.z) - PUMP.radius;
  return ahead > 0 && aside > 0 ? lengthOf(ahead, aside, 0) : Math.max(ahead, aside);
}

/** A point on the first surface found below `fromY`. */
function onGround(x, z, fromY) {
  return point(x, groundHeight(x, z, fromY), z);
}

/** Named spots on the ground (x, z, the height to search from), minus any that a coral has grown over. */
function groundSpots(spots) {
  const clear = {};
  for (const [id, [x, z, fromY]] of Object.entries(spots)) {
    if (!isKeptOut(x, z)) clear[id] = Object.freeze({ position: onGround(x, z, fromY) });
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
export const SHRIMP_REST = onGround(-1.42, -0.2, 2.55);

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

/**
 * Where the hermit crab likes to look round: up on the front stone, in the cave
 * under the shelf and at the foot of the rocks. All else is too steep for it.
 */
export const HERMIT_LOOKOUTS = groundSpots({
  'left-foot': [-0.5, 0.7],
  'left-shoulder': [-0.4, 0.2, 1.2], // in the cave
  'front-stone': [-0.25, 1],
  'right-foot': [0.3, 0.75],
  'right-step': [0.8, 0.85],
  'anemone-rock': [0.1, 0.2, 1.2], // at the back of the cave
});

/** The hermit crab's walk along the sand in front of the anemone's rock. */
export const ROUTE_PAST_ANEMONE = groundRoute([
  [0.2, 0.95],
  [0.95, 0.95],
  [1.4, 0.95],
]);

/** The hermit crab's walk along the left pane, as far as the rock lets it through. */
export const ROUTE_ALONG_PANE = groundRoute([
  [-2.2, 1],
  [-2.2, 0.4],
  [-2.15, -0.2],
]);

/** The ids of the places each species can grow fond of. */
export const FAVOURITE_PLACES = Object.freeze({
  clown: Object.freeze([]),
  gramma: Object.freeze(Object.keys(CAVES)),
  firefish: Object.freeze([]),
  shrimp: Object.freeze(Object.keys(SHRIMP_PATCHES)),
  hermit: Object.freeze(Object.keys(HERMIT_LOOKOUTS)),
});
