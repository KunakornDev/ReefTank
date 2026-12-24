/**
 * Ocellaris clownfish, Amphiprion ocellaris.
 *
 * A deep, plump oval body; a dorsal fin in two lobes with a notch between
 * the spines and the soft rays; rounded fins. Orange, with three white bars
 * finely edged in black (the middle one bulges toward the head) and a black
 * margin on every fin.
 */

import {
  SIDE_VIEW,
  clipped,
  fillCurve,
  gradient,
  strokeCurve,
  traceCurve,
  tracePolygon,
} from '../sideView.js';

const INK = '#15100d';
const WHITE = '#fbfaf3';

/** Each bar as its leading and trailing edge, top to bottom. */
const BARS = [
  {
    front: [
      [0.178, 0.26],
      [0.168, 0.12],
      [0.174, -0.04],
      [0.192, -0.2],
    ],
    back: [
      [0.262, 0.27],
      [0.288, 0.1],
      [0.28, -0.06],
      [0.252, -0.23],
    ],
  },
  {
    front: [
      [0.5, 0.36],
      [0.49, 0.2],
      [0.412, 0.03],
      [0.468, -0.12],
      [0.5, -0.25],
    ],
    back: [
      [0.592, 0.36],
      [0.606, 0.1],
      [0.602, -0.1],
      [0.588, -0.25],
    ],
  },
  {
    front: [
      [0.888, 0.14],
      [0.874, 0.0],
      [0.888, -0.13],
    ],
    back: [
      [0.946, 0.14],
      [0.96, 0.0],
      [0.946, -0.13],
    ],
  },
];

function paintBars(ctx) {
  for (const { front, back } of BARS) {
    const bar = [...front, ...back.slice().reverse()];
    traceCurve(ctx, bar, true);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9;
    ctx.stroke();
    fillCurve(ctx, bar, WHITE);
  }
}

function paintFins(ctx, shape) {
  for (const [name, fin] of Object.entries(shape.fins)) {
    fillCurve(ctx, fin.outline, name === 'pectoral' ? '#f68b30' : '#ef7519');
  }
}

/** A narrow black margin on every fin, as in the living fish. */
function paintFinMargins(ctx, shape) {
  for (const [name, fin] of Object.entries(shape.fins)) {
    clipped(
      ctx,
      () => tracePolygon(ctx, fin.outline),
      () => {
        strokeCurve(ctx, fin.edge, 'rgba(21, 16, 13, 0.92)', name === 'pectoral' ? 0.018 : 0.03);
        if (name === 'tail') strokeCurve(ctx, fin.edge, 'rgba(255, 244, 225, 0.6)', 0.006);
      },
    );
  }
}

function paint(ctx, shape) {
  const { body } = shape;
  ctx.fillStyle = gradient(
    ctx,
    [0, body.top(0.4)],
    [0, body.bottom(0.4)],
    [
      [0, '#cf4f0a'],
      [0.4, '#f37318'],
      [1, '#fb9b3f'],
    ],
  );
  ctx.fillRect(0, 0, SIDE_VIEW.width, SIDE_VIEW.height);

  paintFins(ctx, shape);
  paintBars(ctx);
  paintFinMargins(ctx, shape);
}

export const clownfish = {
  sciName: 'Amphiprion ocellaris',
  /** Snout to the tip of the tail fin, in body lengths. */
  totalLength: 1.25,

  // s, top, bottom, half width
  snout: 0.06,
  profile: [
    [0.0, 0.055, -0.075, 0.05],
    [0.05, 0.112, -0.108, 0.07],
    [0.11, 0.165, -0.148, 0.088],
    [0.19, 0.212, -0.185, 0.1],
    [0.29, 0.245, -0.212, 0.108],
    [0.4, 0.256, -0.226, 0.108],
    [0.52, 0.244, -0.224, 0.098],
    [0.64, 0.208, -0.198, 0.08],
    [0.76, 0.158, -0.152, 0.058],
    [0.86, 0.114, -0.108, 0.04],
    [0.94, 0.092, -0.086, 0.026],
    [1.0, 0.088, -0.082, 0.018],
  ],

  // keys: [where it is rooted, ray length, ray angle]
  fins: {
    dorsalSpiny: {
      root: 'back',
      rays: 11,
      scallop: 0.88,
      keys: [
        [0.27, 0.05, 82],
        [0.31, 0.1, 78],
        [0.38, 0.112, 70],
        [0.47, 0.098, 63],
        [0.555, 0.07, 56],
      ],
    },
    dorsalSoft: {
      root: 'back',
      rays: 15,
      keys: [
        [0.57, 0.085, 60],
        [0.63, 0.15, 54],
        [0.71, 0.172, 43],
        [0.79, 0.15, 31],
        [0.855, 0.09, 18],
      ],
    },
    anal: {
      root: 'belly',
      rays: 13,
      keys: [
        [0.6, 0.06, -74],
        [0.65, 0.135, -63],
        [0.72, 0.162, -49],
        [0.8, 0.14, -33],
        [0.86, 0.085, -18],
      ],
    },
    tail: {
      root: 'tail',
      rays: 17,
      keys: [
        [1, 0.19, 26],
        [0.5, 0.24, 13],
        [0, 0.26, 0],
        [-0.5, 0.24, -13],
        [-1, 0.19, -26],
      ],
    },
    pelvic: {
      root: 'belly',
      rays: 6,
      keys: [
        [0.33, 0.11, -70],
        [0.345, 0.2, -54],
        [0.365, 0.2, -42],
        [0.39, 0.12, -28],
      ],
    },
    pectoral: {
      root: [0.292, -0.03],
      rays: 17,
      keys: [
        [0.03, 0.11, 36],
        [0.017, 0.17, 19],
        [0, 0.195, 2],
        [-0.017, 0.18, -15],
        [-0.03, 0.12, -33],
      ],
    },
  },

  eye: {
    station: 0.125,
    height: 0.06,
    radius: 0.041,
    iris: 0xb8611c,
    ring: 0x2a1a10,
    rim: 0x3a2010,
  },

  head: {
    gillStation: 0.25,
    gillCover: [
      [0.2, 0.15],
      [0.245, 0.09],
      [0.262, 0.0],
      [0.245, -0.09],
      [0.2, -0.15],
    ],
    cheek: [
      [0.15, 0.03],
      [0.17, -0.04],
      [0.155, -0.11],
    ],
    mouth: [
      [0.0, -0.022],
      [0.026, -0.026],
      [0.046, -0.034],
    ],
    nostril: [0.05, 0.04],
  },

  scales: { size: 0.021, from: 0.27, edge: 'rgba(110, 40, 0, 0.16)' },
  rayInk: { shade: 'rgba(120, 45, 0, 0.3)', shine: 'rgba(255, 215, 160, 0.25)' },
  headInk: { line: 'rgba(90, 30, 0, 0.55)', soft: 'rgba(120, 45, 0, 0.18)' },

  swim: {
    waveNumber: 4.8,
    tailSwing: 0.15,
    headShare: 0.1,
    restBeat: 2.2, // tail beats per second when idling
    beatPerSpeed: 1.7, // extra beats per second for each body length per second
    rowRate: 2.4, // pectoral strokes per second
    waddle: 0.09, // the clownfish's whole-body wiggle, in radians
  },

  paint,
};
