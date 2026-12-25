/**
 * The life in the tank.
 *
 * `createLife` builds the six animals around a saved state and runs them by
 * plain rules and a seeded random generator: the same save and the same
 * input always replay the same life. The simulation advances in fixed steps;
 * what the renderer reads is blended between the last two of them, so motion
 * is smooth at any frame rate.
 *
 * How one step goes for each animal:
 *   1. its needs shift a little (`memory.js`),
 *   2. a reflex takes over if there is a fright, an intruder or food
 *      (`reflexes.js`); otherwise it carries on with its goal or picks the
 *      next one the way its species does (`goals.js`, `behaviors/`),
 *   3. its body follows (`swimming.js`, `walking.js`).
 * Then any two that have come to touch are parted (`crowding.js`).
 */

import { CLOCK, TANK } from '../config.js';
import { clamp } from '../util/math.js';
import { createRandom } from '../util/random.js';
import {
  CAST,
  clearIntent,
  createAnimal,
  easeSignals,
  refreshView,
  rememberPose,
} from './animals.js';
import { createAnemone } from './anemone.js';
import { clownfishHabits, keepOneClownHome, watchTheAnemone } from './behaviors/clownfish.js';
import { firefishHabits } from './behaviors/firefish.js';
import { grammaHabits } from './behaviors/gramma.js';
import { hermitCrabHabits } from './behaviors/hermitCrab.js';
import { shrimpHabits } from './behaviors/shrimp.js';
import { advanceClock, hoursIn, mealsDueBy, secondsIn } from './clock.js';
import { createCrowd } from './crowding.js';
import { createFood } from './food.js';
import { followRoutine } from './goals.js';
import { FOOD_DROPS } from './layout.js';
import { fadeScares, feelNeeds } from './memory.js';
import { SHELL_SPOTS } from './places.js';
import { react } from './reflexes.js';
import { createFreshState, readSave, writeSave } from './save.js';
import { createCompany } from './social.js';
import { createSwimmer, steady, straighten, swim } from './swimming.js';
import { createWalker, walk } from './walking.js';

/**
 * How each species behaves. Every entry offers `plan(animal, world)` and
 * `wantsFlake(animal, flake, world)`; swimmers also `refuge(animal, world, out)`.
 * A species may add `newDay(animal)` and `whileAway(animal, hours)`.
 */
const HABITS = Object.freeze({
  clown: clownfishHabits,
  gramma: grammaHabits,
  firefish: firefishHabits,
  shrimp: shrimpHabits,
  hermit: hermitCrabHabits,
});

/** A long frame is caught up with at most this many seconds of simulation. */
const LONGEST_CATCH_UP = 0.5;
/** Seconds between two looks at who keeps whom company and who is trespassing. */
const SOCIAL_STEP = 0.5;

/** The feeder's drum turns first; the flakes reach the water a moment later. */
const FEEDER_DELAY = 0.5;
/** The keeper's flakes land this far inside the glass at least, and not later than this. */
const FEED_MARGIN = 0.3;
const LONGEST_FEED_DELAY = 10;

/** Coming back to the page: shorter absences change nothing, longer ones count as this. */
const ABSENCE = Object.freeze({ shortest: 0.5, longest: 72 });
/** What an absence leaves behind: a fed tank is content, an unfed one a little hungry. */
const AFTER_ABSENCE = Object.freeze({ fed: 80, hungerPerHour: 2, hungriest: 45, calm: 95 });

const finiteOr = (value, fallback) => (Number.isFinite(value) ? value : fallback);

/**
 * Opens the tank.
 *
 * @param {*} [saved] what `save()` returned on an earlier visit. Anything
 *   else, or a damaged save, quietly opens a fresh tank instead.
 * @returns {object} the simulation; see docs/architecture.md for how to use it
 */
export function createLife(saved) {
  const state = readSave(saved) ?? createFreshState();
  const random = createRandom(state);
  const food = createFood(random);
  const anemone = createAnemone(state);
  const events = [];

  const animals = CAST.map((role, index) => {
    const animal = createAnimal(role, index, state.animals[index], HABITS[role.species]);
    animal.motion = animal.kind.swims ? createSwimmer(role.heading, index) : createWalker(animal);
    return animal;
  });
  const [clownFemale, clownMale, gramma, firefish, shrimp, hermit] = animals;
  const spareShells = SHELL_SPOTS.map((spot, slot) => ({
    shell: state.shells.spare[slot],
    position: spot.clone(),
  }));

  /** Everything the animals share. */
  const world = {
    state, // all that is saved
    random,
    time: 0, // seconds simulated since load
    animals,
    cast: { clownFemale, clownMale, gramma, firefish, shrimp, hermit },
    food,
    crowd: createCrowd(animals), // who is near whom
    station: { lastVisit: -Infinity, perch: 0 }, // the shrimp's cleaning station
  };
  const keepCompany = createCompany(animals);

  let backlog = 0; // seconds handed to `step` that are not simulated yet
  let untilSocial = SOCIAL_STEP;

  function runClock(dt) {
    const midnights = advanceClock(state, hoursIn(dt));
    if (midnights > 0) {
      for (const animal of animals) animal.habits.newDay?.(animal);
    }

    const due = mealsDueBy(state.day, state.hour);
    if (due <= state.mealsServed) return;
    state.mealsServed = due;
    food.drop(FOOD_DROPS.feeder.x, FOOD_DROPS.feeder.z, FEEDER_DELAY, 'feeder');
    events.push({ type: 'meal' });
  }

  function live(animal, dt) {
    feelNeeds(animal, dt);
    clearIntent(animal);
    if (!react(animal, world, dt)) followRoutine(animal, world, dt);

    if (animal.kind.swims) swim(animal, world, dt);
    else walk(animal, world, dt);
    easeSignals(animal, dt);
  }

  function tick() {
    const dt = CLOCK.step;
    for (const animal of animals) rememberPose(animal);
    food.remember();

    world.time += dt;
    runClock(dt);
    anemone.digest(dt);
    for (const animal of animals) live(animal, dt);
    world.crowd.keepApart();
    for (const animal of animals) if (animal.kind.swims) straighten(animal, dt);
    keepOneClownHome(world);

    untilSocial -= dt;
    if (untilSocial <= 0) {
      untilSocial += SOCIAL_STEP;
      keepCompany(state, SOCIAL_STEP);
      watchTheAnemone(world);
    }
    food.step(dt, world.time);
  }

  function refreshViews(blend) {
    for (const animal of animals) refreshView(animal, blend);
    food.refreshView(blend);

    hermit.view.shell = state.shells.worn;
    for (let slot = 0; slot < spareShells.length; slot++) {
      spareShells[slot].shell = state.shells.spare[slot];
    }
  }

  /** What the hours away did to one animal: fed by the feeder or not, at ease, frights faded. */
  function settleAfterAbsence(animal, hours, mealsMissed) {
    const { needs, memory } = animal.mind;
    const unfed = needs.fullness - hours * AFTER_ABSENCE.hungerPerHour;

    needs.fullness = mealsMissed > 0 ? AFTER_ABSENCE.fed : Math.max(AFTER_ABSENCE.hungriest, unfed);
    needs.calm = AFTER_ABSENCE.calm;
    memory.meals += mealsMissed;
    fadeScares(animal, secondsIn(hours));
    animal.carrying = null;
    animal.quarry = null;
    animal.habits.whileAway?.(animal, hours);
  }

  refreshViews(1);

  return {
    /** The six animals in a fixed order; the renderer reads `id`, `species`, `length`, `view`. */
    animals,
    /** The flakes in the tank: `{ position, age, delay, tumble, lying, look }` each. */
    foods: food.pieces,
    /** The three empty shells on the sand: `{ shell, position }` each. */
    spareShells,
    /** `{ openness }`: about 0.8 drawn in to 1.05 wide open. */
    anemone: anemone.view,

    /** Seconds simulated since load. */
    get time() {
      return world.time + backlog;
    },

    /**
     * Advances the tank and refreshes everything the renderer reads.
     *
     * @param {number} dt seconds since the last call, at any frame rate
     */
    step(dt) {
      const seconds = Number.isFinite(dt) && dt > 0 ? dt : 0;
      backlog = Math.min(backlog + seconds, LONGEST_CATCH_UP);
      while (backlog >= CLOCK.step) {
        backlog -= CLOCK.step;
        tick();
      }
      refreshViews(backlog / CLOCK.step);
      anemone.follow(seconds, world.time + backlog);
    },

    /**
     * Puts a fish somewhere, as if it had just swum there: while the tank
     * opens, the fish follow the opening picture.
     *
     * @param {string} id
     * @param {{ x: number, y: number, z: number, vx: number, vy: number, heading: 1 | -1 }} pose
     *   where it is, its speed, and whether it swims toward +x or -x
     */
    place(id, { x, y, z, vx, vy, heading }) {
      const fish = animals.find((animal) => animal.id === id);
      fish.position.set(x, y, z);
      fish.velocity.set(vx, vy, 0);
      fish.forward.set(heading, 0, 0);
      steady(fish);
      rememberPose(fish);
      refreshView(fish, 1);
    },

    /** True while so much food is about that the keeper had better wait. */
    get hasPlenty() {
      return food.isPlentiful();
    },

    /**
     * The keeper tips the food jar over (x, z).
     *
     * @param {{ x?: number, z?: number, delay?: number }} [drop] where, and
     *   how many seconds the first flakes take to reach the water
     * @returns {boolean} false if plenty of food is still about
     */
    feed(drop) {
      if (food.isPlentiful()) return false;

      const { x, z, delay } = drop ?? {};
      const maxX = TANK.halfWidth - FEED_MARGIN;
      const maxZ = TANK.halfDepth - FEED_MARGIN;
      food.drop(
        clamp(finiteOr(x, FOOD_DROPS.bottle.x), -maxX, maxX),
        clamp(finiteOr(z, FOOD_DROPS.bottle.z), -maxZ, maxZ),
        clamp(finiteOr(delay, 0), 0, LONGEST_FEED_DELAY),
        'keeper',
      );
      return true;
    },

    /**
     * Catches up after the page was closed or out of sight: the clock moves
     * on, the feeder has kept its hours, and everybody is rested and at ease.
     *
     * @param {number} hours how long that was, in hours
     */
    elapse(hours) {
      if (!Number.isFinite(hours) || hours < ABSENCE.shortest) return;
      const away = Math.min(hours, ABSENCE.longest);

      advanceClock(state, away);
      const due = mealsDueBy(state.day, state.hour);
      const mealsMissed = due - state.mealsServed;
      state.mealsServed = due;
      anemone.digest(secondsIn(away));
      food.clear();
      for (const animal of animals) settleAfterAbsence(animal, away, mealsMissed);
    },

    /** What happened since the last call: `{ type: 'meal' }` when the feeder turned. */
    drainEvents() {
      return events.splice(0);
    },

    /** The state to keep between visits, as plain JSON data. */
    save() {
      return writeSave(state);
    },
  };
}
