/** Stage part: the anemone with two stand-in clownfish circling through it. */

import * as THREE from 'three';
import { createAnemone } from '../../src/render/anemone.js';
import { createFish } from '../../src/render/fish/index.js';
import { ANEMONE_SITE } from '../../src/sim/terrain.js';

export default function setup(stage) {
  const anemone = createAnemone(stage.scene);
  const guests = [0.8, 0.59].map((length, index) => {
    const fish = createFish('clown', { length });
    stage.scene.add(fish.object);
    const view = {
      position: new THREE.Vector3(),
      forward: new THREE.Vector3(1, 0, 0),
      up: new THREE.Vector3(0, 1, 0),
      velocity: new THREE.Vector3(),
      effort: 0.2,
      alarm: 0,
      display: 0,
      posing: false,
    };
    return { species: 'clown', length, view, fish, index };
  });
  const life = { anemone: { openness: 1 }, animals: guests };
  stage.life = life;
  stage.look(
    [ANEMONE_SITE.x + 0.4, ANEMONE_SITE.y + 1.2, 3.2],
    [ANEMONE_SITE.x, ANEMONE_SITE.y + 0.35, 0],
  );

  return (dt, time) => {
    for (const guest of guests) {
      const angle = time * 0.5 + guest.index * 3.1;
      const next = new THREE.Vector3(
        ANEMONE_SITE.x + Math.cos(angle) * 0.35,
        ANEMONE_SITE.crownY + 0.05 + Math.sin(angle * 1.3) * 0.08 + guest.index * 0.12,
        ANEMONE_SITE.z + Math.sin(angle) * 0.3,
      );
      guest.view.velocity.copy(next).sub(guest.view.position).divideScalar(Math.max(dt, 1e-3));
      if (guest.view.velocity.lengthSq() > 1e-6 && time > 0.1)
        guest.view.forward.copy(guest.view.velocity).normalize();
      guest.view.position.copy(next);
      guest.fish.update(guest.view, dt);
    }
    anemone.update(dt, life);
  };
}
