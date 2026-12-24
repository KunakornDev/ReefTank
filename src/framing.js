/**
 * How the whole tank fits on a screen: where the eye stands, and how wide its
 * lens is open.
 *
 * The page opens with a photograph of the tank, taken once for each of four
 * shapes of screen, and the living tank takes its place. Both are framed from
 * this table, so on every screen they match to the pixel.
 */

const radians = (degrees) => (degrees * Math.PI) / 180;

const UPRIGHT = { target: [0.38, 3.3, 0], from: [0.5, 4.6] };
const LYING = { target: [0.45, 3.05, 0], from: [1.6, 4.3] };

/**
 * For each photograph: the narrowest screen it is for (width over height; the
 * same limits stand in index.html), its size in pixels, the place of the
 * camera, and half the height its lens takes in at a distance of one.
 */
export const STILLS = Object.freeze({
  wide: still({ narrowest: 1, size: [2000, 908], ...LYING, distance: 12, slope: slopeOf(38) }),
  square: still({
    narrowest: 4 / 5,
    size: [1598, 1600],
    ...UPRIGHT,
    distance: 10.8,
    slope: slopeOf(44),
  }),
  card: still({
    narrowest: 5 / 8,
    size: [1120, 1800],
    ...UPRIGHT,
    distance: 12.36,
    slope: (slopeOf(44) * 0.72) / (1120 / 1800),
  }),
  tall: still({
    narrowest: 0,
    size: [900, 2140],
    ...UPRIGHT,
    distance: 17.8,
    slope: (slopeOf(44) * 0.5) / (900 / 2140),
  }),
});

function slopeOf(fieldOfView) {
  return Math.tan(radians(fieldOfView) / 2);
}

function still({ narrowest, size, from, distance, target, slope }) {
  const position = [...from, distance];
  return Object.freeze({ narrowest, size, aspect: size[0] / size[1], position, target, slope });
}

/** The name of the photograph for a screen of this shape. */
export function stillFor(aspect) {
  return Object.keys(STILLS).find((name) => aspect >= STILLS[name].narrowest);
}

/**
 * The opening view for a screen: the photograph's own, cropped to fill the
 * screen the way `object-fit: cover` does it.
 *
 * @returns {{ position: number[], target: number[], slope: number }}
 *   `slope`: half the height of the view at a distance of one
 */
export function frameTank(aspect, name = stillFor(aspect)) {
  const { position, target, slope, aspect: taken } = STILLS[name];
  return { position, target, slope: aspect > taken ? (slope * taken) / aspect : slope };
}
