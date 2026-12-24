/**
 * The materials of the dry things in the room. There are two finishes, each a
 * single shader, so what differs from thing to thing is kept to numbers and
 * pictures.
 *
 * Shiny things mirror the room: walls, a window to the viewer's left, a
 * ceiling light and a warm lamp to the right. It is so plain a room that a few
 * lines of arithmetic draw it, at any degree of blur, where three.js would
 * first have to render and filter an environment map.
 */

import * as THREE from 'three';
import { shadowless } from './shaders.js';

const ROOM_GLSL = /* glsl */ `
  uniform float uReflection; // how much of the room a thing mirrors

  // How much of a bright panel is seen at a point of its wall: 'half' its size, 'blur' at its edges.
  float panel(vec2 fromMiddle, vec2 halfSize, float blur) {
    vec2 inside = halfSize - abs(fromMiddle);
    vec2 seen = smoothstep(-blur, blur, inside) * min(vec2(1.0), halfSize / blur);
    return seen.x * seen.y;
  }

  // The light that comes from a direction, for a mirror as rough as this one.
  vec3 roomLight(vec3 from, float rough) {
    vec3 dir = normalize(from);
    float spread = 0.03 + 1.5 * rough * rough;
    vec3 light = mix(vec3(0.05, 0.04, 0.03), vec3(0.102, 0.074, 0.058), smoothstep(-spread, spread, dir.y + 0.25));

    float toWindow = 14.9 / max(-dir.x, 0.05);
    light += vec3(6.9, 7.3, 7.9) * step(dir.x, 0.0)
      * panel(dir.yz * toWindow - vec2(5.5, 5.0), vec2(3.5, 4.5), spread * toWindow);
    float toCeiling = 11.9 / max(dir.y, 0.05);
    vec2 above = dir.xz * toCeiling;
    light += step(0.0, dir.y) * (
      vec3(5.9, 4.5, 2.9) * panel(above - vec2(9.0, 6.0), vec2(2.0), spread * toCeiling)
      + vec3(1.0, 0.98, 0.94) * panel(above - vec2(0.0, 3.0), vec2(7.0, 5.0), spread * toCeiling));
    return light;
  }
`;

/** Adds the room's light to three.js's own lamps. */
const ROOM_LIGHT = /* glsl */ `
  {
    vec3 mirrored = mix(reflect(-geometryViewDir, geometryNormal), geometryNormal, pow2(material.roughness));
    radiance += roomLight(inverseTransformDirection(mirrored, viewMatrix), material.roughness) * uReflection;
    iblIrradiance += roomLight(inverseTransformDirection(geometryNormal, viewMatrix), 1.0) * PI * 1.4 * uReflection;
  }
`;

/**
 * Glass stays almost invisible face-on yet keeps its reflections: the mirror
 * image of the room is added on top of the see-through pane instead of fading
 * with it.
 */
const GLASS = /* glsl */ `
  if (uGlass) {
    float seen = clamp(diffuseColor.a + dot(totalSpecular, vec3(0.3, 0.5, 0.2)), 0.0, 1.0);
    outgoingLight = (totalDiffuse * diffuseColor.a + totalSpecular) / max(seen, 1e-3);
    diffuseColor.a = seen;
  }
`;

function inTheRoom(material, { reflection, glass = false }) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uReflection = { value: reflection };
    shader.uniforms.uGlass = { value: glass };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform bool uGlass;\n${ROOM_GLSL}`)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>\n${ROOM_LIGHT}`)
      .replace('#include <opaque_fragment>', `${GLASS}\n#include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => 'room';
  // Solid things are blended too, at full strength: solid and clear then share one shader.
  if (!material.transparent) material.blending = THREE.CustomBlending;
  return material;
}

/**
 * Plastic, metal, foam, glass: one plain colour. `reflection` is how much of
 * the room it mirrors; less than full `opacity` makes it see-through.
 */
export function plain({
  color,
  roughness,
  metalness = 0,
  reflection = 0,
  opacity = 1,
  glass = false,
}) {
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    opacity,
    transparent: opacity < 1,
    depthWrite: !glass,
  });
  return shadowless(inTheRoom(material, { reflection, glass }));
}

const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
white.needsUpdate = true;

/** Things that stand in the light of the lamp: they may be printed or grained, and take shadows. */
export function printed({ color = 0xffffff, picture = white, relief = 0, roughness, reflection }) {
  const material = new THREE.MeshStandardMaterial({
    color,
    map: picture,
    bumpMap: picture,
    bumpScale: relief,
    roughness,
  });
  return inTheRoom(material, { reflection });
}
