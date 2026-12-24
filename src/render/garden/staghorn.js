/**
 * Staghorn coral (Acropora): branches studded with small tubular cups, each
 * branch ending in one pale growing tip, on a base that creeps over the rock.
 */

import * as THREE from 'three';
import { TAU, lerp, smoothstep } from '../../util/math.js';
import { noise } from '../../util/noise.js';
import { createSceneryRandom } from '../../util/random.js';
import { addEncrustingBase } from './encrusting.js';
import {
  GOLDEN_ANGLE,
  MeshData,
  UP,
  carryFrame,
  pointOnRing,
  stitchFan,
  stitchGrid,
} from './shapes.js';
import { createTissue } from './tissue.js';

/** Growth form and colours, by the `tint` named in the layout. */
const VARIETIES = {
  // Acropora tortuosa: short, twisting branches; deep violet-blue with pale blue tips.
  blue: {
    seed: 41,
    bodyColor: 0x3a2c9c,
    tipColor: 0xb9d4ff,
    limbs: 9,
    limbLength: 0.48,
    limbRadius: 0.066,
    spread: 1,
    wander: 0.2,
  },
  // Acropora yongei: longer, straighter branches; green with cream tips.
  green: {
    seed: 77,
    bodyColor: 0x2c8f55,
    tipColor: 0xf4efc9,
    limbs: 8,
    limbLength: 0.56,
    limbRadius: 0.058,
    spread: 0.8,
    wander: 0.11,
  },
};

/**
 * How a branch is built at each order of branching (0: the main limbs):
 * rings along it, sides around it, and the chance of a side branch at a ring.
 */
const ORDERS = [
  { steps: 7, sides: 8, forkChance: 0.5 },
  { steps: 5, sides: 7, forkChance: 0.3 },
  { steps: 4, sides: 6, forkChance: 0 },
];

/** A branch thins to this share of its starting radius at the tip, most of it near the end. */
const TIP_TAPER = 0.36;
/** Rings crowd a little toward the tip of a branch, where its shape and colour change. */
const TIP_CROWDING = 1.3;
/** A side branch starts this much thinner than the branch it buds from. */
const FORK_TAPER = 0.85;

/** Modelled cups per square tank unit of branch; the shader draws the smaller ones between them. */
const CUP_DENSITY = 540;
const CUP_SIDES = 5;
/** Height of a cup, as a multiple of the radius of its foot. */
const CUP_HEIGHT = 1.7;

/** The cup at the very tip of a branch is the one that grows: longer than the rest. */
const AXIAL_STRETCH = 1.5;

const BRANCH_SURFACE = /* glsl */ `
  // Between the modelled cups the skin is crowded with smaller ones, each a
  // raised lip round a dark pit. They sit on a loose lattice through space;
  // the branch cuts through it, so they come out in uneven sizes.
  vec3 lattice = vWorld * 58.0;
  vec3 cell = floor(lattice);
  vec3 nudge = vec3(hash31(cell), hash31(cell + 17.0), hash31(cell + 43.0)) - 0.5;
  float toCup = length(lattice - cell - 0.5 - 0.4 * nudge);
  float seen = resolved(0.012);
  float lip = smoothstep(0.44, 0.3, toCup) * smoothstep(0.1, 0.24, toCup) * seen;
  float pit = smoothstep(0.2, 0.08, toCup) * seen;

  float grain = valueNoise(vWorld * 30.0);
  diffuseColor.rgb *= (0.8 + 0.3 * grain) * (1.0 + 0.18 * lip - 0.55 * pit);
  relief = lip * 0.004 - pit * 0.004 + grain * 0.003;
`;

const CUP_SURFACE = /* glsl */ `
  // The hollow of a cup lies in shadow; its lip catches the light.
  diffuseColor.rgb *= gl_FrontFacing ? 0.7 + 0.3 * vPatch.y : 0.3;
`;

const point = new THREE.Vector3();
const outward = new THREE.Vector3();
const color = new THREE.Color();

/** 0 along most of a branch, rising to 1 at its pale growing tip. */
const tipness = (along) => smoothstep(0.8, 1, along) ** 1.5;

/**
 * Colour of the tissue at a point: paler toward a tip, darker low in the
 * colony where little light reaches. Returns a scratch colour; copy it to keep it.
 */
function tissueColor(colony, along, height) {
  const shade = 0.55 + 0.45 * smoothstep(-0.05, 0.3, height);
  return color.copy(colony.bodyColor).lerp(colony.tipColor, tipness(along)).multiplyScalar(shade);
}

/** Lays out the centre line of one branch: a list of rings from foot to tip. */
function traceBranch(colony, start, heading, length, radius, steps) {
  const { random, variety } = colony;
  const rings = [];
  const centre = start.clone();
  const axis = heading.clone();

  for (let step = 0; step <= steps; step++) {
    const along = 1 - (1 - step / steps) ** TIP_CROWDING;
    if (step > 0) {
      // Wander a little, and keep turning up toward the light.
      axis.x += random.range(-1, 1) * variety.wander;
      axis.z += random.range(-1, 1) * variety.wander;
      axis.y += 0.09;
      axis.normalize();
      centre.addScaledVector(axis, (along - rings.at(-1).along) * length);
    }

    const ring = {
      along,
      centre: centre.clone(),
      axis: axis.clone(),
      side: new THREE.Vector3(),
      other: new THREE.Vector3(),
      radius: radius * lerp(1, TIP_TAPER, along ** 1.6) * random.range(0.93, 1.07),
    };
    carryFrame(ring.axis, rings.at(-1)?.side, ring.side, ring.other);
    rings.push(ring);
  }
  return rings;
}

/**
 * The ring a `fraction` of the way from the first ring of a branch to the
 * last, blended from its two neighbours.
 */
function ringAt(rings, fraction, out) {
  const place = fraction * (rings.length - 1);
  const index = Math.min(Math.floor(place), rings.length - 2);
  const blend = place - index;
  const from = rings[index];
  const to = rings[index + 1];

  out.along = lerp(from.along, to.along, blend);
  out.centre.lerpVectors(from.centre, to.centre, blend);
  out.axis.lerpVectors(from.axis, to.axis, blend).normalize();
  out.side.lerpVectors(from.side, to.side, blend).normalize();
  out.other.crossVectors(out.side, out.axis);
  out.radius = lerp(from.radius, to.radius, blend);
  return out;
}

/** Wraps the rings of a branch in a slightly lumpy skin and closes its tip. */
function skinBranch(colony, rings, sides) {
  const { mesh } = colony;
  const first = mesh.vertexCount;

  for (const ring of rings) {
    for (let side = 0; side < sides; side++) {
      pointOnRing(ring, (side / sides) * TAU, ring.radius, point);
      // Smooth noise pushes each point in or out from the centre line.
      const lumps = 0.88 + 0.24 * noise(point.x * 17, point.y * 17, point.z * 17);
      point.sub(ring.centre).multiplyScalar(lumps).add(ring.centre);
      mesh.add(point, tissueColor(colony, ring.along, point.y), tipness(ring.along));
    }
  }
  stitchGrid(mesh.indices, first, rings.length, sides, { wrap: true });

  const tip = rings.at(-1);
  point.copy(tip.centre).addScaledVector(tip.axis, tip.radius);
  const apex = mesh.add(point, colony.tipColor, 1);
  stitchFan(mesh.indices, apex - sides, sides, apex);
}

/**
 * Studs a branch with cups in a spiral, each leaning toward the tip, and
 * crowns the tip with the one long cup from which the branch grows.
 */
function studWithCups(colony, rings, length) {
  const { cups, random } = colony;
  const meanRadius = (rings[0].radius + rings.at(-1).radius) / 2;
  const count = Math.round(TAU * meanRadius * length * CUP_DENSITY);
  const firstTurn = random.range(0, TAU);
  const ring = {
    centre: new THREE.Vector3(),
    axis: new THREE.Vector3(),
    side: new THREE.Vector3(),
    other: new THREE.Vector3(),
  };

  for (let cup = 0; cup < count; cup++) {
    ringAt(rings, ((cup + random.next()) / count) * 0.95, ring);
    pointOnRing(ring, firstTurn + cup * GOLDEN_ANGLE, ring.radius * 0.9, point);
    outward.subVectors(point, ring.centre).normalize();
    cups.push({
      position: point.clone(),
      direction: outward.clone().addScaledVector(ring.axis, 0.8).normalize(),
      size: ring.radius * 0.19 + 0.003,
      stretch: 1,
      tint: tissueColor(colony, ring.along, point.y).lerp(colony.tipColor, 0.12).clone(),
    });
  }

  const tip = rings.at(-1);
  cups.push({
    position: tip.centre.clone().addScaledVector(tip.axis, tip.radius * 0.5),
    direction: tip.axis.clone(),
    size: tip.radius * 0.5,
    stretch: AXIAL_STRETCH,
    tint: colony.tipColor,
  });
}

/** Lets side branches bud from the rings of a branch, angled out and up. */
function forkBranch(colony, rings, length, order) {
  const { random } = colony;
  for (const ring of rings.slice(1, -2)) {
    if (!random.chance(ORDERS[order].forkChance)) continue;
    const bearing = random.range(0, TAU);
    const heading = ring.axis
      .clone()
      .multiplyScalar(0.8)
      .addScaledVector(ring.side, Math.cos(bearing) * 0.8)
      .addScaledVector(ring.other, Math.sin(bearing) * 0.8);
    // New growth heads for open water: up, and away from the middle of the colony.
    heading.x += ring.centre.x * 1.2;
    heading.y += 0.25;
    heading.z += ring.centre.z * 1.2;
    heading.normalize();
    growBranch(
      colony,
      ring.centre,
      heading,
      length * random.range(0.5, 0.75),
      ring.radius * FORK_TAPER,
      order + 1,
    );
  }
}

/** Grows one branch, with its cups and its side branches, into the colony. */
function growBranch(colony, start, heading, length, radius, order) {
  const { steps, sides } = ORDERS[order];
  const rings = traceBranch(colony, start, heading, length, radius, steps);
  skinBranch(colony, rings, sides);
  studWithCups(colony, rings, length);
  forkBranch(colony, rings, length, order);
}

/** The main limbs: most fan outward, every third stands up in the middle. */
function growLimbs(colony) {
  const { random, variety } = colony;
  for (let limb = 0; limb < variety.limbs; limb++) {
    const bearing = (limb / variety.limbs) * TAU + random.range(0, 0.5);
    const lean = (limb % 3 === 0 ? 0.25 : 0.85) * variety.spread;
    const start = new THREE.Vector3(Math.cos(bearing) * 0.09, -0.08, Math.sin(bearing) * 0.09);
    const heading = new THREE.Vector3(
      Math.cos(bearing) * lean,
      0.85,
      Math.sin(bearing) * lean,
    ).normalize();
    growBranch(
      colony,
      start,
      heading,
      variety.limbLength * random.range(0.85, 1.1),
      variety.limbRadius,
      0,
    );
  }
}

/** An open tube, a little narrower at the lip, with a radius of one unit at the foot. */
function createCupGeometry() {
  const mesh = new MeshData();
  const white = new THREE.Color(1, 1, 1);
  const levels = [
    { height: 0, radius: 1 },
    { height: CUP_HEIGHT, radius: 0.8 },
  ];
  levels.forEach(({ height, radius }, level) => {
    for (let side = 0; side < CUP_SIDES; side++) {
      const angle = (side / CUP_SIDES) * TAU;
      point.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
      mesh.add(point, white, level * 0.5, 0, level);
    }
  });
  stitchGrid(mesh.indices, 0, levels.length, CUP_SIDES, { wrap: true });
  return mesh.toGeometry();
}

/** All the modelled cups of a colony as one instanced mesh. */
function createCups(cups) {
  const material = createTissue({
    key: 'staghorn-cup',
    surface: CUP_SURFACE,
    fluorescence: 0.4,
    parameters: { side: THREE.DoubleSide },
  });
  const mesh = new THREE.InstancedMesh(createCupGeometry(), material, cups.length);
  const matrix = new THREE.Matrix4();
  const orientation = new THREE.Quaternion();
  const scale = new THREE.Vector3();

  cups.forEach(({ position, direction, size, stretch, tint }, index) => {
    orientation.setFromUnitVectors(UP, direction);
    scale.set(size, size * stretch, size);
    mesh.setMatrixAt(index, matrix.compose(position, orientation, scale));
    mesh.setColorAt(index, tint);
  });
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds one colony around its own origin.
 *
 * @param {object} seat  where it stands, from `findSeat`
 * @param {{ tint: 'blue' | 'green' }} coral  its entry in the layout
 * @returns {THREE.Group}
 */
export function createStaghorn(seat, { tint }) {
  const variety = VARIETIES[tint];
  const colony = {
    variety,
    random: createSceneryRandom(variety.seed),
    bodyColor: new THREE.Color(variety.bodyColor),
    tipColor: new THREE.Color(variety.tipColor),
    mesh: new MeshData(),
    cups: [],
  };

  growLimbs(colony);
  addEncrustingBase(colony.mesh, seat, {
    radius: 0.24,
    thickness: 0.03,
    seed: variety.seed,
    edgeGlow: 0.4,
    colorAt: (fraction) =>
      color
        .copy(colony.bodyColor)
        .multiplyScalar(0.75)
        .lerp(colony.tipColor, smoothstep(0.75, 1, fraction) * 0.6),
  });

  const branches = new THREE.Mesh(
    colony.mesh.toGeometry(),
    createTissue({ key: 'staghorn-branch', surface: BRANCH_SURFACE, fluorescence: 0.4 }),
  );
  branches.castShadow = true;
  branches.receiveShadow = true;

  return new THREE.Group().add(branches, createCups(colony.cups));
}
