/**
 * Stage part: the three fish.
 *
 *   ?part=fish            a line-up in side view, each hovering in place
 *   ?part=fish&swim       the three swimming laps, in bursts and glides
 */

import * as THREE from 'three';
import { createFish, useSculpted } from '../../src/render/fish/index.js';
import { loadClownfish } from '../../src/render/fish/sculpted.js';

const LINE_UP = [
  ['clown', 0.8, [-1.6, 3.6, 1.2]],
  ['gramma', 0.6, [0.0, 3.6, 1.2]],
  ['firefish', 0.63, [1.5, 3.6, 1.2]],
];

function createView(position) {
  return {
    position: new THREE.Vector3(...position),
    forward: new THREE.Vector3(1, 0, 0),
    up: new THREE.Vector3(0, 1, 0),
    velocity: new THREE.Vector3(),
    effort: 0,
    alarm: 0,
    feeding: false,
    resting: false,
    display: 0,
    posing: false,
  };
}

export default async function setup(stage) {
  useSculpted('clown', await loadClownfish((name) => `../assets/${name}`));
  const swimming = new URLSearchParams(location.search).has('swim');
  const actors = LINE_UP.map(([name, length, position], index) => {
    const fish = createFish(name, { length });
    stage.scene.add(fish.object);
    return { fish, view: createView(position), home: new THREE.Vector3(...position), index };
  });
  stage.actors = actors;
  stage.look([0, 3.7, 4.6], [0, 3.6, 1.2]);

  return (dt, time) => {
    for (const { fish, view, home, index } of actors) {
      if (swimming) {
        // Laps round an ellipse; speed pulses like a real stroke and glide.
        const cycle = (time * 0.9 + index * 0.37) % 1.4;
        view.effort = cycle < 0.35 ? 1 : Math.max(0, 1 - (cycle - 0.35) * 2.2);
        const pace = 0.35 + 0.5 * view.effort;
        const angle = time * 0.45 + index * 2.1;
        const next = new THREE.Vector3(
          Math.cos(angle) * 1.7,
          3.2 + Math.sin(angle * 2) * 0.3,
          Math.sin(angle) * 0.9,
        );
        view.velocity
          .copy(next)
          .sub(view.position)
          .divideScalar(Math.max(dt, 1e-3))
          .multiplyScalar(pace);
        if (view.velocity.lengthSq() > 1e-6) view.forward.copy(view.velocity).normalize();
        view.position.copy(next);
      } else {
        view.position.copy(home);
        view.position.y += Math.sin(time * 0.8 + index) * 0.02;
        view.display = index === 2 ? 1 : 0;
      }
      fish.update(view, dt);
    }
  };
}
