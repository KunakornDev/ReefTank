/**
 * Macroalgae: blades of Caulerpa along the back of the tank, a tuft of turtle
 * weed on the front stone and bushes of red Gracilaria on the rocks. Each
 * kind is one instanced mesh of flat ribbons that lean with the shared
 * current; nothing moves them from JavaScript.
 *
 * The meshes are built directly in tank space and must stay unmoved: every
 * ribbon carries the point where its plant holds on, in tank coordinates.
 */

import * as THREE from 'three';
import { TAU } from '../../util/math.js';
import { createSceneryRandom } from '../../util/random.js';
import { groundHeight } from '../../sim/terrain.js';
import { submerge } from '../water.js';
import { isClearOfGlass, reachBeforeGlass } from './seat.js';
import { UP, stitchGrid } from './shapes.js';
import { SWAY_GLSL } from './sway.js';

/**
 * How each alga looks and moves. `sway` is how far the current carries its
 * tips and `curl` the lasting bend of each plant, both in tank units; `twist`
 * (radians) and `wave` (in half-widths) shape every ribbon a little
 * differently from the next.
 */
const CAULERPA = {
  sciName: 'Caulerpa prolifera',
  baseColor: 0x17642a,
  tipColor: 0x7fcf46,
  sway: 0.1,
  curl: 0.07,
  twist: 1.1,
  wave: 0.5,
  midrib: true,
  castShadow: true,
};
const TURTLE_WEED = {
  sciName: 'Chlorodesmis fastigiata',
  baseColor: 0x1b7426,
  tipColor: 0x8fe050,
  sway: 0.04,
  curl: 0.05,
  twist: 2,
  wave: 0,
};
const GRACILARIA = {
  sciName: 'Gracilaria hayi',
  baseColor: 0x5c0f26,
  tipColor: 0xd24360,
  sway: 0.03,
  curl: 0,
  twist: 0.6,
  wave: 0.3,
};

/**
 * Beds of Caulerpa: the middle and radius of each bed, how many blades stand
 * in it, and the length and half-width of a full-grown blade.
 */
const CAULERPA_BEDS = [
  { x: -1.8, z: -1.45, radius: 0.4, blades: 50, length: 0.95, halfWidth: 0.06 },
  { x: 1.85, z: -1.4, radius: 0.4, blades: 50, length: 1.2, halfWidth: 0.06 },
  { x: -0.6, z: -1.6, radius: 0.3, blades: 26, length: 0.95, halfWidth: 0.055 },
  { x: 0.8, z: -1.65, radius: 0.28, blades: 20, length: 0.7, halfWidth: 0.055 },
  { x: -2.0, z: -1.0, radius: 0.22, blades: 18, length: 0.75, halfWidth: 0.055 },
  { x: 1.95, z: -0.8, radius: 0.26, blades: 26, length: 0.75, halfWidth: 0.055 },
  { x: -0.72, z: 0.92, radius: 0.13, blades: 12, length: 0.42, halfWidth: 0.045 },
];
/** Blades keep to the sand and the low rock; they do not climb the pillars. */
const CAULERPA_HIGHEST_GROUND = 0.95;
/** How far a blade may lean from upright (the sideways part of its direction). */
const CAULERPA_LEAN = 0.125;
const BLADE_ROWS = 10;

/** The tuft of turtle weed on the stone at the front: where it grows, and its hairs. */
const TURTLE_WEED_TUFT = { x: -0.18, z: 0.88, fromY: 1.2, radius: 0.11, hairs: 800 };
const HAIR_ROWS = 3;

/** Bushes of Gracilaria: where each holds on, its stems, and the length of a stem's first joint. */
const GRACILARIA_BUSHES = [
  { x: -1.95, z: 0.28, fromY: 1.2, stems: 5, jointLength: 0.16 },
  { x: 0.5, z: -0.95, fromY: 1.2, stems: 4, jointLength: 0.15 },
  { x: 1.9, z: -0.62, fromY: 1.4, stems: 4, jointLength: 0.15 },
];
/** A stem forks this many times; each joint is this much shorter than the one before. */
const GRACILARIA_FORKS = 4;
const GRACILARIA_SHRINK = 0.78;
const JOINT_ROWS = 3;

/** How far the midrib of a blade is set back, as a share of the blade's half-width. */
const KEEL_DEPTH = 0.3;

const VERTEX_HEAD = /* glsl */ `
  attribute vec4 root;    // xyz: where the plant holds on (tank space); w: how far it reaches

  uniform float uSway;    // how far the current carries the tips, in tank units
  uniform float uCurl;    // lasting bend of every plant, as the offset of its tips
  uniform float uTwist;   // most that a ribbon turns about its own length, in radians
  uniform float uWave;    // depth of the ripples along a ribbon, in half-widths

  varying vec2 vRibbon;   // across the ribbon (0..1) and along it (0 at its foot .. 1 at its end)
  varying float vSeed;    // a number of its own for every ribbon, 0..1

  ${SWAY_GLSL}

  vec2 turned(vec2 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }
`;

/** Every ribbon turns a little about its own length, each by its own amount; so does its normal. */
const VERTEX_NORMAL = /* glsl */ `
  float ribbonSeed = fract(float(gl_InstanceID) * 0.6180339 + 0.17);
  float ribbonTwist = uTwist * (ribbonSeed * 2.0 - 1.0) * position.y;
  objectNormal.xz = turned(objectNormal.xz, ribbonTwist);
`;

const VERTEX = /* glsl */ `
  {
    vRibbon = uv;
    vSeed = ribbonSeed;

    transformed.z += uWave * sin(position.y * 7.0 + ribbonSeed * 20.0) * position.y;
    transformed.xz = turned(transformed.xz, ribbonTwist);

    // Everything that grows from one root leans as one plant; the farther
    // from the root, the farther the water carries it.
    vec3 rest = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
    float lever = min(distance(rest, root.xyz) / root.w, 1.2);
    float plant = hash31(root.xyz * 7.3);
    float bearing = plant * 40.0;
    vec3 lean = drift(rest, plant * 6.2832) * uSway;
    lean += vec3(cos(bearing), -0.3, sin(bearing)) * uCurl;
    transformed += tankToLocal(lean * lever * lever);
  }
`;

const FRAGMENT_HEAD = /* glsl */ `
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform float uMidrib;  // 1 for blades with a midrib, 0 for plain ribbons

  varying vec2 vRibbon;
  varying float vSeed;
`;

const ALBEDO = /* glsl */ `
  float fromMidrib = abs(vRibbon.x - 0.5) * 2.0;
  vec3 frond = mix(uBaseColor, uTipColor, vRibbon.y * vRibbon.y) * mix(0.7, 1.25, vSeed);
  frond *= 1.0 - 0.3 * uMidrib * smoothstep(0.14, 0.0, fromMidrib);
  frond *= 0.84 + 0.32 * valueNoise(vec3(vRibbon * vec2(5.0, 24.0), vSeed * 50.0));
  diffuseColor.rgb = frond;
`;

/** A thin frond lets the lamp shine through it. */
const EMISSIVE = /* glsl */ `
  totalEmissiveRadiance += frond * 0.16 * uLight;
`;

/** Half-width along a Caulerpa blade: a narrow stalk, a long even blade, a rounded end. */
function bladeOutline(t) {
  const stalk = 0.16 + 0.84 * Math.min(1, t / 0.3) ** 2;
  const roundedEnd = Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 0.8) / 0.2) ** 2));
  return stalk * roundedEnd;
}

/** A hair of turtle weed thins toward its end. */
const hairOutline = (t) => 1 - 0.7 * t;

/** A joint of Gracilaria widens toward its fork, then narrows to a blunt end. */
function jointOutline(t) {
  const widening = 0.55 + 0.45 * Math.min(t / 0.7, 1);
  const narrowing = 1 - Math.max(0, t - 0.7);
  return widening * narrowing;
}

/**
 * A flat ribbon along +Y, one unit long; `outline(t)` is its half-width at
 * height t. Rows crowd toward the far end, where the outline curves most.
 * With `keel`, a third line of vertices down the middle is set back, which
 * gives a blade its midrib.
 */
function createRibbonGeometry(rows, outline, keel) {
  const columns = keel ? [-1, 0, 1] : [-1, 1];
  const positions = [];
  const uvs = [];
  for (let row = 0; row <= rows; row++) {
    const t = 1 - (1 - row / rows) ** 1.5;
    const halfWidth = outline(t);
    for (const side of columns) {
      positions.push(side * halfWidth, t, side === 0 ? -halfWidth * KEEL_DEPTH : 0);
      uvs.push((side + 1) / 2, t);
    }
  }
  const indices = [];
  stitchGrid(indices, 0, rows + 1, columns.length);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Draws a list of ribbons as one instanced mesh.
 *
 * @param {Array<{ position: THREE.Vector3, direction: THREE.Vector3, length: number,
 *   halfWidth: number, root: THREE.Vector3, reach: number }>} ribbons
 *   Each ribbon's foot, unit direction and size, and the root and reach of
 *   the plant it belongs to.
 * @param {THREE.BufferGeometry} geometry  from `createRibbonGeometry`
 * @param {object} look  one of the looks at the top of this file
 * @param {object} random  turns each ribbon about its own length
 */
function createRibbons(ribbons, geometry, look, random) {
  const material = submerge(
    new THREE.MeshStandardMaterial({ roughness: 0.5, side: THREE.DoubleSide }),
    {
      key: 'garden-ribbons',
      uniforms: {
        uSway: { value: look.sway },
        uCurl: { value: look.curl },
        uTwist: { value: look.twist },
        uWave: { value: look.wave },
        uBaseColor: { value: new THREE.Color(look.baseColor) },
        uTipColor: { value: new THREE.Color(look.tipColor) },
        uMidrib: { value: look.midrib ? 1 : 0 },
      },
      vertexHead: VERTEX_HEAD,
      vertexNormal: VERTEX_NORMAL,
      vertex: VERTEX,
      keepInsideTank: true,
      fragmentHead: FRAGMENT_HEAD,
      albedo: ALBEDO,
      emissive: EMISSIVE,
    },
  );

  const mesh = new THREE.InstancedMesh(geometry, material, ribbons.length);
  const roots = new Float32Array(ribbons.length * 4);
  const matrix = new THREE.Matrix4();
  const orientation = new THREE.Quaternion();
  const spin = new THREE.Quaternion();
  const scale = new THREE.Vector3();

  ribbons.forEach(({ position, direction, length, halfWidth, root, reach }, index) => {
    orientation
      .setFromUnitVectors(UP, direction)
      .multiply(spin.setFromAxisAngle(UP, random.range(0, TAU)));
    scale.set(halfWidth, length, halfWidth);
    mesh.setMatrixAt(index, matrix.compose(position, orientation, scale));
    roots.set([root.x, root.y, root.z, reach], index * 4);
  });
  geometry.setAttribute('root', new THREE.InstancedBufferAttribute(roots, 4));

  mesh.castShadow = Boolean(look.castShadow);
  mesh.receiveShadow = true;
  return mesh;
}

/** Stands the blades of one bed on the ground: each is its own plant, rooted at its foot. */
function plantCaulerpaBed(bed, random, ribbons) {
  for (let attempt = 0, planted = 0; planted < bed.blades && attempt < bed.blades * 8; attempt++) {
    const bearing = random.range(0, TAU);
    const fromMiddle = Math.sqrt(random.next()) * bed.radius;
    const x = bed.x + Math.cos(bearing) * fromMiddle;
    const z = bed.z + Math.sin(bearing) * fromMiddle;
    const direction = new THREE.Vector3(
      random.range(-CAULERPA_LEAN, CAULERPA_LEAN),
      1,
      random.range(-CAULERPA_LEAN, CAULERPA_LEAN),
    ).normalize();
    // Young blades stand among the full-grown ones.
    const length = bed.length * random.range(0.45, 1.1);
    const halfWidth = bed.halfWidth * random.range(0.8, 1.2);

    const position = new THREE.Vector3(x, groundHeight(x, z) - 0.02, z);
    const margin = CAULERPA.sway + CAULERPA.curl + halfWidth;
    const clearOfGlass =
      isClearOfGlass(x, z, margin) && reachBeforeGlass(position, direction, margin) >= length;
    if (position.y > CAULERPA_HIGHEST_GROUND || !clearOfGlass) continue;

    ribbons.push({ position, direction, length, halfWidth, root: position, reach: length });
    planted++;
  }
}

/** The hairs of the tuft fan out from its middle like the bristles of a shaving brush. */
function plantTurtleWeed(random) {
  const { x: middleX, z: middleZ, fromY, radius, hairs } = TURTLE_WEED_TUFT;
  const ribbons = [];
  for (let hair = 0; hair < hairs; hair++) {
    const bearing = random.range(0, TAU);
    const fromMiddle = Math.sqrt(random.next()) * radius;
    const offsetX = Math.cos(bearing) * fromMiddle;
    const offsetZ = Math.sin(bearing) * fromMiddle;
    const x = middleX + offsetX;
    const z = middleZ + offsetZ;

    const position = new THREE.Vector3(x, groundHeight(x, z, fromY) - 0.01, z);
    const direction = new THREE.Vector3(
      offsetX * 5 + random.range(-0.3, 0.3),
      1,
      offsetZ * 5 + random.range(-0.3, 0.3),
    ).normalize();
    const length = random.range(0.16, 0.34);
    ribbons.push({
      position,
      direction,
      length,
      halfWidth: random.range(0.0045, 0.0065),
      root: position,
      reach: length,
    });
  }
  return ribbons;
}

/**
 * Grows one bush: every stem forks again and again, and every joint belongs
 * to the one plant. Returns the point where the bush holds on.
 */
function growGracilaria(bush, random, ribbons) {
  const root = new THREE.Vector3(bush.x, groundHeight(bush.x, bush.z, bush.fromY), bush.z);
  // The length of a stem, joint after joint: a little more than the bush is tall.
  const reach =
    (bush.jointLength * (1 - GRACILARIA_SHRINK ** (GRACILARIA_FORKS + 1))) /
    (1 - GRACILARIA_SHRINK);

  const grow = (start, direction, length, forksLeft) => {
    const end = start.clone().addScaledVector(direction, length * 0.8);
    const halfWidth = length * 0.2;
    if (!isClearOfGlass(end.x, end.z, GRACILARIA.sway + halfWidth)) return;
    ribbons.push({ position: start, direction, length, halfWidth, root, reach });
    if (forksLeft === 0) return;

    const forks = random.chance(0.35) ? 3 : 2;
    for (let fork = 0; fork < forks; fork++) {
      const turnedAside = direction.clone();
      turnedAside.x += random.range(-0.7, 0.7);
      turnedAside.y += 0.15;
      turnedAside.z += random.range(-0.7, 0.7);
      grow(
        end,
        turnedAside.normalize(),
        length * GRACILARIA_SHRINK * random.range(0.8, 1.15),
        forksLeft - 1,
      );
    }
  };

  for (let stem = 0; stem < bush.stems; stem++) {
    const bearing = random.range(0, TAU);
    const start = root.clone();
    start.x += Math.cos(bearing) * 0.05;
    start.z += Math.sin(bearing) * 0.05;
    const direction = new THREE.Vector3(
      Math.cos(bearing) * 0.6,
      0.9,
      Math.sin(bearing) * 0.6,
    ).normalize();
    grow(start, direction, bush.jointLength, GRACILARIA_FORKS);
  }
  return root;
}

/**
 * Builds all the algae, in tank space.
 *
 * @returns {{ objects: THREE.InstancedMesh[],
 *   named: Array<{ sciName: string, position: THREE.Vector3, radius: number }> }}
 *   `named` holds one sphere for each bed, tuft and bush, for tap-to-identify.
 */
export function createAlgae() {
  const random = createSceneryRandom(41);
  const named = [];

  const blades = [];
  for (const bed of CAULERPA_BEDS) {
    plantCaulerpaBed(bed, random, blades);
    const middle = new THREE.Vector3(bed.x, groundHeight(bed.x, bed.z) + bed.length * 0.45, bed.z);
    named.push({
      sciName: CAULERPA.sciName,
      position: middle,
      radius: Math.max(bed.radius, bed.length * 0.45),
    });
  }

  const hairs = plantTurtleWeed(random);
  const tuft = TURTLE_WEED_TUFT;
  named.push({
    sciName: TURTLE_WEED.sciName,
    position: new THREE.Vector3(tuft.x, groundHeight(tuft.x, tuft.z, tuft.fromY) + 0.14, tuft.z),
    radius: 0.26,
  });

  const joints = [];
  for (const bush of GRACILARIA_BUSHES) {
    const root = growGracilaria(bush, random, joints);
    named.push({
      sciName: GRACILARIA.sciName,
      position: root.clone().setY(root.y + 0.2),
      radius: 0.3,
    });
  }

  const objects = [
    createRibbons(blades, createRibbonGeometry(BLADE_ROWS, bladeOutline, true), CAULERPA, random),
    createRibbons(hairs, createRibbonGeometry(HAIR_ROWS, hairOutline, false), TURTLE_WEED, random),
    createRibbons(
      joints,
      createRibbonGeometry(JOINT_ROWS, jointOutline, false),
      GRACILARIA,
      random,
    ),
  ];
  return { objects, named };
}
