/**
 * Torch coral (Euphyllia glabrescens): a branching skeleton whose bare lower
 * stalks show, each stalk ending in a cup crowned with long tentacles that
 * carry a small, pale knob at the tip.
 */

import * as THREE from 'three';
import { TAU, lerp, smoothstep } from '../../util/math.js';
import { createSceneryRandom } from '../../util/random.js';
import { addEncrustingBase } from './encrusting.js';
import { reachFromSeat } from './seat.js';
import {
  GOLDEN_ANGLE,
  MeshData,
  carryFrame,
  pointOnRing,
  stitchFan,
  stitchGrid,
} from './shapes.js';
import { createTentacles } from './tentacles.js';
import { createTissue } from './tissue.js';

/**
 * Where each cup's rim sits, in the coral's own units. The colony leans a
 * little toward +x, away from the glass.
 */
const HEADS = [
  { x: 0.03, z: 0.0, height: 0.28 },
  { x: 0.23, z: 0.07, height: 0.21 },
  { x: -0.19, z: 0.1, height: 0.2 },
  { x: 0.06, z: -0.23, height: 0.22 },
  { x: 0.0, z: 0.24, height: 0.15 },
];

const STALK_STEPS = 5;
const STALK_SIDES = 10;
/** A stalk widens from its foot to the rim of its cup; the last part of that is the flare at the top. */
const FOOT_RADIUS = 0.048;
const RIM_RADIUS = 0.09;
const RIM_FLARE = 0.012;

const TENTACLES_PER_HEAD = 46;
/** How far a tentacle's tip is carried by the current, in tank units. */
const SWAY = 0.06;
/** Lasting bend of each tentacle, each its own way: the offset of its tip, in tank units. */
const CURL = 0.12;
/** Radius of the knob at a tentacle's tip, as a multiple of the tentacle's own. */
const KNOB = 1.35;
/** Where the knob sits along the tentacle, and how much of the length it takes up either way. */
const KNOB_AT = 0.94;
const KNOB_REACH = 0.042;
/** Rings along a tentacle: three down the shaft, the rest to round the knob. */
const KNOB_STATIONS = [-1.1, -0.5, 0, 0.5, 0.84].map((step) => KNOB_AT + step * KNOB_REACH);
const TENTACLE_STATIONS = [0, 0.4, 0.75, ...KNOB_STATIONS];

const BONE_COLOR = 0xcfc5a6;
const AGED_BONE_COLOR = 0x6b674b;
const FLESH_COLOR = 0x4f6330;
const KNOB_COLOR = 0xe4f29c;

const SKELETON_SURFACE = /* glsl */ `
  // vPatch: on the bone, a unit vector that points round the stalk; nothing
  // on the flesh. Fine ribs run down the outside of every cup, and the old
  // skeleton is pitted.
  float ribs = sin(atan(vPatch.y, vPatch.x + 1e-5) * 16.0) * length(vPatch) * resolved(0.01);
  float pitting = valueNoise(vWorld * 42.0);
  diffuseColor.rgb *= 0.78 + 0.12 * ribs + 0.3 * pitting;
  relief = ribs * 0.004 + pitting * 0.007;
`;

const point = new THREE.Vector3();
const color = new THREE.Color();

/** A slim tube that tapers gently and ends in a round knob. */
function tentacleProfile(t) {
  const shaft = 1 - 0.35 * t;
  const knob = KNOB * Math.sqrt(Math.max(0, 1 - ((t - KNOB_AT) / KNOB_REACH) ** 2));
  return Math.max(shaft, knob);
}

/**
 * The centre line of one stalk: it leaves the shared trunk and curves outward
 * and up to its cup. Returns rings from the foot to the rim.
 */
function traceStalk({ x, z, height }) {
  const foot = new THREE.Vector3(x * 0.3, -0.1, z * 0.3);
  const bend = new THREE.Vector3(x * 0.75, height * 0.4, z * 0.75);
  const rim = new THREE.Vector3(x, height, z);
  const curve = new THREE.QuadraticBezierCurve3(foot, bend, rim);

  const rings = [];
  for (let step = 0; step <= STALK_STEPS; step++) {
    const along = step / STALK_STEPS;
    const ring = {
      along,
      centre: curve.getPoint(along),
      axis: curve.getTangent(along),
      side: new THREE.Vector3(),
      other: new THREE.Vector3(),
      radius:
        lerp(FOOT_RADIUS, RIM_RADIUS - RIM_FLARE, along) + RIM_FLARE * smoothstep(0.7, 1, along),
    };
    carryFrame(ring.axis, rings.at(-1)?.side, ring.side, ring.other);
    rings.push(ring);
  }
  return rings;
}

/** Skins a stalk with bone, then closes its cup with the polyp's fleshy disc. */
function addStalk(mesh, rings, colors) {
  const first = mesh.vertexCount;
  const rim = rings.at(-1);
  const addRing = (ring, radius, lift, ringColor, glow, ribbed) => {
    for (let side = 0; side < STALK_SIDES; side++) {
      const angle = (side / STALK_SIDES) * TAU;
      pointOnRing(ring, angle, radius, point).addScaledVector(ring.axis, lift);
      mesh.add(point, ringColor, glow, ribbed ? Math.cos(angle) : 0, ribbed ? Math.sin(angle) : 0);
    }
  };

  for (const ring of rings) {
    // Algae and age darken the skeleton toward its foot.
    color.copy(colors.agedBone).lerp(colors.bone, ring.along ** 0.7);
    addRing(ring, ring.radius, 0, color, 0, true);
  }
  // The lip of the cup, then the oral disc inside it, domed around the mouth.
  addRing(rim, rim.radius * 0.86, 0.006, colors.bone, 0, false);
  addRing(rim, rim.radius * 0.8, 0.002, colors.flesh, 0.2, false);
  addRing(rim, rim.radius * 0.45, 0.022, colors.flesh, 0.4, false);
  stitchGrid(mesh.indices, first, rings.length + 3, STALK_SIDES, { wrap: true });

  point.copy(rim.centre).addScaledVector(rim.axis, 0.028);
  const mouth = mesh.add(point, colors.flesh, 0.6);
  stitchFan(mesh.indices, mouth - STALK_SIDES, STALK_SIDES, mouth);
}

/**
 * The tentacles of one polyp: those in the middle stand up, those at the edge
 * fan out and droop a little. None is allowed to reach the glass.
 */
function addTentacles(list, rim, seat, random, turn) {
  const outward = new THREE.Vector3();
  for (let i = 0; i < TENTACLES_PER_HEAD; i++) {
    const outness = Math.sqrt((i + 0.5) / TENTACLES_PER_HEAD);
    const angle = i * GOLDEN_ANGLE + turn;
    const position = pointOnRing(rim, angle, outness * rim.radius * 0.8, new THREE.Vector3());
    outward.subVectors(position, rim.centre).normalize();
    position.addScaledVector(rim.axis, 0.02 * (1 - outness * outness));

    const normal = rim.axis
      .clone()
      .multiplyScalar(1.15 - 0.8 * outness)
      .addScaledVector(outward, 1.1 * outness);
    normal.x += random.range(-0.15, 0.15);
    normal.y -= 0.12 * outness;
    normal.z += random.range(-0.15, 0.15);
    normal.normalize();

    const radius = random.range(0.014, 0.018);
    const length = random.range(0.3, 0.46) * lerp(1.1, 0.85, outness);
    const room = reachFromSeat(seat, position, normal, SWAY + CURL + radius * KNOB);
    list.push({ position, normal, radius, length: Math.min(length, room) });
  }
}

/**
 * Builds the colony around its own origin.
 *
 * @param {object} seat  where it stands, from `findSeat`
 * @returns {THREE.Group}
 */
export function createTorch(seat) {
  const random = createSceneryRandom(23);
  const colors = {
    bone: new THREE.Color(BONE_COLOR),
    agedBone: new THREE.Color(AGED_BONE_COLOR),
    flesh: new THREE.Color(FLESH_COLOR),
  };
  const skeleton = new MeshData();
  const tentacles = [];

  HEADS.forEach((head, index) => {
    const rings = traceStalk(head);
    addStalk(skeleton, rings, colors);
    addTentacles(tentacles, rings.at(-1), seat, random, index);
  });
  addEncrustingBase(skeleton, seat, {
    radius: 0.2,
    thickness: 0.05,
    seed: 23,
    edgeGlow: 0,
    colorAt: () => colors.agedBone,
  });

  const stalks = new THREE.Mesh(
    skeleton.toGeometry(),
    createTissue({
      key: 'torch-skeleton',
      surface: SKELETON_SURFACE,
      parameters: { roughness: 0.9 },
    }),
  );
  stalks.castShadow = true;
  stalks.receiveShadow = true;

  const crown = createTentacles(tentacles, tentacleProfile, {
    baseColor: FLESH_COLOR,
    tipColor: KNOB_COLOR,
    tipStart: KNOB_AT - KNOB_REACH,
    tipEnd: KNOB_AT - 0.02,
    sway: SWAY,
    curl: CURL,
    glow: 0.22,
    stations: TENTACLE_STATIONS,
    sides: 8,
    castShadow: true,
  });

  return new THREE.Group().add(stalks, crown);
}
