/**
 * Empty snail shells, and the shell the hermit crab wears.
 *
 * Every shell is the same curve at heart: an opening that grows by a fixed
 * factor each time it turns once round an axis while sliding along it (the
 * logarithmic helico-spiral of Moseley and Raup). Four sets of numbers give
 * four species-like forms. Because each turn overlaps the one before, the
 * seams between turns come out as real grooves.
 *
 * Shell space: the axis is +Y with the tip of the spire at the origin, and the
 * shell grows clockwise seen from the tip, as nearly all real snails do. The
 * opening lies near the XY plane on the +X side and faces +Z.
 */

import * as THREE from 'three';
import { TAU, clamp, lerp, smoothstep } from '../../util/math.js';
import { noiseUniforms, submerge } from '../water.js';
import { paintShellTextures } from './shellTextures.js';

export const SHELL_COUNT = 4;

/**
 * The four forms. Lengths are in units of the finished shell before it is
 * scaled; angles are radians in the plane through the axis, 0 pointing away
 * from the axis and a quarter turn pointing at the tip of the spire.
 *
 * - `turns`       how many times the tube winds from tip to lip
 * - `growth`      how much bigger each turn is than the one before
 * - `centre`      middle of the tube at the lip: distance from the axis, depth below the tip
 * - `reach`       half-size of the tube at the lip: across and along the axis
 * - `squareness`  2 is an ellipse; more gives flat sides and a flat base
 * - `lean`        tilt of the tube's cross-section
 * - `spout`       the notch the snail's siphon lay in
 * - `ribs`        folds that run from seam to seam, `count` to a turn
 * - `detail`      rings per rib on the last turn, the one before, and so on
 * - `lip`         thickening at the rim, wall thickness, how far the rim leans forward
 * - `size`        long side as a share of the nominal length, so one crab fits all four
 * - `rest`        the side an empty shell first comes to lie on, before it settles
 */
const SPECIES = [
  {
    name: 'cerith',
    turns: 9.4,
    growth: 1.235,
    centre: { out: 0.085, down: 0.79 },
    reach: { out: 0.112, down: 0.172 },
    squareness: 2.5,
    lean: -0.1,
    spout: { toward: -1.95, length: 0.32, width: 0.3 },
    ribs: { count: 13, height: 0.05, sharpness: 1.4 },
    detail: [4, 2, 2, 1],
    lip: { flare: 0.05, wall: 0.09, slant: 0.42, varix: 0 },
    size: 1,
    rest: { roll: 2.1 },
  },
  {
    name: 'top shell',
    turns: 6.6,
    growth: 1.55,
    centre: { out: 0.262, down: 0.735 },
    reach: { out: 0.3, down: 0.215 },
    squareness: 3.6,
    lean: -0.42,
    spout: null,
    ribs: { count: 16, height: 0.035, sharpness: 1 },
    detail: [3, 2, 1],
    lip: { flare: 0.02, wall: 0.07, slant: 0.2, varix: 0 },
    size: 0.6,
    rest: { roll: 2.6 },
  },
  {
    name: 'nassa',
    turns: 6.6,
    growth: 1.42,
    centre: { out: 0.138, down: 0.7 },
    reach: { out: 0.2, down: 0.265 },
    squareness: 2.2,
    lean: -0.06,
    spout: { toward: -1.9, length: 0.22, width: 0.26 },
    ribs: { count: 12, height: 0.085, sharpness: 1.7 },
    detail: [4, 2, 2, 1],
    lip: { flare: 0.04, wall: 0.13, slant: 0.3, varix: 0.09 },
    size: 0.66,
    rest: { roll: 2.2 },
  },
  {
    name: 'moon snail',
    turns: 3.9,
    growth: 2.35,
    centre: { out: 0.25, down: 0.52 },
    reach: { out: 0.36, down: 0.4 },
    squareness: 2.15,
    lean: 0.12,
    spout: null,
    ribs: null,
    detail: [44, 30, 20, 14],
    lip: { flare: 0.015, wall: 0.06, slant: 0.34, varix: 0 },
    size: 0.52,
    rest: { roll: 2.5 },
  },
];

/** How far into the opening the inside is modelled, in turns. */
const INSIDE_DEPTH = 0.34;
/** Rings across the rounded rim. */
const RIM_RINGS = 3;

const bell = (x) => Math.exp(-x * x);

/** Smallest signed difference between two angles. */
function angleBetween(a, b) {
  const difference = (a - b) % TAU;
  if (difference > Math.PI) return difference - TAU;
  if (difference < -Math.PI) return difference + TAU;
  return difference;
}

/** Evenly spaced values from `from` to `to`, both included. */
function between(from, to, steps) {
  const values = [];
  for (let i = 0; i <= steps; i++) values.push(lerp(from, to, i / steps));
  return values;
}

/** Radius of the smooth cross-section of the tube, seen from its middle. */
function outline(species, angle) {
  const { reach, squareness, lean, spout } = species;
  const across = Math.abs(Math.cos(angle - lean)) / reach.out;
  const along = Math.abs(Math.sin(angle - lean)) / reach.down;
  const radius = (across ** squareness + along ** squareness) ** (-1 / squareness);
  if (!spout) return radius;
  return radius * (1 + spout.length * bell(angleBetween(angle, spout.toward) / spout.width));
}

/**
 * The angles that matter on the cross-section: where it meets the axis on the
 * spire side, where it comes out from under the turn before (the upper seam)
 * and where the next turn covers it (the lower seam).
 */
function findSeams(species) {
  const { centre, growth } = species;
  const step = 0.004;
  const pointAt = (angle) => {
    const radius = outline(species, angle);
    return [centre.out + radius * Math.cos(angle), -centre.down + radius * Math.sin(angle)];
  };
  const isInside = (x, y) => {
    const dx = x - centre.out;
    const dy = y + centre.down;
    return Math.hypot(dx, dy) < outline(species, Math.atan2(dy, dx));
  };

  let axis = Math.PI / 2;
  while (axis < Math.PI && pointAt(axis)[0] > 0) axis += step;

  let upper = axis;
  for (; upper > -Math.PI / 2; upper -= step) {
    const [x, y] = pointAt(upper);
    if (!isInside(x * growth, y * growth)) break;
  }

  let lower = upper - step;
  for (; lower > -Math.PI; lower -= step) {
    const [x, y] = pointAt(lower);
    if (isInside(x / growth, y / growth)) break;
  }
  return { axis, upper, lower };
}

/** Builds the function that places any point of one species' shell. */
function createSurface(species, seams) {
  const { centre, growth, ribs, lip, reach } = species;

  /** Height of the folds: none at the seams, most in the middle of a turn. */
  const ribHeight = (turn, angle) => {
    if (!ribs) return 0;
    const wave = (0.5 + 0.5 * Math.cos(turn * TAU * ribs.count)) ** ribs.sharpness;
    const span =
      smoothstep(seams.upper + 0.05, seams.upper - 0.35, angle) *
      smoothstep(seams.lower - 0.9, seams.lower + 0.1, angle);
    return ribs.height * wave * span;
  };

  /**
   * `turn` counts turns from the lip (0) back toward the tip (negative);
   * `inset` goes from 0 on the outside to 1 on the inside of the wall.
   */
  return function place(turn, angle, inset, out) {
    const radiusSmooth = outline(species, angle);
    const nearLip = smoothstep(-0.26, 0, turn);
    // The rim does not end square: its spire end runs a little further on.
    const leaning =
      turn + lip.slant * nearLip * ((radiusSmooth * Math.sin(angle)) / reach.down) * 0.16;
    const scale = growth ** leaning * (1 + lip.flare * smoothstep(-0.14, 0, turn));
    const thickened = lip.varix * bell((turn + 0.05) / 0.035);
    const radius =
      radiusSmooth *
      (1 + (ribHeight(leaning, angle) + thickened) * (1 - inset)) *
      (1 - lip.wall * inset);
    const fromAxis = scale * (centre.out + radius * Math.cos(angle));
    const height = scale * (-centre.down + radius * Math.sin(angle));
    const around = leaning * TAU;
    return out.set(fromAxis * Math.cos(around), height, fromAxis * Math.sin(around));
  };
}

/** Collects vertices and faces, one grid of points at a time. */
function createMeshData() {
  const data = { position: [], normal: [], uv: [], color: [], age: [], index: [] };
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();

  /**
   * Adds a `rows` by `columns` grid. `vertexAt(row, column, vertex)` fills in
   * position, uv, color and age, and the normal when `ownNormals` is false.
   */
  function addGrid(rows, columns, vertexAt, ownNormals = false) {
    const first = data.position.length / 3;
    const vertex = {
      position: new THREE.Vector3(),
      normal: new THREE.Vector3(),
      uv: new THREE.Vector2(),
      color: new THREE.Color(),
      age: 0,
    };
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        vertex.normal.set(0, 0, 0);
        vertexAt(row, column, vertex);
        data.position.push(vertex.position.x, vertex.position.y, vertex.position.z);
        data.normal.push(vertex.normal.x, vertex.normal.y, vertex.normal.z);
        data.uv.push(vertex.uv.x, vertex.uv.y);
        data.color.push(vertex.color.r, vertex.color.g, vertex.color.b);
        data.age.push(vertex.age);
      }
    }
    const at = (row, column) => first + row * columns + column;
    for (let row = 0; row < rows - 1; row++) {
      for (let column = 0; column < columns - 1; column++) {
        data.index.push(at(row, column), at(row + 1, column), at(row, column + 1));
        data.index.push(at(row + 1, column), at(row + 1, column + 1), at(row, column + 1));
      }
    }
    if (ownNormals) smoothNormals(first, rows * columns, (rows - 1) * (columns - 1) * 6);
  }

  /** Averages face normals over the last grid added. */
  function smoothNormals(first, count, indexCount) {
    const { position, normal, index } = data;
    for (let i = index.length - indexCount; i < index.length; i += 3) {
      a.fromArray(position, index[i] * 3);
      b.fromArray(position, index[i + 1] * 3).sub(a);
      c.fromArray(position, index[i + 2] * 3).sub(a);
      b.cross(c);
      for (let corner = 0; corner < 3; corner++) {
        const n = index[i + corner] * 3;
        normal[n] += b.x;
        normal[n + 1] += b.y;
        normal[n + 2] += b.z;
      }
    }
    for (let i = first; i < first + count; i++) {
      a.fromArray(normal, i * 3)
        .normalize()
        .toArray(normal, i * 3);
    }
  }

  return { data, addGrid };
}

/** Rings along one species' spiral, from the tip to the lip, as turn counts. */
function ringTurns(species) {
  const { turns, ribs, detail } = species;
  const rings = [0];
  for (let whorl = 0; whorl < turns; whorl++) {
    const density = detail[Math.min(whorl, detail.length - 1)];
    const steps = ribs ? density * ribs.count : density;
    for (let step = 1; step <= steps; step++) {
      const turn = -whorl - step / steps;
      if (turn > -turns) rings.push(turn);
    }
  }
  rings.push(-turns);
  return rings.reverse();
}

/** Builds one species: geometry in shell space, scaled to its long side. */
function buildGeometry(species) {
  const seams = findSeams(species);
  const place = createSurface(species, seams);
  const { data, addGrid } = createMeshData();
  const { turns, lip } = species;

  // Most points go where the shell shows: between the two seams.
  const hiddenAbove = [seams.axis, lerp(seams.axis, seams.upper, 0.55)];
  const band = between(seams.upper, seams.lower, 7);
  const spireAngles = [...hiddenAbove, ...band, seams.lower - 0.45];
  const base = between(seams.lower - 0.45, seams.axis - TAU, 15).slice(1);
  const loopAngles = [...spireAngles, ...base];

  const rings = ringTurns(species);
  const lastTurn = rings.findIndex((turn) => turn >= -1);
  const spireRings = rings.slice(0, lastTurn + 1);
  const bodyRings = rings.slice(lastTurn);

  const before = new THREE.Vector3();
  const after = new THREE.Vector3();
  const alongTube = new THREE.Vector3();
  const aroundTube = new THREE.Vector3();
  const chalk = new THREE.Color(0xffffff);

  /** A point of the outside, with the true normal of the folded surface. */
  const outside = (turn, angle, vertex) => {
    place(turn, angle, 0, vertex.position);
    const e = 0.002;
    aroundTube.subVectors(place(turn, angle + e, 0, after), place(turn, angle - e, 0, before));
    alongTube.subVectors(place(turn + e, angle, 0, after), place(turn - e, angle, 0, before));
    vertex.normal.crossVectors(aroundTube, alongTube);
    if (vertex.normal.lengthSq() < 1e-16) vertex.normal.set(0, 1, 0);
    vertex.normal.normalize();
    vertex.uv.set(turn, (seams.axis - angle) / TAU);
    vertex.age = clamp(-turn / turns, 0, 1);
    // A little shade in the groove where two turns meet.
    const groove = bell(angleBetween(angle, seams.upper) / 0.1);
    vertex.color.copy(chalk).multiplyScalar(1 - 0.3 * groove);
  };

  addGrid(spireRings.length, spireAngles.length, (row, column, vertex) => {
    // The very first ring closes to a point, which seals the tip.
    const angle = row === 0 ? seams.axis : spireAngles[column];
    outside(spireRings[row], angle, vertex);
  });
  addGrid(bodyRings.length, loopAngles.length, (row, column, vertex) => {
    outside(bodyRings[row], loopAngles[column], vertex);
  });

  // The rim, rounded, and the inside as far as the eye can follow it.
  const plainRow = 0.955;
  const lipColor = new THREE.Color(0xf3e6d2);
  const throatColor = new THREE.Color(0x6b4630);
  const darkColor = new THREE.Color(0x0a0706);

  addGrid(
    RIM_RINGS + 1,
    loopAngles.length,
    (row, column, vertex) => {
      const inset = row / RIM_RINGS;
      const bulge = 0.012 * Math.sin(inset * Math.PI);
      place(bulge, loopAngles[column], inset, vertex.position);
      vertex.uv.set(0, plainRow);
      vertex.color.copy(lipColor).lerp(throatColor, inset * 0.35);
      vertex.age = 0;
    },
    true,
  );

  const insideRings = between(0, -INSIDE_DEPTH, 9);
  addGrid(
    insideRings.length + 1,
    loopAngles.length,
    (row, column, vertex) => {
      const closing = row === insideRings.length;
      const turn = insideRings[Math.min(row, insideRings.length - 1)];
      // The last row gathers at the middle of the tube and shuts the dark end.
      place(turn, loopAngles[column], closing ? 1 / lip.wall : 1, vertex.position);
      const depth = -turn / INSIDE_DEPTH;
      vertex.uv.set(turn, plainRow);
      vertex.color.copy(lipColor).lerp(throatColor, smoothstep(0, 0.25, depth));
      vertex.color.lerp(darkColor, smoothstep(0.12, 0.8, depth));
      vertex.age = 0;
    },
    true,
  );

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(data.position, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(data.normal, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(data.uv, 2));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(data.color, 3));
  geometry.setAttribute('age', new THREE.Float32BufferAttribute(data.age, 1));
  geometry.setIndex(data.index);

  // Scale so that the long side is `size`, and note where the opening is.
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const longSide = Math.max(box.max.y - box.min.y, box.max.x - box.min.x, box.max.z - box.min.z);
  const scale = species.size / longSide;
  geometry.scale(scale, scale, scale);
  geometry.computeBoundingSphere();

  const opening = place(0, 0, 1 / lip.wall, new THREE.Vector3()).multiplyScalar(scale);
  const openingRadius = ((species.reach.out + species.reach.down) / 2) * (1 - lip.wall) * scale;
  return { geometry, seams, opening, openingRadius };
}

/** How fine each noise is: three for the crust, one for the green film, one for the crust's colour. */
const SHELL_NOISES = [1, 2.7, 9, [0.6, 5], 6];

const SHELL_GLSL = {
  vertexHead: /* glsl */ `
    attribute float age;
    varying float vAge;
    varying vec3 vShell;
  `,
  vertex: /* glsl */ `
    vAge = age;
    vShell = position;
  `,
  fragmentHead: /* glsl */ `
    uniform float uShellSeed;
    varying float vAge;
    varying vec3 vShell;
  `,
  // Years in a reef tank: the old turns go chalky, pink and purple coralline
  // algae crusts over them, and a green film settles where nothing scrapes.
  noisesAt: 'vShell * 7.0 + uShellSeed',
  noiseRoom: SHELL_NOISES.length,
  albedo: /* glsl */ `
    float crustNoise = noises[0] * 0.5 + noises[1] * 0.32 + noises[2] * 0.18;
    float weathered = smoothstep(0.0, 0.03, vAge);
    float crust = smoothstep(0.63, 0.68, crustNoise + vAge * 0.16) * weathered;
    float film = smoothstep(0.4, 0.8, noises[3]) * weathered;
    float chalky = smoothstep(0.62, 1.0, vAge + (crustNoise - 0.5) * 0.3);

    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.71, 0.66), chalky * 0.6);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.74, 0.42), film * 0.45);
    vec3 coralline = mix(vec3(0.3, 0.13, 0.24), vec3(0.56, 0.3, 0.4), noises[4]);
    diffuseColor.rgb = mix(diffuseColor.rgb, coralline, crust * 0.88);
  `,
  emissive: /* glsl */ `
    roughnessFactor = mix(roughnessFactor, 0.9, max(crust, chalky * 0.7));
  `,
};

function buildMaterial(species, index, seams) {
  const { pigment, relief } = paintShellTextures(index, species, seams);
  const material = new THREE.MeshPhysicalMaterial({
    map: pigment,
    normalMap: relief,
    normalScale: new THREE.Vector2(1, 1),
    vertexColors: true,
    roughness: 0.42,
    clearcoat: 0.45,
    clearcoatRoughness: 0.35,
  });
  return submerge(material, {
    key: 'shell',
    uniforms: { uShellSeed: { value: index * 13.7 }, ...noiseUniforms(SHELL_NOISES) },
    ...SHELL_GLSL,
  });
}

/**
 * Finds how an empty shell comes to rest: starting on a given side, it keeps
 * rocking whichever way lowers its centre until no small turn lowers it more.
 * Returns the rotation and the height of the centre above the ground.
 */
function settle(geometry, firstSide) {
  const position = geometry.attributes.position;
  const points = [];
  const centre = new THREE.Vector3();
  for (let i = 0; i < position.count; i += 3) {
    const point = new THREE.Vector3().fromBufferAttribute(position, i);
    points.push(point);
    centre.add(point);
  }
  centre.divideScalar(points.length);

  const turned = new THREE.Vector3();
  const centreHeight = (rotation) => {
    let lowest = Infinity;
    for (const point of points) {
      lowest = Math.min(lowest, turned.copy(point).applyQuaternion(rotation).y);
    }
    return turned.copy(centre).applyQuaternion(rotation).y - lowest;
  };

  const rotation = firstSide.clone();
  const trial = new THREE.Quaternion();
  const nudge = new THREE.Quaternion();
  const axes = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 1)];
  let height = centreHeight(rotation);
  for (let step = 0.2; step > 0.002; step *= 0.7) {
    for (let again = 0; again < 4; again++) {
      for (const axis of axes) {
        for (const direction of [-1, 1]) {
          nudge.setFromAxisAngle(axis, step * direction);
          trial.multiplyQuaternions(nudge, rotation);
          const trialHeight = centreHeight(trial);
          if (trialHeight < height - 1e-6) {
            height = trialHeight;
            rotation.copy(trial);
          }
        }
      }
    }
  }
  return { rotation, centre, height };
}

const models = [];

/** Geometry, material and resting pose of one species, built on first use. */
function modelOf(index) {
  if (!models[index]) {
    const species = SPECIES[index];
    const { geometry, seams, opening, openingRadius } = buildGeometry(species);
    const material = buildMaterial(species, index, seams);

    // On its side: the spire level with the ground, then turned to one flank.
    const firstSide = new THREE.Quaternion()
      .setFromAxisAngle(new THREE.Vector3(0, 0, 1), species.rest.roll)
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2));
    const rest = settle(geometry, firstSide);
    models[index] = { geometry, material, opening, openingRadius, rest };
  }
  return models[index];
}

function createShellMesh(model) {
  const mesh = new THREE.Mesh(model.geometry, model.material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * An empty shell lying the way it would come to rest on the sand.
 *
 * @param {number} index  which of the `SHELL_COUNT` species, 0 cerith, 1 top shell, 2 nassa, 3 moon snail
 * @param {object} options
 * @param {number} options.length  nominal length in tank units: the length of the cerith.
 *   The squatter species are smaller, so that the same crab fits all of them.
 * @returns {THREE.Object3D} origin at the point of contact with the ground, +Y up
 */
export function createShell(index, { length }) {
  const model = modelOf(index);
  const { rotation, centre, height } = model.rest;
  const mesh = createShellMesh(model);
  mesh.quaternion.copy(rotation);
  mesh.scale.setScalar(length);
  // Centre over the origin, and let the sand take a little of the weight.
  mesh.position.copy(centre).applyQuaternion(rotation).multiplyScalar(-length);
  mesh.position.y += (height - 0.035 * SPECIES[index].size) * length;

  const shell = new THREE.Group();
  shell.add(mesh);
  return shell;
}

/** Turns shell space so that the spire trails behind and the opening faces down. */
const CARRIED = new THREE.Quaternion().setFromRotationMatrix(
  new THREE.Matrix4().makeBasis(
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(0, -1, 0),
  ),
);

/**
 * A shell placed for a hermit crab to wear.
 *
 * @param {number} index  species, as for `createShell`
 * @param {object} options
 * @param {number} options.length  nominal length in tank units
 * @returns {THREE.Object3D} origin at the middle of the opening; the opening faces -Y and the
 *   spire points along -Z, so a crab facing +Z has the shell behind it. `userData.openingRadius`
 *   is the half-width of the opening in tank units.
 */
export function createWornShell(index, { length }) {
  const model = modelOf(index);
  const mesh = createShellMesh(model);
  mesh.quaternion.copy(CARRIED);
  mesh.scale.setScalar(length);
  mesh.position.copy(model.opening).applyQuaternion(CARRIED).multiplyScalar(-length);

  const shell = new THREE.Group();
  shell.add(mesh);
  shell.userData.openingRadius = model.openingRadius * length;
  return shell;
}
