/**
 * A shell that is dragged past a rock scrapes along it: it swings about the
 * crab that holds it, and comes back when there is room again.
 */

import * as THREE from 'three';
import { rockDistance, rockNormal } from '../../sim/terrain.js';
import { damp } from '../../util/math.js';

/** Points on the shell where contact is felt. */
const FEELERS = 18;
/** Rounds of turning the shell away from the deepest contact, each by at most `turn` radians. */
const ROUNDS = 5;
const TURN = 0.35;
/** The shell never swings farther than this from the way it is carried, in radians. */
const FARTHEST = 1.3;
/** How quickly it swings back, per second. */
const RETURN_RATE = 2.5;

/** Picks points spread as evenly as possible over a cloud of them. */
export function pickFeelers(points) {
  const picked = [points[0]];
  while (picked.length < Math.min(FEELERS, points.length)) {
    let farthest = null;
    let most = -1;
    for (const point of points) {
      const gap = Math.min(...picked.map((other) => other.distanceToSquared(point)));
      if (gap <= most) continue;
      most = gap;
      farthest = point;
    }
    picked.push(farthest);
  }
  return picked;
}

export function createScrape() {
  const swing = new THREE.Quaternion();
  const straight = new THREE.Quaternion();
  const turn = new THREE.Quaternion();
  const carried = new THREE.Quaternion();
  const toCarrier = new THREE.Quaternion();
  const arm = new THREE.Vector3();
  const spot = new THREE.Vector3();
  const deepestArm = new THREE.Vector3();
  const deepestSpot = new THREE.Vector3();
  const outward = new THREE.Vector3();
  const axis = new THREE.Vector3();

  /** Finds the feeler that is deepest in the rock. Returns its depth, 0 if all are free. */
  function deepest(mount, feelers, carrier) {
    let depth = 0;
    carried.multiplyQuaternions(swing, mount.quaternion);
    for (const feeler of feelers) {
      arm.copy(feeler).applyQuaternion(carried);
      spot.copy(arm).add(mount.position).applyMatrix4(carrier);
      const inside = -rockDistance(spot.x, spot.y, spot.z);
      if (inside <= depth) continue;
      depth = inside;
      deepestArm.copy(arm);
      deepestSpot.copy(spot);
    }
    return depth;
  }

  /**
   * @param {THREE.Object3D} mount    what holds the shell; its quaternion is turned
   * @param {THREE.Vector3[]} feelers from `pickFeelers`, in the space of `mount`
   * @param {THREE.Matrix4} carrier   from the parent of `mount` to the tank
   * @param {number} dt
   */
  return function scrape(mount, feelers, carrier, dt) {
    swing.slerp(straight, damp(RETURN_RATE, dt));
    toCarrier.setFromRotationMatrix(carrier).invert();

    for (let round = 0; round < ROUNDS; round++) {
      const depth = deepest(mount, feelers, carrier);
      if (depth === 0) break;
      rockNormal(deepestSpot.x, deepestSpot.y, deepestSpot.z, outward).applyQuaternion(toCarrier);
      const leverage = axis.crossVectors(deepestArm, outward).length();
      if (leverage < 1e-4) break;
      turn.setFromAxisAngle(axis.divideScalar(leverage), Math.min(depth / leverage, TURN));
      swing.premultiply(turn);
      const angle = swing.angleTo(straight);
      if (angle > FARTHEST) swing.slerp(straight, 1 - FARTHEST / angle);
    }
    mount.quaternion.premultiply(swing);
  };
}
