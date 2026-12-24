/**
 * Button polyps (Zoanthus): mats of small discs crowded over the rock, each
 * disc fringed with short tentacles and marked with a contrasting centre.
 */

import * as THREE from 'three';
import { TAU } from '../../util/math.js';
import { noise } from '../../util/noise.js';
import { createSceneryRandom } from '../../util/random.js';
import { groundHeight } from '../../sim/terrain.js';
import { castOntoRock, settleOnGround } from './seat.js';
import { MeshData, UP, stitchFan, stitchGrid } from './shapes.js';
import { createTissue } from './tissue.js';

const MAT_RADIUS = 0.27;
/** Two full-grown polyps stand at least this far apart: discs almost touching, fringes meshed. */
const SPACING = 0.078;
/** Spots where a polyp might stand are tried on a grid this fine. */
const TRIAL_GRID = SPACING / 2.5;
/** Trial spots start this far off the rock, in the plane of the mat, and are let down onto it. */
const HOVER = 0.14;

const DISC_RADIUS = 0.04;
const BODY_SIDES = 7;
const FRINGE_TENTACLES = 12;

/** The second uv value tells the shader which part of a polyp a vertex belongs to. */
const PART = { column: 0, disc: 1, fringe: 2 };

const SURFACE = /* glsl */ `
  // vPatch.x: distance from the mouth, 1 at the edge of the disc; vPatch.y: which part.
  vec3 body = diffuseColor.rgb;
  float toEdge = vPatch.x;

  if (vPatch.y < 0.5) {
    // The column: dull, half hidden under the disc.
    diffuseColor.rgb = mix(body, vec3(0.25, 0.18, 0.12), 0.65) * 0.5;
    glow = 0.05;
  } else if (vPatch.y < 1.5) {
    // The disc: a dark mouth, a centre in a contrasting colour, then the
    // mat's own colour out to a darker lip.
    vec3 heart = body.gbr;
    vec3 face = mix(heart, body, smoothstep(0.34, 0.5, toEdge));
    face *= 1.0 - 0.45 * smoothstep(0.8, 1.0, toEdge);
    face *= 0.25 + 0.75 * smoothstep(0.04, 0.13, toEdge);
    diffuseColor.rgb = face * (0.85 + 0.3 * valueNoise(vWorld * 60.0));
    glow = mix(1.0, 0.55, smoothstep(0.3, 0.55, toEdge));
  } else {
    // The fringe of tentacles: muted, paler toward the tips.
    vec3 skirt = mix(body, vec3(0.5, 0.45, 0.28), 0.45);
    diffuseColor.rgb = skirt * (0.65 + 0.5 * smoothstep(0.9, 1.45, toEdge));
    glow = 0.3;
  }
`;

const point = new THREE.Vector3();
const normal = new THREE.Vector3();

/**
 * One polyp, standing on the origin: a short column, the disc on top of it,
 * and two rows of tentacles round the disc's edge.
 */
function createPolypGeometry() {
  const mesh = new MeshData();
  const white = new THREE.Color(1, 1, 1);
  const addRing = (radius, height, part) => {
    for (let side = 0; side < BODY_SIDES; side++) {
      const angle = (side / BODY_SIDES) * TAU;
      point.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
      mesh.add(point, white, 0, radius / DISC_RADIUS, part);
    }
  };

  // The column widens upward into the disc.
  addRing(0.022, -0.012, PART.column);
  addRing(0.037, 0.044, PART.column);
  stitchGrid(mesh.indices, 0, 2, BODY_SIDES, { wrap: true });

  // The disc dips gently toward the mouth.
  const discStart = mesh.vertexCount;
  addRing(0.016, 0.044, PART.disc);
  addRing(DISC_RADIUS, 0.05, PART.disc);
  stitchGrid(mesh.indices, discStart, 2, BODY_SIDES, { wrap: true, flip: true });
  const mouth = mesh.add(point.set(0, 0.041, 0), white, 0, 0, PART.disc);
  stitchFan(mesh.indices, discStart, BODY_SIDES, mouth);

  // Each tentacle is one thin triangle; the inner row stands up more than the outer.
  const rows = [
    { turn: 0, rootRadius: 0.038, rootHeight: 0.05, tipRadius: 0.059, tipHeight: 0.054 },
    { turn: 0.5, rootRadius: 0.035, rootHeight: 0.051, tipRadius: 0.051, tipHeight: 0.065 },
  ];
  const halfWidth = (0.55 * Math.PI) / FRINGE_TENTACLES;
  for (const { turn, rootRadius, rootHeight, tipRadius, tipHeight } of rows) {
    for (let i = 0; i < FRINGE_TENTACLES; i++) {
      const angle = ((i + turn) / FRINGE_TENTACLES) * TAU;
      const corners = [
        [angle - halfWidth, rootRadius, rootHeight],
        [angle + halfWidth, rootRadius, rootHeight],
        [angle, tipRadius, tipHeight],
      ];
      for (const [bearing, radius, height] of corners) {
        point.set(Math.cos(bearing) * radius, height, Math.sin(bearing) * radius);
        mesh.indices.push(mesh.add(point, white, 0, radius / DISC_RADIUS, PART.fringe));
      }
    }
  }
  return mesh.toGeometry();
}

/**
 * Spots where a polyp of this mat might stand: a fine, loosened grid in the
 * plane of the rock, ragged at the edge of the mat, nearest the middle first.
 */
function trialSpots(random, raggedness) {
  const spots = [];
  const steps = Math.ceil(MAT_RADIUS / TRIAL_GRID);
  for (let row = -steps; row <= steps; row++) {
    for (let column = -steps; column <= steps; column++) {
      const across = (column + random.range(-0.4, 0.4)) * TRIAL_GRID;
      const along = (row + random.range(-0.4, 0.4)) * TRIAL_GRID;
      const fromMiddle = Math.hypot(across, along) / MAT_RADIUS;
      const edge = 0.7 + 0.5 * noise(across * 9 + raggedness, along * 9, raggedness);
      if (fromMiddle <= edge) spots.push({ across, along, fromMiddle });
    }
  }
  return spots.sort((a, b) => a.fromMiddle - b.fromMiddle);
}

/**
 * Lays out the polyps of one mat. The mat grows outward from its middle:
 * each trial spot is let down onto the rock and takes a polyp if the rock
 * faces outward there and no neighbour is already in the way.
 */
function layOutMat({ x, z, fromY }, random) {
  const middle = new THREE.Vector3(x, groundHeight(x, z, fromY), z);
  settleOnGround(middle, normal);
  const tilt = new THREE.Quaternion().setFromUnitVectors(UP, normal);
  const lift = normal.clone().multiplyScalar(HOVER);
  const down = normal.clone().negate();

  const polyps = [];
  for (const { across, along, fromMiddle } of trialSpots(random, x * 7 + z * 13)) {
    const position = new THREE.Vector3(across, 0, along)
      .applyQuaternion(tilt)
      .add(middle)
      .add(lift);
    const onRock = castOntoRock(position, down, HOVER * 3, normal);
    // The youngest polyps, at the edge of the mat, are the smallest.
    const size = random.range(0.75, 1) * (1 - 0.3 * fromMiddle * fromMiddle);
    const crowded = polyps.some(
      (other) => other.position.distanceTo(position) < (SPACING * (size + other.size)) / 2,
    );
    if (!onRock || normal.y < -0.1 || crowded) continue;
    polyps.push({ position, size, facing: normal.clone() });
  }
  return { middle, polyps };
}

/**
 * Builds every mat as one instanced mesh, in tank space.
 *
 * @param {ReadonlyArray<{ x: number, z: number, fromY: number, color: number }>} mats
 *   The mats named in the layout.
 * @returns {{ object: THREE.InstancedMesh, middles: THREE.Vector3[] }}
 *   `middles` holds the point on the rock at the heart of each mat.
 */
export function createPolypMats(mats) {
  const random = createSceneryRandom(97);
  const middles = [];
  const polyps = [];
  for (const mat of mats) {
    const laidOut = layOutMat(mat, random);
    middles.push(laidOut.middle);
    for (const polyp of laidOut.polyps) polyps.push({ ...polyp, color: mat.color });
  }

  const material = createTissue({
    key: 'polyps',
    surface: SURFACE,
    fluorescence: 0.32,
    parameters: { side: THREE.DoubleSide, roughness: 0.6 },
  });
  const object = new THREE.InstancedMesh(createPolypGeometry(), material, polyps.length);
  const matrix = new THREE.Matrix4();
  const orientation = new THREE.Quaternion();
  const spin = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const tint = new THREE.Color();

  polyps.forEach(({ position, size, facing, color }, index) => {
    // No two polyps stand quite alike: each leans its own way and has its own height.
    facing.x += random.range(-0.12, 0.12);
    facing.z += random.range(-0.12, 0.12);
    orientation.setFromUnitVectors(UP, facing.normalize());
    orientation.multiply(spin.setFromAxisAngle(UP, random.range(0, TAU)));
    scale.set(size, size * random.range(0.8, 1.3), size);
    object.setMatrixAt(index, matrix.compose(position, orientation, scale));
    object.setColorAt(index, tint.set(color).multiplyScalar(random.range(0.62, 0.9)));
  });

  object.receiveShadow = true;
  return { object, middles };
}
