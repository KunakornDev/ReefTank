/**
 * How amounts of light become colours on the screen, and back.
 *
 * It is AgX, the view that Blender shows its pictures with, in the variant
 * with more contrast. The numbers were fitted to Blender's own output, so the
 * tank on the page answers to light like the picture it was modelled on.
 */

export const FILM_GLSL = /* glsl */ `
  const mat3 TO_WIDE = mat3(
    0.6274, 0.0691, 0.0164,
    0.3293, 0.9195, 0.0880,
    0.0433, 0.0113, 0.8956);
  const mat3 FROM_WIDE = mat3(
    1.6605, -0.1246, -0.0182,
    -0.5876, 1.1329, -0.1006,
    -0.0728, -0.0083, 1.1187);
  const mat3 FILM_IN = mat3(
    0.856627153, 0.137318973, 0.111898213,
    0.095121241, 0.761241991, 0.076799419,
    0.048251606, 0.101439036, 0.811302368);
  const mat3 FILM_OUT = mat3(
    1.127100582, -0.141329763, -0.141329763,
    -0.110606643, 1.157823702, -0.110606643,
    -0.016493939, -0.016493939, 1.251936407);
  const vec3 FILM_LUMA = vec3(0.2126, 0.7152, 0.0722);
  const float FILM_SPAN = 16.499999; // the film tells so many doublings of light apart
  const float FILM_CONTRAST = 1.5057;

  vec3 filmCurve(vec3 x) {
    return max((((((15.5 * x - 40.14) * x + 31.96) * x - 6.868) * x + 0.4298) * x + 0.1191) * x - 0.00232, 0.0);
  }

  // From how much of the film's span is used to a colour, still to be encoded for the screen.
  vec3 filmPrint(vec3 used) {
    vec3 color = pow(filmCurve(clamp(used, 0.0, 1.0)), vec3(0.5718));
    color = mix(vec3(dot(color, FILM_LUMA)), color, 1.0415);
    color = pow(max(FILM_OUT * color, 0.0), vec3(2.2));
    return clamp(FROM_WIDE * color, 0.0, 1.0);
  }

  vec3 filmed(vec3 light) {
    vec3 used = FILM_IN * (TO_WIDE * light * 0.4822);
    used = clamp((log2(max(used, 1e-10)) + 12.47393) / FILM_SPAN, 0.0, 1.0);
    return filmPrint((used - 0.6502) * FILM_CONTRAST + 0.6502);
  }
`;

/** For a photograph of the tank: its colours, as they would be in brighter or dimmer light. */
export const RELIGHT_GLSL = /* glsl */ `
  // The way back through the curve: a good guess, set right by one step of Newton's method.
  vec3 filmUncurve(vec3 y) {
    vec3 x = ((((7.8749 * y - 20.621) * y + 21.3107) * y - 10.894) * y + 3.3711) * y - 0.0789;
    x = clamp(x, 0.02, 0.98);
    vec3 slope = ((((93.0 * x - 200.7) * x + 127.84) * x - 20.604) * x + 0.8596) * x + 0.1191;
    return x - (filmCurve(x) - pow(y, vec3(1.0 / 0.5718))) / max(slope, 0.05);
  }

  vec3 relit(vec3 color, float brighter) {
    vec3 y = pow(max(TO_WIDE * pow(color, vec3(2.2)), 0.0), vec3(1.0 / 2.2));
    y = inverse(FILM_OUT) * y;
    y = clamp(mix(vec3(dot(y, FILM_LUMA)), y, 1.0 / 1.0415), 0.0, 1.0);
    vec3 used = filmUncurve(y) + log2(max(brighter, 0.02)) * FILM_CONTRAST / FILM_SPAN;
    return pow(filmPrint(used), vec3(1.0 / 2.2));
  }
`;
