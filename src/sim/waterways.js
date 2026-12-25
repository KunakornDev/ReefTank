/**
 * Ways through the water.
 *
 * A fish steers straight at its aim, which is fine in open water and hopeless
 * when a slab of rock lies in between: it would press against the stone for
 * ever. This module knows the open water as a coarse grid of cells. It can
 * tell whether the straight line to a point is clear and, when it is not,
 * finds the next point to head for on the shortest way round.
 */

import { Vector3 } from 'three';
import { TANK } from '../config.js';
import { anemoneDistance, coralDistance } from './places.js';
import { rockDistance, sandHeight } from './terrain.js';

/** The size of a cell. Rock thinner than this can slip through the grid; the fish's own steering copes with that. */
const CELL = 0.25;
/** A cell is open water if its middle is this far from rock, coral, sand and the anemone. */
const OPEN = Object.freeze({ rock: 0.1, coral: 0.05, sand: 0.06, anemone: 0.1 });
/** A line is clear if rock, coral and anemone stay this far from it, checked at this spacing. */
const LINE = Object.freeze({ rock: 0.05, coral: 0, anemone: 0.05, spacing: 0.1 });
/** Both ends of a line may sit snug against the rock (a fish at its cave, a flake on a stone). */
const SNUG_ENDS = 0.18;
/** At most this many cells of a way round are tried as the next point to head for. */
const SHORTCUT_TRIES = 12;

const COUNT_X = Math.ceil((TANK.halfWidth * 2) / CELL);
const COUNT_Y = Math.ceil(TANK.waterLevel / CELL);
const COUNT_Z = Math.ceil((TANK.halfDepth * 2) / CELL);
const CELLS = COUNT_X * COUNT_Y * COUNT_Z;
const STRIDE_Y = COUNT_X;
const STRIDE_Z = COUNT_X * COUNT_Y;
const UNSEEN = -1;

const centerX = (i) => -TANK.halfWidth + (i + 0.5) * CELL;
const centerY = (j) => (j + 0.5) * CELL;
const centerZ = (k) => -TANK.halfDepth + (k + 0.5) * CELL;
const column = (x) => Math.min(Math.max(Math.floor((x + TANK.halfWidth) / CELL), 0), COUNT_X - 1);
const layer = (y) => Math.min(Math.max(Math.floor(y / CELL), 0), COUNT_Y - 1);
const row = (z) => Math.min(Math.max(Math.floor((z + TANK.halfDepth) / CELL), 0), COUNT_Z - 1);

function isOpenWater(x, y, z) {
  if (y > TANK.waterLevel || y < sandHeight(x, z) + OPEN.sand) return false;
  return rockDistance(x, y, z) > OPEN.rock && coralDistance(x, y, z) > OPEN.coral;
}

/** 1 for every cell whose middle passes the test. */
function survey(isOpen) {
  const cells = new Uint8Array(CELLS);
  for (let k = 0; k < COUNT_Z; k++) {
    for (let j = 0; j < COUNT_Y; j++) {
      for (let i = 0; i < COUNT_X; i++) {
        const cell = i + STRIDE_Y * j + STRIDE_Z * k;
        cells[cell] = isOpen(centerX(i), centerY(j), centerZ(k), cell) ? 1 : 0;
      }
    }
  }
  return cells;
}

/** The open water: for the clownfish, and for those that must not touch their anemone. */
const openToHosts = survey(isOpenWater);
const openToOthers = survey(
  (x, y, z, cell) => openToHosts[cell] === 1 && anemoneDistance(x, y, z) > OPEN.anemone,
);

// Working memory for the search, reused by every call.
const stepsToGoal = new Int16Array(CELLS);
const queue = new Int32Array(CELLS);
const way = new Int32Array(CELLS);
const middle = new Vector3();
let queued = 0;
let open = openToHosts; // the water that the search in progress may use

/**
 * True if a fish can swim straight from one point to the other.
 *
 * @param {Vector3} from
 * @param {Vector3} to
 * @param {boolean} hosted whether the fish lives in the anemone
 */
export function isWayClear(from, to, hosted) {
  const length = from.distanceTo(to);
  const samples = Math.ceil(length / LINE.spacing);

  for (let n = 1; n < samples; n++) {
    const along = (n / samples) * length;
    if (along < SNUG_ENDS || length - along < SNUG_ENDS) continue;
    const t = n / samples;
    const x = from.x + (to.x - from.x) * t;
    const y = from.y + (to.y - from.y) * t;
    const z = from.z + (to.z - from.z) * t;
    if (rockDistance(x, y, z) < LINE.rock || coralDistance(x, y, z) < LINE.coral) return false;
    if (!hosted && anemoneDistance(x, y, z) < LINE.anemone) return false;
  }
  return true;
}

/** Notes that `cell` is `steps` from the goal, unless it is rock or was reached before. */
function reach(cell, steps, start) {
  // The start cell always counts: the fish is in it, however snug.
  if (stepsToGoal[cell] !== UNSEEN || (open[cell] === 0 && cell !== start)) return;
  stepsToGoal[cell] = steps;
  queue[queued++] = cell;
}

/** Spreads out from the goal cell through open water until the start cell is reached. */
function floodFrom(goal, start) {
  stepsToGoal.fill(UNSEEN);
  stepsToGoal[goal] = 0;
  queue[0] = goal;
  queued = 1;

  for (let next = 0; next < queued && stepsToGoal[start] === UNSEEN; next++) {
    const cell = queue[next];
    const steps = stepsToGoal[cell] + 1;
    const i = cell % COUNT_X;
    const j = Math.floor(cell / STRIDE_Y) % COUNT_Y;
    const k = Math.floor(cell / STRIDE_Z);

    if (i > 0) reach(cell - 1, steps, start);
    if (i < COUNT_X - 1) reach(cell + 1, steps, start);
    if (j > 0) reach(cell - STRIDE_Y, steps, start);
    if (j < COUNT_Y - 1) reach(cell + STRIDE_Y, steps, start);
    if (k > 0) reach(cell - STRIDE_Z, steps, start);
    if (k < COUNT_Z - 1) reach(cell + STRIDE_Z, steps, start);
  }
  return stepsToGoal[start] !== UNSEEN;
}

/** The neighbour of `cell` that is one step nearer the goal. */
function nextToward(cell) {
  const wanted = stepsToGoal[cell] - 1;
  const i = cell % COUNT_X;
  const j = Math.floor(cell / STRIDE_Y) % COUNT_Y;
  const k = Math.floor(cell / STRIDE_Z);

  if (i > 0 && stepsToGoal[cell - 1] === wanted) return cell - 1;
  if (i < COUNT_X - 1 && stepsToGoal[cell + 1] === wanted) return cell + 1;
  if (j > 0 && stepsToGoal[cell - STRIDE_Y] === wanted) return cell - STRIDE_Y;
  if (j < COUNT_Y - 1 && stepsToGoal[cell + STRIDE_Y] === wanted) return cell + STRIDE_Y;
  if (k > 0 && stepsToGoal[cell - STRIDE_Z] === wanted) return cell - STRIDE_Z;
  return cell + STRIDE_Z;
}

function middleOf(cell, out) {
  return out.set(
    centerX(cell % COUNT_X),
    centerY(Math.floor(cell / STRIDE_Y) % COUNT_Y),
    centerZ(Math.floor(cell / STRIDE_Z)),
  );
}

/**
 * Finds the next point to head for on the way round whatever blocks the
 * straight line: the farthest cell of the shortest way that can be reached
 * in a straight line from here.
 *
 * @param {Vector3} from where the fish is
 * @param {Vector3} to where it wants to be
 * @param {Vector3} out receives the point to head for
 * @param {boolean} hosted whether the fish lives in the anemone
 * @returns {boolean} false if no way leads there at all
 */
export function findWayRound(from, to, out, hosted) {
  open = hosted ? openToHosts : openToOthers;
  const start = column(from.x) + STRIDE_Y * layer(from.y) + STRIDE_Z * row(from.z);
  const goal = column(to.x) + STRIDE_Y * layer(to.y) + STRIDE_Z * row(to.z);
  if (start === goal) {
    out.copy(to);
    return true;
  }
  if (!floodFrom(goal, start)) return false;

  let length = 0;
  for (let cell = nextToward(start); cell !== goal; cell = nextToward(cell)) way[length++] = cell;
  if (length === 0) {
    out.copy(to);
    return true;
  }

  // Cut the corners: head for the farthest cell that is in plain sight.
  const skip = Math.max(1, Math.ceil(length / SHORTCUT_TRIES));
  for (let n = length - 1; n > 0; n -= skip) {
    if (isWayClear(from, middleOf(way[n], middle), hosted)) {
      out.copy(middle);
      return true;
    }
  }
  middleOf(way[0], out);
  return true;
}
