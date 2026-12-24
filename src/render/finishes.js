/**
 * The materials of the dry things in the room. Each finish is one shader, so
 * what differs from thing to thing is kept to numbers and textures.
 */

import * as THREE from 'three';
import { shadowless } from './shaders.js';

const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
white.needsUpdate = true;

/** Plastic, metal, foam: one plain colour. `reflection` is how much of the room it mirrors. */
export function plain(environment, { color, roughness, metalness = 0, reflection = 0 }) {
  return shadowless(
    new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      envMap: environment,
      envMapIntensity: reflection,
    }),
  );
}

/** Things that stand in the light of the lamp: they may be printed or grained, and take shadows. */
export function printed(
  environment,
  { color = 0xffffff, picture = white, relief = 0, roughness, reflection },
) {
  return new THREE.MeshStandardMaterial({
    color,
    map: picture,
    bumpMap: picture,
    bumpScale: relief,
    roughness,
    envMap: environment,
    envMapIntensity: reflection,
  });
}
