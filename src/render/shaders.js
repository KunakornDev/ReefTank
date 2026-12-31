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

import * as THREE from 'three';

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
  THREE.ShaderChunk[name] = THREE.ShaderChunk[name]
    .replace(TABLE, REFLECTANCE_GLSL)
    .replace(LOOK_UP, 'reflectance($1, $2)');
}

/**
 * The soft edge of a shadow: three.js turns a pattern of five points round
 * each pixel and works out every point from scratch. The pattern is always the
 * same, so here it is written out, and turned once.
 */
const POINTS = Array.from({ length: 5 }, (_, i) => {
  const reach = Math.sqrt((i + 0.5) / 5);
  const angle = i * 2.399963229728653;
  return `vec2(${(Math.cos(angle) * reach).toFixed(6)}, ${(Math.sin(angle) * reach).toFixed(6)})`;
});

THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment
  .replace(
    'float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;',
    `float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
    mat2 turn = mat2( cos( phi ), sin( phi ), - sin( phi ), cos( phi ) );`,
  )
  .replace(/vogelDiskSample\( (\d), 5, phi \)/g, (_, i) => `turn * ${POINTS[i]}`);

/**
 * Lets a solid thing share its shader, and the state that the card keeps with
 * it, with see-through things: it is blended too, at full strength.
 */
export const SOLID = { blending: THREE.CustomBlending, blendSrcAlpha: THREE.OneFactor };

/** For what glass and water mirror: its light is added, and its opacity takes away from what is behind. */
export const ADDED = {
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
};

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
