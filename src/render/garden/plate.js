/**
 * Plate coral (Montipora capricornis): thin plates that whorl upward like the
 * petals of a rose, each with a pale growing rim and fine ridges that fan out
 * from the middle.
 */

import * as THREE from 'three';
import { TAU, smoothstep } from '../../util/math.js';
import { noise } from '../../util/noise.js';
import { createSurface, defineSurface } from '../surfaces.js';
import { addEncrustingBase } from './encrusting.js';
import { MeshData, stitchGrid } from './shapes.js';

/**
 * The plates, from the lowest and widest up to the innermost. `height` is
 * where a plate leaves the stem, `facing` the direction (radians, 0 = +x, a
 * quarter turn = +z) of the middle of its arc, `span` the arc it covers,
 * `lift` how far its rim cups upward and `climb` how much one end of the arc
 * stands higher than the other.
 */
const PLATES = [
  { height: 0.03, radius: 0.5, facing: 0.9, span: 4.9, lift: 0.06, climb: 0.05 },
  { height: 0.1, radius: 0.41, facing: 0.2, span: 4.5, lift: 0.07, climb: -0.06 },
  { height: 0.17, radius: 0.31, facing: 1.7, span: 4.7, lift: 0.07, climb: 0.06 },
  { height: 0.24, radius: 0.19, facing: 0.6, span: 5.3, lift: 0.07, climb: -0.05 },
];

const ARC_STEPS = 52;
const RADIAL_STEPS = 9;

const BODY_COLOR = 0xd2622c;
const RIM_COLOR = 0xffd9b8;

const PLATE = defineSurface({
  instanced: true,
  glsl: /* glsl */ `
  // vPatch: the angle around the whorl, and 0 at its middle .. 1 at the rim.
  float ridgePhase = vPatch.x * 110.0 + valueNoise(vWorld * 5.0);
  float ridges = sin(ridgePhase) * (1.0 - smoothstep(0.6, 2.0, fwidth(ridgePhase)));
  float polyps = smoothstep(0.55, 0.75, valueNoise(vWorld * 120.0)) * resolved(0.008);
  float mottle = valueNoise(vWorld * 24.0);
  diffuseColor.rgb *= 0.86 + 0.05 * ridges + 0.24 * mottle - 0.2 * polyps;
  relief = ridges * 0.002 * smoothstep(0.1, 0.6, vPatch.y) + polyps * 0.003;

  // The underside never sees the lamp: paler, duller, and it does not glow.
  if (!gl_FrontFacing) {
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.47, 0.38), 0.5) * 0.85;
    glow *= 0.2;
  }
`,
});

const point = new THREE.Vector3();
const color = new THREE.Color();

/** Adds one plate: a fan that narrows to nothing at both ends of its arc. */
function addPlate(mesh, plate, index, colors) {
  const first = mesh.vertexCount;
  for (let i = 0; i <= ARC_STEPS; i++) {
    const across = i / ARC_STEPS;
    const angle = plate.facing + (across - 0.5) * plate.span;
    const fan = Math.sin(Math.PI * across) ** 0.4;
    const lobes =
      0.86 +
      0.2 * noise(angle * 2.2 + index * 9, index * 5, 2) +
      0.05 * Math.sin(angle * 7 + index * 4);
    // The rim ruffles; less on the small inner plates.
    const ruffle = Math.sin(angle * 6 + index * 8) * 0.07 * plate.radius;

    for (let k = 0; k <= RADIAL_STEPS; k++) {
      const toRim = k / RADIAL_STEPS;
      const reach = plate.radius * (0.08 + 0.92 * toRim) * lobes * fan;
      const wrinkle = (noise(angle * 9, toRim * 9, index) - 0.5) * 0.02;
      const height =
        plate.height +
        plate.lift * toRim ** 2 +
        plate.climb * (across - 0.5) * toRim +
        (ruffle * toRim + wrinkle) * toRim;
      point.set(Math.cos(angle) * reach, height, Math.sin(angle) * reach);

      // Darker in the shaded middle, mottled, and pale where the rim is still growing.
      const mottle = 0.78 + 0.44 * noise(angle * 14, toRim * 16, index * 3);
      color
        .copy(colors.body)
        .multiplyScalar(mottle * (0.6 + 0.4 * smoothstep(0, 0.5, toRim)))
        .lerp(colors.rim, smoothstep(0.88, 1, toRim) * 0.9);
      mesh.add(point, color, smoothstep(0.75, 1, toRim), angle, toRim);
    }
  }
  stitchGrid(mesh.indices, first, ARC_STEPS + 1, RADIAL_STEPS + 1);
}

/** The short stem from which the plates spread. */
function addStem(mesh, colors) {
  const sides = 8;
  const levels = [
    { height: -0.06, radius: 0.11 },
    { height: 0.12, radius: 0.075 },
    { height: 0.26, radius: 0.03 },
  ];
  const first = mesh.vertexCount;
  color.copy(colors.body).multiplyScalar(0.55);
  for (const { height, radius } of levels) {
    for (let side = 0; side < sides; side++) {
      const angle = (side / sides) * TAU;
      point.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
      mesh.add(point, color);
    }
  }
  stitchGrid(mesh.indices, first, levels.length, sides, { wrap: true });
}

/**
 * Builds the colony around its own origin.
 *
 * @param {object} seat  where it stands, from `findSeat`
 * @returns {THREE.Mesh}
 */
export function createPlate(seat) {
  const colors = { body: new THREE.Color(BODY_COLOR), rim: new THREE.Color(RIM_COLOR) };
  const mesh = new MeshData();

  PLATES.forEach((plate, index) => addPlate(mesh, plate, index, colors));
  addStem(mesh, colors);
  addEncrustingBase(mesh, seat, {
    radius: 0.24,
    thickness: 0.03,
    seed: 5,
    colorAt: (fraction) =>
      color
        .copy(colors.body)
        .multiplyScalar(0.6)
        .lerp(colors.rim, smoothstep(0.7, 1, fraction) * 0.8),
  });

  // One instance: the surfaces that show both their sides share the instanced shader.
  const material = createSurface(PLATE, { fluorescence: 0.35, roughness: 0.7 });
  const coral = new THREE.InstancedMesh(mesh.toGeometry(), material, 1);
  coral.setMatrixAt(0, new THREE.Matrix4());
  coral.setColorAt(0, new THREE.Color(1, 1, 1));
  coral.castShadow = true;
  coral.receiveShadow = true;
  return coral;
}
