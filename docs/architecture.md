# How the tank is built

Two halves that know very little about each other:

- `src/sim/` decides what every animal does. It never draws.
- `src/render/` draws what the simulation reports. It never decides.

They meet in one object per animal, its `view`.

## Space and time

Units: 1 = 10 cm. The origin is the centre of the tank floor, +Y is up and +Z
points toward the viewer. The inside of the tank spans x in [-2.5, 2.5] and
z in [-2.1, 2.1]; the water surface is at y = 5.25 and the sand lies at about
y = 0.34. These numbers live in `src/config.js`.

One real second is one tank minute. The simulation advances in fixed steps of
1/30 s and blends each `view` between the last two steps, so motion is smooth
at any frame rate.

## The simulation

`createLife(saved?)` in `src/sim/life.js` returns:

```js
{
  animals,        // fixed order: clown female, clown male, gramma, firefish, shrimp, hermit
  foods,          // [{ position, age, delay, tumble, lying, look }]  delay > 0: still on its way down
  spareShells,    // [{ shell: 0..3, position }]  empty shells on the sand
  anemone,        // { openness }  about 0.85 (drawn in) to 1.05 (wide open)
  time,           // seconds simulated since load
  step(dt),       // advance; refreshes every animal's view
  feed({ x, z, delay }),  // drop a meal; false if plenty of food is still in the water
  elapse(hours),  // catch up after the page was closed
  drainEvents(),  // [{ type: 'meal' }]: the automatic feeder turned
  save(),         // plain JSON
}
```

Everything runs on plain rules and a seeded random generator whose state is
part of the save: the same save and the same input replay the same life.

One step, for each animal:

1. its needs shift a little (`memory.js`);
2. a reflex takes over if there is a fright, an intruder or food
   (`reflexes.js`); otherwise it carries on with its goal or picks the next one
   the way its species does (`goals.js`, `behaviors/`);
3. its body follows (`swimming.js` for the fish, `walking.js` for the shrimp
   and the hermit crab);
4. a fish is slid and turned until its whole body, nose to tail fin, is clear
   of rock, sand, coral and glass (`bodies.js`).

The rock and the sand are a distance field (`terrain.js`). The simulation
steers by it and the renderer meshes it, so the two always agree on where the
ground is.

## The view

Each animal is `{ id, species, length, view }`, and `view` is all the renderer
reads:

```js
view = {
  position,   // swimmers: body centre. Walkers: the point on the ground under the body.
  forward,    // unit heading
  up,         // swimmers: world up. Walkers: the surface normal, smoothed.
  velocity,   // tank units per second
  effort,     // swimmers: 0 gliding .. 1 bursting; drives the tail beat
  alarm,      // 0 calm .. 1 just startled
  feeding,    // going for food or eating
  resting,    // napping in its resting place
  display,    // 0..1 species signal: clownfish quiver, firefish dorsal flick, shrimp antenna wave
  posing,     // a fish holding still for the cleaner shrimp
  picking,    // walkers: 0..1 working the ground with the claws
  withdrawn,  // hermit crab: 0 out .. 1 pulled into its shell
  shell,      // hermit crab: which of the four shells it wears
  client,     // shrimp: position of the fish it is cleaning, or null
}
```

## The picture

Every animal renderer has the same shape:

```js
const part = createFish('clown', { length }); // or createShrimp, createHermitCrab
scene.add(part.object);
part.update(view, dt); // once a frame; the part places and poses itself
```

- **Fish** (`render/fish/`) are one lofted body with ray-built fins in a single
  mesh. A side-view painting gives colour and relief; the vertex shader swims
  the body, folds and ripples the fins, rows the pectorals and breathes.
- **Shrimp and hermit crab** (`render/crustaceans/`) are jointed: legs reach
  for planted footholds with two-bone inverse kinematics, antennae are whips,
  and the shells are logarithmic spirals.
- **Anemone, corals and algae** sway in the vertex shader with the tank's one
  shared current, so neighbours lean together.
- **Anything under water** gets its material from `submerge()` in
  `render/water.js`, which adds the rippling light, the loss of colour with
  distance, and hook points for a part's own shader code.

What the simulation cannot see, the shaders catch: `render/rockField.js` hands
the rock's distance field to the graphics card, and fins, legs and antennae
that would end up inside the stone are laid along its surface.

Nothing is allocated per frame in the hot paths, and no geometry is rebuilt
once the tank is open.

## Opening

The page opens with a photograph of the tank (`assets/`), taken from the same
view for four shapes of screen, and the living tank fades in over it once it
has drawn its first frame. After a change to how the tank looks, take the
photographs again with `python3 tools/still.py`.

## Looking at one part

`dev/stage.html?part=fish` (or `anemone`, `garden`, `crustaceans`, `room`,
`bottle`) shows a single part under the tank's water and light. Each file in
`dev/parts/` lists its own options at the top.
