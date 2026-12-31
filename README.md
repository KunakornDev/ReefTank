# ReefTank

A small living reef tank for the browser.

Six animals keep their own routines around a bubble-tip anemone, corals and
algae, in a glass tank standing on a wooden table. There are no buttons and no
menus: you look, and now and then you feed them.

![The tank: a glass reef tank on a wooden table, with its lamp, feeder and jar of food](docs/screenshot.jpg)

## Using it

- **Look around**: drag to orbit, pinch or scroll to zoom. Tap empty space twice
  to bring the whole tank back into view.
- **Who is that?** Tap an animal, a coral or an alga and its scientific name
  appears above it for a few seconds.
- **Feed**: tap the jar of food beside the tank. An automatic feeder clipped to
  the glass also drops three meals every tank day, so nobody goes hungry while
  you are away.
- **Listen**: soft water runs in an endless loop from the first time you touch the
  page (browsers keep a page silent until then).

One real second is one minute in the tank, so a tank day lasts 24 minutes. The
tank is saved in the browser and carries on from where it would have been when
you come back.

## Who lives here

| Animal                  | Species                   |
| ----------------------- | ------------------------- |
| Clownfish (a pair)      | _Amphiprion ocellaris_    |
| Royal gramma            | _Gramma loreto_           |
| Firefish                | _Nemateleotris magnifica_ |
| Cleaner shrimp          | _Lysmata amboinensis_     |
| Blue-legged hermit crab | _Clibanarius tricolor_    |
| Bubble-tip anemone      | _Entacmaea quadricolor_   |

Corals: _Acropora tortuosa_, _Acropora yongei_, _Euphyllia glabrescens_,
_Montipora capricornis_, _Platygyra daedalea_, _Sarcophyton glaucum_ and mats of
_Zoanthus_. Algae: _Caulerpa prolifera_, _Chlorodesmis fastigiata_ and
_Gracilaria hayi_.

Each animal has its own temperament and memory: favourite places, who it gets
on with, where it was last startled, when meals tend to arrive. The clownfish
take turns to explore while the other guards the anemone; the gramma keeps to
its caves; the firefish hovers over its burrow and dares a little further each
day; the shrimp runs a cleaning station; the hermit crab forages, climbs, and
moves house when it finds a better shell. Nobody gets sick and nothing dies.

Everything is driven by plain rules and a seeded random generator. There is no
AI at run time.

## Running it

Serve the folder with any static file server and open `index.html`. Everything
the page loads is in the repository; nothing comes from anywhere else.

```sh
npm start          # python3 -m http.server 8080
```

To publish it with GitHub Pages: _Settings → Pages → Deploy from a branch →
main, / (root)_.

## How it is put together

```
index.html             the page: the opening picture, the tank, a name tag
dist/                  the two scripts that the page loads, bundled from src/
assets/                the reef and the room with their light, the fish, the pictures the page
                       opens with, the sound, and the font of the name tag
src/
  main.js              start-up, the frame loop, saving
  config.js            tank size, strength of the current, the clock
  framing.js           how the tank fits on a screen
  optics.js            how water and glass bend and mirror light
  sound.js             the sound of the water
  storage.js           saves in the browser (and in Claude, when hosted there)
  opening/             the photograph that is alive until the tank is ready
    picture.js         ripples, sway and swimming fish over a photograph
    swimmers.js        where the fish swim while the tank opens
  sim/                 the animals' lives: no drawing in here
    life.js            createLife(): clock, meals, stepping, saving
    terrain.js         the rock and sand as a distance field
    layout.js          where the corals stand
    crowding.js        keeps the animals out of each other's way, and bodies
    ...                needs, memory, motion, one file of habits per species
  render/              three.js: no decisions in here
    scene.js           assembles everything around one renderer
    panes.js           draws the tank through each pane, with its mirror images
    water.js           submerge(): makes any material look as if it stood in the tank
    reef.js            rock, sand, corals, algae and anemone, as Blender lit them
    room.js            wall, table, glass, lamp and feeder, likewise
    lighting.js        the light on the animals
    filmCurve.js       how amounts of light become colours, as in Blender
    finishes.js        plastic and paper that mirror the room
    warmUp.js          gets the graphics card ready without holding up the opening picture
    fish/              one mesh builder for the fish, one file per species
    crustaceans/       the shrimp, the hermit crab and its shells
    bottle.js          the jar of food
    ...                camera, tap-to-name, flakes
  util/                maths, noise, seeded random
dev/                   a stage for looking at one part at a time
docs/                  how the two halves fit together
tools/                 the build, headless screenshots, the opening pictures, a page check
  scene/               the whole tank staged in Blender (docs/target)
  bake/                brings its light to the page
  rock/, fish/         the Blender models of the rock and the fish
test/                  tests of the simulation, the optics and the opening
```

The simulation and the picture meet in one place: each animal carries a `view`
(position, heading, how hard it is swimming, what it is doing) that the
simulation fills in and the renderer reads. The simulation runs in fixed steps
and interpolates the views, so motion is smooth at any frame rate.

Units: 1 = 10 cm. The tank is 50 x 42 cm with 52.5 cm of water.
[docs/architecture.md](docs/architecture.md) has the details.

## Development

```sh
npm install        # three.js, the bundler and prettier
npm run build      # src/ into dist/; add "-- --watch" to rebuild after every change
npm test           # about half a minute
npm run format     # prettier
```

GitHub Pages serves the repository as it is, so `dist/` is committed: build
before you commit. A test fails if it is out of date.

`dev/stage.html?part=fish` (or `crustaceans`, `bottle`) shows a single part under the tank's water and light.

Two Python scripts drive a headless Chromium through
[Playwright](https://playwright.dev/python/); both expect a server on port 8124
(`python3 -m http.server 8124`). `tools/shot.py` takes screenshots of any page
here. `npm run check` opens the real page, looks for errors, taps every animal
for its name and taps the jar. `tools/still.py` retakes the pictures that the
page opens with: run it after a change to how the tank looks, between two builds.
`tools/sound.py` makes the sound of the water, `assets/water.mp3`, from scratch.

## ภาษาไทย

ตู้ปลาทะเลจำลองขนาดเล็กบนเบราว์เซอร์ มีสัตว์ 6 ตัวใช้ชีวิตตามกิจวัตรของตัวเอง
รอบดอกไม้ทะเล ปะการัง และสาหร่าย ไม่มีปุ่มหรือเมนู

- ลากเพื่อหมุนมุมมอง บีบเพื่อซูม แตะที่ว่างสองครั้งเพื่อกลับมาเห็นทั้งตู้
- แตะสัตว์ ปะการัง หรือสาหร่าย เพื่อดูชื่อวิทยาศาสตร์
- แตะขวดอาหารข้างตู้เพื่อให้อาหาร (มีเครื่องให้อาหารอัตโนมัติวันละ 3 มื้อด้วย)
- มีเสียงน้ำคลอเบาๆ วนไปตลอด เริ่มดังเมื่อแตะหน้าจอครั้งแรก

เปิดใช้ได้โดยเสิร์ฟโฟลเดอร์นี้ด้วย static server ใดก็ได้
ถ้าแก้โค้ดใน `src/` ให้รัน `npm run build` ก่อน commit
