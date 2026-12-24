/** Small helpers for posing the bones of the jointed animals. */

import * as THREE from 'three';

const euler = new THREE.Euler();
const turn = new THREE.Quaternion();
const side = new THREE.Vector3();
const upward = new THREE.Vector3();
const ahead = new THREE.Vector3();
const basis = new THREE.Matrix4();

/**
 * Poses a joint as a turn away from its resting position.
 * Angles in radians: `pitch` about the bone's X, `yaw` about Y, `roll` about Z.
 */
export function turnJoint(bone, pitch = 0, yaw = 0, roll = 0) {
  turn.setFromEuler(euler.set(pitch, yaw, roll));
  bone.quaternion.multiplyQuaternions(bone.userData.rest, turn);
}

/**
 * A slow sway in -1..1 that never quite repeats: two sines drifting in and
 * out of step. `seed` gives each joint its own.
 */
export function wobble(time, seed) {
  return 0.6 * Math.sin(time + seed * 12.9898) + 0.4 * Math.sin(time * 1.618 + seed * 78.233);
}

/**
 * Now and then a quick twitch: 0 most of the time, rising to 1 and falling
 * back within `length` seconds, about once every `every` seconds.
 */
export function twitch(time, every, length, seed) {
  const beat = time / every + seed * 3.7;
  const count = Math.floor(beat);
  // Each beat starts its twitch at its own moment, so the rhythm is uneven.
  const start = 0.15 + 0.6 * Math.abs(Math.sin(count * 91.7 + seed * 47.3));
  const phase = ((beat - count - start) * every) / length;
  return phase <= 0 || phase >= 1 ? 0 : Math.sin(phase * Math.PI) ** 2;
}

/** Stands an object on the ground: origin at `position`, +Z along `forward`, +Y along `up`. */
export function standOn(object, position, forward, up) {
  upward.copy(up).normalize();
  ahead.copy(forward).addScaledVector(upward, -forward.dot(upward));
  if (ahead.lengthSq() < 1e-8) ahead.set(upward.y, 0, -upward.x);
  ahead.normalize();
  side.crossVectors(upward, ahead);
  basis.makeBasis(side, upward, ahead);
  object.quaternion.setFromRotationMatrix(basis);
  object.position.copy(position);
}
