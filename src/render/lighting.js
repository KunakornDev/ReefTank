/** The tank lamp and the soft light of the room around it. */

import * as THREE from 'three';
import { TANK } from '../config.js';

export function createLighting(scene) {
  // The LED bar over the tank: the only light that casts shadows.
  const lamp = new THREE.DirectionalLight(0xe6efff, 3.7);
  lamp.position.set(0.9, 11, 1.8);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(1024, 1024);
  lamp.shadow.bias = -0.002;
  lamp.shadow.normalBias = 0.02;
  Object.assign(lamp.shadow.camera, {
    left: -TANK.halfWidth - 1.1,
    right: TANK.halfWidth + 2.1,
    top: TANK.halfDepth + 0.9,
    bottom: -TANK.halfDepth - 0.9,
    near: 4,
    far: 13,
  });

  // Light bouncing around inside the water, and a little from the room in front.
  const bounce = new THREE.HemisphereLight(0xd6eeff, 0x8a7350, 1.1);
  const room = new THREE.DirectionalLight(0xd9ecff, 0.75);
  room.position.set(0, 2.5, 8);

  scene.add(lamp, bounce, room);
  return { lamp, bounce, room };
}
