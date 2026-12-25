/**
 * The six animals: who they are and the bodies they live in.
 *
 * An animal has a mind (personality, needs and memories: the part that is
 * saved) and a body (where it is and how it moves: rebuilt on every load).
 * The renderer reads only `view`, which `refreshView` fills by blending the
 * last two steps of the simulation.
 */

import { Vector3 } from 'three';
import { damp, lerp } from '../util/math.js';
import { ANEMONE_CROWN, BURROW, CAVES, HERMIT_START, STATION } from './places.js';

/**
 * What each species can do. Swimmers cruise at `cruise` body lengths per
 * second, bolt for cover at `fleePace` times that, and hang in the water with
 * the nose `tilt` radians up; `hosted` ones live in the anemone. Walkers cover
 * `stride` tank units per second, can step up `stepUp` at a time, turn at up
 * to `turnRate` radians per second, and need `girth` of open water round a
 * body carried at the height `carriage`; one that `lurches` heaves a shell along.
 * Their `spine` is a few points from tail to head: how far ahead of the middle,
 * in body lengths, and how high above the ground.
 */
export const SPECIES = Object.freeze({
  clown: Object.freeze({ swims: true, hosted: true, cruise: 0.95, fleePace: 3.6, tilt: 0 }),
  gramma: Object.freeze({ swims: true, hosted: false, cruise: 0.95, fleePace: 3.6, tilt: 0 }),
  firefish: Object.freeze({ swims: true, hosted: false, cruise: 0.8, fleePace: 5.5, tilt: 0.2 }),
  shrimp: Object.freeze({
    swims: false,
    hosted: false,
    stride: 0.24,
    stepUp: 0.1,
    turnRate: 2.4,
    carriage: 0.09,
    girth: 0.05,
    spine: Object.freeze([
      [-0.72, 0.045],
      [-0.55, 0.05],
      [-0.3, 0.06],
      [0.35, 0.1],
    ]),
    lurches: false,
  }),
  hermit: Object.freeze({
    swims: false,
    hosted: false,
    stride: 0.17,
    stepUp: 0.05,
    turnRate: 1.5,
    carriage: 0.12,
    girth: 0.085,
    spine: Object.freeze([
      [-0.9, 0.11],
      [-0.4, 0.07],
      [0.3, 0.07],
    ]),
    lurches: true,
  }),
});

/** The four sides of a personality, each 0..1. */
export const TRAITS = Object.freeze(['bold', 'curious', 'social', 'active']);

function member(id, species, length, traits, rest, start, heading) {
  return Object.freeze({
    id,
    species,
    length,
    traits: Object.freeze(traits),
    rest,
    start: Object.freeze(start),
    heading,
  });
}

function offset(place, x, y, z) {
  return new Vector3(place.x + x, place.y + y, place.z + z);
}

/**
 * The cast, in the order the renderer expects. `length` is the body length
 * in tank units (for the hermit crab, the length of its shell), `traits` the
 * personality it was born with, `rest` how rested it is on the first day
 * (staggered, so that the naps never line up), `start` and `heading` where
 * it is and which way it faces when the tank is first opened.
 */
export const CAST = Object.freeze([
  member(
    'clown-female',
    'clown',
    0.8,
    { bold: 0.82, curious: 0.45, social: 0.6, active: 0.55 },
    90,
    offset(ANEMONE_CROWN, 0.3, 0.2, 0.05),
    0.4,
  ),
  member(
    'clown-male',
    'clown',
    0.59,
    { bold: 0.5, curious: 0.75, social: 0.85, active: 0.8 },
    58,
    offset(ANEMONE_CROWN, -0.35, 0.26, 0.3),
    -0.5,
  ),
  member(
    'gramma',
    'gramma',
    0.6,
    { bold: 0.4, curious: 0.7, social: 0.3, active: 0.6 },
    74,
    CAVES.arch.position.clone(),
    0.25,
  ),
  member(
    'firefish',
    'firefish',
    0.63,
    { bold: 0.18, curious: 0.5, social: 0.5, active: 0.4 },
    46,
    offset(BURROW, 0, 0.55, 0.05),
    -0.9,
  ),
  member(
    'shrimp',
    'shrimp',
    0.5,
    { bold: 0.6, curious: 0.55, social: 0.9, active: 0.5 },
    66,
    STATION.clone(),
    0.3,
  ),
  member(
    'hermit',
    'hermit',
    0.34,
    { bold: 0.7, curious: 0.85, social: 0.2, active: 0.35 },
    82,
    HERMIT_START.clone(),
    -1.2,
  ),
]);

/** The mouth of a fish is this many body lengths ahead of its middle, at the tip of its snout. */
export const MOUTH = 0.41;

/** Where the mouth of a fish is, into `out`. */
export function mouthOf({ position, forward, length }, out) {
  return out.copy(position).addScaledVector(forward, length * MOUTH);
}

/** Seconds for the look of alarm to fade after a fright. */
const ALARM_FADE = 4;

/** How quickly the eased signals follow what the animal is doing, per second. */
const DISPLAY_RATE = 6;
const PICKING_RATE = 5;
const WITHDRAW_RATE = 14;
const EMERGE_RATE = 1.1;

/** The part of a body that is blended between two steps for drawing. */
function createPose() {
  return {
    position: new Vector3(),
    forward: new Vector3(0, 0, 1),
    up: new Vector3(0, 1, 0),
    velocity: new Vector3(),
    effort: 0,
    alarm: 0,
    display: 0,
    picking: 0,
    withdrawn: 0,
  };
}

/** Everything the renderer may read. See docs/architecture.md. */
function createView() {
  return {
    ...createPose(),
    feeding: false,
    resting: false,
    posing: false,
    shell: 0,
    client: null,
  };
}

/**
 * What the animal means to do during the current step. The mind writes it
 * afresh every step; the body and the view read it.
 */
function createIntent() {
  return {
    aim: new Vector3(), // where the body should go
    pace: 1, // fraction of the cruising speed
    gaze: new Vector3(), // which way to face while holding still
    gazing: false,
    hovering: false, // holding a spot: drift a little instead of freezing
    display: false, // showing the species' signal
    posing: false, // holding still, head up, for the cleaner shrimp
    picking: false, // working the ground with the claws
    feeding: false, // going for food or eating
    resting: false, // asleep in its resting place
    withdrawn: false, // pulled into the shell
    outing: false, // a clownfish away from the anemone on purpose
    client: null, // the fish that the shrimp is cleaning
  };
}

/** Forgets the last step's intent: stay where you are and do nothing special. */
export function clearIntent(animal) {
  const { intent } = animal;
  intent.aim.copy(animal.position);
  intent.pace = 1;
  intent.gazing = false;
  intent.hovering = false;
  intent.display = false;
  intent.posing = false;
  intent.picking = false;
  intent.feeding = false;
  intent.resting = false;
  intent.withdrawn = false;
  intent.outing = false;
  intent.client = null;
}

/**
 * Builds the live animal around its saved mind.
 *
 * @param {object} role one entry of `CAST`
 * @param {number} index its place in the cast
 * @param {object} mind its saved personality, needs and memories
 * @param {object} habits how its species behaves (see `behaviors/`)
 */
export function createAnimal(role, index, mind, habits) {
  const animal = {
    id: role.id,
    species: role.species,
    length: role.length,
    view: createView(),

    index,
    role,
    kind: SPECIES[role.species],
    habits,
    mind,

    // The body at the latest step, and one step earlier.
    position: role.start.clone(),
    velocity: new Vector3(),
    forward: new Vector3(Math.sin(role.heading), 0, Math.cos(role.heading)),
    up: new Vector3(0, 1, 0),
    effort: 0,
    alarm: 0,
    display: 0,
    picking: 0,
    withdrawn: 0,
    before: createPose(),

    // What it is up to.
    intent: createIntent(),
    activity: 'home', // for tests and debugging: the kind of thing it is doing
    goal: null,
    lastChoice: null,
    recentPlaces: [],
    blocked: false, // it cannot get where it means to go

    // Reflexes in progress.
    startled: 0, // seconds left in hiding
    dash: 0, // seconds left of the first rush away from a fright
    chase: { target: null, timeLeft: 0, struck: false },
    carrying: null, // the flake a clownfish is taking to the anemone
    quarry: null, // the flake a swimmer is after, and for how many seconds
    quarryFor: 0,
    chewing: 0, // seconds left of the last bite
    lastMealAt: -Infinity,

    // The clownfish pair's turns away from the anemone.
    wasOut: false,
    bitesThisOuting: 0,

    // Filled in by `swimming.js` or `walking.js`.
    motion: null,
  };

  rememberPose(animal);
  refreshView(animal, 1);
  return animal;
}

/** Keeps the body as it is now, to blend from after the next step. */
export function rememberPose(animal) {
  const { before } = animal;
  before.position.copy(animal.position);
  before.forward.copy(animal.forward);
  before.up.copy(animal.up);
  before.velocity.copy(animal.velocity);
  before.effort = animal.effort;
  before.alarm = animal.alarm;
  before.display = animal.display;
  before.picking = animal.picking;
  before.withdrawn = animal.withdrawn;
}

/** Lets the signals that the renderer reads follow the intent smoothly. */
export function easeSignals(animal, dt) {
  const { intent } = animal;
  const withdrawRate = intent.withdrawn ? WITHDRAW_RATE : EMERGE_RATE;

  animal.alarm = Math.max(0, animal.alarm - dt / ALARM_FADE);
  animal.chewing = Math.max(0, animal.chewing - dt);
  animal.display = lerp(animal.display, intent.display ? 1 : 0, damp(DISPLAY_RATE, dt));
  animal.picking = lerp(animal.picking, intent.picking ? 1 : 0, damp(PICKING_RATE, dt));
  animal.withdrawn = lerp(animal.withdrawn, intent.withdrawn ? 1 : 0, damp(withdrawRate, dt));
}

/**
 * Fills `animal.view` for a moment between the last two steps.
 *
 * @param {object} animal
 * @param {number} blend 0 = one step ago, 1 = the latest step
 */
export function refreshView(animal, blend) {
  const { view, before, intent } = animal;

  view.position.lerpVectors(before.position, animal.position, blend);
  view.velocity.lerpVectors(before.velocity, animal.velocity, blend);
  view.up.lerpVectors(before.up, animal.up, blend).normalize();
  view.forward.lerpVectors(before.forward, animal.forward, blend).normalize();

  view.effort = lerp(before.effort, animal.effort, blend);
  view.alarm = lerp(before.alarm, animal.alarm, blend);
  view.display = lerp(before.display, animal.display, blend);
  view.picking = lerp(before.picking, animal.picking, blend);
  view.withdrawn = lerp(before.withdrawn, animal.withdrawn, blend);

  view.feeding = intent.feeding || animal.chewing > 0;
  view.resting = intent.resting;
  view.posing = intent.posing;
  view.client = intent.client ? intent.client.view.position : null;
}
