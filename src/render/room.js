/**
 * The room: a wall, a wooden table and what stands on it, the tank's glass and
 * its lamp. Blender has modelled and lit it all (tools/scene/room.py,
 * tools/bake/); only the feeder moves, and is built here.
 */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { FOOD_DROPS } from '../sim/layout.js';
import { TAU, easeInOut } from '../util/math.js';
import { loadPicture, readAsset } from './assetFile.js';
import { AROUND_GLSL, aroundUniform, finish } from './finishes.js';
import { LAMP_AT } from './lighting.js';
import { ADDED, SOLID } from './shaders.js';

const { halfWidth, halfDepth, height, waterLevel, glassThickness } = TANK;
const TABLE_TOP = -0.1;
const JAR_HEIGHT = 1.35;

function box(width, tall, depth, material) {
  return new THREE.Mesh(new THREE.BoxGeometry(width, tall, depth), material);
}

/** Fetches all there is to the room. */
export async function loadRoom(assetUrl) {
  const [file, picture, around] = await Promise.all([
    fetch(assetUrl('room.bin')).then(readAsset),
    loadPicture(assetUrl('room.webp')),
    loadPicture(assetUrl('around.webp')),
  ]);
  around.wrapS = THREE.RepeatWrapping;
  aroundUniform.value = around;
  return { file, picture };
}

/** Everything that stands still: it looks the way it was baked. */
function createStillThings({ file: { arrays, scale, brightest }, picture }, uJar) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(arrays.position, 3, true));
  geometry.setAttribute('color', new THREE.BufferAttribute(arrays.color, 3, true));
  geometry.setAttribute('uv', new THREE.BufferAttribute(arrays.uv, 2, true));
  geometry.setIndex(new THREE.BufferAttribute(arrays.index, 1));

  const material = new THREE.ShaderMaterial({
    ...SOLID,
    uniforms: {
      uScale: { value: scale },
      uBrightest: { value: brightest },
      uPicture: { value: picture },
      uJar,
    },
    vertexShader: /* glsl */ `
      uniform float uScale;
      attribute vec3 color;
      varying vec3 vLight, vWorld;
      varying vec2 vUv;
      void main() {
        vLight = color;
        vUv = uv;
        vWorld = position * uScale;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uPicture;
      uniform float uBrightest;
      uniform vec4 uJar; // where the food jar is, and how wide
      const float TABLE = ${TABLE_TOP.toFixed(2)};
      varying vec3 vLight, vWorld;
      varying vec2 vUv;

      // The jar keeps the lamp's light from the table: its shadow lies between those of its foot and of its lid.
      vec3 besideJar(vec2 at) {
        const vec3 LAMP = vec3(${LAMP_AT.map((v) => v.toFixed(2)).join(', ')});
        float lifted = max(uJar.y - TABLE, 0.0);
        vec2 heights = min(lifted + vec2(0.0, ${JAR_HEIGHT.toFixed(2)}), 6.0);
        vec2 wider = (LAMP.y - TABLE) / (LAMP.y - TABLE - heights);
        vec2 foot = LAMP.xz + (uJar.xz - LAMP.xz) * wider.x;
        vec2 lid = LAMP.xz + (uJar.xz - LAMP.xz) * wider.y;
        vec2 along = lid - foot;
        float share = clamp(dot(at - foot, along) / dot(along, along), 0.0, 1.0);
        float radius = uJar.w * mix(wider.x, wider.y, share);
        float soft = 0.012 + 0.035 * share + 0.1 * lifted;
        float open = smoothstep(-soft, soft, distance(at, foot + along * share) - radius);
        float touch = exp(-max(distance(at, uJar.xz) - uJar.w, 0.0) * 12.0 - lifted * 6.0);
        // The floor lamp still reaches it: what is left is warm.
        vec3 shaded = mix(vec3(0.24, 0.185, 0.15), vec3(1.0), 0.6 * smoothstep(0.0, 4.0, lifted));
        return mix(shaded, vec3(1.0), open) * (1.0 - 0.5 * touch);
      }

      void main() {
        vec3 light = vLight * texture2D(uPicture, vUv).rgb;
        light *= light * uBrightest;
        if (abs(vWorld.y - TABLE) < 0.004) light *= besideJar(vWorld.xz);
        gl_FragColor = vec4(light, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const things = new THREE.Mesh(geometry, material);
  things.frustumCulled = false;
  return things;
}

/** Behind it all: the rest of the room, out of focus. */
function createSurroundings() {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { uAround: aroundUniform },
    vertexShader: /* glsl */ `
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vDirection;
      ${AROUND_GLSL}
      void main() {
        gl_FragColor = vec4(roomLight(vDirection, 0.4), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), material);
  sphere.renderOrder = -1;
  return sphere;
}

/** The panes' outer faces: clear, but for what they mirror. */
function createPanes() {
  const tall = height - TABLE_TOP - 0.02;
  const geometry = new THREE.BoxGeometry(
    (halfWidth + glassThickness) * 2,
    tall,
    (halfDepth + glassThickness) * 2,
  );
  // Neither top nor bottom, and nothing on the back, where the film is.
  geometry.setIndex([0, 1, 4].flatMap((side) => [0, 2, 1, 2, 3, 1].map((i) => side * 4 + i)));
  const panes = new THREE.Mesh(
    geometry,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      // They lie over all that is in the tank, however flat one looks along them.
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -40,
      ...ADDED,
      uniforms: { uAround: aroundUniform },
      vertexShader: /* glsl */ `
        varying vec3 vNormalInRoom, vToEye;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.0);
          vNormalInRoom = normal; // the panes stand square to the room
          vToEye = cameraPosition - world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vNormalInRoom, vToEye;
        ${AROUND_GLSL}
        void main() {
          vec3 toEye = normalize(vToEye);
          float facing = clamp(dot(vNormalInRoom, toEye), 0.0, 1.0);
          float mirrors = 0.045 + 0.955 * pow(1.0 - facing, 5.0);
          gl_FragColor = vec4(roomLight(reflect(-toEye, vNormalInRoom), 0.1), 1.0);
          #include <tonemapping_fragment>
          // On the screen, light that is added to light counts for less than it does in the room.
          gl_FragColor *= mirrors;
          #include <colorspace_fragment>
          gl_FragColor.a = mirrors;
        }
      `,
    }),
  );
  panes.position.y = height - tall / 2;
  panes.renderOrder = 6;
  return panes;
}

/** The glass where one looks at its edge, the black joints above the water, and the line of the water. */
function createEdges() {
  const edges = new THREE.Group();
  const paint = (r, g, b, opacity = 1) =>
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(r, g, b),
      ...(opacity < 1 ? { opacity, transparent: true, depthWrite: false } : SOLID),
    });
  const cut = paint(0.1, 0.17, 0.155);
  const joint = paint(0.008, 0.011, 0.011);
  const line = paint(0.2, 0.3, 0.36, 0.45);

  const strip = (width, tall, depth, x, y, z, material) => {
    const each = box(width, tall, depth, material);
    each.position.set(x, y, z);
    each.renderOrder = material.transparent ? 7 : 0;
    edges.add(each);
  };
  const wide = (halfWidth + glassThickness) * 2;
  const middleX = halfWidth + glassThickness / 2;
  const middleZ = halfDepth + glassThickness / 2;
  const dry = height - waterLevel;
  for (const side of [1, -1]) {
    strip(wide, 0.012, glassThickness, 0, height, side * middleZ, cut);
    strip(glassThickness, 0.012, halfDepth * 2, side * middleX, height, 0, cut);
    strip(halfWidth * 2, 0.02, 0.01, 0, waterLevel + 0.008, side * (halfDepth - 0.005), line);
    strip(0.01, 0.02, halfDepth * 2, side * (halfWidth - 0.005), waterLevel + 0.008, 0, line);
    for (const end of [1, -1]) {
      strip(glassThickness, dry, 0.004, side * middleX, height - dry / 2, end * halfDepth, joint);
    }
  }
  return edges;
}

/**
 * The automatic feeder clipped to the left pane: a drum of flakes that makes
 * one turn at every meal.
 */
function createFeeder() {
  const feeder = new THREE.Group();
  feeder.name = 'feeder';
  const shell = finish({ color: 0xe9e6df, roughness: 0.4, reflection: 0.5 });
  const dark = finish({ color: 0x24282a, roughness: 0.5 });
  const amber = finish({ color: 0xc98a3a, roughness: 0.2, reflection: 1, opacity: 0.88 });

  const body = box(0.3, 0.4, 0.6, shell);
  body.position.set(-0.06, 0.25, 0);
  const clip = box(0.16, 0.3, 0.4, dark);
  clip.position.set(-0.02, -0.08, 0);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.34, 28), amber);
  drum.rotation.z = Math.PI / 2;
  drum.position.set(0.26, 0.25, 0);
  const slot = box(0.3, 0.05, 0.1, dark);
  slot.position.set(0, -0.19, 0);
  drum.add(slot);

  feeder.add(body, clip, drum);
  feeder.position.set(-(halfWidth + glassThickness / 2), height, FOOD_DROPS.feeder.z);

  let turning = -1;
  return {
    object: feeder,
    /** Starts one turn of the drum. */
    turn() {
      turning = 0;
    },
    update(dt) {
      if (turning < 0) return;
      turning += dt / 2.2;
      drum.rotation.x = easeInOut(Math.min(turning, 1)) * TAU;
      if (turning >= 1) turning = -1;
    },
  };
}

/**
 * @param {THREE.Scene} room   what is seen before one looks into the water
 * @param {THREE.Scene} glass  what lies over it
 * @param {Awaited<ReturnType<typeof loadRoom>>} loaded
 */
export function createRoom(room, glass, loaded) {
  const uJar = { value: new THREE.Vector4(0, 99, 0, 0.44) };
  const feeder = createFeeder();
  room.add(createSurroundings(), createStillThings(loaded, uJar), createEdges(), feeder.object);
  glass.add(createPanes());

  return {
    tableTop: TABLE_TOP,
    feeder,
    update(dt, jar) {
      feeder.update(dt);
      uJar.value.set(jar.x, jar.y, jar.z, uJar.value.w);
    },
  };
}
