/**
 * The jar of fish food on the table. Tap it and it lifts over the tank,
 * tips, shakes out a meal and goes back to its place.
 */

import * as THREE from 'three';
import { TANK } from '../config.js';
import { FOOD_DROPS } from '../sim/layout.js';
import { TAU, easeInOut, saturate } from '../util/math.js';

/** Seconds for the lift, the shake and the return. */
const TIMING = Object.freeze({ lift: 0.95, shake: 2.6, back: 1.05 });

/** Seconds a flake spends in the air between the jar and the water. */
export const FLAKE_AIR_TIME = 0.4;

const lathe = (profile, material) => {
  const points = profile.map(([radius, y]) => new THREE.Vector2(radius, y));
  const mesh = new THREE.Mesh(new THREE.LatheGeometry(points, 48), material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

/** A little clownfish for the label. */
function drawLabelFish(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const ink = '#17130f';
  const body = () => {
    ctx.beginPath();
    ctx.ellipse(0, 0, 78, 45, 0, 0, TAU);
  };

  // Tail, with its dark edge.
  for (const [color, grow] of [
    [ink, 1],
    ['#f47a1c', 0.86],
  ]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(66, 0);
    ctx.quadraticCurveTo(98, -44 * grow, 118 + 4 * grow, -30 * grow);
    ctx.quadraticCurveTo(124 + 7 * grow, 0, 118 + 4 * grow, 30 * grow);
    ctx.quadraticCurveTo(98, 44 * grow, 66, 0);
    ctx.fill();
  }

  // Dorsal and anal fins.
  ctx.fillStyle = '#e4660f';
  ctx.beginPath();
  ctx.moveTo(-34, -38);
  ctx.quadraticCurveTo(-8, -72, 18, -48);
  ctx.quadraticCurveTo(38, -62, 54, -28);
  ctx.lineTo(40, -10);
  ctx.lineTo(-34, -20);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-6, 38);
  ctx.quadraticCurveTo(16, 68, 40, 30);
  ctx.fill();

  body();
  ctx.fillStyle = '#f98324';
  ctx.fill();
  ctx.save();
  body();
  ctx.clip();
  for (const [barX, barWidth] of [
    [-42, 15],
    [6, 22],
    [58, 13],
  ]) {
    ctx.fillStyle = ink;
    ctx.fillRect(barX - barWidth / 2 - 4, -60, barWidth + 8, 120);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(barX - barWidth / 2, -60, barWidth, 120);
  }
  ctx.restore();

  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(-60, -8, 6.5, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-62, -10, 2.2, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/** The printed label: a picture, no words. */
function createLabel() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');

  const sea = ctx.createLinearGradient(0, 0, 0, 400);
  sea.addColorStop(0, '#0a6a96');
  sea.addColorStop(1, '#084a70');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 0, 1024, 400);

  // Sea bed along the bottom, with a few branches of coral.
  ctx.fillStyle = '#0d7fa8';
  for (let x = 0; x <= 1024; x += 128) {
    ctx.beginPath();
    ctx.ellipse(x, 404, 96, 70, 0, 0, TAU);
    ctx.fill();
  }
  ctx.strokeStyle = '#ff8a5c';
  ctx.lineCap = 'round';
  for (const [x, lean] of [
    [250, -1],
    [770, 1],
  ]) {
    for (let branch = -2; branch <= 2; branch++) {
      ctx.lineWidth = 12 - Math.abs(branch) * 2;
      ctx.beginPath();
      ctx.moveTo(x, 385);
      ctx.quadraticCurveTo(
        x + branch * 14,
        320,
        x + branch * 34 + lean * 8,
        262 + Math.abs(branch) * 16,
      );
      ctx.stroke();
    }
  }

  // Bubbles, and the flakes the jar holds.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  for (const [x, y, radius] of [
    [398, 150, 9],
    [380, 118, 6],
    [650, 190, 8],
    [664, 160, 5],
    [140, 170, 8],
    [884, 120, 8],
  ]) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    ctx.fill();
  }
  const flakeColors = ['#e2553a', '#e9a23b', '#7aa83c', '#b5652a'];
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = flakeColors[i % flakeColors.length];
    ctx.beginPath();
    ctx.ellipse(60 + ((i * 197) % 900), 40 + ((i * 71) % 70), 9, 5, i, 0, TAU);
    ctx.fill();
  }

  drawLabelFish(ctx, 512, 215, 1.3);

  ctx.fillStyle = '#f3ead2';
  ctx.fillRect(0, 0, 1024, 14);
  ctx.fillRect(0, 386, 1024, 14);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * @param {THREE.Scene} scene
 * @param {{ home: THREE.Vector3, environment: THREE.Texture }} options
 */
export function createBottle(scene, { home, environment }) {
  const jar = new THREE.Group();
  const shine = { envMap: environment, envMapIntensity: 0.7 };
  const plastic = new THREE.MeshPhysicalMaterial({
    color: 0xf3ead2,
    roughness: 0.35,
    clearcoat: 0.5,
    ...shine,
  });
  const red = new THREE.MeshPhysicalMaterial({
    color: 0xd9480a,
    roughness: 0.35,
    clearcoat: 0.4,
    ...shine,
  });
  const flakes = new THREE.MeshStandardMaterial({ color: 0x6b4526, roughness: 1 });

  jar.add(
    lathe(
      [
        [0, 0],
        [0.38, 0],
        [0.43, 0.03],
        [0.44, 0.08],
        [0.44, 1.02],
        [0.42, 1.1],
        [0.35, 1.17],
        [0.33, 1.2],
        [0.33, 1.24],
      ],
      plastic,
    ),
    lathe(
      [
        [0.37, 1.19],
        [0.375, 1.21],
        [0.375, 1.33],
        [0.36, 1.35],
        [0.2, 1.35],
        [0.2, 1.33],
      ],
      red,
    ),
  );

  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(0.446, 0.446, 0.8, 64, 1, true, Math.PI, TAU),
    new THREE.MeshPhysicalMaterial({
      map: createLabel(),
      roughness: 0.42,
      clearcoat: 0.35,
      ...shine,
    }),
  );
  label.position.y = 0.55;
  jar.add(label);

  // Grip ribs round the cap, the food seen through its opening, and the flip lid.
  const ribs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.014, 0.11, 0.014), red, 36);
  const ribMatrix = new THREE.Matrix4();
  for (let i = 0; i < 36; i++) {
    const angle = (i / 36) * TAU;
    ribMatrix
      .makeRotationY(angle)
      .setPosition(Math.sin(angle) * 0.377, 1.27, Math.cos(angle) * 0.377);
    ribs.setMatrixAt(i, ribMatrix);
  }
  const contents = new THREE.Mesh(new THREE.CircleGeometry(0.2, 24).rotateX(-Math.PI / 2), flakes);
  contents.position.y = 1.335;
  const lid = new THREE.Group();
  const lidCap = lathe(
    [
      [0, 0],
      [0.235, 0],
      [0.235, 0.03],
      [0.22, 0.045],
      [0, 0.045],
    ],
    red,
  );
  lidCap.position.x = -0.24;
  lid.position.set(0.24, 1.352, 0);
  lid.add(lidCap);
  jar.add(ribs, contents, lid);

  // An unseen, generous shape to catch taps.
  const hitTarget = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, 1.75, 12),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  hitTarget.position.y = 0.7;
  jar.add(hitTarget);

  const restTurn = -0.2;
  const pourSpot = new THREE.Vector3(
    FOOD_DROPS.bottle.x + 1.12,
    TANK.height + 1.25,
    FOOD_DROPS.bottle.z,
  );
  jar.position.copy(home);
  jar.rotation.y = restTurn;
  scene.add(jar);

  let clock = -1; // seconds into the pour, or -1 when the jar stands on the table
  let onPour = null;
  let poured = false;
  let wobble = 0;

  return {
    object: jar,
    hitTarget,
    /** Where flakes leave the jar while it pours, in world space. */
    mouth: new THREE.Vector3(FOOD_DROPS.bottle.x + 0.2, TANK.height + 0.75, FOOD_DROPS.bottle.z),

    get busy() {
      return clock >= 0;
    },

    /** Starts a pour; `whenTipped` runs at the moment food leaves the jar. */
    pour(whenTipped) {
      if (clock >= 0) return;
      clock = 0;
      poured = false;
      onPour = whenTipped;
    },

    /** A small shake of the head: there is still food in the water. */
    refuse() {
      wobble = 0.5;
    },

    update(dt) {
      if (wobble > 0) {
        wobble = Math.max(0, wobble - dt);
        jar.rotation.z = Math.sin(wobble * 38) * 0.06 * wobble * 2;
      }
      if (clock < 0) return;
      clock += dt;

      const { lift, shake, back } = TIMING;
      const out = easeInOut(saturate(clock / lift));
      const home01 = easeInOut(saturate((clock - lift - shake) / back));
      const travel = out * (1 - home01);
      const tip =
        easeInOut(saturate((clock - lift * 0.55) / (lift * 0.6))) *
        (1 - easeInOut(saturate((clock - lift - shake + 0.1) / (back * 0.55))));
      const shaking = clock > lift && clock < lift + shake ? Math.sin((clock - lift) * 21) : 0;

      if (!poured && clock > lift - 0.05) {
        poured = true;
        onPour?.();
      }

      jar.position.lerpVectors(home, pourSpot, travel);
      jar.position.x += Math.sin(travel * Math.PI) * 0.55;
      jar.position.y += Math.max(0, Math.min(travel * 3, 1) - travel) * 2.2 + shaking * 0.07;
      jar.rotation.set(0, restTurn * (1 - travel), tip * 2.25 + shaking * 0.07);
      lid.rotation.z = -tip * 2.3;

      if (clock > lift + shake + back) {
        clock = -1;
        jar.position.copy(home);
        jar.rotation.set(0, restTurn, 0);
        lid.rotation.z = 0;
      }
    },
  };
}
