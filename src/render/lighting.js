/**
 * The light on whatever moves; the rest has been lit in Blender. The strengths
 * are those of the lamps over there, so that a fish and the rock behind it are
 * in the same light.
 */

import * as THREE from 'three';

/** Where the lamp's hard ray comes from. */
export const LAMP_AT = Object.freeze([0.15, 7.03, -0.15]);

/**
 * @param {THREE.Scene} tank  under water; `submerge` thins the light with the distance from the lamp
 * @param {THREE.Scene} room
 */
export function createLighting(tank, room) {
  const ray = new THREE.SpotLight(new THREE.Color(0.8, 0.92, 1), 3.4);
  Object.assign(ray, { angle: 0.99, decay: 0, distance: 0, castShadow: true });
  ray.position.set(...LAMP_AT);
  ray.target.position.set(LAMP_AT[0], 0, LAMP_AT[2]);
  ray.shadow.mapSize.set(1024, 1024);
  ray.shadow.bias = -0.0006;
  ray.shadow.normalBias = 0.015;
  Object.assign(ray.shadow.camera, { near: 1.4, far: 9 });

  // The wide glow of the lamp from above, and what the sand throws back from below.
  const bounce = new THREE.HemisphereLight(
    new THREE.Color(0.62, 0.82, 1.25),
    new THREE.Color(0.95, 0.98, 0.98),
    1,
  );
  tank.add(ray, ray.target, bounce);

  // On the table: the floor lamp to the left, and the tank lamp.
  const warm = new THREE.DirectionalLight(new THREE.Color(1, 0.72, 0.48), 1.5);
  warm.position.set(-8, 6, 5);
  const above = new THREE.DirectionalLight(new THREE.Color(0.8, 0.92, 1), 2.2);
  above.position.set(-1.9, 6, -1.2);
  room.add(warm, above);
}
