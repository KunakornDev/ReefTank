/**
 * The materials of the dry things that move: the food jar and the feeder. All
 * share one shader, so what differs from thing to thing is kept to numbers and
 * pictures.
 *
 * Shiny things mirror the room. That is a picture of all there is around the
 * tank, smaller and smaller copies of which serve ever rougher mirrors.
 */

import * as THREE from 'three';
import { SOLID } from './shaders.js';

/** `value` is the picture assets/around.webp, once it is there. */
export const aroundUniform = { value: null };

/** For fragment shaders: `roomLight(from, rough)`, the light that comes from a direction, for a mirror that rough. */
export const AROUND_GLSL = /* glsl */ `
  uniform sampler2D uAround;

  vec3 roomLight(vec3 from, float rough) {
    vec3 dir = normalize(from);
    vec2 at = vec2(
      atan(dir.x, -dir.z) / 6.2831853 + 0.5,
      asin(clamp(dir.y, -1.0, 1.0)) / 3.1415927 + 0.5
    );
    vec3 light = textureLod(uAround, at, rough * 7.0).rgb;
    return light * light * 8.0;
  }
`;

/** Adds the room's light to three.js's own lamps. */
const ROOM_LIGHT = /* glsl */ `
  {
    vec3 mirrored = mix(reflect(-geometryViewDir, geometryNormal), geometryNormal, pow2(material.roughness));
    radiance += roomLight(inverseTransformDirection(mirrored, viewMatrix), material.roughness) * uReflection;
    iblIrradiance += roomLight(inverseTransformDirection(geometryNormal, viewMatrix), 0.85) * PI;
  }
`;

const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
white.needsUpdate = true;

/**
 * Plastic and paper. `reflection` is how much of the room it mirrors; less
 * than full `opacity` makes it see-through.
 */
export function finish({
  color = 0xffffff,
  picture = white,
  roughness,
  reflection = 0,
  opacity = 1,
}) {
  const material = new THREE.MeshStandardMaterial({
    color,
    map: picture,
    roughness,
    ...(opacity < 1 ? { opacity, transparent: true } : SOLID),
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uReflection = { value: reflection };
    shader.uniforms.uAround = aroundUniform;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uReflection;\n${AROUND_GLSL}`)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>\n${ROOM_LIGHT}`);
  };
  material.customProgramCacheKey = () => 'room';
  return material;
}
