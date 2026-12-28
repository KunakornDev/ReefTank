/**
 * The cast: one renderer part for every animal in the simulation, and the
 * spare shells that lie on the sand.
 */

import { createHermitCrab } from './crustaceans/hermitCrab.js';
import { createShell } from './crustaceans/shell.js';
import { createShrimp } from './crustaceans/shrimp.js';
import { createFish } from './fish/index.js';

export const SCIENTIFIC_NAMES = Object.freeze({
  clown: 'Amphiprion ocellaris',
  gramma: 'Gramma loreto',
  firefish: 'Nemateleotris magnifica',
  shrimp: 'Lysmata amboinensis',
  hermit: 'Clibanarius tricolor',
});

/** A spare shell is drawn a little smaller than the one the crab is wearing. */
const SPARE_SHELL_LENGTH = 0.26;

function createPart(animal) {
  const options = { length: animal.length };
  if (animal.species === 'shrimp') return createShrimp(options);
  if (animal.species === 'hermit') return createHermitCrab(options);
  return createFish(animal.species, { ...options, isMirrored: animal.id === 'clown-male' });
}

export function createCast(scene) {
  const parts = new Map(); // animal id -> part
  const spares = []; // slot -> { shell, object }

  /** Returns true if a shell was put where another one lay. */
  function syncSpareShells(spareShells) {
    let isChanged = false;
    spareShells.forEach((spare, slot) => {
      const shown = spares[slot];
      if (shown?.shell === spare.shell) return;
      if (shown) scene.remove(shown.object);
      const object = createShell(spare.shell, { length: SPARE_SHELL_LENGTH });
      object.position.copy(spare.position);
      object.rotation.y = slot * 2.1;
      scene.add(object);
      spares[slot] = { shell: spare.shell, object };
      isChanged = true;
    });
    return isChanged;
  }

  return {
    /** Builds one animal. Every animal must be built before the first update. */
    add(animal) {
      const part = createPart(animal);
      parts.set(animal.id, part);
      scene.add(part.object);
      part.update(animal.view, 0);
    },

    syncSpareShells,

    /** The animals, as things in the scene. */
    get objects() {
      return [...parts.values()].map((part) => part.object);
    },

    /** Poses every animal. Returns true if an empty shell was swapped as well. */
    update(life, dt) {
      for (const animal of life.animals) parts.get(animal.id).update(animal.view, dt);
      return syncSpareShells(life.spareShells);
    },
  };
}
