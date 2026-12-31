/**
 * The cast: one renderer part for every animal in the simulation, and the
 * spare shells that lie on the sand.
 */

import * as THREE from 'three';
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

/** Whatever an animal does, all of it stays this near to its middle, in body lengths. */
const REACH = 1.3;
const boxRound = (middle, radius, box = new THREE.Box3()) =>
  box.setFromCenterAndSize(middle, new THREE.Vector3().setScalar(radius * 2));

function createPart(animal) {
  const options = { length: animal.length };
  if (animal.species === 'shrimp') return createShrimp(options);
  if (animal.species === 'hermit') return createHermitCrab(options);
  return createFish(animal.species, { ...options, isMirrored: animal.id === 'clown-male' });
}

export function createCast(scene) {
  const parts = new Map(); // animal id -> part
  const spares = []; // slot -> { shell, object }

  function syncSpareShells(spareShells) {
    spareShells.forEach((spare, slot) => {
      const shown = spares[slot];
      if (shown?.shell === spare.shell) return;
      if (shown) scene.remove(shown.object);
      const object = createShell(spare.shell, { length: SPARE_SHELL_LENGTH });
      object.userData.box = boxRound(spare.position, SPARE_SHELL_LENGTH);
      object.name = `shell-${slot}`;
      object.position.copy(spare.position);
      object.rotation.y = slot * 2.1;
      scene.add(object);
      spares[slot] = { shell: spare.shell, object };
    });
  }

  return {
    /** Builds one animal. Every animal must be built before the first update. */
    add(animal) {
      const part = createPart(animal);
      parts.set(animal.id, part);
      part.object.name = animal.id;
      part.object.userData.box = boxRound(animal.view.position, animal.length * REACH);
      scene.add(part.object);
      part.update(animal.view, 0);
    },

    syncSpareShells,

    /** Poses every animal, and swaps an empty shell if one has moved house. */
    update(life, dt) {
      for (const animal of life.animals) {
        const part = parts.get(animal.id);
        part.update(animal.view, dt);
        boxRound(animal.view.position, animal.length * REACH, part.object.userData.box);
      }
      syncSpareShells(life.spareShells);
    },
  };
}
