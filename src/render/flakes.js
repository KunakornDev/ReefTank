/** Food flakes: in the air on their way down from a jar or feeder, then sinking. */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { saturate } from '../util/math.js';
import { FLAKE_AIR_TIME } from './bottle.js';
import { createSurface, defineSurface, paintEvenly } from './surfaces.js';

const CAPACITY = 80;
const COLORS = [0xc8452c, 0xd9953a, 0x6f9a3a, 0x9a5a2c, 0xe0b25a].map(
  (hex) => new THREE.Color(hex),
);

/** How fast a flake spins on its way through the air, radians per second. */
const AIR_SPIN = 9;
/** A flake at rest lies face up. */
const FLAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));

/** Thin enough for a little light to come through. */
const FLAKE = defineSurface({ instanced: true, glsl: 'glow = 1.0;' });

const matrix = new THREE.Matrix4();
const rotation = new THREE.Euler();
const quaternion = new THREE.Quaternion();
const position = new THREE.Vector3();
const scale = new THREE.Vector3();

export function createFlakes(scene) {
  // A flake is a thin, slightly buckled chip.
  const geometry = new THREE.CircleGeometry(0.03, 6);
  const corners = geometry.attributes.position;
  for (let i = 1; i < corners.count; i++) corners.setZ(i, (i % 2 ? 1 : -1) * 0.006);
  geometry.computeVertexNormals();

  paintEvenly(geometry, 0xffffff); // each flake has its own colour

  const mesh = new THREE.InstancedMesh(
    geometry,
    createSurface(FLAKE, { fluorescence: 0.12 }),
    CAPACITY,
  );
  mesh.frustumCulled = false;
  mesh.count = 0;
  mesh.setColorAt(0, COLORS[0]); // creates the per-flake colours
  scene.add(mesh);

  return {
    /**
     * @param {Array} foods         from the simulation
     * @param {(food) => THREE.Vector3} sourceOf  where a piece still in the air came from
     */
    update(foods, sourceOf) {
      let count = 0;
      for (const food of foods) {
        if (count >= CAPACITY || food.delay > FLAKE_AIR_TIME) continue;

        position.copy(food.position);
        if (food.delay > 0) {
          // Still falling: an arc from where it was shaken out to where it lands.
          const air = saturate(food.delay / FLAKE_AIR_TIME);
          const source = sourceOf(food);
          position.set(food.position.x, TANK.waterLevel, food.position.z).lerp(source, air);
          position.y += Math.sin(air * Math.PI) * 0.12;
        }

        const spin = food.tumble - food.delay * AIR_SPIN;
        rotation.set(spin, spin * 0.7, Math.sin(spin * 0.6));
        quaternion.setFromEuler(rotation).slerp(FLAT, food.lying);
        scale.setScalar(0.75 + 0.5 * ((food.look * 7.3) % 1));
        matrix.compose(position, quaternion, scale);
        mesh.setMatrixAt(count, matrix);
        mesh.setColorAt(count, COLORS[Math.floor(food.look * COLORS.length) % COLORS.length]);
        count++;
      }
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
    },
  };
}
