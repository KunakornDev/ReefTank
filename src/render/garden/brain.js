/**
 * Brain coral (Platygyra daedalea): a low dome covered by a maze of winding
 * valleys, bright on their floors, between darker, finely ribbed walls.
 *
 * The maze is grown once into a small texture; the shader turns its heights
 * into colour and into the relief that lets the walls catch the light.
 */

import * as THREE from 'three';
import { TAU, clamp, lerp, smoothstep } from '../../util/math.js';
import { noise } from '../../util/noise.js';
import { createSceneryRandom } from '../../util/random.js';
import { MeshData, stitchFan, stitchGrid } from './shapes.js';
import { createTissue } from './tissue.js';

const DOME_RADIUS = 0.27;
/** The dome is a little wider than it is deep, and lower than a half ball. */
const DOME_STRETCH = new THREE.Vector3(1.1, 0.86, 1);
/** Its widest point stands this far above the seat, so the edge overhangs the sand. */
const DOME_LIFT = 0.06;
/** Angle from the top down to the edge: a little past the widest point, so the edge curls under. */
const DOME_SWEEP = 1.9;
const DOME_RINGS = 22;
const DOME_SIDES = 72;

/** The maze grows on a grid this wide, then is enlarged for the texture. */
const MAZE_SIZE = 128;
const MAZE_ENLARGE = 2;
/** How many times the texture repeats across the dome. */
const MAZE_TILES = 2.3;
/** Radii of the two blurs that are compared, in grid cells: they set the width of the walls. */
const NEAR_RADIUS = 2;
const FAR_RADIUS = 3;
/** The maze settles within a few passes when every pass pushes this hard. */
const GROWTH_PASSES = 16;
const GROWTH_PUSH = 0.2;
/** How far, in texture cells, the ribs are combed up and down a wall. */
const RIB_REACH = 3;

const VALLEY_COLOR = 0x55cf8a;
const WALL_COLOR = 0x7a4a34;

const DECLARATIONS = /* glsl */ `
  // r: height, 0 in a valley .. 1 on the crest of a wall; g: fine ribs down the walls
  uniform sampler2D uMaze;
  uniform vec3 uValleyColor;
  uniform vec3 uWallColor;
`;

const SURFACE = /* glsl */ `
  vec2 maze = texture2D(uMaze, vPatch).rg;
  float wall = smoothstep(0.2, 0.62, maze.r);
  float ribs = (maze.g - 0.5) * wall * resolved(0.004);

  // Valley floors are bright, darker along the middle where the mouths lie;
  // the walls are dull, and worn paler along their crests.
  vec3 valley = uValleyColor * (0.6 + 0.4 * smoothstep(0.0, 0.2, maze.r));
  vec3 skeleton = mix(valley, uWallColor, wall);
  skeleton = mix(skeleton, uWallColor * 1.6, 0.5 * smoothstep(0.8, 1.0, maze.r));
  diffuseColor.rgb *= skeleton * (1.0 + 0.9 * ribs) * (0.85 + 0.3 * valueNoise(vWorld * 30.0));

  relief = (maze.r + 0.5 * ribs) * 0.024;
  glow = 1.0 - wall;
`;

const point = new THREE.Vector3();

/**
 * Blurs every line of a square grid that wraps at its edges: a running sum
 * `radius` cells either way. `step` is the distance between cells of a line
 * and `lineStep` between lines, so one function serves rows and columns.
 */
function blurLines(source, target, size, radius, step, lineStep) {
  const span = 2 * radius + 1;
  for (let line = 0; line < size; line++) {
    const cell = (i) => line * lineStep + ((i + size) % size) * step;
    let sum = 0;
    for (let i = -radius; i <= radius; i++) sum += source[cell(i)];
    for (let i = 0; i < size; i++) {
      target[cell(i)] = sum / span;
      sum += source[cell(i + radius + 1)] - source[cell(i - radius)];
    }
  }
}

/** A soft, round blur of a wrapping grid: rows then columns, twice over. */
function blur(source, target, scratch, size, radius) {
  blurLines(source, scratch, size, radius, 1, size);
  blurLines(scratch, target, size, radius, size, 1);
  blurLines(target, scratch, size, radius, 1, size);
  blurLines(scratch, target, size, radius, size, 1);
}

/**
 * Grows the maze. Every cell is pushed up where its close neighbourhood
 * stands higher than its wider one and down where it stands lower, over and
 * over, until random noise has sorted itself into walls and valleys of even
 * width, much as the coral's own growth does. Returns heights from -1 to 1
 * on a grid that wraps at its edges.
 */
function growMaze(size, random) {
  const field = Float32Array.from({ length: size * size }, () => random.range(-1, 1));
  const near = new Float32Array(field.length);
  const far = new Float32Array(field.length);
  const scratch = new Float32Array(field.length);

  for (let pass = 0; pass < GROWTH_PASSES; pass++) {
    blur(field, near, scratch, size, NEAR_RADIUS);
    blur(field, far, scratch, size, FAR_RADIUS);
    let low = Infinity;
    let high = -Infinity;
    for (let i = 0; i < field.length; i++) {
      field[i] += near[i] > far[i] ? GROWTH_PUSH : -GROWTH_PUSH;
      low = Math.min(low, field[i]);
      high = Math.max(high, field[i]);
    }
    for (let i = 0; i < field.length; i++) {
      field[i] = lerp(-1, 1, (field[i] - low) / (high - low));
    }
  }
  return field;
}

/** Enlarges a wrapping grid `factor` times, blending between its cells. */
function enlarge(field, size, factor) {
  const wide = size * factor;
  const out = new Float32Array(wide * wide);
  const cell = (x, y) => field[(y % size) * size + (x % size)];

  for (let y = 0; y < wide; y++) {
    const row = Math.floor(y / factor);
    const down = y / factor - row;
    for (let x = 0; x < wide; x++) {
      const column = Math.floor(x / factor);
      const along = x / factor - column;
      const upper = lerp(cell(column, row), cell(column + 1, row), along);
      const lower = lerp(cell(column, row + 1), cell(column + 1, row + 1), along);
      out[y * wide + x] = lerp(upper, lower, down);
    }
  }
  return out;
}

/**
 * The fine ribs (septa) that run down every wall of a brain coral: random
 * grain, smeared up and down the slope of the maze.
 */
function combRibs(heights, size, random) {
  const grain = Float32Array.from(heights, () => random.next());
  const ribs = new Float32Array(heights.length);
  const wrap = (i) => (i + size) % size;
  const heightAt = (x, y) => heights[wrap(y) * size + wrap(x)];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const slopeX = heightAt(x + 1, y) - heightAt(x - 1, y);
      const slopeY = heightAt(x, y + 1) - heightAt(x, y - 1);
      const steepness = Math.hypot(slopeX, slopeY) || 1;
      let sum = 0;
      for (let step = -RIB_REACH; step <= RIB_REACH; step++) {
        const sampleX = wrap(Math.round(x + (slopeX / steepness) * step));
        const sampleY = wrap(Math.round(y + (slopeY / steepness) * step));
        sum += grain[sampleY * size + sampleX];
      }
      ribs[y * size + x] = sum / (2 * RIB_REACH + 1);
    }
  }
  return ribs;
}

/** The maze as a texture: red holds the height, green the ribs. */
function createMazeTexture() {
  const random = createSceneryRandom(5);
  const size = MAZE_SIZE * MAZE_ENLARGE;
  const coarse = enlarge(growMaze(MAZE_SIZE, random), MAZE_SIZE, MAZE_ENLARGE);
  const heights = new Float32Array(coarse.length);
  blur(coarse, heights, new Float32Array(coarse.length), size, MAZE_ENLARGE);
  const ribs = combRibs(heights, size, random);

  const data = new Uint8Array(size * size * 2);
  for (let i = 0; i < heights.length; i++) {
    data[i * 2] = clamp(heights[i] * 0.62 + 0.5, 0, 1) * 255;
    // Smearing flattens the grain toward its mean; stretch it back out.
    data[i * 2 + 1] = clamp(0.5 + (ribs[i] - 0.5) * 2.4, 0, 1) * 255;
  }

  const texture = new THREE.DataTexture(data, size, size, THREE.RGFormat, THREE.UnsignedByteType);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

/**
 * A lumpy dome, built in rings from the top down. Its `uv` spreads the
 * texture evenly from the top, so the maze is nowhere stretched along the
 * way down.
 */
function createDomeGeometry() {
  const mesh = new MeshData();
  const shade = new THREE.Color();

  const addVertex = (sweep, turn) => {
    point.set(Math.sin(sweep) * Math.cos(turn), Math.cos(sweep), Math.sin(sweep) * Math.sin(turn));
    const lumps = 1 + 0.14 * (noise(point.x * 2.1 + 4, point.y * 2.1, point.z * 2.1) - 0.5);
    point.multiplyScalar(DOME_RADIUS * lumps).multiply(DOME_STRETCH);
    point.y += DOME_LIFT;

    // Little light reaches the underside of the edge.
    shade.setScalar(lerp(0.4, 1, smoothstep(1.8, 1.1, sweep)));
    const spread = (0.5 * MAZE_TILES * sweep) / DOME_SWEEP;
    return mesh.add(point, shade, 0, 0.5 + spread * Math.cos(turn), 0.5 + spread * Math.sin(turn));
  };

  const top = addVertex(0, 0);
  const firstRing = mesh.vertexCount;
  for (let ring = 1; ring <= DOME_RINGS; ring++) {
    for (let side = 0; side < DOME_SIDES; side++) {
      addVertex((ring / DOME_RINGS) * DOME_SWEEP, (side / DOME_SIDES) * TAU);
    }
  }
  stitchFan(mesh.indices, firstRing, DOME_SIDES, top);
  stitchGrid(mesh.indices, firstRing, DOME_RINGS, DOME_SIDES, { wrap: true, flip: true });
  return mesh.toGeometry();
}

/**
 * Builds the colony around its own origin.
 *
 * @returns {THREE.Mesh}
 */
export function createBrain() {
  const material = createTissue({
    key: 'brain',
    surface: SURFACE,
    declarations: DECLARATIONS,
    fluorescence: 0.26,
    uniforms: {
      uMaze: { value: createMazeTexture() },
      uValleyColor: { value: new THREE.Color(VALLEY_COLOR) },
      uWallColor: { value: new THREE.Color(WALL_COLOR) },
    },
  });
  const coral = new THREE.Mesh(createDomeGeometry(), material);
  coral.castShadow = true;
  coral.receiveShadow = true;
  return coral;
}
