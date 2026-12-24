/**
 * Stage part: the garden, every coral and alga on the rockwork.
 *
 *   ?part=garden          the whole garden
 *   ?part=garden&taps     also shows the spheres that answer a tap with a name
 */

import { createGarden } from '../../src/render/garden/index.js';

export default function setup(stage) {
  const { THREE, scene } = stage;
  const garden = createGarden(scene);
  stage.garden = garden;

  if (new URLSearchParams(location.search).has('taps')) {
    const wire = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
    for (const { position, radius } of garden.named) {
      const marker = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), wire);
      marker.position.copy(position);
      scene.add(marker);
    }
  }
}
