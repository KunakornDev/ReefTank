/**
 * Lighter shaders.
 *
 * A shader is compiled on the viewer's own device before the tank can open,
 * and the textures it reads are what makes that slow: on a phone or a laptop
 * each one adds about as much time as all of a material's arithmetic. three.js
 * gives every lit material two that this tank can do without.
 *
 * Import this file before the first material is compiled.
 */

import { ShaderChunk } from 'three';

/**
 * How much light a rough surface gives back, as three.js keeps it in a small
 * table, here as a formula fitted to that table (within 0.015 on average).
 */
const REFLECTANCE_GLSL = /* glsl */ `
  vec2 reflectance(float r, float dotNV) {
    float lost = r * (0.425 + r * (-0.563 + 0.216 * r)
      + dotNV * (-1.038 + r * (3.108 - 0.648 * r) + dotNV * (0.106 - 0.935 * r)));
    float bias = exp2(0.273 + r * (-4.818 - 1.182 * r)
      + dotNV * (-9.98 + r * (47.038 + r * (-78.735 + 37.954 * r))
      + dotNV * r * (-56.831 + 60.624 * r)));
    return vec2(1.0 - lost - bias, bias);
  }
`;

const TABLE = 'uniform sampler2D dfgLUT;';
const LOOK_UP = /texture2D\( dfgLUT, vec2\( ([\w.]+), (\w+) \) \)\.rg/g;

for (const name of ['lights_physical_pars_fragment', 'lights_fragment_begin']) {
  ShaderChunk[name] = ShaderChunk[name]
    .replace(TABLE, REFLECTANCE_GLSL)
    .replace(LOOK_UP, 'reflectance($1, $2)');
}

/** For things that show no shadow falling on them: a material that does not look for one. */
export function shadowless(material) {
  const before = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    shader.vertexShader = `#undef USE_SHADOWMAP\n${shader.vertexShader}`;
    shader.fragmentShader = `#undef USE_SHADOWMAP\n${shader.fragmentShader}`;
  };
  material.customProgramCacheKey = () => `${key}:shadowless`;
  return material;
}
