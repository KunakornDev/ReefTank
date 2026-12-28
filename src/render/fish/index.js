/**
 * Fish: builds a species as a mesh and drives it from what the simulation
 * says the animal is doing. The simulation moves a point through the water;
 * everything that makes it read as a fish (the tail beat that comes with a
 * push and dies away in the glide, the rowing pectorals, the bank into a
 * turn, the glancing eyes, the breathing) is added here.
 */

import * as THREE from 'three';
import { rockDistance } from '../../sim/terrain.js';
import { TAU, clamp, damp, smoothstep } from '../../util/math.js';
import { createEyes } from './eye.js';
import { buildFishGeometry } from './geometry.js';
import { createFishMaterial } from './material.js';
import { createSkin } from './skin.js';
import { clownfish } from './species/clownfish.js';
import { firefish } from './species/firefish.js';
import { royalGramma } from './species/royalGramma.js';

export const FISH_SPECIES = Object.freeze({
  clown: clownfish,
  gramma: royalGramma,
  firefish,
});

/** Geometry and textures are built once per species and shared. */
const shared = new Map();
/** Skins that were baked in Blender (tools/fish/), by species. */
const baked = new Map();

/**
 * Gives a species the pictures that Blender made of its skin, in place of the
 * ones painted here. Call it before the first fish of that species is built.
 *
 * @param {HTMLImageElement} colour
 * @param {HTMLImageElement} relief  a tangent-space normal map
 */
export function useBakedSkin(name, colour, relief) {
  baked.set(name, { colour, relief });
}

function sharedParts(name) {
  if (!shared.has(name)) {
    const anatomy = FISH_SPECIES[name];
    const skin = baked.has(name) ? bakedSkin(baked.get(name)) : createSkin(anatomy);
    shared.set(name, { geometry: buildFishGeometry(anatomy), skin });
  }
  return shared.get(name);
}

function bakedSkin({ colour, relief }) {
  const map = new THREE.Texture(colour);
  map.colorSpace = THREE.SRGBColorSpace;
  const normalMap = new THREE.Texture(relief);
  for (const texture of [map, normalMap]) {
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }
  return { map, normalMap };
}

const WORLD_UP = new THREE.Vector3(0, 1, 0);
const ORIGIN = new THREE.Vector3();
const FORWARD_AXIS = new THREE.Vector3(0, 0, 1);

const scratch = {
  matrix: new THREE.Matrix4(),
  target: new THREE.Quaternion(),
  twist: new THREE.Quaternion(),
};

const wrapAngle = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle));

/**
 * @param {'clown' | 'gramma' | 'firefish'} name
 * @param {{ length: number }} options  nose-to-tail length in tank units
 */
export function createFish(name, { length }) {
  const anatomy = FISH_SPECIES[name];
  const { swim } = anatomy;
  const { geometry, skin } = sharedParts(name);
  const { material, uniforms } = createFishMaterial(skin, anatomy);
  const eyes = createEyes(anatomy);

  const body = new THREE.Mesh(geometry, material);
  body.castShadow = true;
  body.frustumCulled = false; // the shader moves vertices outside the resting bounds

  const object = new THREE.Group();
  object.add(body, ...eyes.meshes);
  object.scale.setScalar(length / anatomy.totalLength);

  // Each fish starts out of step with the others.
  const pose = {
    beat: Math.random() * TAU,
    row: Math.random() * TAU,
    breath: Math.random() * TAU,
    finWave: Math.random() * TAU,
    stroke: 0.2,
    turn: 0,
    heading: null,
    speed: 0,
    braking: 0,
    inverted: 0,
    glanceTimer: 0,
    glance: new THREE.Vector2(),
    glanceTarget: new THREE.Vector2(),
    placed: false,
  };

  function update(view, dt) {
    const speed = view.velocity.length() / length; // body lengths per second
    const hover = 1 - smoothstep(0.25, 1.1, speed);
    const drive = Math.max(view.effort, view.alarm, view.display * 0.8);

    // How fast the heading swings round, left positive.
    const heading = Math.atan2(view.forward.x, view.forward.z);
    const yawRate = pose.heading === null || dt <= 0 ? 0 : wrapAngle(heading - pose.heading) / dt;
    pose.heading = heading;
    pose.turn += (clamp(yawRate, -4, 4) - pose.turn) * damp(6, dt);
    const turning = Math.min(Math.abs(pose.turn) / 2, 1);

    // Slowing down hard: the fins flare to brake.
    const slowing = dt > 0 ? clamp((pose.speed - speed) / dt / 3, 0, 1) : 0;
    pose.braking += (slowing - pose.braking) * damp(slowing > pose.braking ? 12 : 3, dt);
    pose.speed = speed;

    // Tail: the beat comes on fast with a push and fades in the glide.
    const strokeTarget = 0.1 + 0.9 * drive;
    pose.stroke += (strokeTarget - pose.stroke) * damp(strokeTarget > pose.stroke ? 14 : 3.5, dt);
    const beatRate = swim.restBeat + swim.beatPerSpeed * Math.min(speed, 3) + view.display * 5;
    pose.beat += TAU * beatRate * dt;
    uniforms.uBeat.value = pose.beat;
    uniforms.uStroke.value = pose.stroke;
    uniforms.uCurl.value = clamp(pose.turn * 0.4, -1, 1);
    uniforms.uTailSpread.value = 0.72 + 0.36 * pose.stroke;

    // Pectoral fins: they scull in turn to hold station, tuck in at speed,
    // and the outside fin pulls harder through a turn.
    pose.row += TAU * swim.rowRate * (0.6 + 0.8 * hover) * dt;
    const rest = 0.1 + 0.32 * hover + 0.5 * pose.braking;
    const sweep = 0.16 + 0.44 * hover;
    const left = rest + sweep * (0.5 + 0.5 * Math.sin(pose.row)) + Math.max(0, -pose.turn) * 0.15;
    const right =
      rest +
      sweep * (0.5 + 0.5 * Math.sin(pose.row + Math.PI * 0.9)) +
      Math.max(0, pose.turn) * 0.15;
    const row = uniforms.uRow.value;
    const trail = damp(9, dt);
    row.z += (row.x - row.z) * trail;
    row.w += (row.y - row.w) * trail;
    row.x = left;
    row.y = right;

    // Median fins: raised to steer, hover, show off or brake; slicked back at speed.
    const raised = Math.max(hover * 0.8, turning, view.alarm, view.display, pose.braking);
    const erect = uniforms.uErect.value;
    const ease = damp(5, dt);
    let spiny = 0.4 + 0.6 * raised;
    if (name === 'firefish') {
      // The pennant flicks in short bursts while it hovers.
      const bursts = Math.sin(pose.finWave * 0.42) > 0.1 ? 1 : 0.15;
      const flick = Math.max(0, Math.sin(pose.finWave * 1.15)) * bursts;
      spiny = view.alarm > 0.3 ? 0.1 : 0.5 + 0.5 * (view.display > 0 ? flick : 0.3);
    }
    erect.x += (spiny - erect.x) * damp(name === 'firefish' ? 16 : 5, dt);
    erect.y += (0.7 + 0.3 * raised - erect.y) * ease;
    erect.z += (0.65 + 0.35 * raised - erect.z) * ease;
    erect.w += (0.3 + 0.7 * Math.max(pose.braking, hover * 0.7, view.alarm) - erect.w) * ease;

    pose.finWave += (3 + 4 * hover) * dt;
    uniforms.uFinWave.value = pose.finWave;
    pose.breath += TAU * (1.4 + 1.3 * drive + (view.posing ? 0.6 : 0)) * dt;
    uniforms.uBreath.value = pose.breath;

    // Eyes: quick glances every second or so, leading into a turn.
    pose.glanceTimer -= dt;
    if (pose.glanceTimer <= 0) {
      pose.glanceTimer = 0.5 + Math.random() * 1.6;
      pose.glanceTarget.set(Math.random() * 1.4 - 0.4, Math.random() * 1.2 - 0.6);
    }
    pose.glance.lerp(pose.glanceTarget, damp(18, dt));
    eyes.glance(clamp(pose.glance.x + turning * 0.5, -1, 1), pose.glance.y);

    // Attitude: nose along the heading, a bank into the turn, and the
    // species' own habits on top.
    scratch.matrix.lookAt(view.forward, ORIGIN, WORLD_UP);
    scratch.target.setFromRotationMatrix(scratch.matrix);

    let roll = clamp(-pose.turn * 0.12, -0.4, 0.4);
    if (name === 'gramma') {
      // A gramma under a ledge turns its belly to the rock, upside down.
      const { x, y, z } = view.position;
      const underLedge = rockDistance(x, y + 0.4, z) < 0.1 && speed < 0.9;
      pose.inverted += ((underLedge ? 1 : 0) - pose.inverted) * damp(1.6, dt);
      roll += pose.inverted * 2.7;
    }
    scratch.target.multiply(scratch.twist.setFromAxisAngle(FORWARD_AXIS, roll));

    if (swim.waddle) {
      const waddle = Math.sin(pose.beat) * swim.waddle * (0.4 + 0.6 * pose.stroke);
      scratch.target.multiply(scratch.twist.setFromAxisAngle(WORLD_UP, waddle));
    }

    if (pose.placed) object.quaternion.slerp(scratch.target, damp(14, dt));
    else object.quaternion.copy(scratch.target);
    pose.placed = true;
    object.position.copy(view.position);
  }

  return { object, update, sciName: anatomy.sciName };
}
