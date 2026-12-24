/**
 * Legs that walk.
 *
 * A limb is three stiff segments on hinges. `reachLimb` aims it at a point
 * with two-bone inverse kinematics: the first joint swings freely, the others
 * fold in one plane, as a crab's leg does. A walker keeps a set of feet
 * planted on the ground while the body travels over them, and steps a foot
 * forward when it has been left too far behind. The ground is only felt for
 * when a foot picks the place of its next step.
 */

import * as THREE from 'three';
import { clamp, lerp, saturate, smoothstep } from '../../util/math.js';
import { rockDistance, sandHeight } from '../../sim/terrain.js';

const X_AXIS = new THREE.Vector3(1, 0, 0);
const toTarget = new THREE.Vector3();
const hinge = new THREE.Vector3();
const dorsal = new THREE.Vector3();
const along = new THREE.Vector3();
const basis = new THREE.Matrix4();

/**
 * Describes a limb for `reachLimb`.
 *
 * @param {object} bones  `{ upper, middle, lower }`: a chain, each bone sitting at the far end of
 *   the one before, each modelled along its own +Z with +Y on the outside of the bend
 * @param {object} shape
 * @param {number[]} shape.lengths  of the three segments; the last one ends at the foot
 * @param {number[]} [shape.wrist]  bend of the last joint with the limb stretched out, and drawn in
 */
export function createLimb({ upper, middle, lower }, { lengths, wrist = [0.15, 1.2] }) {
  const [upperLength, middleLength, lowerLength] = lengths;
  const forearmAt = (bend) =>
    Math.sqrt(
      middleLength ** 2 + lowerLength ** 2 + 2 * middleLength * lowerLength * Math.cos(bend),
    );
  const longest = (upperLength + forearmAt(wrist[0])) * 0.985;
  return {
    upper,
    middle,
    lower,
    upperLength,
    middleLength,
    lowerLength,
    wrist,
    longest,
    shortest: longest * 0.12,
    /** 0 when the limb is drawn in as far as it goes, 1 at full stretch; set by `reachLimb`. */
    stretch: 0,
  };
}

/**
 * Bends a limb so that its foot touches `target`.
 *
 * @param {object} limb  from `createLimb`
 * @param {THREE.Vector3} target  where the foot should be, in the space of the limb's parent bone
 * @param {THREE.Vector3} pole    the side the knee points to, in the same space
 */
export function reachLimb(limb, target, pole) {
  const { upper, middle, lower, upperLength, middleLength, lowerLength, wrist } = limb;
  toTarget.subVectors(target, upper.position);
  const distance = clamp(toTarget.length(), limb.shortest, limb.longest);
  toTarget.normalize();

  // The last joint folds as the foot is drawn in; with it, the straight
  // line from knee to foot (the forearm) gets shorter.
  limb.stretch = (distance - limb.shortest) / (limb.longest - limb.shortest);
  const wristBend = lerp(wrist[1], wrist[0], smoothstep(0, 1, limb.stretch));
  const forearm = Math.sqrt(
    middleLength ** 2 + lowerLength ** 2 + 2 * middleLength * lowerLength * Math.cos(wristBend),
  );
  const wristLead = Math.atan2(
    lowerLength * Math.sin(wristBend),
    middleLength + lowerLength * Math.cos(wristBend),
  );

  // The triangle hip, knee, foot.
  const cosAtHip = (upperLength ** 2 + distance ** 2 - forearm ** 2) / (2 * upperLength * distance);
  const cosAtKnee = (upperLength ** 2 + forearm ** 2 - distance ** 2) / (2 * upperLength * forearm);
  const atHip = Math.acos(clamp(cosAtHip, -1, 1));
  const kneeBend = Math.PI - Math.acos(clamp(cosAtKnee, -1, 1));

  // The hinge axis is square to the plane of the limb; turning about it by a
  // positive angle folds a joint toward the foot.
  hinge.crossVectors(pole, toTarget);
  if (hinge.lengthSq() < 1e-10) hinge.set(1, 0, 0);
  hinge.normalize();
  dorsal.crossVectors(toTarget, hinge);
  along.copy(toTarget).multiplyScalar(Math.cos(atHip)).addScaledVector(dorsal, Math.sin(atHip));
  dorsal.crossVectors(along, hinge);
  basis.makeBasis(hinge, dorsal, along);

  upper.quaternion.setFromRotationMatrix(basis);
  middle.quaternion.setFromAxisAngle(X_AXIS, kneeBend - wristLead);
  lower.quaternion.setFromAxisAngle(X_AXIS, wristBend);
}

/** Where a foot looks for ground: at its resting place first, then this share of the way out to it. */
const FOOTING_TRIES = [1, 0.72, 0.46];
/** A foot this close to the ground is standing on it. */
const TOUCHING = 0.003;

const heading = new THREE.Vector3();
const offset = new THREE.Vector3();
const origin = new THREE.Vector3();
const up = new THREE.Vector3();
const probe = new THREE.Vector3();
const hip = new THREE.Vector3();

/** Distance from a point to the ground, rock or sand, whichever is nearer. */
function groundDistance(point) {
  const toSand = (point.y - sandHeight(point.x, point.z)) * 0.9;
  return Math.min(rockDistance(point.x, point.y, point.z), toSand);
}

/**
 * Keeps feet planted and decides when each one steps.
 *
 * @param {object[]} feet  one per leg: `{ home, hip, reach, neighbours }`. `home` is where the
 *   foot rests and `hip` where the leg starts, both in the animal's own space (ground level is
 *   y = 0); `reach` is the length of the stretched leg. `neighbours` lists the feet that must be
 *   on the ground while this one is in the air.
 * @param {object} gait
 * @param {number} gait.stride  how far a foot travels in one step at a walk, tank units
 * @param {number} gait.lift    height of the arc of a step
 * @param {number[]} gait.swing  shortest and longest time a foot spends in the air, seconds
 * @param {number} gait.reachUp    how far above the animal's ground level a foot may be planted
 * @param {number} gait.reachDown  and how far below
 */
export function createWalker(feet, gait) {
  const states = feet.map(({ home, hip: hipAt, reach, neighbours }) => ({
    home,
    hip: hipAt,
    reach,
    neighbours,
    /** Where the foot is now, in the tank. */
    position: new THREE.Vector3(),
    /** 0 on the ground, up to 1 at the top of a step. */
    lift: 0,
    rest: new THREE.Vector3(),
    from: new THREE.Vector3(),
    to: new THREE.Vector3(),
    swing: -1,
    duration: 0,
    strain: 0,
  }));
  let still = 0;
  let placement = null;

  /**
   * Finds footing for a foot that would like to stand at `point`, for a leg
   * that starts at `from`. It feels for the ground along the animal's own
   * down, so that it works on a rock face as well as on sand. Where the
   * ground is out of the leg's reach (past a ledge, into a wall) it tries
   * closer in toward the body. Failing that the foot is drawn in under the
   * body: beside a wall onto the ground there, past a ledge left to hang.
   */
  const findFooting = (point, from, legLength) => {
    const depth = gait.reachUp + gait.reachDown;
    let overLedge = false;
    for (const share of FOOTING_TRIES) {
      probe.lerpVectors(origin, point, share).addScaledVector(up, gait.reachUp);
      // Starting inside the rock means that the ground here is too high to step on.
      if (groundDistance(probe) <= 0) continue;
      overLedge = true;
      for (let travelled = 0; travelled < depth;) {
        const distance = groundDistance(probe);
        if (distance < TOUCHING) break;
        const step = Math.max(distance * 0.8, TOUCHING * 0.5);
        probe.addScaledVector(up, -step);
        travelled += step;
      }
      if (groundDistance(probe) < TOUCHING && probe.distanceTo(from) < legLength * 0.96) {
        point.copy(probe);
        return;
      }
    }
    point.lerpVectors(origin, point, 0.3);
    if (overLedge) point.addScaledVector(up, -gait.reachDown * 0.5);
  };

  /** Where a leg starts, in the tank, `ahead` seconds from now. */
  const hipOf = (state, ahead, speed) =>
    hip
      .copy(state.hip)
      .applyMatrix4(placement)
      .addScaledVector(heading, speed * ahead);

  const neighboursPlanted = (state) => state.neighbours.every((index) => states[index].swing < 0);

  function beginStep(state, speed) {
    const comfortable = gait.stride / gait.swing[1];
    state.duration = clamp(
      (0.42 * gait.stride) / Math.max(speed, 1e-4),
      gait.swing[0],
      gait.swing[1],
    );
    // Aim ahead of the resting place: the body will have caught up by the time the foot lands.
    const lead = speed * state.duration + gait.stride * 0.45 * saturate(speed / comfortable);
    state.from.copy(state.position);
    state.to.copy(state.rest).addScaledVector(heading, lead);
    findFooting(state.to, hipOf(state, state.duration, speed), state.reach);
    state.swing = 0;
  }

  /** Reads the animal's place and its own up from its placement on the ground. */
  const readPlacement = (matrixWorld) => {
    placement = matrixWorld;
    origin.setFromMatrixPosition(matrixWorld);
    up.setFromMatrixColumn(matrixWorld, 1).normalize();
  };

  return {
    feet: states,
    gait,

    /** Share of the feet's lift that is in the air right now, 0..1: drives the bob of the body. */
    airborne: 0,

    /** Plants every foot at its resting place, at once: for the first frame and after a jump. */
    plantAll(matrixWorld) {
      readPlacement(matrixWorld);
      heading.set(0, 0, 0);
      for (const state of states) {
        state.position.copy(state.home).applyMatrix4(matrixWorld);
        findFooting(state.position, hipOf(state, 0, 0), state.reach);
        state.swing = -1;
        state.lift = 0;
      }
    },

    /**
     * @param {THREE.Matrix4} matrixWorld  the animal's placement on the ground
     * @param {THREE.Vector3} velocity     its velocity in the tank
     * @param {number} dt
     */
    update(matrixWorld, velocity, dt) {
      readPlacement(matrixWorld);
      const speed = velocity.length();
      heading.copy(velocity);
      if (speed > 1e-5) heading.divideScalar(speed);
      still = speed < gait.stride * 0.2 ? still + dt : 0;

      let airborne = 0;
      for (const state of states) {
        state.rest.copy(state.home).applyMatrix4(matrixWorld);

        if (state.swing >= 0) {
          state.swing += dt / state.duration;
          if (state.swing >= 1) {
            state.position.copy(state.to);
            state.swing = -1;
            state.lift = 0;
          } else {
            state.lift = Math.sin(state.swing * Math.PI);
            state.position
              .lerpVectors(state.from, state.to, smoothstep(0, 1, state.swing))
              .addScaledVector(up, gait.lift * state.lift);
          }
        }
        airborne += state.lift;

        offset.subVectors(state.position, state.rest);
        offset.addScaledVector(up, -offset.dot(up));
        state.strain = offset.length();
        // A leg at full stretch cannot hold its foot down: that foot steps before any other.
        if (state.position.distanceTo(hipOf(state, 0, 0)) > state.reach)
          state.strain += gait.stride;
      }
      this.airborne = airborne / states.length;

      // A standing animal shuffles its feet back under itself, one at a time.
      const limit = gait.stride * (still > 0.6 ? 0.2 : 0.5);
      for (;;) {
        let next = null;
        for (const state of states) {
          if (state.swing >= 0 || state.strain < limit) continue;
          if (next && next.strain >= state.strain) continue;
          if (neighboursPlanted(state)) next = state;
        }
        if (!next) break;
        beginStep(next, speed);
      }
    },
  };
}
