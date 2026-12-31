/** Food flakes: in the air on their way down from a jar or feeder, then sinking. */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { saturate } from '../util/math.js';
import { FLAKE_AIR_TIME } from './bottle.js';
import { finish } from './finishes.js';
import { submerge } from './water.js';

const CAPACITY = 80;
const COLORS = [0xc8452c, 0xd9953a, 0x6f9a3a, 0x9a5a2c, 0xe0b25a].map(
  (hex) => new THREE.Color(hex),
);

/** How fast a flake spins on its way through the air, radians per second. */
const AIR_SPIN = 9;
/** A flake at rest lies face up. */
const FLAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));

const matrix = new THREE.Matrix4();
const rotation = new THREE.Euler();
const quaternion = new THREE.Quaternion();
const position = new THREE.Vector3();
const scale = new THREE.Vector3();

/** @param {{ tank: THREE.Scene, room: THREE.Scene }} scenes  a flake belongs to the room until it is wet */
export function createFlakes({ tank, room }) {
  // A flake is a thin, slightly buckled chip.
  const geometry = new THREE.CircleGeometry(0.03, 6);
  const corners = geometry.attributes.position;
  for (let i = 1; i < corners.count; i++) corners.setZ(i, (i % 2 ? 1 : -1) * 0.006);
  geometry.computeVertexNormals();

  function createSwarm(scene, material) {
    material.side = THREE.DoubleSide;
    const mesh = new THREE.InstancedMesh(geometry, material, CAPACITY);
    mesh.frustumCulled = false;
    mesh.count = 0;
    mesh.setColorAt(0, COLORS[0]); // creates the per-flake colours
    scene.add(mesh);
    return mesh;
  }
  const inWater = createSwarm(tank, submerge(new THREE.MeshStandardMaterial(), { key: 'flake' }));
  const inAir = createSwarm(room, finish({ roughness: 0.8 }));

  return {
    /**
     * @param {Array} foods         from the simulation
     * @param {(food) => THREE.Vector3} sourceOf  where a piece still in the air came from
     */
    update(foods, sourceOf) {
      inWater.count = 0;
      inAir.count = 0;
      for (const food of foods.slice(0, CAPACITY)) {
        if (food.delay > FLAKE_AIR_TIME) continue;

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
        const mesh = position.y > TANK.waterLevel ? inAir : inWater;
        mesh.setMatrixAt(mesh.count, matrix);
        mesh.setColorAt(mesh.count, COLORS[Math.floor(food.look * COLORS.length) % COLORS.length]);
        mesh.count++;
      }
      for (const mesh of [inWater, inAir]) {
        mesh.instanceMatrix.needsUpdate = true;
        mesh.instanceColor.needsUpdate = true;
      }
    },
  };
}
