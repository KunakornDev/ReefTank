/**
 * The sound of the water: one soft loop that never ends and is never turned off.
 *
 * Browsers keep a page silent until it is touched, so the water is first heard at the first
 * tap or drag; it starts by itself where the browser allows it.
 */

/**
 * The recording is a circle of `seconds`, written out a little longer than once round
 * (tools/sound.py). Any stretch of that length closes on itself, so the silence that MP3
 * adds at both ends is never played and the seam cannot be heard.
 */
const LOOP = Object.freeze({ start: 0.5, seconds: 48 });
/** Quiet enough to stay behind everything else. */
const LEVEL = 0.6;
const FADE_IN = 2.5;
/** What a browser accepts as a touch, on a phone or with a mouse and keyboard. */
const GESTURES = ['pointerup', 'touchend', 'click', 'keydown'];

/** @param {URL} url   the loop */
export function createSound(url) {
  // On an iPhone: be heard even when the silent switch is on.
  if (navigator.audioSession) navigator.audioSession.type = 'playback';
  const context = new AudioContext();

  /** Starts the water, or takes it up again after a phone call or a rest in the background. */
  function wake() {
    if (context.state !== 'running') context.resume().catch(() => {});
  }

  async function play() {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url.pathname}: ${response.status}`);
    const source = context.createBufferSource();
    source.buffer = await context.decodeAudioData(await response.arrayBuffer());
    source.loop = true;
    source.loopStart = LOOP.start;
    source.loopEnd = LOOP.start + LOOP.seconds;

    // The context's clock stands still until the water may be heard, and so does this fade.
    const volume = context.createGain();
    volume.gain.value = 0;
    volume.gain.setTargetAtTime(LEVEL, context.currentTime, FADE_IN / 3);
    source.connect(volume).connect(context.destination);
    source.start(0, LOOP.start);
  }

  for (const gesture of GESTURES) window.addEventListener(gesture, wake);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) wake();
  });
  wake();
  play().catch((error) => console.warn('reef-tank: no sound', error));

  return context;
}
