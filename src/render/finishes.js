/**
 * The materials of the dry things in the room. There are three, each a single
 * shader, so what differs from thing to thing is kept to numbers and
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

function inTheRoom(material, reflection) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uReflection = { value: reflection };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${ROOM_GLSL}`)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>\n${ROOM_LIGHT}`);
  };
  material.customProgramCacheKey = () => 'room';
  // Solid things are blended too, at full strength: solid and clear then share one shader.
  if (!material.transparent) material.blending = THREE.CustomBlending;
  return material;
}

/**
 * Plastic, metal, foam: one plain colour. `reflection` is how much of the room
 * it mirrors; less than full `opacity` makes it see-through.
 */
export function plain({ color, roughness, metalness = 0, reflection = 0, opacity = 1 }) {
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    opacity,
    transparent: opacity < 1,
  });
  return shadowless(inTheRoom(material, reflection));
}

/**
 * Clear glass. It stays almost invisible face-on yet keeps its reflections:
 * the mirror image of the room is added on top of the pane instead of fading
 * with it. The panes cover most of the picture several times over, so this
 * does no more than that.
 */
export function glass() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uReflection: { value: 1.15 } },
    vertexShader: /* glsl */ `
      varying vec3 vNormalInRoom;
      varying vec3 vToEye;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vNormalInRoom = normal; // the panes stand square to the room
        vToEye = cameraPosition - world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vNormalInRoom;
      varying vec3 vToEye;
      ${ROOM_GLSL}

      void main() {
        vec3 toEye = normalize(vToEye);
        float facing = clamp(dot(vNormalInRoom, toEye), 0.0, 1.0);
        float mirrors = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
        vec3 mirrored = roomLight(reflect(-toEye, vNormalInRoom), 0.05) * mirrors * uReflection;

        const vec3 TINT = vec3(0.32, 0.4, 0.37);
        const float BODY = 0.05;
        float seen = clamp(BODY + dot(mirrored, vec3(0.3, 0.5, 0.2)), 0.0, 1.0);
        gl_FragColor = vec4((TINT * BODY + mirrored) / seen, seen);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
white.needsUpdate = true;

/** Things that stand in the light of the lamp: they may be printed or grained, and take shadows. */
export function printed({ color = 0xffffff, picture = white, roughness, reflection }) {
  const material = new THREE.MeshStandardMaterial({
    color,
    map: picture,
    roughness,
  });
  return inTheRoom(material, reflection);
}
