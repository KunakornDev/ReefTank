/**
 * The skunk cleaner shrimp, Lysmata amboinensis.
 *
 * Amber body, a white stripe down the back between two scarlet bands, six
 * white whips that never rest. It walks on three pairs of long legs whose feet
 * stay where they were put, picks at everything with two pairs of small
 * claws, fans its swimmerets, and snaps its tail under itself to shoot
 * backward when startled.
 *
 * The animal is modelled facing +Z with +Y up and its left side on +X. All
 * sizes are in body lengths and scaled by `unit`.
 */

import * as THREE from 'three';
import { TANK } from '../../config.js';
import { groundHeight } from '../../sim/terrain.js';
import { TAU, clamp, damp, lerp, saturate, smoothstep } from '../../util/math.js';
import { createChitin } from './chitin.js';
import { standOn, turnJoint, wobble } from './joints.js';
import { createLimb, createWalker, reachLimb } from './legs.js';
import { around, createSculpture, hump, profile, spread } from './sculpt.js';
import { createWhip } from './whip.js';

/** The model is this long, rostrum tip to tail fan, in its own units. */
const MODEL_LENGTH = 0.9;
/** Height at which the middle of the body rides above the ground, in the same units. */
const STANCE = 0.165;

const AMBER = new THREE.Color(0xd9a044);
const AMBER_PALE = new THREE.Color(0xecd29a);
const SCARLET = new THREE.Color(0xc4121b);
const WHITE = new THREE.Color(0xf6f2e6);
/** The whips are brighter than paint: thin white chitin scatters the lamp's light. */
const WHIP_WHITE = new THREE.Color(0xf6f2e6).multiplyScalar(1.5);
const WINE = new THREE.Color(0x7a0d16);
const BLACK = new THREE.Color(0x0a0909);

/** Angles round the body where the stripes change colour, measured from the middle of the back. */
const STRIPE_EDGE = 0.15;
const BAND_EDGE = 0.88;

/**
 * Points round one ring of the body's armour. They crowd where the colours
 * change, so that the stripes keep sharp edges, and at the lower rim of the
 * side plates.
 */
const BODY_ANGLES = (() => {
  const half = [0.11, 0.19, 0.38, 0.6, 0.82, 0.94, 1.2, 1.5, 1.8, 2.1, 2.36, 2.513, 2.72];
  return [0, ...half, Math.PI, ...half.map((angle) => TAU - angle).reverse()];
})();

/** 0 on the middle of the back .. PI on the belly, for either side. */
const fromBack = (angle) => (angle > Math.PI ? TAU - angle : angle);

/** White stripe, scarlet bands, amber flanks: the same on every ring from head to tail. */
function paintBack(angle, color) {
  const side = fromBack(angle);
  if (side < STRIPE_EDGE) color.copy(WHITE);
  else if (side < BAND_EDGE) color.copy(SCARLET);
  else color.copy(AMBER).lerp(AMBER_PALE, smoothstep(1.3, 2.6, side));
}

/**
 * Outline of the body's armour: an arch over the back whose sides hang down
 * as plates, with the belly tucked up between them.
 *
 * @param {number} angle      round the ring, 0 on the back
 * @param {number} halfWidth
 * @param {number} top        height of the back above the ring's centre
 * @param {number} height     from the back to the rim of the side plates
 */
function armourOutline(angle, halfWidth, top, height, out) {
  const s = fromBack(angle) / Math.PI;
  const sign = angle > Math.PI ? -1 : 1;
  const rim = 0.8;
  if (s <= rim) {
    const down = (1 - Math.cos((Math.PI * s) / rim)) / 2;
    const width = Math.sin((Math.PI * 0.62 * s) / rim) ** 0.75;
    return out.set(sign * halfWidth * width, top - height * down);
  }
  const inward = (s - rim) / (1 - rim);
  const width = 0.945 * (1 - inward);
  return out.set(sign * halfWidth * width, top - height * (1 - 0.2 * smoothstep(0, 0.5, inward)));
}

/** The carapace, the rostrum and the eyes. */
function buildHead(sculpture, body, unit) {
  const top = profile([
    [-0.137, 0.046],
    [-0.08, 0.053],
    [0, 0.052],
    [0.07, 0.047],
    [0.115, 0.041],
    [0.142, 0.035],
  ]);
  const depth = profile([
    [-0.137, 0.096],
    [-0.08, 0.108],
    [0, 0.106],
    [0.07, 0.094],
    [0.115, 0.076],
    [0.142, 0.058],
  ]);
  const halfWidth = profile([
    [-0.137, 0.039],
    [-0.08, 0.043],
    [0, 0.042],
    [0.07, 0.036],
    [0.115, 0.028],
    [0.142, 0.021],
  ]);
  // Both ends close: the back one under its own rim, the front one into a rounded face.
  const girth = profile([
    [-0.1375, 0.5],
    [-0.137, 1.02],
    [-0.12, 1],
    [0.142, 1],
    [0.156, 0.55],
    [0.162, 0],
  ]);
  const stations = [-0.1375, -0.137, -0.12, -0.08, -0.04, 0, 0.04, 0.07, 0.095, 0.115, 0.13];
  stations.push(0.142, 0.151, 0.158, 0.162);

  sculpture.tube(body, {
    stations,
    angles: BODY_ANGLES,
    spine: (z, centre) => centre.set(0, 0, z * unit),
    section: (z, angle, at) => {
      armourOutline(angle, halfWidth(z) * girth(z), top(z), depth(z), at);
      // The face draws in toward the root of the rostrum, not toward the belly.
      at.y = lerp(top(z) - 0.012, at.y, girth(z));
      at.multiplyScalar(unit);
    },
    paint: (z, angle, color) => {
      paintBack(angle, color);
      // A paler rim where the carapace ends over the abdomen.
      color.lerp(AMBER_PALE, 0.35 * smoothstep(-0.12, -0.137, z));
    },
  });

  buildRostrum(sculpture, body, unit);
  return { eyes: [buildEye(sculpture, body, unit, 1), buildEye(sculpture, body, unit, -1)] };
}

/** The rostrum: a thin blade between the eyes, toothed above and below. */
function buildRostrum(sculpture, body, unit) {
  const start = 0.085;
  const end = 0.28;
  const along = (z) => (z - start) / (end - start);
  const middle = (s) => 0.04 + 0.003 * s + 0.012 * s * s;
  const halfHeight = (s) => 0.0085 * (1 - s) ** 0.7 + 0.0007;

  /** A row of teeth leaning forward: height at `s` for teeth between `from` and `to`. */
  const teeth = (s, from, to, count, height) => {
    const place = ((s - from) / (to - from)) * count;
    if (place < 0 || place > count) return 0;
    const within = place - Math.floor(place);
    const rise = within < 0.78 ? within / 0.78 : (1 - within) / 0.22;
    return height * rise * (1 - 0.45 * s);
  };

  // A ring at the foot and at the point of every tooth, above and below.
  const marks = new Set([0, 1]);
  for (let tooth = 0; tooth <= 7; tooth++) {
    marks.add(0.03 + (tooth / 7) * 0.87);
    if (tooth < 7) marks.add(0.03 + ((tooth + 0.78) / 7) * 0.87);
  }
  for (let tooth = 0; tooth <= 4; tooth++) {
    marks.add(0.42 + (tooth / 4) * 0.5);
    if (tooth < 4) marks.add(0.42 + ((tooth + 0.78) / 4) * 0.5);
  }
  const stations = [...marks].sort((a, b) => a - b).map((s) => lerp(start, end, s));

  sculpture.tube(body, {
    stations,
    angles: around(4),
    spine: (z, centre) => centre.set(0, middle(along(z)) * unit, z * unit),
    section: (z, angle, at) => {
      const s = along(z);
      const upper = halfHeight(s) + teeth(s, 0.03, 0.9, 7, 0.0048);
      const lower = halfHeight(s) + teeth(s, 0.42, 0.92, 4, 0.0036);
      const thickness = 0.0034 * (1 - s) + 0.0006;
      const cos = Math.cos(angle);
      at.set(Math.sin(angle) * thickness, cos > 0 ? cos * upper : cos * lower).multiplyScalar(unit);
    },
    paint: (z, angle, color) => {
      color.copy(WHITE);
    },
  });
}

/** One eye: a short stalk with a red band, and a black cornea. */
function buildEye(sculpture, body, unit, side) {
  const eye = sculpture.bone(
    body,
    [side * 0.019 * unit, 0.021 * unit, 0.136 * unit],
    [-0.25, side * 0.9, 0],
  );
  const stalk = 0.014;
  const cornea = 0.0115;
  const centre = stalk + cornea * 0.55;
  const stations = [0, 0.005, 0.01, stalk];
  for (const turn of spread(8, -1.0, Math.PI / 2)) stations.push(centre + Math.sin(turn) * cornea);

  const radius = (z) => {
    if (z <= stalk) return lerp(0.0062, 0.0082, z / stalk);
    const fromCentre = (z - centre) / cornea;
    return cornea * Math.sqrt(Math.max(0, 1 - fromCentre * fromCentre));
  };
  sculpture.tube(eye, {
    stations: stations.map((z) => z * unit),
    angles: around(10),
    section: (z, angle, at) => {
      const r = radius(z / unit) * unit;
      at.set(Math.sin(angle) * r, Math.cos(angle) * r);
    },
    paint: (z, angle, color) => {
      const along = z / unit;
      if (along > stalk + 0.0005) color.copy(BLACK);
      else color.copy(AMBER_PALE).lerp(SCARLET, hump(along, 0.008, 0.005));
    },
    mirror: side < 0,
  });
  return eye;
}

/**
 * A whip: a thin tapering tube on a chain of bones. Every ring is shared
 * between the bone it lies on and the nearer of that bone's neighbours, more
 * evenly the closer it is to the joint, so the tube bends in a smooth curve.
 */
function buildWhip(sculpture, parent, { at, aim, length, joints, radius, unit, mirror }) {
  const segment = (length * unit) / joints;
  const ringsPerBone = 4;
  const bones = [sculpture.bone(parent, at, aim)];
  for (let i = 1; i < joints; i++) bones.push(sculpture.bone(bones[i - 1], [0, 0, segment]));

  sculpture.tube(bones[0], {
    stations: spread(joints * ringsPerBone, 0, length * unit),
    angles: around(4),
    section: (z, angle, offset) => {
      const r = lerp(radius, radius * 0.25, (z / (length * unit)) ** 0.7) * unit;
      offset.set(Math.sin(angle) * r, Math.cos(angle) * r);
    },
    paint: (z, angle, color) => {
      color.copy(WINE).lerp(WHIP_WHITE, smoothstep(0, 0.035, z / (length * unit)));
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
  return bones;
}

/**
 * The two pairs of antennae with their stout dark-red bases, and the flat
 * scale beside each of the second pair. Returns the six whips.
 */
function buildAntennae(sculpture, body, unit) {
  const whips = [];
  const bases = [];
  const jointed = (lengths, radii) => {
    const points = [[0, radii[0] * 0.8]];
    let z = 0;
    lengths.forEach((length, i) => {
      points.push([z + length * 0.15, radii[i]], [z + length * 0.85, radii[i]]);
      z += length;
      points.push([z, radii[i] * 0.78]);
    });
    return { girth: profile(points), length: z };
  };

  for (const side of [1, -1]) {
    const mirror = side < 0;

    // First antenna: a three-jointed base carrying two whips.
    const first = sculpture.bone(
      body,
      [side * 0.011 * unit, 0.013 * unit, 0.14 * unit],
      [-0.16, side * 0.16, 0],
    );
    const firstBase = jointed([0.046, 0.028, 0.026], [0.008, 0.0068, 0.0058]);
    sculpture.tube(first, {
      stations: spread(12, 0, firstBase.length * unit),
      angles: around(8),
      section: (z, angle, at) => {
        const r = firstBase.girth(z / unit) * unit;
        at.set(Math.sin(angle) * r, Math.cos(angle) * r);
      },
      paint: (z, angle, color) => {
        color.copy(WINE);
      },
      mirror,
    });
    const tip = firstBase.length * unit;
    whips.push(
      buildWhip(sculpture, first, {
        at: [side * 0.002 * unit, 0.003 * unit, tip],
        aim: [-0.5, side * 0.5, 0],
        length: 0.9,
        joints: 10,
        radius: 0.0042,
        unit,
        mirror,
      }),
      buildWhip(sculpture, first, {
        at: [side * -0.002 * unit, -0.002 * unit, tip],
        aim: [-0.12, side * 0.08, 0],
        length: 0.78,
        joints: 10,
        radius: 0.0038,
        unit,
        mirror,
      }),
    );

    // Second antenna: a short base, the long whip, and the scale.
    const second = sculpture.bone(
      body,
      [side * 0.026 * unit, -0.006 * unit, 0.13 * unit],
      [0.02, side * 0.5, 0],
    );
    const secondBase = jointed([0.03, 0.034], [0.009, 0.0076]);
    sculpture.tube(second, {
      stations: spread(8, 0, secondBase.length * unit),
      angles: around(8),
      section: (z, angle, at) => {
        const r = secondBase.girth(z / unit) * unit;
        at.set(Math.sin(angle) * r, Math.cos(angle) * r);
      },
      paint: (z, angle, color) => {
        color.copy(WINE);
      },
      mirror,
    });
    whips.push(
      buildWhip(sculpture, second, {
        at: [0, 0, secondBase.length * unit],
        aim: [-0.45, side * 0.45, 0],
        length: 1.5,
        joints: 16,
        radius: 0.0046,
        unit,
        mirror,
      }),
    );
    bases.push(first, second);

    // The antennal scale: a clear blade lying flat beside the head.
    const scaleLength = 0.115;
    const scaleWidth = profile([
      [0, 0.007],
      [0.03, 0.012],
      [0.08, 0.0135],
      [0.105, 0.0095],
      [scaleLength, 0.002],
    ]);
    const placed = new THREE.Matrix4().compose(
      new THREE.Vector3(0.03 * unit, -0.012 * unit, 0.128 * unit),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0.06, 0.2, -0.35)),
      new THREE.Vector3(1, 1, 1),
    );
    sculpture.tube(body, {
      frame: placed,
      stations: spread(9, 0, scaleLength * unit),
      angles: around(8),
      section: (z, angle, at) => {
        const width = scaleWidth(z / unit) * unit;
        at.set(Math.sin(angle) * width, Math.cos(angle) * 0.0022 * unit);
      },
      paint: (z, angle, color) => {
        color.copy(AMBER_PALE).lerp(SCARLET, 0.35 * smoothstep(0.5, 1, Math.sin(angle)));
        return 0.4;
      },
      glass: true,
      mirror,
    });
  }
  return { whips, bases };
}

/** Sizes of the six rings of the abdomen, front to back, and how far each droops at rest. */
const ABDOMEN = [
  { length: 0.05, height: 0.094, halfWidth: 0.039, droop: 0.0 },
  { length: 0.062, height: 0.099, halfWidth: 0.0395, droop: 0.04 },
  { length: 0.08, height: 0.092, halfWidth: 0.036, droop: 0.13 },
  { length: 0.066, height: 0.076, halfWidth: 0.031, droop: 0.17 },
  { length: 0.06, height: 0.062, halfWidth: 0.026, droop: 0.14 },
  { length: 0.085, height: 0.048, halfWidth: 0.021, droop: 0.1 },
];
/** Height and half-width where the last ring ends at the tail fan. */
const ABDOMEN_END = { height: 0.035, halfWidth: 0.0165 };
/** The joint of each ring sits this far below its back, as a share of its height. */
const HINGE = 0.3;

/**
 * The abdomen: six rings of armour, each overlapping the next like roof
 * tiles, each on its own joint.
 */
function buildAbdomen(sculpture, body, unit) {
  const rings = [];
  let parent = body;
  let at = [0, (0.046 - HINGE * ABDOMEN[0].height) * unit, -0.13 * unit];

  ABDOMEN.forEach((ring, index) => {
    const next = ABDOMEN[index + 1] ?? ABDOMEN_END;
    const bone = sculpture.bone(parent, at, [-ring.droop, 0, 0]);
    const { length } = ring;

    // From the rim at the back to the front end that hides under the ring before.
    const stations = [-1, -1, -0.82, -0.6, -0.4, -0.2, 0, 0.16, 0.3, 0.32].map((z) => z * length);
    const girth = [0.5, 1.045, 1, 1, 1, 1, 0.96, 0.9, 0.86, 0.3];
    const girthAt = (z) => girth[stations.indexOf(z)];
    const sizeAt = (z, front, back) => lerp(front, back, saturate(-z / length));
    // The side plates are scalloped: deepest in the middle of each ring.
    const deep = [0.16, 0.3, 0.2, 0.18, 0.14, 0][index];
    const scallop = (z) => 1 + deep * Math.sin(saturate(-z / length) * Math.PI);

    sculpture.tube(bone, {
      stations,
      angles: BODY_ANGLES,
      spine: (z, centre) => centre.set(0, 0, z * unit),
      section: (z, angle, offset) => {
        const height = sizeAt(z, ring.height, next.height);
        const halfWidth = sizeAt(z, ring.halfWidth, next.halfWidth) * girthAt(z);
        armourOutline(angle, halfWidth, HINGE * height, height * scallop(z), offset);
        offset.y = lerp(HINGE * height * 0.5, offset.y, girthAt(z) > 0.6 ? 1 : 0.6);
        offset.multiplyScalar(unit);
      },
      paint: (z, angle, color) => {
        paintBack(angle, color);
        // The rim of every ring is a shade paler: it is thin and lets light through.
        color.lerp(AMBER_PALE, 0.4 * smoothstep(-0.8 * length, -length, z));
        // The part that slides under the ring before lies in its shade.
        color.multiplyScalar(lerp(1, 0.55, smoothstep(-0.05 * length, 0.12 * length, z)));
      },
    });

    rings.push(bone);
    parent = bone;
    at = [0, 0, -length * unit];
  });
  return rings;
}

/** A flat blade of the tail fan, modelled from its root toward its tip. */
function buildBlade(sculpture, bone, { length, width, unit, mirror, spotAt }) {
  const outline = profile([
    [0, 0.3],
    [0.2, 0.72],
    [0.6, 1],
    [0.85, 0.82],
    [0.96, 0.45],
    [1, 0.05],
  ]);
  sculpture.tube(bone, {
    stations: spread(12, 0, length * unit),
    angles: around(14),
    section: (z, angle, at) => {
      const s = z / (length * unit);
      const sin = Math.sin(angle);
      // The outer edge is the stiff one: thicker, and nearly straight.
      const thickness = (0.0034 - 0.0016 * s) * (1 + 0.5 * Math.max(0, -sin));
      at.set(sin * width * outline(s), Math.cos(angle) * thickness).multiplyScalar(unit);
    },
    paint: (z, angle, color) => {
      const s = z / (length * unit);
      const across = Math.sin(angle);
      const fromSpot = Math.hypot((s - spotAt) / 0.17, (across - 0.05) / 0.62);
      color.copy(SCARLET).lerp(WHITE, smoothstep(1.12, 0.82, fromSpot));
      color.lerp(WHITE, 0.8 * smoothstep(0.93, 1, s));
    },
    mirror,
  });
}

/** The tail fan: the telson in the middle and two blades on each side. */
function buildTailFan(sculpture, lastRing, unit) {
  const end = -ABDOMEN[5].length * unit;
  const telson = sculpture.bone(lastRing, [0, 0.004 * unit, end], [-0.06, Math.PI, 0]);
  const telsonLength = 0.125;
  const telsonWidth = profile([
    [0, 0.016],
    [0.5, 0.0115],
    [0.88, 0.0068],
    [0.97, 0.0045],
    [1, 0.0005],
  ]);
  sculpture.tube(telson, {
    stations: [-0.1, 0, 0.12, 0.3, 0.5, 0.7, 0.88, 0.97, 1].map((s) => s * telsonLength * unit),
    angles: around(10),
    section: (z, angle, at) => {
      const s = Math.max(z / (telsonLength * unit), 0);
      const cos = Math.cos(angle);
      const thickness = (0.0075 - 0.005 * s) * (cos > 0 ? 1 : 0.5);
      at.set(Math.sin(angle) * telsonWidth(s), cos * thickness).multiplyScalar(unit);
    },
    paint: (z, angle, color) => {
      const s = z / (telsonLength * unit);
      color
        .copy(WHITE)
        .lerp(
          SCARLET,
          0.85 * smoothstep(0.18, 0, s) * smoothstep(0.3, 0.9, Math.abs(Math.sin(angle))),
        );
    },
  });

  const blades = [];
  for (const side of [1, -1]) {
    const mirror = side < 0;
    const root = [side * 0.012 * unit, -0.001 * unit, end + 0.004 * unit];
    const outer = sculpture.bone(lastRing, root, [-0.1, side * (Math.PI - 0.34), side * 0.22]);
    const inner = sculpture.bone(lastRing, root, [-0.08, side * (Math.PI - 0.13), side * 0.08]);
    buildBlade(sculpture, outer, { length: 0.142, width: 0.0235, unit, mirror, spotAt: 0.6 });
    buildBlade(sculpture, inner, { length: 0.128, width: 0.02, unit, mirror, spotAt: 0.56 });
    blades.push({ outer, inner, side });
  }
  return { telson, blades };
}

/** Five pairs of swimmerets: a stalk and two soft blades, under the first five rings. */
function buildSwimmerets(sculpture, rings, unit) {
  const swimmerets = [];
  for (let index = 0; index < 5; index++) {
    const ring = ABDOMEN[index];
    const size = index === 0 ? 0.8 : 1;
    for (const side of [1, -1]) {
      const mirror = side < 0;
      const stalkLength = 0.034 * size * unit;
      const stalk = sculpture.bone(
        rings[index],
        [side * ring.halfWidth * 0.5 * unit, -0.5 * ring.height * unit, -0.5 * ring.length * unit],
        [2.15, 0, side * -0.12],
      );
      const fan = sculpture.bone(stalk, [0, 0, stalkLength], [0.25, 0, 0]);

      sculpture.tube(stalk, {
        stations: spread(4, 0, stalkLength),
        angles: around(6),
        section: (z, angle, at) => {
          const r = lerp(0.0068, 0.0052, z / stalkLength) * unit;
          at.set(Math.sin(angle) * r, Math.cos(angle) * r);
        },
        paint: (z, angle, color) => {
          color.copy(AMBER_PALE).lerp(SCARLET, 0.25);
          return 0.6;
        },
        glass: true,
        mirror,
      });

      const bladeLength = 0.044 * size * unit;
      for (const branch of [-1, 1]) {
        sculpture.tube(fan, {
          frame: new THREE.Matrix4()
            .makeRotationY(branch * 0.16)
            .setPosition(branch * 0.004 * unit, 0, 0),
          stations: spread(5, 0, bladeLength),
          angles: around(6),
          section: (z, angle, at) => {
            const s = z / bladeLength;
            const width = 0.0075 * Math.sin(lerp(0.5, Math.PI, s)) ** 0.6 * unit;
            at.set(Math.sin(angle) * width, Math.cos(angle) * 0.0016 * unit);
          },
          paint: (z, angle, color) => {
            color.copy(AMBER_PALE).lerp(SCARLET, 0.18 * (1 - z / bladeLength));
            return 0.36;
          },
          glass: true,
          mirror,
        });
      }
      swimmerets.push({ stalk, fan, pair: index });
    }
  }
  return swimmerets;
}

/** Thickness along a leg segment: swollen a little at both joints. */
const segmentGirth = (thick, thin) =>
  profile([
    [0, thick * 0.8],
    [0.08, thick],
    [0.5, (thick + thin) / 2],
    [0.9, thin],
    [0.97, thin * 1.12],
    [1, thin * 0.7],
  ]);

/** A straight, round leg segment of see-through chitin, from its joint to the next. */
function buildSegment(sculpture, bone, { length, girth, paint, mirror, rise = 0, rings = 6 }) {
  sculpture.tube(bone, {
    stations: spread(rings, 0, length),
    angles: around(7),
    spine: (z, centre) => centre.set(0, z * rise, z),
    section: (z, angle, at) => {
      const r = girth(z / length);
      at.set(Math.sin(angle) * r, Math.cos(angle) * r);
    },
    paint: (z, angle, color) => paint(z / length, color),
    glass: true,
    thin: true,
    mirror,
  });
}

const LEG_OPACITY = 0.56;
const paintLeg = (s, color) => {
  // Pale amber, whiter at the joints.
  color.copy(AMBER_PALE).lerp(WHITE, 0.5 * (hump(s, 0, 0.12) + hump(s, 1, 0.12)));
  return LEG_OPACITY;
};

/** The three pairs of long walking legs. Returns them left side first, front to back. */
function buildWalkingLegs(sculpture, body, unit) {
  const hips = [
    [0.02, -0.049, 0.028],
    [0.021, -0.051, -0.006],
    [0.021, -0.051, -0.04],
  ];
  const homes = [
    [0.215, 0, 0.165],
    [0.255, 0, 0.02],
    [0.225, 0, -0.135],
  ];
  const upperLength = 0.15 * unit;
  const middleLength = 0.06 * unit;
  const shank = 0.112 * unit;
  const claw = 0.038 * unit;
  // The foot's claw is bent down; the shank is raised by as much, so that the
  // point of the claw stays on the line the leg is aimed along.
  const clawBend = 0.4;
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

      buildSegment(sculpture, upper, {
        length: upperLength,
        girth: (s) => segmentGirth(0.0062, 0.005)(s) * unit,
        paint: paintLeg,
        mirror,
        rings: 7,
      });
      buildSegment(sculpture, middle, {
        length: middleLength,
        girth: (s) => segmentGirth(0.005, 0.0046)(s) * unit,
        paint: paintLeg,
        mirror,
        rings: 4,
      });
      buildSegment(sculpture, lower, {
        length: shank * Math.cos(rise),
        girth: (s) => segmentGirth(0.0044, 0.0034)(s) * unit,
        paint: paintLeg,
        mirror,
        rise: Math.tan(rise),
      });
      buildSegment(sculpture, tip, {
        length: claw,
        girth: (s) => lerp(0.0031, 0.0004, s ** 0.8) * unit,
        paint: (s, color) => {
          color.copy(AMBER_PALE).lerp(AMBER, s);
          return 0.9;
        },
        mirror,
        rings: 3,
      });

      legs.push({
        limb: createLimb(
          { upper, middle, lower },
          { lengths: [upperLength, middleLength, lowerLength], wrist: [0.2, 1.25] },
        ),
        tip,
        side,
        hip: new THREE.Vector3(side * hip[0], hip[1] + STANCE, hip[2]).multiplyScalar(unit),
        home: new THREE.Vector3(
          side * homes[pair][0],
          homes[pair][1],
          homes[pair][2],
        ).multiplyScalar(unit),
        pole: new THREE.Vector3(side * 0.2, 1, (1 - pair) * 0.18).normalize(),
        tucked: new THREE.Vector3(side * 0.06, -0.1, hip[2] - 0.17).multiplyScalar(unit),
      });
    });
  }
  return legs;
}

/**
 * A small clawed arm (first or second leg). `claw` is the length of the
 * pincer; its upper finger opens on its own joint.
 */
function buildPincerArm(sculpture, body, unit, side, shape) {
  const { hip, lengths, thickness, banded } = shape;
  const [upperLength, middleLength, pincerLength] = lengths.map((length) => length * unit);
  const mirror = side < 0;
  const upper = sculpture.bone(body, [side * hip[0] * unit, hip[1] * unit, hip[2] * unit]);
  const middle = sculpture.bone(upper, [0, 0, upperLength]);
  const pincer = sculpture.bone(middle, [0, 0, middleLength]);
  const palm = pincerLength * 0.55;
  const finger = sculpture.bone(pincer, [0, thickness * 0.5 * unit, palm]);

  buildSegment(sculpture, upper, {
    length: upperLength,
    girth: (s) => segmentGirth(thickness, thickness * 0.85)(s) * unit,
    paint: paintLeg,
    mirror,
  });
  buildSegment(sculpture, middle, {
    length: middleLength,
    girth: (s) => segmentGirth(thickness * 0.85, thickness * 0.8)(s) * unit,
    // The wrist of the second leg is a string of little joints: it shows as rings.
    paint: (s, color) => {
      paintLeg(s, color);
      if (banded) color.lerp(AMBER, 0.45 * (0.5 + 0.5 * Math.cos(s * TAU * 9)));
      return LEG_OPACITY;
    },
    mirror,
    rings: banded ? 18 : 5,
  });
  // The palm swells, then narrows into the fixed lower finger.
  sculpture.tube(pincer, {
    stations: spread(8, 0, pincerLength),
    angles: around(7),
    spine: (z, centre) =>
      centre.set(0, -thickness * 0.35 * unit * smoothstep(palm * 0.8, pincerLength, z), z),
    section: (z, angle, at) => {
      const s = z / pincerLength;
      const r =
        (s < 0.55
          ? lerp(0.85, 1.25, Math.sin((s / 0.55) * Math.PI))
          : lerp(0.62, 0.06, (s - 0.55) / 0.45)) *
        thickness *
        unit;
      at.set(Math.sin(angle) * r * 0.9, Math.cos(angle) * r);
    },
    paint: (z, angle, color) => {
      color.copy(AMBER_PALE).lerp(WHITE, smoothstep(0.4, 0.9, z / pincerLength));
      return 0.88;
    },
    glass: true,
    thin: true,
    mirror,
  });
  buildSegment(sculpture, finger, {
    length: pincerLength - palm,
    girth: (s) => lerp(0.5, 0.06, s) * thickness * unit,
    paint: (s, color) => {
      color.copy(WHITE);
      return 0.9;
    },
    mirror,
    rings: 3,
  });

  return {
    limb: createLimb(
      { upper, middle, lower: pincer },
      { lengths: [upperLength, middleLength, pincerLength], wrist: [0.25, 1.3] },
    ),
    finger,
    side,
    pole: new THREE.Vector3(side * 0.75, 0.66, 0).normalize(),
  };
}

/** The third maxilliped: a leg-like feeler under the head, its last two joints white. */
function buildFeeler(sculpture, body, unit, side) {
  const mirror = side < 0;
  const lengths = [0.105, 0.046, 0.05].map((length) => length * unit);
  const base = sculpture.bone(
    body,
    [side * 0.011 * unit, -0.042 * unit, 0.09 * unit],
    [0.32, side * 0.1, 0],
  );
  const middle = sculpture.bone(base, [0, 0, lengths[0]], [-0.22, 0, 0]);
  const end = sculpture.bone(middle, [0, 0, lengths[1]], [-0.1, 0, 0]);

  buildSegment(sculpture, base, {
    length: lengths[0],
    girth: (s) => segmentGirth(0.0068, 0.0058)(s) * unit,
    paint: paintLeg,
    mirror,
  });
  const paintWhite = (s, color) => {
    color.copy(WHITE);
    return 0.95;
  };
  buildSegment(sculpture, middle, {
    length: lengths[1],
    girth: (s) => segmentGirth(0.0058, 0.0052)(s) * unit,
    paint: paintWhite,
    mirror,
    rings: 4,
  });
  buildSegment(sculpture, end, {
    length: lengths[2],
    girth: (s) => lerp(0.0052, 0.0012, s ** 1.4) * unit,
    paint: paintWhite,
    mirror,
    rings: 4,
  });
  return { base, middle, end, side };
}

/** How far each ring of the abdomen folds under when the tail snaps, radians. */
const SNAP_FOLD = [0.1, 0.24, 0.5, 0.56, 0.5, 0.4];

/** Which feet must be on the ground while each foot is in the air: its neighbours and its opposite. */
const FEET_NEIGHBOURS = [
  [1, 3],
  [0, 2, 4],
  [1, 5],
  [4, 0],
  [3, 5, 1],
  [4, 2],
];

/**
 * The tail-flip escape.
 *
 * The simulation only reports the fright (`alarm` jumps up) and keeps the
 * shrimp where it is. Here it snaps its tail under itself twice, shoots
 * backward a fraction of its length, and walks back as it calms down.
 */
function createEscape(length) {
  /** Seconds after the fright at which the tail snaps, and how long one snap lasts. */
  const flips = [0, 0.24];
  const flipTime = 0.28;
  /** How long it is off the ground, and when it starts and ends its walk back. */
  const airTime = 0.48;
  const walkBack = [1.3, 3.2];
  /** How far back it tries to go, in body lengths, the longest first. */
  const leaps = [0.36, 0.22, 0.1];
  const hopHeight = 0.13 * length;

  const leap = new THREE.Vector3();
  let clock = Infinity;
  let alarmBefore = null;

  /** Fold of the tail over one flip: a whip-crack in, a slower release. */
  const snapShape = (phase) => {
    if (phase <= 0 || phase >= 1) return 0;
    return phase < 0.16 ? smoothstep(0, 0.16, phase) : 1 - smoothstep(0.3, 1, phase);
  };

  /** Picks a landing place behind the shrimp that lies about level with it. */
  function chooseLeap(view) {
    const { position, forward } = view;
    leap.set(0, 0, 0);
    for (const share of leaps) {
      const x = position.x - forward.x * share * length;
      const z = position.z - forward.z * share * length;
      const insideTank =
        Math.abs(x) < TANK.halfWidth - 0.6 * length && Math.abs(z) < TANK.halfDepth - 0.6 * length;
      const ground = groundHeight(x, z, position.y + 0.25 * length);
      if (insideTank && Math.abs(ground - position.y) < 0.2 * length) {
        leap.set(x - position.x, ground - position.y, z - position.z);
        return;
      }
    }
  }

  return {
    /** Where the body is, relative to where the simulation has it. */
    offset: new THREE.Vector3(),
    /** 1 while it is off the ground. */
    airborne: 0,
    /** How far the tail is folded under, 0..1. */
    snap: 0,
    /** True in the frame in which it touches down. */
    landed: false,

    update(view, dt) {
      if (alarmBefore !== null && view.alarm - alarmBefore > 0.3) {
        clock = 0;
        chooseLeap(view);
      }
      alarmBefore = view.alarm;

      const wasAirborne = this.airborne > 0;
      clock += dt;
      this.snap = Math.max(
        snapShape((clock - flips[0]) / flipTime),
        0.8 * snapShape((clock - flips[1]) / flipTime),
      );
      this.airborne = clock < airTime ? 1 : 0;
      this.landed = wasAirborne && this.airborne === 0;

      // Each flip throws it part of the way; later it walks back.
      const thrown =
        0.62 * smoothstep(flips[0], flips[0] + 0.12, clock) +
        0.38 * smoothstep(flips[1], flips[1] + 0.12, clock);
      const away = thrown * (1 - smoothstep(walkBack[0], walkBack[1], clock));
      // It is thrown up at once, so that the folding tail clears the ground, and sinks back slowly.
      const arc = Math.sin(saturate(clock / airTime) ** 0.6 * Math.PI) * hopHeight;
      this.offset.copy(leap).multiplyScalar(away).addScaledVector(view.up, arc);
    },
  };
}

/**
 * @param {object} options
 * @param {number} options.length  rostrum tip to tail fan, in tank units
 * @returns {{ object: THREE.Object3D, update: (view: object, dt: number) => void }}
 *   `object` goes into the scene root; `update` places and poses it from the animal's `view`.
 */
export function createShrimp({ length }) {
  const unit = length / MODEL_LENGTH;
  const sculpture = createSculpture();

  const body = sculpture.bone(null);
  const head = buildHead(sculpture, body, unit);
  const antennae = buildAntennae(sculpture, body, unit);
  const rings = buildAbdomen(sculpture, body, unit);
  const tail = buildTailFan(sculpture, rings[5], unit);
  const swimmerets = buildSwimmerets(sculpture, rings, unit);
  const feelers = [buildFeeler(sculpture, body, unit, 1), buildFeeler(sculpture, body, unit, -1)];
  const arms = [];
  for (const side of [1, -1]) {
    arms.push(
      buildPincerArm(sculpture, body, unit, side, {
        hip: [0.016, -0.048, 0.064],
        lengths: [0.075, 0.042, 0.058],
        thickness: 0.0072,
        banded: false,
      }),
      buildPincerArm(sculpture, body, unit, side, {
        hip: [0.018, -0.049, 0.047],
        lengths: [0.135, 0.105, 0.038],
        thickness: 0.0052,
        banded: true,
      }),
    );
  }
  const legs = buildWalkingLegs(sculpture, body, unit);

  const mesh = sculpture.build(
    createChitin({ mottle: 0.22, glow: 0.35 }),
    createChitin({ glass: true, mottle: 0.15, glow: 0.5 }),
  );
  const object = new THREE.Group();
  object.add(body, mesh);

  body.updateWorldMatrix(false, true);
  const whips = antennae.whips.map((bones, index) => {
    const long = bones.length > 10;
    const side = index < 3 ? 1 : -1;
    // The long pair arcs out and back along the body; the short ones fan up and forward.
    const curl = long ? [-0.026, side * 0.095] : [index % 3 === 0 ? -0.055 : 0.012, side * 0.04];
    const whip = createWhip(bones, {
      curl,
      sweep: long ? 0.3 : 0.26,
      ripple: long ? 0.055 : 0.065,
      pace: long ? 0.8 : 1.1,
      seed: index * 1.37 + 0.4,
    });
    // To feel the water, a whip needs to know which way it points on the body.
    whip.fromBody = bones[0].getWorldQuaternion(new THREE.Quaternion()).invert();
    return whip;
  });

  const walker = createWalker(
    legs.map(({ home, hip, limb }, index) => ({
      home,
      hip,
      reach: limb.longest,
      neighbours: FEET_NEIGHBOURS[index],
    })),
    {
      stride: 0.17 * unit,
      lift: 0.045 * unit,
      swing: [0.1, 0.3],
      reachUp: 0.13 * unit,
      reachDown: 0.11 * unit,
    },
  );
  const escape = createEscape(length);

  const stance = STANCE * unit;
  const state = {
    clock: 0,
    started: false,
    tuck: 0,
    busy: 0,
    calm: 0,
    rise: 0,
    pitch: 0,
    roll: 0,
    paddle: 0,
    walked: 0,
  };
  const lastPosition = new THREE.Vector3();
  const velocity = new THREE.Vector3();
  const bodyWorld = new THREE.Matrix4();
  const toBody = new THREE.Matrix4();
  const toObject = new THREE.Quaternion();
  const flow = new THREE.Vector3();
  const drift = new THREE.Vector3();
  const local = new THREE.Vector3();
  const reachFor = new THREE.Vector3();
  const mouth = new THREE.Vector3();
  const client = new THREE.Vector3();

  /** Rides the body on its legs: height, bob and tilt follow the feet. */
  function poseBody(view, dt) {
    let rise = 0;
    let front = 0;
    let back = 0;
    let left = 0;
    let right = 0;
    walker.feet.forEach((foot, index) => {
      local.subVectors(foot.position, object.position);
      const height = local.dot(view.up) - foot.lift * walker.gait.lift;
      rise += height / 6;
      if (index % 3 === 0) front += height / 2;
      if (index % 3 === 2) back += height / 2;
      if (index < 3) left += height / 3;
      else right += height / 3;
    });

    // Cleaning a fish: rear up toward it.
    let lookUp = 0;
    if (view.client) {
      local.subVectors(view.client, object.position);
      const ahead = local.dot(view.forward);
      lookUp = clamp(Math.atan2(local.dot(view.up) - stance, Math.abs(ahead)), 0, 0.6) * 0.6;
    }

    const ease = damp(7, dt);
    const grounded = 1 - state.tuck;
    const lean = Math.atan2(back - front, 0.3 * unit) * 0.6 * grounded;
    state.rise = lerp(state.rise, rise * 0.7 * grounded, ease);
    state.pitch = lerp(state.pitch, lean - lookUp - 0.2 * state.tuck, ease);
    state.roll = lerp(state.roll, Math.atan2(left - right, 0.45 * unit) * 0.6 * grounded, ease);

    // A frightened shrimp crouches; a sleeping one settles lower still.
    const crouch = 1 - 0.14 * view.alarm - 0.22 * state.calm;
    const bob = -walker.airborne * 0.012 * unit + wobble(state.clock * 0.9, 3) * 0.002 * unit;
    // Rearing up turns the body about its hind legs, which lifts its middle.
    const reared = Math.sin(Math.max(0, -state.pitch)) * 0.14 * unit;
    body.position.set(0, stance * crouch + state.rise + bob + reared, 0);
    turnJoint(body, state.pitch, 0, state.roll);

    body.updateMatrix();
    bodyWorld.multiplyMatrices(object.matrixWorld, body.matrix);
    toBody.copy(bodyWorld).invert();
  }

  /** Feet on the ground, or tucked back while the shrimp shoots away. */
  function poseLegs() {
    const tuck = smoothstep(0, 1, state.tuck);
    for (let index = 0; index < legs.length; index++) {
      const leg = legs[index];
      const foot = walker.feet[index];
      local.copy(foot.position).applyMatrix4(toBody).lerp(leg.tucked, tuck);
      reachLimb(leg.limb, local, leg.pole);
      // The claw of the foot curls as the leg lifts.
      turnJoint(leg.tip, foot.lift * 0.5 + tuck * 0.4);
    }
  }

  /**
   * The four small claws. At rest they hover under the head; when picking they
   * go out to the ground (or to the fish being cleaned) and back to the mouth,
   * never two alike.
   */
  function poseArms(view) {
    const { clock, busy } = state;
    const ground = -body.position.y;
    if (view.client) client.copy(view.client).applyMatrix4(toBody);

    arms.forEach((arm, index) => {
      const second = index % 2 === 1;
      const rate = second ? 1.15 : 1.7;
      const cycle = (clock * rate + index * 0.37 + (arm.side > 0 ? 0 : 0.5)) % 1;
      const out = smoothstep(0, 0.3, cycle) * (1 - smoothstep(0.5, 0.85, cycle));
      const wander = wobble(clock * 0.7, index + 9);

      mouth.set(arm.side * 0.01, -0.062, 0.1).multiplyScalar(unit);
      if (view.client) {
        // Each claw works its own patch of the fish.
        reachFor.copy(client);
        reachFor.x += (arm.side * 0.05 + wander * 0.04) * unit;
        reachFor.y += (second ? 0.02 : -0.03) * unit;
      } else if (second) {
        reachFor.set(
          arm.side * (0.085 + wander * 0.03) * unit,
          ground,
          (0.2 + wander * 0.04) * unit,
        );
      } else {
        reachFor.set(
          arm.side * (0.035 + wander * 0.015) * unit,
          ground,
          (0.15 + wander * 0.02) * unit,
        );
      }

      // Idle: held low and ahead, with a slow fidget.
      const restAt = second ? [0.07, -0.13, 0.19] : [0.028, -0.1, 0.15];
      local.set(arm.side * restAt[0], restAt[1] + 0.012 * wobble(clock * 1.3, index), restAt[2]);
      local.multiplyScalar(unit);

      const work = busy * (0.25 + 0.75 * out);
      local.lerp(mouth, busy * (1 - out) * 0.85).lerp(reachFor, work);
      reachLimb(arm.limb, local, arm.pole);

      // Open on the way out, shut on the catch, open again at the mouth.
      const open = lerp(0.25, smoothstep(0.3, 0.1, cycle) + smoothstep(0.8, 0.95, cycle), busy);
      turnJoint(arm.finger, -0.6 * open);
    });

    for (const feeler of feelers) {
      const dab = Math.sin(clock * 9.5 + feeler.side * 1.3);
      const sway = wobble(clock * 0.8, feeler.side + 20);
      turnJoint(feeler.base, 0.05 * sway + busy * 0.12 * dab, feeler.side * 0.05 * sway);
      turnJoint(feeler.middle, busy * 0.22 * dab);
      turnJoint(feeler.end, 0.08 * sway - busy * 0.2 * dab);
    }
  }

  /** The abdomen flexes with the walk and folds under in a tail flip; the fan spreads with it. */
  function poseAbdomen(speed) {
    const { clock, walked } = state;
    const stroll = saturate(speed / (0.25 * unit));
    rings.forEach((ring, index) => {
      const wave = 0.025 * stroll * Math.sin(walked * 46 - index * 0.8);
      const breath = 0.012 * wobble(clock * 0.6, index * 0.3);
      turnJoint(ring, -(wave + breath + escape.snap * SNAP_FOLD[index]));
    });

    const idle = 0.22 + 0.12 * wobble(clock * 0.5, 7);
    const spread = saturate(idle + Math.max(escape.snap, state.tuck) * 0.8);
    turnJoint(tail.telson, 0.08 * escape.snap);
    for (const { outer, inner, side } of tail.blades) {
      turnJoint(outer, 0, -side * 0.52 * spread);
      turnJoint(inner, 0, -side * 0.24 * spread);
    }
  }

  /** The swimmerets beat one pair after another, from the back pair forward. */
  function poseSwimmerets(speed, dt) {
    const effort =
      saturate(0.18 + speed / (0.3 * unit)) * (1 - 0.7 * state.tuck) * (1 - 0.6 * state.calm);
    state.paddle += dt * TAU * lerp(1.4, 3.6, effort);
    for (const { stalk, fan, pair } of swimmerets) {
      const phase = state.paddle - (4 - pair) * 1.15;
      const stroke = Math.sin(phase);
      const recovering = Math.max(0, -Math.cos(phase));
      turnJoint(stalk, 0.42 * effort * stroke - 0.5 * state.tuck);
      turnJoint(fan, 0.75 * effort * recovering);
    }
  }

  /** Whips sweep and ripple, wave harder to advertise, and trail in the water. */
  function poseAntennae(view, dt) {
    toObject.copy(object.quaternion).invert();
    drift
      .copy(velocity)
      .applyQuaternion(toObject)
      .multiplyScalar(-0.55 / unit);
    flow.lerp(drift, damp(4, dt));
    const eager = 0.2 + 0.8 * view.display + (view.client ? 0.25 : 0);
    const vigour = saturate(eager) * (1 - 0.7 * state.calm);

    for (const whip of whips) {
      local.copy(flow).applyQuaternion(whip.fromBody);
      whip.update(state.clock, vigour, clamp(local.x, -0.22, 0.22), clamp(local.y, -0.22, 0.22));
    }
    antennae.bases.forEach((base, index) => {
      const sway = wobble(state.clock * 0.6, index + 30);
      turnJoint(base, 0.06 * sway * (1 + vigour), 0.05 * wobble(state.clock * 0.45, index + 40));
    });
    head.eyes.forEach((eye, index) => {
      turnJoint(
        eye,
        0.08 * wobble(state.clock * 1.1, index + 50),
        0.1 * wobble(state.clock * 0.7, index + 60),
      );
    });
  }

  function update(view, dt) {
    state.clock += dt;
    escape.update(view, dt);
    standOn(object, view.position, view.forward, view.up);
    object.position.add(escape.offset);
    object.updateWorldMatrix(true, false);

    // The drawn body's own velocity: the walk, plus the leap of an escape.
    const jumped = lastPosition.distanceTo(object.position) > length * 0.6;
    velocity.subVectors(object.position, lastPosition).divideScalar(Math.max(dt, 1e-4));
    lastPosition.copy(object.position);
    const speed = jumped ? 0 : velocity.length();
    state.walked += speed * dt;

    // Feet stay where they are while the body moves over them. They are set
    // down afresh at the start, after a jump in the simulation and on landing.
    if (!state.started || jumped || escape.landed) {
      walker.plantAll(object.matrixWorld);
      velocity.set(0, 0, 0);
      state.started = true;
    } else if (escape.airborne === 0) {
      walker.update(object.matrixWorld, velocity, dt);
    }

    state.tuck = lerp(state.tuck, escape.airborne, damp(escape.airborne ? 30 : 9, dt));
    state.busy = lerp(state.busy, Math.max(view.picking, view.client ? 1 : 0), damp(5, dt));
    state.calm = lerp(state.calm, view.resting ? 1 : 0, damp(1.5, dt));

    poseBody(view, dt);
    poseLegs();
    poseArms(view);
    poseAbdomen(speed);
    poseSwimmerets(speed, dt);
    poseAntennae(view, dt);
  }

  return { object, update };
}
