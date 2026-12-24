/**
 * The room: a wall, a wooden table, and on it the glass tank with its lamp,
 * circulation pump and automatic feeder.
 */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { FOOD_DROPS } from '../sim/layout.js';
import { TAU, easeInOut } from '../util/math.js';
import { createSceneryRandom } from '../util/random.js';
import { waterUniforms } from './water.js';

const { halfWidth, halfDepth, height, waterLevel, glassThickness } = TANK;
const TABLE_TOP = -0.1;

function box(width, tall, depth, material) {
  return new THREE.Mesh(new THREE.BoxGeometry(width, tall, depth), material);
}

/** A soft round gradient, for contact shadows and pools of light. */
function radialTexture(inner, outer) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const fill = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  fill.addColorStop(0, inner);
  fill.addColorStop(1, outer);
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

/** The wall behind, with the tank lamp's blue spill on it. */
function createBackdrop() {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: waterUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uLight;
      varying vec3 vDirection;

      void main() {
        vec3 dir = normalize(vDirection);
        float wall = smoothstep(-0.3, 0.45, dir.y) * (1.0 - 0.5 * smoothstep(0.3, 1.0, dir.y));
        vec3 color = mix(vec3(0.045, 0.034, 0.028), vec3(0.20, 0.165, 0.14), wall);
        // Daylight falls from the left; the lamp throws blue up the wall behind the tank.
        color *= 0.8 + 0.35 * smoothstep(0.6, -0.9, dir.x);
        float spill = exp(-pow(length(vec2(dir.x * 1.4, dir.y - 0.28)) * 2.4, 2.0)) * step(dir.z, 0.0);
        color += vec3(0.02, 0.07, 0.13) * spill * uLight;
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(45, 32, 16), material);
}

/** Oak planks: grain lines that bend around the odd knot. */
function woodTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const random = createSceneryRandom(5);
  const planks = 4;
  const plankHeight = canvas.height / planks;

  for (let plank = 0; plank < planks; plank++) {
    const top = plank * plankHeight;
    ctx.fillStyle = `hsl(${random.range(25, 29)} 42% ${random.range(42, 50)}%)`;
    ctx.fillRect(0, top, canvas.width, plankHeight);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, canvas.width, plankHeight);
    ctx.clip();

    const knotX = random.range(200, 800);
    const knotY = top + random.range(30, 100);
    for (let line = 0; line < 52; line++) {
      const y = top + line * 2.6 + random.range(0, 2);
      ctx.strokeStyle = `hsla(${random.range(18, 26)} 55% ${random.range(20, 36)}% / ${random.range(0.1, 0.38)})`;
      ctx.lineWidth = random.range(0.5, 2.2);
      ctx.beginPath();
      for (let x = 0; x <= canvas.width; x += 16) {
        const nearKnot = Math.exp(-(((x - knotX) / 120) ** 2));
        const side = y > knotY ? 1 : -1;
        const bulge = nearKnot * side * 20 * Math.exp(-Math.abs(y - knotY) / 40);
        ctx.lineTo(x, y + Math.sin(x * 0.006 + plank * 2) * 5 + bulge);
      }
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(40, 18, 6, 0.75)';
    ctx.fillRect(0, top, canvas.width, 2);
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function createTable(environment) {
  const table = new THREE.Group();
  const grain = woodTexture();
  const edgeGrain = grain.clone();
  edgeGrain.repeat.set(1, 0.12);

  const finish = { roughness: 0.42, envMap: environment, envMapIntensity: 0.55 };
  const top = new THREE.MeshStandardMaterial({
    map: grain,
    bumpMap: grain,
    bumpScale: 0.5,
    ...finish,
  });
  const edge = new THREE.MeshStandardMaterial({ map: edgeGrain, ...finish });

  const slab = box(12.5, 0.42, 7.6, [edge, edge, top, top, edge, edge]);
  slab.position.y = TABLE_TOP - 0.21;
  slab.receiveShadow = true;
  table.add(slab);

  for (const z of [3.2, -3.2]) {
    const apron = box(11.3, 0.75, 0.22, edge);
    apron.position.set(0, TABLE_TOP - 0.8, z);
    table.add(apron);
  }
  for (const x of [-5.6, 5.6]) {
    for (const z of [-3.2, 3.2]) {
      const leg = box(0.5, 9, 0.5, edge);
      leg.position.set(x, TABLE_TOP - 4.9, z);
      table.add(leg);
    }
  }

  // The tank's shadow where it stands, and the lamp's blue spilling round it.
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(halfWidth * 2 + 2.2, halfDepth * 2 + 2.2),
    new THREE.MeshBasicMaterial({
      map: radialTexture('rgba(0, 0, 0, 0.55)', 'rgba(0, 0, 0, 0)'),
      transparent: true,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = TABLE_TOP + 0.004;

  const spill = new THREE.Mesh(
    new THREE.PlaneGeometry(halfWidth * 2 + 5, halfDepth * 2 + 4.5),
    new THREE.MeshBasicMaterial({
      map: radialTexture('rgba(70, 150, 230, 0.33)', 'rgba(70, 150, 230, 0)'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  spill.rotation.x = -Math.PI / 2;
  spill.position.y = TABLE_TOP + 0.006;

  table.add(shadow, spill);
  return table;
}

/**
 * Glass that stays almost invisible face-on yet keeps its reflections: the
 * mirror image of the room is added on top of the see-through pane instead
 * of fading with it.
 */
function createGlassMaterial(environment) {
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xdcf2ec,
    roughness: 0.03,
    transparent: true,
    opacity: 0.05,
    depthWrite: false,
    envMap: environment,
    envMapIntensity: 1.15,
  });
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      /* glsl */ `
        float glassAlpha = clamp(diffuseColor.a + dot(totalSpecular, vec3(0.3, 0.5, 0.2)), 0.0, 1.0);
        outgoingLight = (totalDiffuse * diffuseColor.a + totalSpecular) / max(glassAlpha, 1e-3);
        diffuseColor.a = glassAlpha;
        #include <opaque_fragment>
      `,
    );
  };
  return material;
}

/** The film stuck to the back pane: deep blue toward the water, black behind. */
function createBackFilm() {
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: waterUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uLight;
      varying vec2 vUv;
      void main() {
        vec3 blue = mix(vec3(0.004, 0.035, 0.085), vec3(0.015, 0.14, 0.30), smoothstep(0.0, 1.0, vUv.y));
        vec3 color = gl_FrontFacing ? blue * (0.35 + 0.65 * uLight) : vec3(0.012);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  const film = new THREE.Mesh(new THREE.PlaneGeometry(halfWidth * 2, height), material);
  film.position.set(0, height / 2, -(halfDepth + glassThickness + 0.006));
  return film;
}

function createTank(environment) {
  const tank = new THREE.Group();
  const glass = createGlassMaterial(environment);
  const outerWidth = (halfWidth + glassThickness) * 2;

  const panes = [
    [outerWidth, glassThickness, 0, halfDepth + glassThickness / 2],
    [outerWidth, glassThickness, 0, -(halfDepth + glassThickness / 2)],
    [glassThickness, halfDepth * 2, halfWidth + glassThickness / 2, 0],
    [glassThickness, halfDepth * 2, -(halfWidth + glassThickness / 2), 0],
  ];
  for (const [width, depth, x, z] of panes) {
    const pane = box(width, height, depth, glass);
    pane.position.set(x, height / 2, z);
    pane.renderOrder = 6;
    tank.add(pane);
  }

  // Polished top edges of the glass, the silicone in the corners, the waterline.
  const polish = new THREE.MeshBasicMaterial({
    color: 0xbfeee2,
    transparent: true,
    opacity: 0.4,
    depthWrite: false,
  });
  const silicone = new THREE.MeshBasicMaterial({
    color: 0x0b1113,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });
  const waterline = new THREE.MeshBasicMaterial({
    color: 0xcfefff,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  const rim = (width, depth, x, y, z, material, tall = 0.02) => {
    const strip = box(width, tall, depth, material);
    strip.position.set(x, y, z);
    strip.renderOrder = 7;
    tank.add(strip);
  };
  for (const side of [1, -1]) {
    rim(outerWidth, glassThickness, 0, height, side * (halfDepth + glassThickness / 2), polish);
    rim(glassThickness, halfDepth * 2, side * (halfWidth + glassThickness / 2), height, 0, polish);
    rim(halfWidth * 2, 0.012, 0, waterLevel, side * (halfDepth - 0.006), waterline, 0.014);
    rim(0.012, halfDepth * 2, side * (halfWidth - 0.006), waterLevel, 0, waterline, 0.014);
    for (const end of [1, -1]) {
      rim(
        0.03,
        0.03,
        side * (halfWidth - 0.015),
        height / 2,
        end * (halfDepth - 0.015),
        silicone,
        height,
      );
    }
  }

  // The black foam mat every glass tank stands on.
  const mat = box(
    outerWidth + 0.1,
    0.07,
    (halfDepth + glassThickness) * 2 + 0.1,
    new THREE.MeshStandardMaterial({ color: 0x121516, roughness: 0.95 }),
  );
  mat.position.y = TABLE_TOP + 0.035;

  tank.add(mat, createBackFilm());
  return tank;
}

/** The LED bar on its two arms, clamped to the back pane. */
function createLamp(environment) {
  const lamp = new THREE.Group();
  const housing = new THREE.MeshStandardMaterial({
    color: 0x1c1f21,
    roughness: 0.35,
    metalness: 0.7,
    envMap: environment,
  });
  const diffuser = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.8, 2.2) });
  const y = height + 1.0;

  const bar = box(3.5, 0.11, 1.05, housing);
  bar.position.set(0, y, 0);
  const panel = box(3.2, 0.02, 0.8, diffuser);
  panel.position.set(0, y - 0.06, 0);
  lamp.add(bar, panel);

  const back = -(halfDepth + glassThickness);
  for (const x of [-1.5, 1.5]) {
    const post = box(0.06, 1.15, 0.06, housing);
    post.position.set(x, height + 0.45, back);
    const arm = box(0.06, 0.06, halfDepth + 0.2, housing);
    arm.position.set(x, y, back / 2 - 0.05);
    const clamp = box(0.2, 0.22, 0.22, housing);
    clamp.position.set(x, height - 0.05, back);
    lamp.add(post, arm, clamp);
  }
  return { lamp, diffuser };
}

/** A small circulation pump held to the left pane by its magnet. */
function createPump() {
  const pump = new THREE.Group();
  const plastic = new THREE.MeshStandardMaterial({ color: 0x15191b, roughness: 0.5 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.3, 24), plastic);
  body.rotation.z = Math.PI / 2;
  body.position.x = 0.17;
  const magnet = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 24), plastic);
  magnet.rotation.z = Math.PI / 2;
  magnet.position.x = -glassThickness - 0.07;
  pump.add(body, magnet);
  for (const radius of [0.05, 0.1, 0.15]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.008, 6, 24), plastic);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = 0.33;
    pump.add(ring);
  }
  pump.position.set(-halfWidth, 4.2, -1.2);
  return pump;
}

/**
 * The automatic feeder clipped to the left pane: a drum of flakes that makes
 * one turn at every meal.
 */
function createFeeder(environment) {
  const feeder = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({
    color: 0xe9e6df,
    roughness: 0.4,
    envMap: environment,
    envMapIntensity: 0.5,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x24282a, roughness: 0.5 });
  const amber = new THREE.MeshPhysicalMaterial({
    color: 0xc98a3a,
    roughness: 0.2,
    transparent: true,
    opacity: 0.78,
    envMap: environment,
  });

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

export function createRoom(scene, environment) {
  const { lamp, diffuser } = createLamp(environment);
  const feeder = createFeeder(environment);
  scene.add(
    createBackdrop(),
    createTable(environment),
    createTank(environment),
    lamp,
    createPump(),
    feeder.object,
  );

  return {
    tableTop: TABLE_TOP,
    feeder,
    update(dt) {
      feeder.update(dt);
      const light = waterUniforms.uLight.value;
      diffuser.color.setRGB(1.6 * light, 1.8 * light, 2.2 * light);
    },
  };
}
