/**
 * Ways over the ground.
 *
 * A walker that heads straight for its aim ends up marching on the spot at
 * the first rock or coral in between. So each kind of walker has a map: the
 * footholds it can reach from its home, one every few millimetres of sand and
 * stone, and which of them are a clear walk apart. On it a walker finds the
 * next point to head for, or learns that no way leads to where it wants to be.
 */

import { Vector3 } from 'three';

/** Footholds lie this far apart. */
const SPACING = 0.1;
/** A walk is tried out in paces of this length. */
const PACE = 0.025;
/** Two finds in one column are the same foothold if their heights are this close. */
const SAME_HEIGHT = 0.07;
/** A foothold serves a point that is no farther from it than this, across and up. */
const SERVES = Object.freeze({ across: 0.17, up: 0.3 });
/** At most this many footholds of a way are tried as the next point to head for. */
const SHORTCUT_TRIES = 8;
/** Half of the eight directions to the footholds around; the rest follow from walking back. */
const DIRECTIONS = Object.freeze([
  Object.freeze([1, 0]),
  Object.freeze([0, 1]),
  Object.freeze([1, 1]),
  Object.freeze([1, -1]),
]);
const UNSEEN = -1;

const middle = new Vector3();

/**
 * Draws the map of one kind of walker.
 *
 * @param {Vector3} home a point it can stand on
 * @param {(x: number, y: number, z: number, aheadX: number, aheadZ: number) => (number | null)} tread
 *   the height of its feet after a pace from height `y` to (x, z), facing
 *   (aheadX, aheadZ); null if the ground does not allow it
 */
export function createWalkways(home, tread) {
  const footholds = [];
  const columns = new Map(); // column -> the footholds in it, one above the other

  /** Walks from a point in a straight line; returns the height it arrives at, or null. */
  function tryWalk(fromX, fromY, fromZ, toX, toZ) {
    const length = Math.hypot(toX - fromX, toZ - fromZ);
    const paces = Math.max(1, Math.ceil(length / PACE));
    const aheadX = (toX - fromX) / Math.max(length, 1e-9);
    const aheadZ = (toZ - fromZ) / Math.max(length, 1e-9);
    let y = fromY;
    for (let pace = 1; pace <= paces; pace++) {
      const t = pace / paces;
      y = tread(fromX + (toX - fromX) * t, y, fromZ + (toZ - fromZ) * t, aheadX, aheadZ);
      if (y === null) return null;
    }
    return y;
  }

  /** The foothold in a column at about this height, noted down if it is new. */
  function footholdAt(i, k, y) {
    const key = `${i},${k}`;
    let column = columns.get(key);
    if (!column) columns.set(key, (column = []));
    for (const known of column) {
      if (Math.abs(known.y - y) < SAME_HEIGHT) return known;
    }
    const found = { index: footholds.length, i, k, x: i * SPACING, y, z: k * SPACING, links: [] };
    column.push(found);
    footholds.push(found);
    return found;
  }

  function link(from, di, dk) {
    const x = (from.i + di) * SPACING;
    const z = (from.k + dk) * SPACING;
    if (from.links.some(({ i, k }) => i === from.i + di && k === from.k + dk)) return;
    const y = tryWalk(from.x, from.y, from.z, x, z);
    if (y === null) return;
    const back = tryWalk(x, y, z, from.x, from.z);
    if (back === null || Math.abs(back - from.y) > SAME_HEIGHT) return;
    const to = footholdAt(from.i + di, from.k + dk, y);
    from.links.push(to);
    to.links.push(from);
  }

  // The first foothold: the one nearest home that it can walk to from there.
  const homeI = Math.round(home.x / SPACING);
  const homeK = Math.round(home.z / SPACING);
  footholdAt(
    homeI,
    homeK,
    tryWalk(home.x, home.y, home.z, homeI * SPACING, homeK * SPACING) ?? home.y,
  );
  for (let next = 0; next < footholds.length; next++) {
    for (const [di, dk] of DIRECTIONS) {
      link(footholds[next], di, dk);
      link(footholds[next], -di, -dk);
    }
  }

  // Working memory for the search, reused by every call.
  const stepsToGoal = new Int16Array(footholds.length);
  const queue = [];
  const way = [];

  /** The foothold that serves a point best, or null if none is near. */
  function nearest({ x, y, z }) {
    const reach = Math.ceil(SERVES.across / SPACING);
    const i = Math.round(x / SPACING);
    const k = Math.round(z / SPACING);
    let best = null;
    let least = Infinity;
    for (let di = -reach; di <= reach; di++) {
      for (let dk = -reach; dk <= reach; dk++) {
        for (const foothold of columns.get(`${i + di},${k + dk}`) ?? []) {
          const across = Math.hypot(foothold.x - x, foothold.z - z);
          const up = Math.abs(foothold.y - y);
          if (across > SERVES.across || up > SERVES.up || across + up >= least) continue;
          least = across + up;
          best = foothold;
        }
      }
    }
    return best;
  }

  /** Spreads out from the goal until the start is reached. */
  function floodFrom(goal, start) {
    stepsToGoal.fill(UNSEEN);
    stepsToGoal[goal.index] = 0;
    queue.length = 0;
    queue.push(goal);
    for (let next = 0; next < queue.length && stepsToGoal[start.index] === UNSEEN; next++) {
      const steps = stepsToGoal[queue[next].index] + 1;
      for (const neighbour of queue[next].links) {
        if (stepsToGoal[neighbour.index] !== UNSEEN) continue;
        stepsToGoal[neighbour.index] = steps;
        queue.push(neighbour);
      }
    }
    return stepsToGoal[start.index] !== UNSEEN;
  }

  /** True if it can walk straight to a point and arrives at about its height. */
  function isWalkClear(from, to) {
    const y = tryWalk(from.x, from.y, from.z, to.x, to.z);
    return y !== null && Math.abs(y - to.y) < SERVES.up;
  }

  return {
    /** How many footholds the map has; for tests. */
    size: footholds.length,

    isWalkClear,

    /** True if there is a foothold near a point: all of them are connected. */
    serves: (point) => nearest(point) !== null,

    /**
     * Finds the next point to head for on the way from one point to another.
     *
     * @param {Vector3} from where the walker stands
     * @param {Vector3} to where it wants to be
     * @param {Vector3} out receives the point to head for
     * @returns {boolean} false if no way leads there
     */
    findWay(from, to, out) {
      const goal = nearest(to);
      const start = nearest(from);
      if (!goal || !start) return false;
      if (start === goal) {
        out.copy(to);
        return true;
      }
      if (!floodFrom(goal, start)) return false;

      way.length = 0;
      for (let at = start; at !== goal;) {
        const wanted = stepsToGoal[at.index] - 1;
        at = at.links.find((neighbour) => stepsToGoal[neighbour.index] === wanted);
        way.push(at);
      }

      // Cut the corners: head for the farthest foothold that is a clear walk away.
      const skip = Math.max(1, Math.ceil(way.length / SHORTCUT_TRIES));
      for (let n = way.length - 1; n > 0; n -= skip) {
        if (isWalkClear(from, middle.set(way[n].x, way[n].y, way[n].z))) {
          out.copy(middle);
          return true;
        }
      }
      out.set(way[0].x, way[0].y, way[0].z);
      return true;
    },
  };
}
