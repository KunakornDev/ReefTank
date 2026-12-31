/**
 * Water: the uniforms every submerged thing shares, the GLSL that makes a
 * material look as if it stands in water behind glass, and the little there
 * is to see of the water itself.
 */

import * as THREE from 'three';
import { TANK, WATER } from '../config.js';
import { OPTICS_GLSL } from '../optics.js';
import { ROCK_GLSL, rockUniforms } from './rockField.js';
import { ADDED } from './shaders.js';
import { CAUSTICS_GLSL, CURRENT_GLSL } from './waterMotion.js';

/** Until the reef is there nothing stands in the light's way. */
function createOpenWater() {
  const texture = new THREE.Data3DTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, 1);
  texture.needsUpdate = true;
  return texture;
}

export const waterUniforms = {
  uTime: { value: 0 },
  uLight: { value: 1 },
  uFlow: { value: WATER.flow },
  uLevel: { value: TANK.waterLevel },
  uTankMin: { value: new THREE.Vector3(-TANK.halfWidth, 0, -TANK.halfDepth) },
  uTankMax: { value: new THREE.Vector3(TANK.halfWidth, TANK.waterLevel, TANK.halfDepth) },
  /** The face of the tank that is looked through, and the mirror that is looked into: see panes.js. */
  uFace: { value: new THREE.Vector4() },
  uMirrorScale: { value: new THREE.Vector3(1, 1, 1) },
  uMirrorShift: { value: new THREE.Vector3() },
  /** What reaches a point of the tank past rock and corals: the lamp's ray, and all other light. */
  uShade: { value: createOpenWater() },
};

/** Functions available to every shader that calls `submerge`. */
export const WATER_GLSL = /* glsl */ `
  uniform float uTime, uLight, uFlow, uLevel;
  uniform vec3 uTankMin, uTankMax;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }

  float valueNoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i), hash31(i + vec3(1, 0, 0)), f.x),
          mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), f.x),
          mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }

  ${CAUSTICS_GLSL}

  // The lamp's ray at a point of the tank, gathered and thinned by the ripples; 1 on average.
  float rippledLight(vec3 point) {
    float ripple = caustics(point.xz + point.y * 0.25, uTime * 0.55);
    return ${WATER.stillness.toFixed(3)} + ripple * ${WATER.dance.toFixed(3)};
  }

  // Colour after its way through the water, from the surface down to a thing and from there to the
  // pane: red fades first.
  vec3 seenThroughWater(vec3 color, float path) {
    return color * exp(-path * vec3(0.0475, 0.014, 0.007));
  }

  ${CURRENT_GLSL}
`;

/** For vertex shaders: puts a point of the tank where it is seen, through glass and in mirrors. */
export const SEEN_GLSL = /* glsl */ `
  uniform vec3 uMirrorScale, uMirrorShift;
  ${OPTICS_GLSL}

  vec4 seenInTank(vec3 point) {
    vec3 unfolded = point * uMirrorScale + uMirrorShift;
    if (uMirrorScale.y < 0.0) {
      // The mirror under the surface is never quite still.
      float beyond = min(unfolded.y - uLevel, 1.5);
      vec2 at = unfolded.xz;
      unfolded.xz += beyond * 0.10 * vec2(
        sin(at.x * 5.1 + at.y * 2.3 + uTime * 1.1) + 0.6 * sin(at.x * 11.0 - at.y * 7.0 - uTime * 1.9),
        cos(at.y * 4.7 - at.x * 1.9 + uTime * 0.9));
      unfolded.y += beyond * 0.09 * sin(at.x * 7.3 + at.y * 3.1 + uTime * 1.4);
    }
    return seenAt(unfolded, cameraPosition);
  }
`;

const VARYINGS = /* glsl */ `
  varying vec3 vWorld;
  varying float vFacingUp;
  varying float vPath;
`;

const projectVertex = (keepInsideTank, keepOutOfRock) => /* glsl */ `
  vec4 tankPosition = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    tankPosition = instanceMatrix * tankPosition;
  #endif
  tankPosition = modelMatrix * tankPosition;
  ${keepOutOfRock ? 'tankPosition.xyz = outOfRock(tankPosition.xyz);' : ''}
  ${
    keepInsideTank
      ? 'tankPosition.xyz = clamp(tankPosition.xyz, uTankMin + 0.05, uTankMax - vec3(0.05, 0.03, 0.05));'
      : ''
  }
  vec4 seen = seenInTank(tankPosition.xyz);
  vPath = seen.w;
  vec4 mvPosition = viewMatrix * vec4(seen.xyz, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  vWorld = tankPosition.xyz;
  vFacingUp = inverseTransformDirection(transformedNormal, viewMatrix).y;
`;

/**
 * The lamp hangs close over the tank, so its light is strong near the surface
 * and weaker below; rock and corals keep it from what is under them.
 */
const LAMP_LIGHT = /* glsl */ `
  {
    vec3 toLamp = vec3(0.15, 7.03, -0.15) - vWorld;
    vec2 open = texture(uShade, (vWorld - uTankMin) / (uTankMax - uTankMin)).rg;
    float strength = min(44.0 / dot(toLamp, toLamp), 2.5) * open.r;
    reflectedLight.directDiffuse *= strength * mix(1.0, rippledLight(vWorld), smoothstep(-0.3, 0.6, vFacingUp));
    reflectedLight.directSpecular *= strength;
    reflectedLight.indirectDiffuse *= open.g;
  }
`;

/** The numbers behind `noises[]`: for each, how fine it is and what sets it apart. */
export function noiseUniforms(noises, room = noises.length) {
  const pairs = noises.map((noise) => new THREE.Vector2(...[noise, 0].flat()));
  while (pairs.length < room) pairs.push(new THREE.Vector2());
  return { uNoises: { value: pairs }, uNoiseCount: { value: noises.length } };
}

/**
 * Works out `noises[0]`, `noises[1]`, ... at a point. They come out of a loop
 * whose length the compiler does not know, so that it cannot write the noise
 * out once for each of them: with a single copy a shader is ready much sooner,
 * and that time is taken from the picture on the screen.
 */
const noiseLoop = (at) => /* glsl */ `
  for (int i = 0; i < uNoiseCount; i++) {
    noises[i] = valueNoise((${at}) * uNoises[i].x + uNoises[i].y);
  }
`;

/**
 * Makes a lit material behave as if it stood in the tank: it is seen through
 * the pane, in rippling light that rock and corals keep from it, and its
 * colours fade on the way.
 *
 * `hooks` lets a caller add its own GLSL at well-defined points:
 *
 * - `uniforms`        extra uniforms, by name
 * - `vertexHead`      declarations for the vertex shader
 * - `vertexNormal`    runs on `objectNormal`, before the position hook
 * - `vertex`          runs on `transformed`, the local position
 * - `keepInsideTank`  clamp the final position to the tank, so nothing shows through the glass
 * - `keepOutOfRock`   move vertices that end up inside the rock to its surface
 * - `fragmentHead`    declarations for the fragment shader
 * - `noisesAt`        a point, in GLSL: `noises[]` then holds noise there, as fine as `noiseUniforms`
 *                     says, `noiseRoom` of them at most
 * - `albedo`          runs on `diffuseColor`
 * - `normal`          runs on `normal` (view space), after any normal map
 * - `emissive`        runs on `totalEmissiveRadiance`
 * - `key`             a name unique to this combination of hooks
 */
export function submerge(material, hooks = {}) {
  const {
    key = '',
    uniforms = {},
    vertexHead = '',
    vertexNormal = '',
    vertex = '',
    keepInsideTank = false,
    keepOutOfRock = false,
    fragmentHead = '',
    noisesAt = '',
    noiseRoom = 1,
    albedo = '',
    normal = '',
    emissive = '',
  } = hooks;

  const noiseHead = noisesAt
    ? `uniform vec2 uNoises[${noiseRoom}]; uniform int uNoiseCount; float noises[${noiseRoom}];`
    : '';
  const noiseBody = noisesAt ? noiseLoop(noisesAt) : '';

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, waterUniforms, keepOutOfRock ? rockUniforms : {}, uniforms);
    const rockHead = keepOutOfRock ? ROCK_GLSL : '';

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>\n${WATER_GLSL}${SEEN_GLSL}${rockHead}${VARYINGS}${vertexHead}`,
      )
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${vertexNormal}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${vertex}`)
      .replace('#include <project_vertex>', projectVertex(keepInsideTank, keepOutOfRock));

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nuniform highp sampler3D uShade;\n${WATER_GLSL}${VARYINGS}${noiseHead}${fragmentHead}`,
      )
      .replace('#include <color_fragment>', `#include <color_fragment>\n${noiseBody}${albedo}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${normal}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${emissive}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${LAMP_LIGHT}`)
      .replace(
        '#include <opaque_fragment>',
        `outgoingLight = seenThroughWater(outgoingLight, vPath + uLevel - vWorld.y);\n#include <opaque_fragment>`,
      );
  };
  behindGlass(material);
  material.customProgramCacheKey = () => `submerged:${key}:${keepInsideTank}:${keepOutOfRock}`;
  return material;
}

const submerged = [];

/** Keeps a material to the part of the screen where the tank is seen through the face being drawn. */
export function behindGlass(material) {
  Object.assign(material, {
    stencilWrite: true, // which also means: look at the stencil
    stencilWriteMask: 0,
    stencilFunc: THREE.EqualStencilFunc,
  });
  submerged.push(material);
  return material;
}

/** Says which face is being drawn, by its number in the stencil; 0 for an eye in the water. */
export function openFace(number) {
  for (const material of submerged) {
    material.stencilRef = number;
    material.stencilFunc = number ? THREE.EqualStencilFunc : THREE.AlwaysStencilFunc;
  }
}

/** The surface from above: nearly clear, with the lamp glinting on the ripples. */
function createSurface() {
  const { halfWidth, halfDepth, waterLevel } = TANK;
  const geometry = new THREE.PlaneGeometry(halfWidth * 2, halfDepth * 2).rotateX(-Math.PI / 2);
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    ...ADDED,
    uniforms: waterUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      ${WATER_GLSL}
      varying vec3 vWorld;

      float rippleHeight(vec2 p, float t) {
        return valueNoise(vec3(p * 1.5, t * 0.45))
          + 0.45 * valueNoise(vec3(p * 3.8 - t * 0.3, t * 0.8));
      }

      void main() {
        float t = uTime * (0.3 + uFlow * 1.4);
        vec2 p = vWorld.xz;
        float e = 0.09;
        float h = rippleHeight(p, t);
        vec2 slope = vec2(rippleHeight(p + vec2(e, 0.0), t) - h, rippleHeight(p + vec2(0.0, e), t) - h) / e;
        vec3 normal = normalize(vec3(-slope.x * 0.07, 1.0, -slope.y * 0.07));
        vec3 toCamera = normalize(cameraPosition - vWorld);
        float mirrors = 0.02 + 0.98 * pow(1.0 - max(dot(normal, toCamera), 0.0), 5.0);

        // It mirrors the lamp above, three clusters of diodes in a dark bar, and the dim warm room.
        vec3 up = reflect(-toCamera, normal);
        vec2 bar = vWorld.xz + up.xz * (1.8 / max(up.y, 0.05));
        float cluster = abs(fract(bar.x + 0.5) - 0.5);
        float lit = smoothstep(0.34, 0.26, cluster) * smoothstep(1.4, 1.3, abs(bar.x)) * smoothstep(0.34, 0.26, abs(bar.y + 0.25));
        gl_FragColor = vec4(mix(vec3(0.10, 0.085, 0.07), vec3(9.0, 11.0, 14.0), lit), 1.0);
        #include <tonemapping_fragment>
        gl_FragColor *= mirrors; // see the panes in room.js
        #include <colorspace_fragment>
        gl_FragColor.a = mirrors;
      }
    `,
  });
  const surface = new THREE.Mesh(geometry, material);
  surface.position.y = waterLevel;
  surface.renderOrder = 3;
  return surface;
}

/** A few specks drifting with the current, as in any real tank. */
function createSpecks(count = 70) {
  const { halfWidth, halfDepth, waterLevel } = TANK;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() * 2 - 1) * (halfWidth - 0.1);
    positions[i * 3 + 1] = Math.random() * (waterLevel - 0.3) + 0.2;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * (halfDepth - 0.1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: waterUniforms,
    vertexShader: /* glsl */ `
      ${WATER_GLSL}
      ${SEEN_GLSL}
      void main() {
        vec3 p = position + current(position, uTime) * 0.5;
        p.x += sin(uTime * 0.05 + position.z * 4.0) * 0.3;
        p = clamp(p, uTankMin + 0.06, uTankMax - 0.06);
        vec4 view = viewMatrix * vec4(seenInTank(p).xyz, 1.0);
        gl_PointSize = clamp(11.0 / -view.z, 1.0, 3.0);
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uLight;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(0.75, 0.9, 1.0, smoothstep(0.5, 0.1, d) * 0.12 * uLight);
      }
    `,
  });

  const specks = new THREE.Points(geometry, behindGlass(material));
  specks.frustumCulled = false;
  specks.renderOrder = 2;
  return specks;
}

/**
 * @param {THREE.Scene} tank   what stands in the water
 * @param {THREE.Scene} glass  what lies over it
 */
export function createWater(tank, glass) {
  tank.add(createSpecks());
  glass.add(createSurface());
  return {
    /** Sets the water's clock: the light and the current follow from it alone. */
    setTime(seconds) {
      waterUniforms.uTime.value = seconds;
    },
    update(dt) {
      waterUniforms.uTime.value += dt;
    },
  };
}
