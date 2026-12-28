/**
 * Eyes: a clear, wet dome with a flat iris and pupil some way behind it. The
 * pupil can glance about without the mesh moving, which is most of what makes
 * a fish look alive.
 */

import * as THREE from 'three';
import { createBody } from './anatomy.js';
import { shadowless } from '../shaders.js';
import { submerge } from '../water.js';

const DOME = new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(
  Math.PI / 2,
);

/** Where the iris lies inside the dome: this far out from the middle of the eye. */
const IRIS_DEPTH = 0.62;

const VERTEX_EYE = /* glsl */ `
  vEye = position;
  vSight = position - (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
`;

/**
 * Looks through the clear dome at a flat iris some way behind it, so that the
 * pupil shifts under the surface as one swims past, as in a real eye.
 */
const ALBEDO = /* glsl */ `
  float inEye;
  {
    vec3 sight = normalize(vSight);
    float depth = max(vEye.z - ${IRIS_DEPTH.toFixed(2)}, 0.0) / max(-sight.z, 0.25);
    vec2 at = vEye.xy + sight.xy * depth - uGaze * 0.22;
    // The pupil of a fish is not quite round: it is drawn out towards the snout.
    float radius = length(at * vec2(0.95, 1.0));
    float around = atan(at.y, at.x);

    float fibres = valueNoise(vec3(around * 9.0, radius * 3.0, 1.0)) * 0.6
      + valueNoise(vec3(around * 23.0, radius * 9.0, 5.0)) * 0.4;
    float mottled = valueNoise(vec3(at * 5.0, 2.0));
    vec3 color = uIris * (0.62 + 0.55 * fibres) * (0.75 + 0.5 * mottled);
    color = mix(color, color * vec3(0.30, 0.22, 0.20), smoothstep(0.55, 0.88, radius)); // darker to the rim
    color *= 0.70 + 0.30 * smoothstep(0.75, -0.2, at.y); // in the shade of the brow
    float pupil = uSize.x;
    color = mix(color, uRing, smoothstep(0.030, 0.0, abs(radius - pupil - 0.03)) * (0.15 + 0.75 * mottled * fibres));
    color = mix(color, vec3(0.006, 0.007, 0.010), smoothstep(pupil + 0.022, pupil - 0.022, radius));
    color = mix(color, uRim, smoothstep(uSize.y - 0.10, uSize.y, length(vEye.xy)));
    diffuseColor.rgb = color;
    inEye = 1.0 - smoothstep(0.80, 0.98, length(vEye.xy));
  }
`;

/** What the wet dome mirrors: the lamp over the tank, a long bar, and faintly the bright room in front. */
const MIRRORED = /* glsl */ `
  {
    vec3 mirrored = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
    vec2 bar = mirrored.xz / max(mirrored.y, 0.05) - vec2(0.05, 0.25);
    float lamp = step(0.1, mirrored.y) * smoothstep(0.75, 0.6, abs(bar.x)) * smoothstep(0.24, 0.12, abs(bar.y));
    float room = smoothstep(0.35, 0.9, mirrored.z) * smoothstep(-0.2, 0.5, mirrored.y);
    totalEmissiveRadiance += (vec3(0.95, 1.0, 1.05) * lamp * 1.1 + vec3(0.35, 0.5, 0.6) * room * 0.07) * uLight * inEye;
    totalEmissiveRadiance += diffuseColor.rgb * 0.08 * uLight;
  }
`;

/** How far aside the flank lies at the eye. */
function onFlank({ profile, snout, eye }) {
  const body = createBody(profile, snout);
  const offset = (eye.height - body.middle(eye.station)) / body.halfDepth(eye.station);
  return body.halfWidth(eye.station) * Math.sqrt(Math.max(0, 1 - offset * offset));
}

/**
 * Two eyes for a species. Returns their meshes and `glance(forward, up)`,
 * which turns both pupils: forward is toward the snout, in -1 .. 1.
 */
export function createEyes(anatomy) {
  const { station, height, radius, iris, ring, rim } = anatomy.eye;
  const aside = anatomy.eye.aside ?? onFlank(anatomy) * 0.9;

  const eyes = [1, -1].map((side) => {
    const uniforms = {
      uGaze: { value: new THREE.Vector2(0, 0) },
      uSize: { value: new THREE.Vector2(0.54, 1.0) }, // radius of the pupil and of the whole eye
      uIris: { value: new THREE.Color(iris) },
      uRing: { value: new THREE.Color(ring) },
      uRim: { value: new THREE.Color(rim) },
    };
    const material = shadowless(
      submerge(new THREE.MeshPhysicalMaterial({ roughness: 0.6, specularIntensity: 0.15 }), {
        key: 'eye',
        uniforms,
        vertexHead: 'varying vec3 vEye, vSight;',
        vertex: VERTEX_EYE,
        fragmentHead: /* glsl */ `
          varying vec3 vEye, vSight;
          uniform vec2 uGaze, uSize;
          uniform vec3 uIris, uRing, uRim;
        `,
        albedo: ALBEDO,
        emissive: MIRRORED,
      }),
    );

    const mesh = new THREE.Mesh(DOME, material);
    // The eye looks out sideways, a little forward and up; it bulges only slightly.
    const outward = new THREE.Vector3(side, 0.1, 0.22).normalize();
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), outward);
    mesh.position.set(side * aside, height, 0.5 - station);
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
