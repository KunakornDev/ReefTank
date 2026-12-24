/**
 * What the shiny things reflect: a small room with a window and a ceiling
 * light, baked once into an environment map.
 */

import * as THREE from 'three';

export function createEnvironment(renderer) {
  const room = new THREE.Scene();
  const glow = (r, g, b) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) });

  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(30, 16, 30),
    new THREE.MeshBasicMaterial({ color: 0x5a4d44, side: THREE.BackSide }),
  );
  walls.position.y = 4;

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), glow(0.05, 0.04, 0.03));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -3.9;

  // Daylight from a window to the viewer's left, a warm lamp to the right.
  const window = new THREE.Mesh(new THREE.PlaneGeometry(9, 7), glow(7, 7.4, 8));
  window.position.set(-14.9, 5.5, 5);
  window.rotation.y = Math.PI / 2;

  const lamp = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), glow(6, 4.6, 3));
  lamp.position.set(9, 11.9, 6);
  lamp.rotation.x = Math.PI / 2;

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), glow(1.1, 1.05, 1));
  ceiling.position.set(0, 11.95, 3);
  ceiling.rotation.x = Math.PI / 2;

  room.add(walls, floor, window, lamp, ceiling);

  const generator = new THREE.PMREMGenerator(renderer);
  const texture = generator.fromScene(room, 0.03).texture;
  generator.dispose();
  return texture;
}
