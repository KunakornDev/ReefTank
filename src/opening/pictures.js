/** Written by tools/still.py together with the pictures in assets/. Do not edit. */

/** The water's clock and the ripple of the light in the photographs, and what white means in the maps. */
export const TAKEN = { time: 3.0, ripple: 0.47, strongest: 1.8, softest: 0.4 };

/** For each photograph, the distances that black and white stand for. */
export const DEPTHS = {
  wide: [9.5, 17.28],
  square: [8.42, 15.17],
  card: [8.88, 16.09],
  tall: [14.19, 21.79],
};

/** The sheet of fish: `seconds` for all `frames` of one kind; sizes in body lengths. */
export const SPRITES = {
  frames: 8,
  columns: 8,
  rows: 3,
  seconds: 0.46,
  species: {
    clown: { first: 0, width: 1.25, height: 0.8 },
    gramma: { first: 8, width: 1.25, height: 0.8 },
    firefish: { first: 16, width: 1.25, height: 0.8 },
  },
};
