/**
 * The garden: every coral and alga in the tank, built where the layout says
 * it stands. Nothing here needs updating from frame to frame; what sways is
 * moved by the vertex shaders, with the water's shared current.
 */

import { CORALS, POLYP_MATS } from '../../sim/layout.js';
import { createAlgae } from './algae.js';
import { createBrain } from './brain.js';
import { createPlate } from './plate.js';
import { createPolypMats } from './polyps.js';
import { findSeat, settle } from './seat.js';
import { createStaghorn } from './staghorn.js';
import { createToadstool } from './toadstool.js';
import { createTorch } from './torch.js';

/**
 * For each kind of coral: how to build it, how it sits on the ground (see
 * `findSeat`), and the sphere to tap to learn its name, given as the height
 * of its middle above the seat and its radius, both in the coral's own units.
 */
const KINDS = {
  staghorn: { build: createStaghorn, seating: {}, tap: { height: 0.32, radius: 0.42 } },
  torch: { build: createTorch, seating: {}, tap: { height: 0.36, radius: 0.5 } },
  plate: {
    build: createPlate,
    seating: { sink: 0.02, upright: 0.75 },
    tap: { height: 0.2, radius: 0.48 },
  },
  brain: { build: createBrain, seating: { sink: 0.05 }, tap: { height: 0.1, radius: 0.32 } },
  toadstool: {
    build: createToadstool,
    seating: { sink: 0.03 },
    tap: { height: 0.3, radius: 0.46 },
  },
};

const POLYP_MAT_NAME = 'Zoanthus sp.';
const POLYP_MAT_TAP_RADIUS = 0.3;

/**
 * Builds the garden into `scene`.
 *
 * @param {THREE.Scene} scene
 * @returns {{ named: Array<{ sciName: string, position: THREE.Vector3, radius: number }> }}
 *   `named` lists a sphere round every coral, mat, bed and bush, with its
 *   scientific name, for tap-to-identify.
 */
export function createGarden(scene) {
  const named = [];

  for (const coral of CORALS) {
    const { build, seating, tap } = KINDS[coral.kind];
    const seat = findSeat(coral, seating);
    scene.add(settle(build(seat, coral), seat));
    named.push({
      sciName: coral.sciName,
      position: seat.position.clone().addScaledVector(seat.up, tap.height * seat.scale),
      radius: tap.radius * seat.scale,
    });
  }

  const mats = createPolypMats(POLYP_MATS);
  scene.add(mats.object);
  for (const middle of mats.middles) {
    named.push({ sciName: POLYP_MAT_NAME, position: middle, radius: POLYP_MAT_TAP_RADIUS });
  }

  const algae = createAlgae();
  scene.add(...algae.objects);
  named.push(...algae.named);

  return { named };
}
