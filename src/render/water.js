/**
 * Water: the uniforms every submerged thing shares, the GLSL that makes a
 * material look as if it sits under water, and the visible water itself.
 */

import * as THREE from 'three';
import { TANK, WATER } from '../config.js';
import { ROCK_GLSL, rockUniforms } from './rockField.js';
import './shaders.js';
import { CAUSTICS_GLSL, CURRENT_GLSL } from './waterMotion.js';

export const waterUniforms = {
  uTime: { value: 0 },
  uLight: { value: 1 },
  uFlow: { value: WATER.flow },
  uLevel: { value: TANK.waterLevel },
  uTankMin: { value: new THREE.Vector3(-TANK.halfWidth, 0, -TANK.halfDepth) },
  uTankMax: { value: new THREE.Vector3(TANK.halfWidth, TANK.waterLevel, TANK.halfDepth) },
  uScatter: { value: new THREE.Color(0x0d6ea6) },
};

/** Functions available to every shader that calls `submerge`. */
export const WATER_GLSL = /* glsl */ `
  uniform float uTime, uLight, uFlow, uLevel;
  uniform vec3 uTankMin, uTankMax, uScatter;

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

  // Length of the sight line, camera to point, that runs through water.
  float waterPath(vec3 point) {
    vec3 ray = point - cameraPosition;
    float reach = length(ray);
    vec3 dir = ray / reach + 1e-5;
    vec3 a = (uTankMin - cameraPosition) / dir;
    vec3 b = (uTankMax - cameraPosition) / dir;
    vec3 lo = min(a, b);
    vec3 hi = max(a, b);
    float enter = max(max(max(lo.x, lo.y), lo.z), 0.0);
    float leave = min(min(min(hi.x, hi.y), hi.z), reach);
    return max(leave - enter, 0.0);
  }

  ${CAUSTICS_GLSL}

  // Colour after its trip through water: red fades first, blue haze builds.
  vec3 seenThroughWater(vec3 color, vec3 point) {
    float path = waterPath(point);
    return color * exp(-path * vec3(0.060, 0.020, 0.012))
      + uScatter * uLight * (1.0 - exp(-path * 0.045));
  }

  ${CURRENT_GLSL}
`;

/** Fragment-only helpers (they need screen-space derivatives). */
const SURFACE_GLSL = /* glsl */ `
  // Tilts a normal by the slope of a height that was computed in the shader.
  vec3 bumpNormal(vec3 normal, vec3 viewPosition, float height) {
    vec3 dpdx = dFdx(viewPosition);
    vec3 dpdy = dFdy(viewPosition);
    vec3 r1 = cross(dpdy, normal);
    vec3 r2 = cross(normal, dpdx);
    float det = dot(dpdx, r1);
    vec3 slope = sign(det) * (dFdx(height) * r1 + dFdy(height) * r2);
    return normalize(abs(det) * normal - slope);
  }
`;

const VARYINGS = /* glsl */ `
  varying vec3 vWorld;
  varying float vFacingUp;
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
  vec4 mvPosition = viewMatrix * tankPosition;
  gl_Position = projectionMatrix * mvPosition;
  vWorld = tankPosition.xyz;
  vFacingUp = inverseTransformDirection(transformedNormal, viewMatrix).y;
`;

const CAUSTIC_LIGHT = /* glsl */ `
  {
    float depth = max(uLevel - vWorld.y, 0.0);
    float ripple = caustics(vWorld.xz + vWorld.y * 0.25, uTime * 0.55);
    float exposed = smoothstep(-0.3, 0.6, vFacingUp) * smoothstep(0.0, 0.5, depth);
    reflectedLight.directDiffuse *=
      mix(1.0, 0.62 + ripple * 1.1, exposed) * exp(-depth * vec3(0.07, 0.025, 0.012));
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
 * Makes a lit material behave as if it were under water: rippling light on
 * the faces that look up, colours that fade with distance, blue haze.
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
        `#include <common>\n${WATER_GLSL}${rockHead}${VARYINGS}${vertexHead}`,
      )
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${vertexNormal}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${vertex}`)
      .replace('#include <project_vertex>', projectVertex(keepInsideTank, keepOutOfRock));

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\n${WATER_GLSL}${SURFACE_GLSL}${VARYINGS}${noiseHead}${fragmentHead}`,
      )
      .replace('#include <color_fragment>', `#include <color_fragment>\n${noiseBody}${albedo}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${normal}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${emissive}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${CAUSTIC_LIGHT}`)
      .replace(
        '#include <opaque_fragment>',
        `outgoingLight = seenThroughWater(outgoingLight, vWorld);\n#include <opaque_fragment>`,
      );
  };
  material.customProgramCacheKey = () => `submerged:${key}:${keepInsideTank}:${keepOutOfRock}`;
  return material;
}

const WORLD_POSITION_VERTEX = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

/** The faint haze of the water volume and the shafts of light inside it. */
function createVolume() {
  const { halfWidth, halfDepth, waterLevel } = TANK;
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    uniforms: waterUniforms,
    vertexShader: WORLD_POSITION_VERTEX,
    fragmentShader: /* glsl */ `
      ${WATER_GLSL}
      varying vec3 vWorld;

      void main() {
        float haze = 1.0 - exp(-waterPath(vWorld) * 0.085);
        float height = smoothstep(0.0, uLevel, vWorld.y);

        float slant = vWorld.x * 0.9 + vWorld.z * 0.6 - vWorld.y * 0.22;
        float shafts = pow(valueNoise(vec3(slant * 1.7, uTime * 0.08, 3.0)), 2.0)
          * valueNoise(vec3(slant * 4.1, uTime * 0.13, 9.0)) * height;

        vec3 color = uScatter * (0.55 + 0.9 * height) + vec3(0.4, 0.72, 0.95) * shafts * 0.7;
        gl_FragColor = vec4(color * uLight, clamp(haze + shafts * 0.22, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const volume = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material);
  volume.scale.set(halfWidth * 2, waterLevel, halfDepth * 2);
  volume.position.y = waterLevel / 2;
  volume.renderOrder = -2;
  return volume;
}

/**
 * The surface. From below it is a rippling mirror (light cannot leave the
 * water at a shallow angle); from above it is nearly clear, with the lamp
 * glinting on the ripples.
 */
function createSurface() {
  const { halfWidth, halfDepth, waterLevel } = TANK;
  const geometry = new THREE.PlaneGeometry(halfWidth * 2, halfDepth * 2).rotateX(-Math.PI / 2);
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    uniforms: waterUniforms,
    vertexShader: WORLD_POSITION_VERTEX,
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
        vec3 normal = normalize(vec3(-slope.x * 0.35, 1.0, -slope.y * 0.35));

        vec3 toCamera = normalize(cameraPosition - vWorld);
        bool fromBelow = toCamera.y < 0.0;
        if (fromBelow) normal.y = -normal.y;

        vec3 toLamp = normalize(vec3(0.1, fromBelow ? -1.0 : 1.0, 0.15));
        float glint = pow(max(dot(reflect(-toCamera, normal), toLamp), 0.0), fromBelow ? 14.0 : 60.0);
        float grazing = pow(1.0 - abs(toCamera.y), 3.0);

        vec3 color;
        float alpha;
        if (fromBelow) {
          float sway = clamp(slope.x + slope.y, -0.5, 1.0);
          vec3 mirror = uScatter * (1.05 + 0.45 * sway) + vec3(0.02, 0.07, 0.11);
          color = mirror + vec3(0.75, 0.9, 1.0) * glint * 0.8;
          alpha = 0.92;
        } else {
          color = vec3(0.55, 0.75, 0.9) * (0.25 + grazing) + vec3(1.0) * glint * 1.6;
          alpha = clamp(0.1 + grazing * 0.5 + glint, 0.0, 0.9);
        }

        gl_FragColor = vec4(color * uLight, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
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
      void main() {
        vec3 p = position + current(position, uTime) * 0.5;
        p.x += sin(uTime * 0.05 + position.z * 4.0) * 0.3;
        p = clamp(p, uTankMin + 0.06, uTankMax - 0.06);
        vec4 view = viewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(11.0 / -view.z, 1.0, 3.0);
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uLight;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(0.75, 0.9, 1.0, smoothstep(0.5, 0.1, d) * 0.2 * uLight);
      }
    `,
  });

  const specks = new THREE.Points(geometry, material);
  specks.frustumCulled = false;
  specks.renderOrder = 2;
  return specks;
}

export function createWater(scene) {
  scene.add(createVolume(), createSurface(), createSpecks());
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
