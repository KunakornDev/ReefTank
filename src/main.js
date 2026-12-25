/**
 * reef-tank: a small living reef tank.
 *
 * The page is only the tank. Drag to look around, tap an animal for its
 * scientific name, tap the jar beside the tank to feed.
 */

import { SWIMMERS, swimIn } from './opening/swimmers.js';
import { createScene } from './render/scene.js';
import { createLife } from './sim/life.js';
import { createSound } from './sound.js';
import { createStorage } from './storage.js';

const AUTOSAVE_SECONDS = 15;
const NAME_SECONDS = 4.5;
/** A cloud save replaces the local one only if it is clearly newer. */
const NEWER_BY = 60000;
/** The living tank fades in over the opening picture; index.html says how fast. */
const FADE_SECONDS = 0.6;
/** When a frame comes later than this, in seconds, the tank waits for it instead of leaping on. */
const LONGEST_STEP = 0.05;

const storage = createStorage();
const hoursSince = (time) => (Date.now() - time) / 3600000;

/** Started by index.html, before this script was even fetched. */
const { opening } = window;

/** Opens a saved tank (or a fresh one) and lets the time away pass in it. */
function openLife(record) {
  const life = createLife(record?.data);
  if (record?.at) life.elapse(hoursSince(record.at));
  return life;
}

const local = storage.loadLocal();
let life = openLife(local);
let keeperHasActed = false;

/** Puts the fish where the opening picture shows them at this moment. */
function joinOpening() {
  const time = opening.time();
  for (const swimmer of SWIMMERS) life.place(swimmer.id, swimIn(swimmer, time));
}
joinOpening();

// ----- the sound of the water -----

/** Opened before the tank is, so that a touch on the opening picture already counts. */
function openSound() {
  try {
    const here = new URL(import.meta.url);
    return createSound(new URL(`../assets/water.mp3${here.search}`, here));
  } catch (error) {
    console.warn('reef-tank: no sound', error);
    return null;
  }
}
const sound = openSound();

// ----- the name tag -----

const tag = document.getElementById('name');
let named = null; // { sciName, anchor, until }

function showName(target) {
  named = target && { ...target, until: performance.now() + NAME_SECONDS * 1000 };
  if (named) tag.textContent = named.sciName;
}

function placeNameTag(now) {
  if (named && now > named.until) named = null;
  const at = named && scene.toScreen(named.anchor);
  tag.classList.toggle('on', Boolean(at));
  if (!at) return;
  const margin = tag.offsetWidth / 2 + 12;
  const x = Math.min(Math.max(at[0], margin), window.innerWidth - margin);
  const y = Math.max(at[1], 44);
  tag.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
}

// ----- the tank -----

const scene = await createScene(document.getElementById('tank'), () => life, {
  name: showName,
  feed(drop) {
    keeperHasActed = true;
    const fed = life.feed(drop);
    if (fed) storage.save(life.save());
    return fed;
  },
});

// The same tank, saved from another device, may be waiting in the cloud.
storage.connectCloud().then((cloud) => {
  if (cloud && cloud.at > (local?.at ?? 0) + NEWER_BY && !keeperHasActed) {
    life = openLife(cloud);
    showName(null);
  }
});

// ----- the opening -----

let fading = FADE_SECONDS; // seconds until the opening picture has gone

/** While the tank fades in, the water and the fish keep to those in the picture. */
function followOpening(seconds) {
  scene.setTime(opening.time());
  joinOpening();
  fading -= seconds;
  if (fading <= 0) opening.close();
}

// ----- the loop -----

let previous = performance.now();
let sinceSave = 0;

function frame(now) {
  requestAnimationFrame(frame);
  const passed = (now - previous) / 1000;
  const seconds = Math.min(passed, LONGEST_STEP);
  previous = now;
  if (document.hidden) return;

  if (fading > 0) followOpening(seconds);
  else life.step(seconds);
  for (const event of life.drainEvents()) {
    if (event.type === 'meal') scene.feederTurns();
  }
  scene.frame(seconds, passed);
  placeNameTag(now);

  document.body.classList.add('live'); // the first time, this starts the fade
  sinceSave += seconds;
  if (sinceSave > AUTOSAVE_SECONDS) {
    sinceSave = 0;
    storage.save(life.save());
  }
}

document.addEventListener('visibilitychange', () => {
  previous = performance.now();
  if (document.hidden) storage.save(life.save());
});
window.addEventListener('pagehide', () => storage.save(life.save()));

requestAnimationFrame(frame);

// For tests and tinkering: open the page with ?debug to reach the internals.
window.ready = true;
if (new URLSearchParams(window.location.search).has('debug')) {
  window.reef = {
    scene,
    sound,
    get life() {
      return life;
    },
  };
}
