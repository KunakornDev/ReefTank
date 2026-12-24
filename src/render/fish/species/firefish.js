/**
 * Firefish, Nemateleotris magnifica.
 *
 * A slim dartfish. The first spines of the dorsal fin are drawn out into a
 * long pale pennant that it flicks up and down. Yellow snout, pearly white
 * fore-body shading through orange and red to nearly black at the tail; the
 * long second dorsal and anal fins carry a dark red stripe and dark edges.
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

function paintPennant(ctx, fin) {
  fillCurve(ctx, fin.outline, '#f8f1c8');
  clipped(
    ctx,
    () => tracePolygon(ctx, fin.outline),
    () => {
      // Whiter toward the tip, with a fine orange-red leading edge.
      ctx.fillStyle = gradient(
        ctx,
        [0, 0.12],
        [0, 0.6],
        [
          [0, 'rgba(255, 255, 255, 0)'],
          [1, 'rgba(255, 255, 255, 0.9)'],
        ],
      );
      ctx.fillRect(0, 0, SIDE_VIEW.width, SIDE_VIEW.height);
      strokeCurve(ctx, fin.rays[0], '#e2553a', 0.008);
    },
  );
}

/** The long fins: yellowish at the root, a dark red stripe, dark edge with a violet line. */
function paintLongFin(ctx, fin) {
  clipped(
    ctx,
    () => tracePolygon(ctx, fin.outline),
    () => {
      strokeCurve(ctx, fin.band(0.12), 'rgba(250, 214, 120, 0.55)', 0.03);
      strokeCurve(ctx, fin.band(0.58), 'rgba(140, 18, 30, 0.85)', 0.028);
      strokeCurve(ctx, fin.edge, '#3a0c18', 0.03);
      strokeCurve(ctx, fin.band(0.86), 'rgba(170, 90, 220, 0.7)', 0.006);
    },
  );
}

function paintTail(ctx, fin) {
  clipped(
    ctx,
    () => tracePolygon(ctx, fin.outline),
    () => {
      const first = fin.rays[0];
      const last = fin.rays[fin.rays.length - 1];
      strokeCurve(ctx, first, '#16060a', 0.05);
      strokeCurve(ctx, last, '#16060a', 0.05);
      strokeCurve(ctx, fin.rays[4], 'rgba(20, 6, 10, 0.7)', 0.014);
      strokeCurve(ctx, fin.rays[fin.rays.length - 5], 'rgba(20, 6, 10, 0.7)', 0.014);
      strokeCurve(ctx, fin.edge, 'rgba(240, 120, 60, 0.5)', 0.01);
    },
  );
}

function paint(ctx, shape) {
  const { fins, body } = shape;

  // Head to tail: yellow, pearl, orange, red, nearly black.
  ctx.fillStyle = gradient(
    ctx,
    [0, 0],
    [1.3, 0],
    [
      [0, '#f4d75e'],
      [0.07, '#f9eaa2'],
      [0.16, '#f8f4ea'],
      [0.3, '#f5efe6'],
      [0.38, '#f8cf96'],
      [0.46, '#f59448'],
      [0.56, '#e44d2b'],
      [0.66, '#b82022'],
      [0.76, '#6e121a'],
      [0.86, '#3d0a10'],
      [1, '#2a070c'],
    ],
  );
  ctx.fillRect(0, 0, SIDE_VIEW.width, SIDE_VIEW.height);

  clipped(
    ctx,
    () => traceCurve(ctx, shape.outline, true),
    () => {
      // A pearly lilac sheen on the pale fore-body.
      ctx.fillStyle = gradient(
        ctx,
        [0, body.top(0.3)],
        [0, body.bottom(0.3)],
        [
          [0, 'rgba(190, 150, 220, 0.3)'],
          [0.5, 'rgba(255, 255, 255, 0)'],
          [1, 'rgba(255, 255, 255, 0.2)'],
        ],
      );
      ctx.fillRect(0, 0, SIDE_VIEW.width * 0.4, SIDE_VIEW.height);
      // The violet band over the top of the head.
      const crown = [0, 0.05, 0.1, 0.16, 0.22].map((s) => [s, body.top(s) - 0.006]);
      strokeCurve(ctx, crown, 'rgba(176, 80, 200, 0.75)', 0.022);
    },
  );

  paintPennant(ctx, fins.dorsalSpiny);
  paintLongFin(ctx, fins.dorsalSoft);
  paintLongFin(ctx, fins.anal);
  paintTail(ctx, fins.tail);
  fillCurve(ctx, fins.pelvic.outline, '#efe6c8');
  fillCurve(ctx, fins.pectoral.outline, '#e9e2cc');
}

export const firefish = {
  sciName: 'Nemateleotris magnifica',
  totalLength: 1.22,

  snout: 0.04,
  profile: [
    [0.0, 0.04, -0.045, 0.036],
    [0.04, 0.066, -0.066, 0.05],
    [0.09, 0.084, -0.084, 0.058],
    [0.16, 0.097, -0.098, 0.062],
    [0.27, 0.104, -0.106, 0.061],
    [0.42, 0.105, -0.107, 0.057],
    [0.6, 0.096, -0.098, 0.049],
    [0.78, 0.079, -0.079, 0.037],
    [0.91, 0.061, -0.06, 0.024],
    [1.0, 0.055, -0.053, 0.015],
  ],

  fins: {
    dorsalSpiny: {
      root: 'back',
      rays: 6,
      scallop: 1,
      keys: [
        [0.235, 0.52, 76],
        [0.25, 0.47, 74],
        [0.272, 0.3, 69],
        [0.3, 0.15, 61],
        [0.335, 0.1, 53],
        [0.37, 0.07, 45],
      ],
    },
    dorsalSoft: {
      root: 'back',
      rays: 24,
      scallop: 0.97,
      keys: [
        [0.41, 0.07, 63],
        [0.5, 0.1, 56],
        [0.68, 0.115, 50],
        [0.85, 0.125, 42],
        [0.935, 0.1, 25],
      ],
    },
    anal: {
      root: 'belly',
      rays: 22,
      scallop: 0.97,
      keys: [
        [0.47, 0.06, -63],
        [0.56, 0.095, -56],
        [0.72, 0.11, -50],
        [0.86, 0.12, -42],
        [0.935, 0.095, -25],
      ],
    },
    tail: {
      root: 'tail',
      rays: 17,
      keys: [
        [1, 0.2, 17],
        [0.5, 0.232, 8],
        [0, 0.215, 0],
        [-0.5, 0.232, -8],
        [-1, 0.2, -17],
      ],
    },
    pelvic: {
      root: 'belly',
      rays: 6,
      keys: [
        [0.2, 0.08, -68],
        [0.215, 0.17, -57],
        [0.235, 0.15, -47],
        [0.255, 0.08, -36],
      ],
    },
    pectoral: {
      root: [0.215, -0.012],
      rays: 15,
      keys: [
        [0.022, 0.07, 34],
        [0.012, 0.105, 18],
        [0, 0.12, 2],
        [-0.012, 0.108, -14],
        [-0.022, 0.07, -31],
      ],
    },
  },

  eye: {
    station: 0.085,
    height: 0.03,
    radius: 0.035,
    iris: 0xe9dfae,
    ring: 0x30303a,
    rim: 0xcfb85a,
  },

  head: {
    gillStation: 0.2,
    gillCover: [
      [0.165, 0.07],
      [0.195, 0.04],
      [0.206, 0.0],
      [0.195, -0.045],
      [0.165, -0.075],
    ],
    cheek: null,
    mouth: [
      [0.0, -0.01],
      [0.02, -0.016],
      [0.034, -0.026],
    ],
    nostril: [0.03, 0.03],
  },

  scales: { size: 0.012, from: 0.22, edge: 'rgba(80, 30, 20, 0.08)' },
  rayInk: { shade: 'rgba(90, 20, 20, 0.22)', shine: 'rgba(255, 235, 200, 0.2)' },
  headInk: { line: 'rgba(120, 90, 40, 0.5)', soft: 'rgba(140, 110, 60, 0.16)' },

  swim: {
    waveNumber: 6.2,
    tailSwing: 0.095,
    headShare: 0.05,
    restBeat: 2.0,
    beatPerSpeed: 2.0,
    rowRate: 2.8,
    waddle: 0,
  },

  paint,
};
