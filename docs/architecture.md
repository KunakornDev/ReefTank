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
  hasPlenty,      // true while the jar would give nothing
  elapse(hours),  // catch up after the page was closed or out of sight
  place(id, pose),  // put a fish somewhere: only while the tank opens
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
   of rock, sand, coral, pump and glass (`bodies.js`).

Then any two animals that touch are parted, fins, bend and tail beat included
(`crowding.js`). The fish steer by the same measure, so that this is seldom
needed.

The two that walk have a map of the ground each (`walkways.js`), drawn when the
tank opens: the footholds they can reach from home and the ways between them.
A place that is not on the map cannot be reached: a test sends them everywhere.

The rock and the sand are a distance field (`terrain.js`). The simulation
steers by it, and the rock and sand that are drawn were made from it, so the two
always agree on where the ground is; a test sees to that.

## The view

Each animal is `{ id, species, length, view }`, and `view` is all the renderer
reads:

```js
view = {
  position, // swimmers: body centre. Walkers: the point on the ground under the body.
  forward, // unit heading
  up, // swimmers: world up. Walkers: the surface normal, smoothed.
  velocity, // tank units per second
  effort, // swimmers: 0 gliding .. 1 bursting; drives the tail beat
  alarm, // 0 calm .. 1 just startled
  feeding, // going for food or eating
  resting, // napping in its resting place
  display, // 0..1 species signal: clownfish quiver, firefish dorsal flick, shrimp antenna wave
  posing, // a fish holding still for the cleaner shrimp
  picking, // walkers: 0..1 working the ground with the claws
  withdrawn, // hermit crab: 0 out .. 1 pulled into its shell
  shell, // hermit crab: which of the four shells it wears
  client, // shrimp: position of the fish it is cleaning, or null
};
```

## The picture

Every animal renderer has the same shape:

```js
const part = createFish('clown', { length }); // or createShrimp, createHermitCrab
scene.add(part.object);
part.update(view, dt); // once a frame; the part places and poses itself
```

- **The clownfish** were modelled in Blender: see below.
- **The other fish** (`render/fish/`) are one lofted body with ray-built fins in a
  single mesh, and wear skins that Blender made. The vertex shader swims the
  body, folds and ripples the fins, rows the pectorals and breathes.
- **Shrimp and hermit crab** (`render/crustaceans/`) are jointed: legs reach
  for planted footholds with two-bone inverse kinematics, antennae are whips,
  and the shells are logarithmic spirals.
- **Rock, sand, corals, algae and the anemone** (`render/reef.js`) and **the room**
  (`render/room.js`) stand still but for a little swaying, so Blender has
  modelled and lit them ahead of time: see "Light from Blender".

What the simulation cannot see, the shaders catch: `render/rockField.js` hands
the rock's distance field to the graphics card, and fins, legs and antennae
that would end up inside the stone are laid along its surface.

Nothing is allocated per frame in the hot paths, and no geometry is rebuilt
once the tank is open.

## Water and glass

Light turns when it leaves the water. So nothing in a tank is seen where it is;
what is seen through the front pane does not fit what is seen through the side
one; and a pane met at a slant from inside is a perfect mirror. `src/optics.js`
does the sums, once for scripts and once for shaders.

A frame has three scenes (`render/panes.js`):

1. **The room.** Then each face of the water that is turned to the viewer marks
   its part of the screen in the stencil, and what was known there about
   distances is wiped.
2. **The tank**, once through each of those faces, and once more for each mirror
   that is seen through it. The vertex shaders put every point where it is seen;
   of the reef, a mirror pass draws only the parts that are near enough to the
   pane to show in it. An eye in the water sees the tank once, as it is.
3. **The glass**: what the panes and the surface mirror of the room.

Anything that goes into the tank must know this. `submerge()` in
`render/water.js` teaches it to three.js's materials, and adds the lamp's light,
the loss of colour on the way through the water and hook points for a part's own
code; a material written from scratch uses `seenInTank()` from the same file and
goes through `behindGlass()`. Taps take the same way back (`enterWater()`,
`seenFrom()`).

## Light from Blender

The tank was first staged in Blender as it should look (`docs/target`,
`tools/scene`). `tools/bake` brings that to the page:

- `shapes.py` makes a mesh of rock, sand and the broad corals that is light
  enough for a phone and stays within 0.022 of the shape that the animals steer
  by. The corals with many small parts come from `tools/scene/corals.py --coarse`.
- `light.py` has Cycles work out the light on all that, twice: from the lamp's
  hard ray alone, and all of it. The difference is what the rest of the lamp
  gives, and what sand, rock and corals throw on each other.
- `room.py` does the same for the room, in flat pictures of table and wall.
- `write.py` cleans and packs it: `assets/reef.bin`, `reef-*.webp`, `room.*`,
  `around.webp`.

The page adds the two lights up again. The first dances with the ripples and
goes out in the shadow of a passing animal; the second stays as it is. Rock and
sand have theirs in pictures, everything else from point to point.

Animals are lit as they move. `render/lighting.js` has the lamp's strength from
Blender, and `reef.bin` a coarse volume that says how much of it gets to any
point of the tank, past rock and corals.

Amounts of light become colours by the film that Blender shows its pictures with
(`render/filmCurve.js`), so the numbers mean the same in both.

```sh
pip install bpy numpy scipy scikit-image matplotlib pillow xatlas
python3 tools/bake/make.py     # an hour or two; then take the opening pictures again
```

## Few shaders, light ones

Every shader is compiled on the viewer's device before the tank can open, and
that, not the download, is what an opening waits for. So:

- **Things share shaders.** The whole reef has one, all that stands still in
  the room has one, and the things that move there have another
  (`render/finishes.js`). The card also prepares a shader afresh for every way
  of blending that it is used with: hence `SOLID` in `render/shaders.js`.
- **Code is written once.** A compiler copies a function to every place that
  calls it. A shader that needs several noises therefore takes them from one
  loop: see `noisesAt` in `submerge()`.
- **Textures are dear.** On a phone or laptop each texture that a shader reads
  adds about as much compile time as all of its arithmetic. `render/shaders.js`
  takes out two that three.js adds to every material: a lookup table, replaced
  by a formula, and the shadow map, for things on which no shadow shows.

## Smooth all the way

- **Warming up** (`render/warmUp.js`). The first time that a shader is drawn
  with, it stops the graphics card for a few hundredths of a second, and with
  it the opening picture. So shaders are compiled three pieces at a time, each
  is first used by itself, and after one that took long the card is left to
  the opening picture for two frames. The opening picture's clock (`opening/picture.js`) takes up what is
  left: after a late frame things go on from where they were, they do not leap.
- **The size of the picture** is settled before anybody sees it: the card draws
  a few whole frames, and if it needs too long the tank gets fewer pixels.
  Later changes are the exception (`render/camera.js`).
- **Shadows.** Those of things that stand still are part of their baked light;
  only the animals cast theirs as they go, in every other frame.

## The rock

What the animals steer by is a distance field. `node tools/rock/make.mjs` meshes
it and lets Blender carve pores and cracks into it (`tools/rock/rock.bin`);
`tools/scene/rock.py` makes live rock of that, with its crusts and their colours.
The surface may sink into the plain shape but rise no more than 0.022 above it,
so what the simulation steers by still holds. After any change to
`src/sim/terrain.js` or `src/sim/layout.js`, run both again, then `tools/bake`.

## The fish

`python3 tools/fish/build.py` models the clownfish in Blender, after photographs
of living ones, and writes the mesh and its two pictures to `assets/clown*`:

- `tools/fish/shape.py` is the form: the body with its lips, gill covers, eye
  sockets, lateral line and some thousands of overlapping scales, and the fins, ray by
  ray, each splitting in two and again towards the edge.
- `tools/fish/skin.py` is the colour, and how solid each spot of a fin is.
- `tools/fish/build.py` makes a fine model (3 million points) and a light one
  (16,000), and keeps the difference as a map of normals. With `--blend file`
  it also saves the fish as a scene to open and render in Blender.

The gramma and the firefish are fine models too (`tools/scene/fish.py`), built from
the page's own tables in `render/fish/species/`. `python3 tools/fish/skins.py` lays
their colours and relief flat, seen from the side, for the page's light meshes.

`render/fish/models.js` reads all this. The clownfish's mesh has the same
attributes as those from `geometry.js`, so the same shader swims it; what is
particular to it stands behind `#ifdef SCULPTED` in `material.js`. The body comes
first in the mesh and the fins after it, so that what lies behind their clear
edges is already drawn. The male is the female mirrored: no fish has the same
pattern on both flanks, so they do not look alike.

After a change, take the opening pictures again.

## Opening

Three layers, each taking over from the one before without a seam:

1. **A photograph** of the tank (`assets/tank-*.webp`), one for each of four
   shapes of screen. It is there as soon as the page is.
2. **The same photograph, alive** (`opening/picture.js`). A second small image
   (`maps-*.webp`) says how far away each point seems, how much of its light comes
   from the lamp and how soft it is; with that a single shader finds the real
   place of the point behind the glass, makes the light ripple over it and the
   soft things lean, by the same formulas and the same clock as in the living
   tank. The fish swim in as cut-outs (`fish.webp`). A
   worker draws it, so it keeps moving while the page is busy.
3. **The living tank.** `createScene()` builds it piece by piece and warms up
   each piece while it builds the next.
   While it fades in, the fish follow the picture (`opening/swimmers.js`); then
   the simulation takes over from wherever they are.

All three are framed by `framing.js`. After a change to how the tank looks,
take the pictures again:

```sh
npm run build && python3 tools/still.py && npm run build
```

## Looking at one part

`dev/stage.html?part=fish` (or `crustaceans`, `bottle`) shows a single part under the tank's water and light. Each file in
`dev/parts/` lists its own options at the top.
