/**
 * Eyes: a clear dome over a painted iris and pupil. The pupil can glance
 * about without the mesh moving, which is most of what makes a fish look
 * alive.
 */

import * as THREE from 'three';
import { createBody } from './anatomy.js';
import { shadowless } from '../shaders.js';
import { submerge } from '../water.js';

const DOME = new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(
  Math.PI / 2,
);

const ALBEDO = /* glsl */ `
  {
    vec3 onDome = normalize(vEye);
    vec3 gaze = normalize(vec3(uGaze, 1.0));
    float away = acos(clamp(dot(onDome, gaze), -1.0, 1.0));
    float around = atan(onDome.y - gaze.y, onDome.x - gaze.x);

    float streaks = 0.72 + 0.28 * valueNoise(vec3(around * 7.0, away * 5.0, 1.0));
    vec3 color = mix(uRim, uIris * streaks, smoothstep(uSize.y + 0.05, uSize.y - 0.03, away));
    color = mix(color, uRing, smoothstep(0.07, 0.0, abs(away - uSize.x - 0.05)) * 0.85);
    color = mix(color, vec3(0.012), smoothstep(uSize.x + 0.03, uSize.x - 0.03, away));
    // A fixed catchlight: the lamp mirrored in the wet cornea.
    color += vec3(0.9) * smoothstep(0.16, 0.04, distance(onDome.xy, vec2(0.0, 0.42)));
    diffuseColor.rgb = color;
  }
`;

/**
 * Two eyes for a species. Returns their meshes and `glance(forward, up)`,
 * which turns both pupils: forward is toward the snout, in -1 .. 1.
 */
export function createEyes(anatomy) {
  const body = createBody(anatomy.profile, anatomy.snout);
  const { station, height, radius, iris, ring, rim } = anatomy.eye;

  const offset = (height - body.middle(station)) / body.halfDepth(station);
  const surface = body.halfWidth(station) * Math.sqrt(Math.max(0, 1 - offset * offset));

  const eyes = [1, -1].map((side) => {
    const uniforms = {
      uGaze: { value: new THREE.Vector2(0, 0) },
      uSize: { value: new THREE.Vector2(0.5, 1.02) }, // angular radius of pupil and iris
      uIris: { value: new THREE.Color(iris) },
      uRing: { value: new THREE.Color(ring) },
      uRim: { value: new THREE.Color(rim) },
    };
    const material = shadowless(
      submerge(
        new THREE.MeshPhysicalMaterial({ roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.04 }),
        {
          key: 'eye',
          uniforms,
          vertexHead: 'varying vec3 vEye;',
          vertex: 'vEye = position;',
          fragmentHead: /* glsl */ `
          varying vec3 vEye;
          uniform vec2 uGaze, uSize;
          uniform vec3 uIris, uRing, uRim;
        `,
          albedo: ALBEDO,
          emissive: 'totalEmissiveRadiance += diffuseColor.rgb * 0.05 * uLight;',
        },
      ),
    );

    const mesh = new THREE.Mesh(DOME, material);
    // The eye looks out sideways, a little forward and up; it bulges only slightly.
    const outward = new THREE.Vector3(side, 0.1, 0.22).normalize();
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), outward);
    mesh.position.set(side * surface * 0.9, height, 0.5 - station);
    mesh.scale.set(radius, radius, radius * 0.55);
    return { mesh, uniforms, side };
  });

  return {
    meshes: eyes.map((eye) => eye.mesh),
    glance(forward, up) {
      // Each dome's own X axis points tailward on one flank and snoutward on the other.
      for (const eye of eyes) eye.uniforms.uGaze.value.set(-eye.side * forward * 0.45, up * 0.35);
    },
  };
}
