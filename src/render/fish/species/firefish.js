/**
 * Firefish, Nemateleotris magnifica.
 *
 * A slim dartfish. The first spines of the dorsal fin are drawn out into a
 * long pale pennant that it flicks up and down. Yellow snout, pearly white
 * fore-body shading through orange and red to nearly black at the tail; the
 * long second dorsal and anal fins carry a dark red stripe and dark edges.
 */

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

  swim: {
    waveNumber: 6.2,
    tailSwing: 0.095,
    headShare: 0.05,
    restBeat: 2.0,
    beatPerSpeed: 2.0,
    rowRate: 2.8,
    waddle: 0,
  },
};
