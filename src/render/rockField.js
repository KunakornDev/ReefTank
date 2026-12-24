/**
 * The rock as the graphics card knows it: the distance field of `terrain.js`
 * in a 3D texture. With it a vertex shader can feel the rock and lay a fin,
 * a leg or an antenna along the stone instead of through it.
 */

import * as THREE from 'three';
import { ROCK_GRID } from '../sim/terrain.js';

function createFieldTexture() {
  const { nx, ny, nz, values } = ROCK_GRID;
  // Half floats: precise enough, and every WebGL 2 device can blend between them.
  const halves = Uint16Array.from(values, THREE.DataUtils.toHalfFloat);
  const texture = new THREE.Data3DTexture(halves, nx, ny, nz);
  texture.format = THREE.RedFormat;
  texture.type = THREE.HalfFloatType;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

const { cell, nx, ny, nz, origin } = ROCK_GRID;

export const rockUniforms = {
  uRockField: { value: createFieldTexture() },
  uRockOrigin: { value: new THREE.Vector3(origin.x, origin.y, origin.z) },
  uRockSize: { value: new THREE.Vector3(nx, ny, nz).multiplyScalar(cell) },
};

/** `outOfRock(p)`: the point `p` (tank space), moved to the surface if it was inside the rock. */
export const ROCK_GLSL = /* glsl */ `
  uniform highp sampler3D uRockField;
  uniform vec3 uRockOrigin, uRockSize;

  const float ROCK_SKIN = 0.006;
  const float FARTHEST = 0.08; // what is deeper in than this stays in: better hidden than torn

  float rockAt(vec3 p) {
    return texture(uRockField, (p - uRockOrigin + ${(cell / 2).toFixed(5)}) / uRockSize).r;
  }

  // The field is steeper than the real distance where the rock is rough, so
  // the way out is measured by its slope, and walked in two goes.
  vec3 outOfRock(vec3 p) {
    const vec2 e = vec2(0.04, 0.0);
    vec3 start = p;
    for (int go = 0; go < 2; go++) {
      float depth = ROCK_SKIN - rockAt(p);
      if (depth <= 0.0) break;
      vec3 slope = vec3(
        rockAt(p + e.xyy) - rockAt(p - e.xyy),
        rockAt(p + e.yxy) - rockAt(p - e.yxy),
        rockAt(p + e.yyx) - rockAt(p - e.yyx)
      ) / (2.0 * e.x);
      p += slope * depth / max(dot(slope, slope), 1.0);
    }
    vec3 moved = p - start;
    float far = length(moved);
    return start + moved * min(1.0, FARTHEST / max(far, 1e-5));
  }
`;
