/**
 * Toadstool leather coral (Sarcophyton glaucum): a smooth stalk carrying a
 * wide cap with a folded rim, its top covered in fine polyps.
 */

import * as THREE from 'three';
import { TAU, smoothstep } from '../../util/math.js';
import { createSceneryRandom } from '../../util/random.js';
import { GOLDEN_ANGLE, MeshData, stitchFan, stitchGrid } from './shapes.js';
import { createTentacles } from './tentacles.js';
import { createTissue } from './tissue.js';

const CAP_RADIUS = 0.43;
const SIDES = 64;

/**
 * The outline that is turned about the axis, as [radius, height] from the
 * foot up the stalk, out under the cap and round its rim.
 */
const UNDERSIDE = [
  [0.2, -0.2],
  [0.15, -0.08],
  [0.125, 0.08],
  [0.13, 0.22],
  [0.18, 0.31],
  [0.28, 0.36],
  [0.38, 0.39],
  [0.43, 0.41],
  [0.44, 0.43],
];
/** Radii of the rings across the top of the cap, from the rim to near the middle. */
const TOP_RADII = [0.425, 0.36, 0.28, 0.2, 0.11];

/** The rim rises and dips in this many folds. */
const FOLDS = 5;

const POLYPS = 700;
/** Rings along a polyp: its foot, the neck under the tip, the widest part of the tip. */
const POLYP_STATIONS = [0, 0.6, 0.86];
/** How far a polyp's tip is carried by the current, in tank units. */
const POLYP_SWAY = 0.01;

const STALK_COLOR = 0xcbb08c;
const CAP_COLOR = 0xb99a6e;
const POLYP_STALK_COLOR = 0xb89a6a;
const POLYP_TIP_COLOR = 0xf6f1c8;

const SURFACE = /* glsl */ `
  // vPatch: under the cap and down the stalk, a unit vector that points round
  // the axis; nothing on top. Leather: faint wrinkles down the stalk and out
  // under the cap, and a fine, even grain all over.
  float around = atan(vPatch.y, vPatch.x + 1e-5);
  float blotches = valueNoise(vWorld * 9.0);
  float wrinkles = sin(around * 30.0 + 12.0 * blotches) + 0.6 * sin(around * 13.0 - 9.0 * blotches);
  wrinkles *= length(vPatch) * resolved(0.014);
  float grain = valueNoise(vWorld * 70.0) * resolved(0.012);
  diffuseColor.rgb *= 0.8 + 0.02 * wrinkles + 0.14 * grain + 0.2 * blotches;
  relief = wrinkles * 0.0005 + grain * 0.003;
`;

const point = new THREE.Vector3();
const color = new THREE.Color();

/** Height of the cap's upper surface before it is folded: slightly dished. */
const topHeight = (radius) => 0.42 + 0.03 * smoothstep(0, 0.38, radius);

/** How far the folds lift or drop the cap at a point: nothing over the stalk, most at the rim. */
function foldHeight(x, z) {
  const angle = Math.atan2(z, x);
  const strength = smoothstep(0.16, CAP_RADIUS, Math.hypot(x, z));
  return (Math.sin(angle * FOLDS + 0.6) * 0.075 + Math.sin(angle * 3 + 2) * 0.03) * strength;
}

/** A point of the unfolded outline, turned to `angle` and then folded. */
function foldedPoint(radius, height, angle, out) {
  // Where the rim dips it also draws in a little, as real folds do.
  const pinch = 1 + 0.05 * Math.sin(angle * FOLDS + 0.6) * smoothstep(0.16, CAP_RADIUS, radius);
  out.set(Math.cos(angle) * radius * pinch, 0, Math.sin(angle) * radius * pinch);
  out.y = height + foldHeight(out.x, out.z);
  return out;
}

/** The stalk and cap as one skin. */
function createBodyGeometry() {
  const mesh = new MeshData();
  const stalkColor = new THREE.Color(STALK_COLOR);
  const capColor = new THREE.Color(CAP_COLOR);
  const outline = [...UNDERSIDE, ...TOP_RADII.map((radius) => [radius, topHeight(radius)])];

  outline.forEach(([radius, height], level) => {
    const onTop = level >= UNDERSIDE.length;
    // Wrinkles show on the stalk and the underside only: on top, the uv pair is left empty.
    const wrinkled = onTop ? 0 : 1;
    color.copy(stalkColor).lerp(capColor, smoothstep(0.2, 0.4, height));
    for (let side = 0; side < SIDES; side++) {
      const angle = (side / SIDES) * TAU;
      foldedPoint(radius, height, angle, point);
      mesh.add(
        point,
        color,
        onTop ? 0.5 : 0.15,
        wrinkled * Math.cos(angle),
        wrinkled * Math.sin(angle),
      );
    }
  });
  stitchGrid(mesh.indices, 0, outline.length, SIDES, { wrap: true });

  const middle = mesh.add(point.set(0, topHeight(0), 0), capColor, 0.5);
  stitchFan(mesh.indices, middle - SIDES, SIDES, middle);
  return mesh.toGeometry();
}

/** Height of the folded cap's upper surface above the seat. */
const capHeight = (x, z) => topHeight(Math.hypot(x, z)) + foldHeight(x, z);

/** A hair-thin stalk that opens into a tiny star of eight arms, drawn as a small knob. */
const polypProfile = (t) => (t < 0.6 ? 1 : 1 + 1.1 * Math.sin((Math.PI * (t - 0.6)) / 0.4));

/** The polyps: spread evenly over the top of the cap, standing square to its folds. */
function createPolyps() {
  const random = createSceneryRandom(61);
  const list = [];
  const step = 0.01;

  for (let i = 0; i < POLYPS; i++) {
    const radius = (0.05 + 0.92 * Math.sqrt((i + 0.5) / POLYPS)) * CAP_RADIUS;
    const position = foldedPoint(radius, topHeight(radius), i * GOLDEN_ANGLE, new THREE.Vector3());
    const { x, z } = position;
    const slopeX = (capHeight(x + step, z) - capHeight(x - step, z)) / (2 * step);
    const slopeZ = (capHeight(x, z + step) - capHeight(x, z - step)) / (2 * step);
    // Square to the surface, splayed a little outward toward the rim.
    const normal = new THREE.Vector3(
      -slopeX + (0.5 * x) / CAP_RADIUS,
      1,
      -slopeZ + (0.5 * z) / CAP_RADIUS,
    );

    list.push({
      position,
      normal: normal.normalize(),
      length: random.range(0.05, 0.085),
      radius: random.range(0.0042, 0.0054),
    });
  }

  return createTentacles(list, polypProfile, {
    baseColor: POLYP_STALK_COLOR,
    tipColor: POLYP_TIP_COLOR,
    tipStart: 0.5,
    tipEnd: 0.8,
    sway: POLYP_SWAY,
    curl: 0.008,
    glow: 0.3,
    stations: POLYP_STATIONS,
    sides: 3,
  });
}

/**
 * Builds the coral around its own origin.
 *
 * @returns {THREE.Group}
 */
export function createToadstool() {
  const body = new THREE.Mesh(
    createBodyGeometry(),
    createTissue({
      key: 'toadstool',
      surface: SURFACE,
      fluorescence: 0.25,
      parameters: { roughness: 0.65 },
    }),
  );
  body.castShadow = true;
  body.receiveShadow = true;

  return new THREE.Group().add(body, createPolyps());
}
