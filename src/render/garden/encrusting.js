/**
 * The encrusting base: the thin sheet of skeleton and tissue with which a
 * colony grips the rock and creeps outward over it.
 */

import * as THREE from 'three';
import { TAU } from '../../util/math.js';
import { noise } from '../../util/noise.js';
import { settleOnGround } from './seat.js';
import { stitchFan, stitchGrid } from './shapes.js';

const RINGS = 4;
const SIDES = 18;

/** Points start this far above the seat, clear of the rock, before they settle onto it. */
const START_HEIGHT = 0.1;

/** The sheet is never thinner than this, so the rock's own mesh cannot poke through it. */
const SKIN = 0.012;

/** The outermost ring is tucked this far under the ground, which hides the sheet's edge. */
const TUCK = 0.03;

const point = new THREE.Vector3();
const normal = new THREE.Vector3();

/**
 * Adds a base to `mesh`, in the frame of `seat`, draped over the real ground
 * around it.
 *
 * @param {import('./shapes.js').MeshData} mesh
 * @param {object} seat  from `findSeat`
 * @param {object} options
 * @param {number} options.radius     how far it spreads, in the coral's own units
 * @param {number} options.thickness  its depth in the middle
 * @param {(fraction: number) => THREE.Color} options.colorAt
 *   colour from the middle (0) to the growing edge (1)
 * @param {number} [options.edgeGlow]  fluorescence of the growing edge, 0..1
 * @param {number} [options.seed]      varies the outline
 */
export function addEncrustingBase(
  mesh,
  seat,
  { radius, thickness, colorAt, edgeGlow = 0.6, seed = 0 },
) {
  const drape = (angle, reach, height) => {
    point
      .set(Math.cos(angle) * reach, START_HEIGHT, Math.sin(angle) * reach)
      .applyMatrix4(seat.matrix);
    settleOnGround(point, normal);
    return point.addScaledVector(normal, height * seat.scale).applyMatrix4(seat.inverse);
  };

  const middle = mesh.add(drape(0, 0, SKIN + thickness), colorAt(0));
  const firstRing = mesh.vertexCount;
  for (let ring = 1; ring <= RINGS + 1; ring++) {
    const tucked = ring > RINGS;
    const fraction = Math.min(ring / RINGS, 1);
    const height = tucked ? -TUCK : SKIN + thickness * (1 - fraction * fraction);
    for (let side = 0; side < SIDES; side++) {
      const angle = (side / SIDES) * TAU;
      const lobes = 0.7 + 0.6 * noise(Math.cos(angle) * 1.4 + seed, Math.sin(angle) * 1.4, seed);
      const reach = radius * lobes * (tucked ? 1.05 : fraction);
      mesh.add(drape(angle, reach, height), colorAt(fraction), edgeGlow * fraction ** 3);
    }
  }
  stitchFan(mesh.indices, firstRing, SIDES, middle);
  stitchGrid(mesh.indices, firstRing, RINGS + 1, SIDES, { wrap: true, flip: true });
}
