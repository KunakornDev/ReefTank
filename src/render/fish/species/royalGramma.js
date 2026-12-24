/**
 * Royal gramma, Gramma loreto.
 *
 * A slender basslet with one long dorsal fin, long pointed pelvic fins and a
 * shallow fork in the tail. Violet in front and yellow behind; where the two
 * meet, single scales carry the other colour. A dark line runs through the
 * eye and there is a black spot at the front of the dorsal fin.
 */

import {
  SIDE_VIEW,
  clipped,
  fillCurve,
  fillDisc,
  gradient,
  strokeCurve,
  traceCurve,
  tracePolygon,
} from '../sideView.js';

const VIOLET = '#8f2bb6';
const YELLOW = '#ffd21c';
/** Stations between which violet gives way to yellow. */
const BLEND = [0.4, 0.62];

/** A repeatable 0..1 value for a scale, so both flanks match. */
const speckle = (i, j) => {
  const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Scale-sized flecks: violet ones thin out toward the tail, yellow ones toward the head. */
function paintTransition(ctx) {
  const step = 0.014;
  let row = 0;
  for (let y = -0.4; y < 0.45; y += step * 0.86, row++) {
    let col = 0;
    for (let s = BLEND[0] + (row % 2) * step * 0.5; s < BLEND[1]; s += step, col++) {
      const yellowShare = (s - BLEND[0]) / (BLEND[1] - BLEND[0]);
      const isYellow = speckle(col, row) < yellowShare;
      const meetsBase = s > 0.5 === isYellow;
      if (!meetsBase) fillDisc(ctx, s, y, step * 0.46, isYellow ? YELLOW : '#9632b8');
    }
  }
}

function paintHead(ctx) {
  // The dark line through the eye, with a fine gold line under it.
  strokeCurve(
    ctx,
    [
      [0.0, 0.0],
      [0.06, 0.028],
      [0.12, 0.048],
      [0.215, 0.082],
    ],
    '#1b0f24',
    0.016,
  );
  strokeCurve(
    ctx,
    [
      [0.02, -0.02],
      [0.08, -0.004],
      [0.16, 0.012],
      [0.22, 0.03],
    ],
    '#f0b62a',
    0.007,
  );
}

function paintFins(ctx, shape) {
  const { fins } = shape;

  // Black spot at the front of the dorsal fin.
  clipped(
    ctx,
    () => tracePolygon(ctx, fins.dorsalSpiny.outline),
    () => fillDisc(ctx, 0.325, 0.215, 0.03, '#120a18'),
  );

  // Pelvic fins are magenta, brightest along the long first ray.
  fillCurve(ctx, fins.pelvic.outline, '#7a249e');
  strokeCurve(ctx, fins.pelvic.rays[1], '#c44ccc', 0.01);

  // Pectoral fins are clear with a violet wash.
  fillCurve(ctx, fins.pectoral.outline, '#9a48bc');

  // A thin bright rim on the dorsal and anal fins.
  for (const name of ['dorsalSpiny', 'dorsalSoft', 'anal']) {
    clipped(
      ctx,
      () => tracePolygon(ctx, fins[name].outline),
      () => strokeCurve(ctx, fins[name].edge, 'rgba(120, 170, 255, 0.55)', 0.012),
    );
  }
}

function paint(ctx, shape) {
  ctx.fillStyle = gradient(
    ctx,
    [0, 0],
    [1.25, 0],
    [
      [0, '#7a22a8'],
      [0.3, VIOLET],
      [0.4, '#a236b4'],
      [0.42, YELLOW],
      [0.8, '#ffc41a'],
      [1, '#ffb420'],
    ],
  );
  ctx.fillRect(0, 0, SIDE_VIEW.width, SIDE_VIEW.height);
  paintTransition(ctx);

  // A little magenta low on the flank, as in life.
  clipped(
    ctx,
    () => traceCurve(ctx, shape.outline, true),
    () => {
      ctx.fillStyle = gradient(
        ctx,
        [0, 0.02],
        [0, -0.16],
        [
          [0, 'rgba(214, 70, 170, 0)'],
          [1, 'rgba(214, 70, 170, 0.28)'],
        ],
      );
      ctx.fillRect(0, 0, SIDE_VIEW.width * 0.42, SIDE_VIEW.height);
    },
  );

  paintFins(ctx, shape);
  paintHead(ctx);
}

export const royalGramma = {
  sciName: 'Gramma loreto',
  totalLength: 1.26,

  snout: 0.05,
  profile: [
    [0.0, 0.04, -0.05, 0.036],
    [0.05, 0.072, -0.078, 0.05],
    [0.11, 0.1, -0.106, 0.062],
    [0.19, 0.127, -0.132, 0.072],
    [0.3, 0.147, -0.151, 0.077],
    [0.43, 0.152, -0.156, 0.076],
    [0.57, 0.139, -0.145, 0.067],
    [0.71, 0.114, -0.118, 0.053],
    [0.84, 0.088, -0.09, 0.037],
    [0.93, 0.074, -0.074, 0.026],
    [1.0, 0.07, -0.07, 0.017],
  ],

  fins: {
    dorsalSpiny: {
      root: 'back',
      rays: 12,
      scallop: 0.9,
      keys: [
        [0.26, 0.05, 80],
        [0.3, 0.085, 74],
        [0.4, 0.095, 67],
        [0.5, 0.095, 61],
        [0.6, 0.09, 56],
      ],
    },
    dorsalSoft: {
      root: 'back',
      rays: 11,
      keys: [
        [0.61, 0.1, 56],
        [0.68, 0.14, 49],
        [0.76, 0.168, 39],
        [0.83, 0.15, 27],
        [0.885, 0.09, 14],
      ],
    },
    anal: {
      root: 'belly',
      rays: 12,
      keys: [
        [0.58, 0.05, -74],
        [0.63, 0.11, -61],
        [0.72, 0.15, -47],
        [0.81, 0.152, -31],
        [0.885, 0.09, -14],
      ],
    },
    tail: {
      root: 'tail',
      rays: 17,
      keys: [
        [1, 0.27, 27],
        [0.6, 0.235, 14],
        [0, 0.185, 0],
        [-0.6, 0.235, -14],
        [-1, 0.27, -27],
      ],
    },
    pelvic: {
      root: 'belly',
      rays: 6,
      scallop: 0.9,
      keys: [
        [0.3, 0.1, -60],
        [0.31, 0.29, -31],
        [0.33, 0.2, -25],
        [0.352, 0.1, -18],
      ],
    },
    pectoral: {
      root: [0.27, -0.03],
      rays: 15,
      keys: [
        [0.026, 0.09, 34],
        [0.014, 0.14, 18],
        [0, 0.16, 2],
        [-0.014, 0.145, -14],
        [-0.026, 0.09, -31],
      ],
    },
  },

  eye: {
    station: 0.105,
    height: 0.042,
    radius: 0.034,
    iris: 0xd9a63c,
    ring: 0x1b0f24,
    rim: 0x4a1a70,
  },

  head: {
    gillStation: 0.235,
    gillCover: [
      [0.19, 0.1],
      [0.228, 0.06],
      [0.243, 0.0],
      [0.228, -0.065],
      [0.19, -0.105],
    ],
    cheek: [
      [0.14, 0.01],
      [0.158, -0.04],
      [0.146, -0.085],
    ],
    mouth: [
      [0.0, -0.014],
      [0.028, -0.02],
      [0.048, -0.03],
    ],
    nostril: [0.04, 0.04],
  },

  scales: { size: 0.02, from: 0.25, edge: 'rgba(40, 0, 60, 0.14)' },
  rayInk: { shade: 'rgba(60, 20, 70, 0.26)', shine: 'rgba(255, 240, 200, 0.22)' },
  headInk: { line: 'rgba(40, 8, 60, 0.6)', soft: 'rgba(50, 10, 70, 0.2)' },

  swim: {
    waveNumber: 5.6,
    tailSwing: 0.11,
    headShare: 0.06,
    restBeat: 1.8,
    beatPerSpeed: 1.9,
    rowRate: 2.0,
    waddle: 0,
  },

  paint,
};
