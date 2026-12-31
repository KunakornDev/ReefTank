/**
 * How the tank bends light.
 *
 * Light turns when it leaves the water, so what stands in the tank is not
 * seen where it is: it seems nearer to the pane one looks through. And a pane
 * that is met at a slant from inside is a perfect mirror, as is the surface
 * from below. So through the front pane one sees the reef, and beside it, as
 * if the tank went on, its mirror images.
 *
 * Everything under water is therefore drawn once for each pane that faces the
 * viewer and once more for each mirror seen through it. This file knows the
 * panes and does the sums, for scripts and for shaders.
 */

import { TANK } from './config.js';

/** How much light slows down in water. */
export const WATER_INDEX = 1.333;

const { halfWidth, halfDepth, waterLevel, glassThickness } = TANK;

/**
 * The faces of the water that one can look through. `normal` points out of the
 * tank, `at` is the distance from the origin along it, `mirrors` are the faces
 * that reflect what is seen through this one. The glass counts as water. The
 * back is no face: the film there lets no light through and mirrors none.
 */
export const FACES = Object.freeze([
  face('front', [0, 0, 1], halfDepth + glassThickness, ['left', 'right', 'top']),
  face('left', [-1, 0, 0], halfWidth + glassThickness, ['front', 'top']),
  face('right', [1, 0, 0], halfWidth + glassThickness, ['front', 'top']),
  face('top', [0, 1, 0], waterLevel, ['front', 'left', 'right']),
]);

function face(name, normal, at, mirrors) {
  return Object.freeze({ name, normal, at, mirrors });
}

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** The mirror image of a point in a face: `scale` times the point, plus `shift`. */
export function mirrorIn({ normal, at }) {
  // The glass is mirrored at its outer side, but what shows is the inner one.
  const inner = at === waterLevel ? at : at - glassThickness;
  return {
    scale: normal.map((n) => 1 - 2 * Math.abs(n)),
    shift: normal.map((n) => 2 * inner * n),
  };
}

/** The faces that an eye at this place looks in through. None if it is in the water itself. */
export const facesTowards = (eye) => FACES.filter(({ normal, at }) => dot(normal, eye) > at);

/** True for an eye inside the water. */
export const isInWater = ([x, y, z]) =>
  Math.abs(x) < halfWidth + glassThickness &&
  y > 0 &&
  y < waterLevel &&
  Math.abs(z) < halfDepth + glassThickness;

/**
 * Where a light ray from the eye to a point behind the face goes in: its
 * distance from the foot of the eye, along the face. The guess is a ray that
 * left the eye straight towards the point; the real one is a little more
 * slanted, and from that side Newton's method always gets there: two rounds
 * leave nothing to be seen.
 */
function entry(height, depth, reach) {
  const slant = reach / Math.hypot(reach, height + depth) / WATER_INDEX;
  let rest = (depth * slant) / Math.sqrt(1 - slant * slant); // the way along the face under water
  for (let round = 0; round < 2; round++) {
    const x = reach - rest;
    const air = Math.hypot(x, height);
    const water = Math.hypot(rest, depth);
    const off = (WATER_INDEX * rest) / water - x / air;
    rest -= off / ((height * height) / air ** 3 + (WATER_INDEX * depth * depth) / water ** 3);
  }
  return reach - rest;
}

/**
 * Where a point in the tank seems to be when seen through a face.
 *
 * @param {number[]} point
 * @param {number[]} eye
 * @param {object} [through]  one of FACES; without one the point is seen where it is
 * @returns {number[]}
 */
export function seenAt(point, eye, through) {
  if (!through) return [...point];
  const { normal, at } = through;
  const height = dot(normal, eye) - at;
  const depth = at - dot(normal, point);
  if (height <= 0 || depth <= 0) return [...point];

  const foot = eye.map((value, i) => value - normal[i] * height);
  const aside = point.map((value, i) => value + normal[i] * depth - foot[i]);
  const reach = Math.hypot(...aside);
  const shallow = depth / WATER_INDEX;
  const out = reach > 1e-6 ? (entry(height, depth, reach) * (1 + shallow / height)) / reach : 0;
  return foot.map((value, i) => value + aside[i] * out - normal[i] * shallow);
}

/** Where a point in the tank seems to be for an eye anywhere: through the face that it is seen through. */
export function seenFrom(point, eye) {
  let best = [...point];
  for (const each of facesTowards(eye)) {
    const seen = seenAt(point, eye, each);
    const { normal, at } = each;
    const share = (dot(normal, eye) - at) / (dot(normal, eye) - dot(normal, seen));
    const door = eye.map((value, i) => value + (seen[i] - value) * share);
    if (isInFace(door, each)) return seen;
    best = seen;
  }
  return best;
}

/** True if a point on the plane of a face lies within the face. */
function isInFace([x, y, z], { name }) {
  const slack = 0.001;
  return (
    (name === 'left' || name === 'right' || Math.abs(x) <= halfWidth + glassThickness + slack) &&
    (name === 'top' || (y >= -slack && y <= waterLevel + slack)) &&
    (name === 'front' || Math.abs(z) <= halfDepth + glassThickness + slack)
  );
}

/**
 * Follows a line of sight into the tank.
 *
 * @param {number[]} eye
 * @param {number[]} towards  a unit vector
 * @returns {{ from: number[], towards: number[], travelled: number } | null}
 *   the ray under water and how far it is to where it goes in; null if it misses the tank
 */
export function enterWater(eye, towards) {
  if (isInWater(eye)) return { from: [...eye], towards: [...towards], travelled: 0 };
  for (const each of facesTowards(eye)) {
    const { normal, at } = each;
    const pace = dot(normal, towards);
    if (pace >= 0) continue;
    const travelled = (at - dot(normal, eye)) / pace;
    const from = eye.map((value, i) => value + towards[i] * travelled);
    if (!isInFace(from, each)) continue;
    const slant = 1 / WATER_INDEX;
    const inward = Math.sqrt(1 - slant * slant * (1 - pace * pace));
    const bent = towards.map((value, i) => slant * (value - normal[i] * pace) - normal[i] * inward);
    return { from, towards: bent, travelled };
  }
  return null;
}

/** The same for shaders. `uFace`: the normal of the face and its distance; zero for an eye in the water. */
export const OPTICS_GLSL = /* glsl */ `
  uniform vec4 uFace;

  // Where a point seems to be, and in w how far the light comes through water.
  vec4 seenAt(vec3 point, vec3 eye) {
    float height = dot(uFace.xyz, eye) - uFace.w;
    float depth = uFace.w - dot(uFace.xyz, point);
    if (dot(uFace.xyz, uFace.xyz) < 0.5 || height <= 0.0) return vec4(point, distance(point, eye));
    if (depth <= 0.0) return vec4(point, 0.0);

    vec3 foot = eye - uFace.xyz * height;
    vec3 aside = point + uFace.xyz * depth - foot;
    float reach = max(length(aside), 1e-5);
    float shallow = depth / ${WATER_INDEX};
    float slant = reach / length(vec2(reach, height + depth)) / ${WATER_INDEX};
    float rest = depth * slant / sqrt(1.0 - slant * slant);
    for (int i = 0; i < 2; i++) {
      float along = reach - rest;
      float air = length(vec2(along, height));
      float water = length(vec2(rest, depth));
      rest -= (${WATER_INDEX} * rest / water - along / air)
        / (height * height / (air * air * air) + ${WATER_INDEX} * depth * depth / (water * water * water));
    }
    float x = reach - rest;
    return vec4(
      foot + aside * (x * (1.0 + shallow / height) / reach) - uFace.xyz * shallow,
      length(vec2(rest, depth))
    );
  }
`;

/** And back: the real place, in the tank, of what is seen at a place through the front pane. */
export const LOOK_INTO_GLSL = /* glsl */ `
  vec3 truePlace(vec3 seen, vec3 eye) {
    const float FRONT = ${FACES[0].at.toFixed(3)};
    if (seen.z > FRONT || eye.z <= FRONT) return seen;
    vec3 ray = normalize(seen - eye);
    vec3 door = eye + ray * ((FRONT - eye.z) / ray.z);
    vec2 slant = ray.xy / ${WATER_INDEX};
    float depth = (FRONT - seen.z) * ${WATER_INDEX};
    vec3 place = door + vec3(slant / sqrt(1.0 - dot(slant, slant)), -1.0) * depth;
    // What seems to lie beyond a pane or the surface is a mirror image.
    place.x = abs(place.x) > ${halfWidth.toFixed(2)} ? sign(place.x) * ${(2 * halfWidth).toFixed(2)} - place.x : place.x;
    place.y = place.y > ${waterLevel.toFixed(2)} ? ${(2 * waterLevel).toFixed(2)} - place.y : place.y;
    return place;
  }
`;
