/**
 * The blue-legged hermit crab, Clibanarius tricolor.
 *
 * A tiny crab in a borrowed snail shell: bright blue legs banded orange at
 * the joints, two claws of equal size, eyes on stalks, orange antennae. It
 * walks in fits and starts with the shell lurching after it, picks at the
 * ground with both claws, and is gone into the shell in an instant.
 *
 * The crab is modelled facing +Z with +Y up and its left side on +X. Sizes
 * are shares of the nominal length of its shell (`unit`).
 */

import * as THREE from 'three';
import { TAU, clamp, damp, lerp, saturate, smoothstep } from '../../util/math.js';
import { createChitin } from './chitin.js';
import { standOn, turnJoint, twitch, wobble } from './joints.js';
import { createLimb, createWalker, reachLimb } from './legs.js';
import { createScrape, pickFeelers } from './scrape.js';
import { around, createSculpture, hump, profile, spread } from './sculpt.js';
import { createWornShell } from './shell.js';
import { createWhip } from './whip.js';

const BLUE = new THREE.Color(0x1a43c4);
const BLUE_DEEP = new THREE.Color(0x0e1f66);
const ORANGE = new THREE.Color(0xee5a1a);
const YELLOW = new THREE.Color(0xf3c43a);
const HORN = new THREE.Color(0x1a1410);
const OLIVE = new THREE.Color(0x565233);
const TAN = new THREE.Color(0xb59873);
const CREAM = new THREE.Color(0xe6dcc4);
const BLACK = new THREE.Color(0x070708);

/** Where the middle of the shell's opening rides: height above the ground and distance ahead. */
const OPENING = { height: 0.17, ahead: 0.14 };
/** About where the crab's own body is, for judging what its legs can reach. */
const BODY = { height: 0.12, ahead: 0.24 };
/** How far the spire is tipped up at the back, radians, and how far it is turned in behind the crab. */
const CARRY = { pitch: 0.3, yaw: 0.42 };
/** How much smaller the crab is drawn when it is all the way inside its shell. */
const TUCKED_SHRINK = 0.68;
/** A lurch of the walk: the crab scurries this far (in units), pausing for a share of it. */
const LURCH = { distance: 0.36, pause: 0.34 };

const FORWARD = new THREE.Vector3(0, 0, 1);

/** Which feet must be down while each foot is in the air: the one behind or ahead, and the opposite one. */
const FEET_NEIGHBOURS = [
  [1, 2],
  [0, 3],
  [3, 0],
  [2, 1],
];

/** A leg segment's armour: an oval tube, taller than it is wide, swollen toward its far joint. */
function buildArmour(sculpture, bone, shape) {
  const { length, girth, paint, mirror, flat = 0.72, rise = 0, rings = 7, sides = 8 } = shape;
  sculpture.tube(bone, {
    stations: spread(rings, 0, length),
    angles: around(sides),
    spine: (z, centre) => centre.set(0, z * rise, z),
    section: (z, angle, at) => {
      const r = girth(z / length);
      at.set(Math.sin(angle) * r * flat, Math.cos(angle) * r);
    },
    paint: (z, angle, color) => paint(z / length, color, angle),
    mirror,
  });
}

/** Blue, with an orange band and a fine yellow ring at the far joint. */
function paintBanded(s, color) {
  color.copy(BLUE_DEEP).lerp(BLUE, smoothstep(0, 0.3, s));
  color.lerp(YELLOW, smoothstep(0.7, 0.74, s) * smoothstep(0.82, 0.78, s));
  color.lerp(ORANGE, smoothstep(0.79, 0.83, s));
  color.lerp(HORN, 0.5 * smoothstep(0.97, 1, s));
}

/** Thickness along a segment: narrow at the near joint, full before the far one. */
const armourGirth = (thick) =>
  profile([
    [0, thick * 0.62],
    [0.2, thick * 0.9],
    [0.75, thick],
    [0.93, thick * 0.95],
    [1, thick * 0.6],
  ]);

/** The shield, the soft body behind it, and the eyes on their stalks. */
function buildBody(sculpture, body, unit) {
  const halfWidth = profile([
    [-0.2, 0.01],
    [-0.17, 0.045],
    [-0.09, 0.062],
    [-0.02, 0.068],
    [0.03, 0.064],
    [0.058, 0.052],
    [0.07, 0.03],
    [0.074, 0.002],
  ]);
  sculpture.tube(body, {
    stations: [-0.2, -0.17, -0.13, -0.09, -0.05, -0.02, 0.005, 0.03, 0.045, 0.058, 0.07, 0.074],
    angles: around(14),
    spine: (z, centre) => centre.set(0, 0, z * unit),
    section: (z, angle, at) => {
      const cos = Math.cos(angle);
      const thickness = (cos > 0 ? 0.034 : 0.028) * (halfWidth(z) / 0.068) ** 0.6;
      at.set(Math.sin(angle) * halfWidth(z), cos * thickness).multiplyScalar(unit);
    },
    paint: (z, angle, color) => {
      // The hard shield in front is olive, marbled cream; the body behind it is soft and pale.
      const marbling = 0.5 + 0.5 * Math.sin(z * 260 + Math.sin(angle * 3) * 2.2);
      color.copy(OLIVE).lerp(CREAM, 0.38 * marbling * smoothstep(-0.3, 0.6, Math.cos(angle)));
      color.lerp(BLUE_DEEP, 0.35 * smoothstep(0.03, 0.07, z));
      color.lerp(TAN, smoothstep(-0.015, -0.05, z));
    },
  });

  const eyes = [];
  for (const side of [1, -1]) {
    const eye = sculpture.bone(
      body,
      [side * 0.024 * unit, 0.02 * unit, 0.064 * unit],
      [-0.85, side * 0.26, 0],
    );
    const stalk = 0.125;
    const girth = profile([
      [0, 0.0135],
      [0.3, 0.0105],
      [0.78, 0.0105],
      [0.88, 0.0135],
      [0.96, 0.012],
      [1, 0.003],
    ]);
    sculpture.tube(eye, {
      stations: [0, 0.15, 0.3, 0.55, 0.74, 0.8, 0.86, 0.9, 0.94, 0.975, 1].map(
        (s) => s * stalk * unit,
      ),
      angles: around(8),
      section: (z, angle, at) => {
        const r = girth(z / (stalk * unit)) * unit;
        at.set(Math.sin(angle) * r, Math.cos(angle) * r);
      },
      paint: (z, angle, color) => {
        const s = z / (stalk * unit);
        // A dark stalk, a pale ring, then the black cornea.
        color.copy(BLUE_DEEP).lerp(ORANGE, 0.25 * smoothstep(0.5, 0, s));
        color.lerp(CREAM, hump(s, 0.77, 0.05));
        if (s > 0.81) color.copy(BLACK);
      },
      mirror: side < 0,
    });
    eyes.push({ bone: eye, side });
  }
  return eyes;
}

/** The small jointed feelers between the eyes, whose tips flick all the time. */
function buildAntennules(sculpture, body, unit) {
  const antennules = [];
  for (const side of [1, -1]) {
    const mirror = side < 0;
    const lengths = [0.055, 0.05, 0.034].map((length) => length * unit);
    const first = sculpture.bone(
      body,
      [side * 0.009 * unit, 0.006 * unit, 0.07 * unit],
      [-0.55, side * 0.12, 0],
    );
    const second = sculpture.bone(first, [0, 0, lengths[0]], [1.05, 0, 0]);
    const brush = sculpture.bone(second, [0, 0, lengths[1]], [0.25, 0, 0]);
    const paintBlue = (s, color) => color.copy(BLUE).lerp(BLUE_DEEP, 0.4 * hump(s, 0, 0.3));
    buildArmour(sculpture, first, {
      length: lengths[0],
      girth: (s) => lerp(0.0075, 0.006, s) * unit,
      paint: paintBlue,
      mirror,
      flat: 1,
      rings: 3,
      sides: 6,
    });
    buildArmour(sculpture, second, {
      length: lengths[1],
      girth: (s) => lerp(0.006, 0.0052, s) * unit,
      paint: paintBlue,
      mirror,
      flat: 1,
      rings: 3,
      sides: 6,
    });
    buildArmour(sculpture, brush, {
      length: lengths[2],
      girth: (s) => lerp(0.0058, 0.0012, s ** 1.3) * unit,
      paint: (s, color) => color.copy(ORANGE).lerp(YELLOW, 0.4 * s),
      mirror,
      flat: 1.5,
      rings: 4,
      sides: 6,
    });
    antennules.push({ first, second, brush, side });
  }
  return antennules;
}

/** The long orange antennae outside the eyes: a short stalk and a whip. */
function buildAntennae(sculpture, body, unit) {
  const antennae = [];
  for (const side of [1, -1]) {
    const mirror = side < 0;
    const stalkLength = 0.065 * unit;
    const stalk = sculpture.bone(
      body,
      [side * 0.047 * unit, 0.004 * unit, 0.056 * unit],
      [-0.2, side * 0.55, 0],
    );
    buildArmour(sculpture, stalk, {
      length: stalkLength,
      girth: (s) => lerp(0.0095, 0.0065, s) * unit,
      paint: (s, color) => color.copy(BLUE_DEEP).lerp(ORANGE, smoothstep(0.5, 1, s)),
      mirror,
      flat: 1,
      rings: 4,
      sides: 6,
    });

    const joints = 6;
    const length = 0.3 * unit;
    const segment = length / joints;
    const bones = [sculpture.bone(stalk, [0, 0, stalkLength], [-0.25, side * 0.1, 0])];
    for (let i = 1; i < joints; i++) bones.push(sculpture.bone(bones[i - 1], [0, 0, segment]));
    sculpture.tube(bones[0], {
      stations: spread(joints * 3, 0, length),
      angles: around(4),
      section: (z, angle, at) => {
        const r = lerp(0.0052, 0.0012, (z / length) ** 0.8) * unit;
        at.set(Math.sin(angle) * r, Math.cos(angle) * r);
      },
      paint: (z, angle, color) => {
        color.copy(ORANGE).lerp(YELLOW, 0.35 * (z / length));
      },
      skin: (z, binding) => {
        const place = Math.min(z / segment, joints - 1e-6);
        const index = Math.floor(place);
        const within = place - index;
        const neighbour = within < 0.5 ? index - 1 : index + 1;
        binding.bone = bones[index];
        if (neighbour >= 0 && neighbour < joints) {
          binding.next = bones[neighbour];
          binding.blend = Math.abs(within - 0.5);
        }
      },
      thin: true,
      mirror,
    });
    antennae.push({ stalk, bones, side });
  }
  return antennae;
}

/** The mouthparts that show: a pair of small jointed feet that work the food in. */
function buildMouthparts(sculpture, body, unit) {
  const mouthparts = [];
  for (const side of [1, -1]) {
    const lengths = [0.05, 0.045].map((length) => length * unit);
    const base = sculpture.bone(
      body,
      [side * 0.017 * unit, -0.02 * unit, 0.055 * unit],
      [0.75, side * -0.1, 0],
    );
    const end = sculpture.bone(base, [0, 0, lengths[0]], [-1.1, 0, 0]);
    const paint = (s, color) => color.copy(OLIVE).lerp(ORANGE, 0.5 * s);
    buildArmour(sculpture, base, {
      length: lengths[0],
      girth: (s) => lerp(0.0095, 0.0078, s) * unit,
      paint,
      mirror: side < 0,
      rings: 3,
      sides: 6,
    });
    buildArmour(sculpture, end, {
      length: lengths[1],
      girth: (s) => lerp(0.0078, 0.002, s ** 1.4) * unit,
      paint,
      mirror: side < 0,
      rings: 3,
      sides: 6,
    });
    mouthparts.push({ base, end, side });
  }
  return mouthparts;
}

/**
 * One claw arm. The claw's fingers open sideways, as they do in this genus:
 * the outer finger is part of the hand, the inner one turns on its own joint.
 */
function buildClawArm(sculpture, body, unit, side) {
  const mirror = side < 0;
  const upperLength = 0.1 * unit;
  const middleLength = 0.07 * unit;
  const clawLength = 0.135 * unit;
  const palm = 0.075 * unit;
  const upper = sculpture.bone(body, [side * 0.048 * unit, -0.022 * unit, 0.04 * unit]);
  const middle = sculpture.bone(upper, [0, 0, upperLength]);
  const hand = sculpture.bone(middle, [0, 0, middleLength]);
  const finger = sculpture.bone(hand, [-0.011 * unit, 0, palm]);

  buildArmour(sculpture, upper, {
    length: upperLength,
    girth: (s) => armourGirth(0.024)(s) * unit,
    paint: paintBanded,
    mirror,
  });
  buildArmour(sculpture, middle, {
    length: middleLength,
    girth: (s) => armourGirth(0.026)(s) * unit,
    paint: paintBanded,
    mirror,
    flat: 0.85,
    rings: 5,
  });

  const paintClaw = (s, color) => {
    color.copy(BLUE_DEEP).lerp(BLUE, 0.35);
    color.lerp(ORANGE, smoothstep(0.78, 0.93, s)).lerp(CREAM, smoothstep(0.93, 1, s));
  };
  // The hand, running on into the fixed finger on its outer side.
  const handWidth = profile([
    [0, 0.6],
    [0.2, 1],
    [0.55, 1],
    [0.62, 0.55],
    [0.9, 0.3],
    [1, 0.05],
  ]);
  sculpture.tube(hand, {
    stations: spread(10, 0, clawLength),
    angles: around(10),
    spine: (z, centre) => centre.set(0.012 * unit * smoothstep(0.5, 0.7, z / clawLength), 0, z),
    section: (z, angle, at) => {
      const s = z / clawLength;
      at.set(Math.sin(angle) * 0.024 * handWidth(s), Math.cos(angle) * 0.021 * handWidth(s) ** 0.7);
      at.multiplyScalar(unit);
    },
    paint: (z, angle, color) => paintClaw(z / clawLength, color),
    mirror,
  });
  // The finger that moves.
  const fingerLength = clawLength - palm;
  sculpture.tube(finger, {
    stations: spread(5, 0, fingerLength),
    angles: around(8),
    section: (z, angle, at) => {
      const s = z / fingerLength;
      const r = lerp(0.0125, 0.0015, s ** 1.3) * unit;
      at.set(Math.sin(angle) * r, Math.cos(angle) * r * 1.25);
    },
    paint: (z, angle, color) => paintClaw(lerp(0.56, 1, z / fingerLength), color),
    mirror,
  });

  return {
    limb: createLimb(
      { upper, middle, lower: hand },
      { lengths: [upperLength, middleLength, clawLength], wrist: [0.3, 1.5] },
    ),
    finger,
    side,
    pole: new THREE.Vector3(side * 0.7, 0.7, -0.15).normalize(),
  };
}

/** The two pairs of long walking legs, each ending in a pointed claw. Left side first, front first. */
function buildWalkingLegs(sculpture, body, unit) {
  const hips = [
    [0.058, -0.02, 0.022],
    [0.062, -0.02, -0.022],
  ];
  // Where the feet rest, in the animal's own space: the front pair ahead, the back pair out to the sides.
  const homes = [
    [0.25, 0, OPENING.ahead + 0.3],
    [0.34, 0, OPENING.ahead + 0.02],
  ];
  const upperLength = 0.14 * unit;
  const middleLength = 0.09 * unit;
  const shank = 0.11 * unit;
  const claw = 0.1 * unit;
  // As on the shrimp: the claw bends down and the shank rises by as much,
  // so that the point of the claw lies on the line the leg is aimed along.
  const clawBend = 0.5;
  const rise = Math.atan2(claw * Math.sin(clawBend), shank + claw * Math.cos(clawBend));
  const lowerLength = shank * Math.cos(rise) + claw * Math.cos(clawBend - rise);

  const legs = [];
  for (const side of [1, -1]) {
    const mirror = side < 0;
    hips.forEach((hip, pair) => {
      const upper = sculpture.bone(body, [side * hip[0] * unit, hip[1] * unit, hip[2] * unit]);
      const middle = sculpture.bone(upper, [0, 0, upperLength]);
      const lower = sculpture.bone(middle, [0, 0, middleLength]);
      const tip = sculpture.bone(
        lower,
        [0, shank * Math.sin(rise), shank * Math.cos(rise)],
        [clawBend - rise, 0, 0],
      );

      buildArmour(sculpture, upper, {
        length: upperLength,
        girth: (s) => armourGirth(0.0235)(s) * unit,
        paint: paintBanded,
        mirror,
        flat: 0.6,
      });
      buildArmour(sculpture, middle, {
        length: middleLength,
        girth: (s) => armourGirth(0.021)(s) * unit,
        paint: paintBanded,
        mirror,
        rings: 5,
      });
      buildArmour(sculpture, lower, {
        length: shank * Math.cos(rise),
        girth: (s) => armourGirth(0.018)(s) * unit,
        paint: paintBanded,
        mirror,
        rise: Math.tan(rise),
      });
      buildArmour(sculpture, tip, {
        length: claw,
        girth: (s) => lerp(0.0135, 0.0012, s ** 0.85) * unit,
        paint: (s, color) => {
          color
            .copy(BLUE)
            .lerp(ORANGE, hump(s, 0.5, 0.2))
            .lerp(HORN, smoothstep(0.78, 0.95, s));
        },
        mirror,
        rings: 6,
      });

      legs.push({
        limb: createLimb(
          { upper, middle, lower },
          { lengths: [upperLength, middleLength, lowerLength], wrist: [0.25, 1.5] },
        ),
        tip,
        side,
        hip: new THREE.Vector3(
          side * hip[0],
          hip[1] + BODY.height,
          hip[2] + BODY.ahead,
        ).multiplyScalar(unit),
        home: new THREE.Vector3(
          side * homes[pair][0],
          homes[pair][1],
          homes[pair][2],
        ).multiplyScalar(unit),
        pole: new THREE.Vector3(side * 0.25, 1, pair === 0 ? 0.25 : -0.2).normalize(),
        folded: new THREE.Vector3(
          side * (0.03 + pair * 0.022),
          -0.035,
          0.1 - pair * 0.035,
        ).multiplyScalar(unit),
      });
    });
  }
  return legs;
}

/**
 * Finds how the crab has to hold a shell: rolled over far enough that the
 * opening comes down to where the crab is, with the shell's lowest point
 * resting on the ground.
 */
function fitShell(shell, openingHeight) {
  const mesh = shell.children[0];
  mesh.updateMatrix();
  const position = mesh.geometry.attributes.position;
  const points = [];
  for (let i = 0; i < position.count; i += 3) {
    points.push(new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(mesh.matrix));
  }

  const hold = new THREE.Quaternion();
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');
  const turned = new THREE.Vector3();
  /** Height of the opening when the shell, rolled by `roll`, rests on its lowest point. */
  const heightAt = (roll) => {
    hold.setFromEuler(euler.set(CARRY.pitch, CARRY.yaw, roll));
    let lowest = Infinity;
    for (const point of points)
      lowest = Math.min(lowest, turned.copy(point).applyQuaternion(hold).y);
    return -lowest;
  };

  let upright = 0;
  let rolled = 1.25;
  for (let step = 0; step < 12; step++) {
    const middle = (upright + rolled) / 2;
    if (heightAt(middle) > openingHeight) upright = middle;
    else rolled = middle;
  }
  const height = heightAt(rolled);
  return { hold: hold.clone(), height, feelers: pickFeelers(points) };
}

/**
 * @param {object} options
 * @param {number} options.length  nominal length of the shell it wears, in tank units
 * @returns {{ object: THREE.Object3D, update: (view: object, dt: number) => void }}
 *   `object` goes into the scene root; `update` places and poses it from the animal's `view`.
 */
export function createHermitCrab({ length }) {
  const unit = length;
  const sculpture = createSculpture();

  // The carriage carries crab and shell together; the body slides in and out of the shell on it.
  const carriage = sculpture.bone(null);
  const body = sculpture.bone(carriage);
  const eyes = buildBody(sculpture, body, unit);
  const antennules = buildAntennules(sculpture, body, unit);
  const antennae = buildAntennae(sculpture, body, unit);
  const mouthparts = buildMouthparts(sculpture, body, unit);
  const claws = [buildClawArm(sculpture, body, unit, 1), buildClawArm(sculpture, body, unit, -1)];
  const legs = buildWalkingLegs(sculpture, body, unit);

  const mesh = sculpture.build(
    createChitin({ grain: 700, mottle: 0.3, flecks: 0.4, fleckColor: 0x9fbcff, glow: 0.12 }),
  );
  const shellMount = new THREE.Group();
  carriage.add(shellMount);
  const object = new THREE.Group();
  object.add(carriage, mesh);

  const whips = antennae.map(({ bones, side }, index) =>
    createWhip(bones, {
      curl: [-0.05, side * 0.07],
      sweep: 0.3,
      ripple: 0.1,
      pace: 1.3,
      seed: index * 2.3 + 0.7,
    }),
  );

  const walker = createWalker(
    legs.map(({ home, hip, limb }, index) => ({
      home,
      hip,
      reach: limb.longest,
      neighbours: FEET_NEIGHBOURS[index],
    })),
    {
      stride: 0.2 * unit,
      lift: 0.055 * unit,
      swing: [0.07, 0.2],
      reachUp: 0.14 * unit,
      reachDown: 0.1 * unit,
    },
  );

  const scrape = createScrape();
  const shells = [];
  const state = {
    clock: 0,
    started: false,
    worn: -1,
    fit: null,
    tucked: 0,
    wasTucked: false,
    busy: 0,
    walked: 0,
    drag: 0,
    rise: 0,
    roll: 0,
  };
  const lastPosition = new THREE.Vector3();
  const velocity = new THREE.Vector3();
  const carriageWorld = new THREE.Matrix4();
  const bodyWorld = new THREE.Matrix4();
  const toBody = new THREE.Matrix4();
  const toObject = new THREE.Quaternion();
  const rock = new THREE.Quaternion();
  const facingOut = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const into = new THREE.Vector3();
  const local = new THREE.Vector3();
  const reachFor = new THREE.Vector3();
  const mouth = new THREE.Vector3();
  const guard = new THREE.Vector3();
  const flow = new THREE.Vector3();

  /** Puts on another shell: a quick swap, made while the crab is pulled in. */
  function wear(index) {
    if (state.worn >= 0) shellMount.remove(shells[state.worn].object);
    if (!shells[index]) {
      const shell = createWornShell(index, { length });
      shells[index] = { object: shell, ...fitShell(shell, OPENING.height * unit) };
    }
    shellMount.add(shells[index].object);
    state.fit = shells[index];
    state.worn = index;
  }

  /**
   * The walk comes in lurches: for part of every stretch of ground the crab
   * holds still, then scurries to catch up. Returns how far ahead (+) or
   * behind (-) of the simulation's place the crab is drawn.
   */
  function lurch() {
    const span = LURCH.distance * unit;
    const phase = (state.walked / span) % 1;
    const held = LURCH.pause;
    const behind = phase < held ? phase : (held * (1 - phase)) / (1 - held);
    return -behind * span;
  }

  /** Carriage, shell and body: the shell rocks and drags, the body rides at the opening or slides inside. */
  function poseBody(view, dt, speed) {
    const { fit, tucked } = state;
    const out = 1 - tucked;

    // Height follows the feet a little; the shell rests on the ground whatever the legs do.
    let rise = 0;
    let left = 0;
    let right = 0;
    walker.feet.forEach((foot, index) => {
      local.subVectors(foot.position, object.position);
      const height = local.dot(view.up) - foot.lift * walker.gait.lift;
      rise += height / 4;
      if (index < 2) left += height / 2;
      else right += height / 2;
    });
    const ease = damp(8, dt);
    state.rise = lerp(state.rise, rise * 0.5 * out, ease);
    state.roll = lerp(state.roll, Math.atan2(left - right, 0.6 * unit) * 0.5 * out, ease);

    const stepping = walker.airborne;
    const sway = Math.sin(state.walked * (TAU / (LURCH.distance * unit)) * 2);
    carriage.position.set(0, state.rise, 0);
    turnJoint(carriage, 0, 0, state.roll);

    // The shell lags behind a scurrying crab, tips up as it is dragged, and rocks with the steps.
    state.drag = lerp(state.drag, saturate(speed / (0.5 * unit)) * out, damp(6, dt));
    euler.set(
      0.1 * state.drag + 0.02 * sway * state.drag,
      0,
      0.07 * sway * state.drag + 0.02 * stepping,
    );
    rock.setFromEuler(euler);
    shellMount.quaternion.multiplyQuaternions(rock, fit.hold);
    shellMount.position.set(0, fit.height, (OPENING.ahead - 0.035 * state.drag) * unit);
    carriage.updateMatrix();
    carriageWorld.multiplyMatrices(object.matrixWorld, carriage.matrix);
    scrape(shellMount, fit.feelers, carriageWorld, dt);

    // The body hangs just below and ahead of the opening. Pulled in, it sits up
    // inside the opening, facing out of it, and is drawn small enough that no
    // folded leg comes through the shell wall.
    const radius = fit.object.userData.openingRadius;
    const inside = smoothstep(0.08, 0.8, tucked);
    const bob = -stepping * 0.012 * unit + 0.004 * unit * wobble(state.clock * 1.1, 2);
    into.set(0, 1, 0).applyQuaternion(shellMount.quaternion);
    local.copy(shellMount.position).addScaledVector(into, 0.7 * radius);
    body.position
      .set(0, fit.height - 0.55 * radius + bob, OPENING.ahead * unit + radius)
      .lerp(local, inside);
    turnJoint(body, -0.12 + 0.03 * sway * state.drag, 0, 0.04 * sway * state.drag);
    facingOut.setFromUnitVectors(FORWARD, into.negate());
    body.quaternion.slerp(facingOut, inside * 0.8);
    body.scale.setScalar(1 - TUCKED_SHRINK * inside);

    body.updateMatrix();
    bodyWorld.multiplyMatrices(carriageWorld, body.matrix);
    toBody.copy(bodyWorld).invert();
  }

  /** Feet planted on the ground; folded close when the crab pulls in. */
  function poseLegs() {
    const fold = smoothstep(0.12, 0.9, state.tucked);
    for (let index = 0; index < legs.length; index++) {
      const leg = legs[index];
      const foot = walker.feet[index];
      local.copy(foot.position).applyMatrix4(toBody).lerp(leg.folded, fold);
      reachLimb(leg.limb, local, leg.pole);
      turnJoint(leg.tip, foot.lift * 0.35 + fold * 0.5);
    }
  }

  /**
   * The claws. Walking, they are held low in front. Picking, they take turns:
   * down to the ground, close, up to the mouth. Pulled in, they cross and block the opening.
   */
  function poseClaws() {
    const { clock, busy, tucked } = state;
    const ground = -body.position.y - carriage.position.y;
    const blocking = smoothstep(0.2, 0.7, tucked);

    claws.forEach((claw, index) => {
      const cycle = (clock * 0.85 + index * 0.5) % 1;
      const down = smoothstep(0, 0.28, cycle) * (1 - smoothstep(0.42, 0.7, cycle));
      const wander = wobble(clock * 0.6, index + 4);

      // Idle and walking: the claw hovers just off the ground, shifting a little.
      local.set(claw.side * 0.075, ground / unit + 0.035 + 0.012 * wobble(clock * 1.2, index), 0.2);
      local.multiplyScalar(unit);

      reachFor.set(claw.side * (0.06 + 0.03 * wander), ground / unit + 0.004, 0.2 + 0.04 * wander);
      reachFor.multiplyScalar(unit);
      mouth.set(claw.side * 0.018, -0.03, 0.085).multiplyScalar(unit);
      local
        .lerp(mouth, busy * (1 - down) * smoothstep(0.55, 0.85, cycle))
        .lerp(reachFor, busy * down);

      guard.set(claw.side * -0.012, -0.03 + index * 0.012, 0.085).multiplyScalar(unit);
      local.lerp(guard, blocking);
      reachLimb(claw.limb, local, claw.pole);

      // Open on the way down, shut on the catch, shut when blocking the opening.
      const open = lerp(0.3, smoothstep(0.3, 0.12, cycle) + smoothstep(0.85, 1, cycle), busy);
      turnJoint(claw.finger, 0, -0.55 * open * (1 - blocking));
    });

    for (const part of mouthparts) {
      const work = Math.sin(clock * 15 + part.side);
      const idle = 0.06 * wobble(clock * 1.7, part.side + 12);
      turnJoint(part.base, idle + busy * 0.2 * work);
      turnJoint(part.end, busy * 0.35 * work);
    }
  }

  /** Eyes look about, the antennules flick, the antennae feel the water. All fold away when pulled in. */
  function poseHead(dt) {
    const { clock, tucked } = state;
    const folded = smoothstep(0.35, 0.8, tucked);

    for (const { bone, side } of eyes) {
      const look = 0.12 * wobble(clock * 0.7, side + 30);
      const scan = side * 0.14 * wobble(clock * 0.5, side + 33);
      turnJoint(bone, look + folded * 1.15, scan - side * folded * 0.2);
    }
    for (const { first, second, brush, side } of antennules) {
      const flick = twitch(clock, 0.42, 0.13, side + 1.5);
      turnJoint(first, 0.08 * wobble(clock * 1.3, side + 40) + folded * 0.6);
      turnJoint(second, 0.55 * flick - folded * 0.5);
      turnJoint(brush, 0.7 * flick + 0.12 * Math.sin(clock * 23 + side));
    }

    toObject.copy(object.quaternion).invert();
    local
      .copy(velocity)
      .applyQuaternion(toObject)
      .multiplyScalar(-0.6 / unit);
    flow.lerp(local, damp(5, dt));
    antennae.forEach(({ stalk, side }, index) => {
      turnJoint(stalk, 0.1 * wobble(clock * 0.9, index + 50) + folded * 0.5, -side * folded * 0.5);
      const pull = clamp(flow.z, -0.25, 0.25);
      whips[index].update(clock, 0.3 * (1 - folded), side * pull * 0.5, pull * 0.3 - folded * 0.12);
    });
  }

  function update(view, dt) {
    state.clock += dt;
    if (view.shell !== state.worn) wear(view.shell);

    // Pulling in is as fast as the simulation says; nothing here slows it down.
    state.tucked = view.withdrawn;
    const out = 1 - state.tucked;

    standOn(object, view.position, view.forward, view.up);
    object.position.addScaledVector(view.forward, lurch() * out);
    object.updateWorldMatrix(true, false);

    const jumped = lastPosition.distanceTo(object.position) > length * 0.8;
    velocity.subVectors(object.position, lastPosition).divideScalar(Math.max(dt, 1e-4));
    lastPosition.copy(object.position);
    const speed = jumped ? 0 : velocity.length();
    state.walked += view.velocity.length() * dt;

    // Feet are set down afresh at the start, after a jump, and as the crab comes out again.
    const emerging = state.wasTucked && state.tucked < 0.55;
    if (!state.started || jumped || emerging) {
      walker.plantAll(object.matrixWorld);
      velocity.set(0, 0, 0);
      state.started = true;
      state.wasTucked = false;
    } else if (state.tucked < 0.55) {
      walker.update(object.matrixWorld, velocity, dt);
    }
    if (state.tucked > 0.8) state.wasTucked = true;

    state.busy = lerp(state.busy, view.picking * out, damp(6, dt));

    poseBody(view, dt, speed);
    poseLegs();
    poseClaws();
    poseHead(dt);
  }

  return { object, update };
}
