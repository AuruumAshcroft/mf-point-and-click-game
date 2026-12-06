// Every sound in the game, made with the Web Audio API and nothing else:
// no audio files, no network, just oscillators and filtered noise. One job:
// the bleeps, chimes and wind that answer the player's clicks.
let audioContext = null;
let windNodes = null;

/** Create the audio context on the first user gesture (browsers demand it). */
export function ensureAudio() {
  if (audioContext) return audioContext;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  audioContext = new Ctor();
  return audioContext;
}

/** A short sine blip at `freq` Hz for `seconds`, fading out. */
function blip(freq, seconds, gainValue, when = 0) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(gainValue, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + seconds + 0.02);
}

/** A soft click for walking and selecting. */
export function playClick() {
  blip(660, 0.06, 0.08);
}

/** A two-note pickup chime. */
export function playPickup() {
  blip(523, 0.12, 0.12);
  blip(784, 0.18, 0.12, 0.09);
}

/** A low thud for something that cannot be done. */
export function playThud() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(140, t);
  osc.frequency.exponentialRampToValueAtTime(70, t + 0.15);
  gain.gain.setValueAtTime(0.16, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.2);
}

/** A rising three-note chime for a puzzle solved. */
export function playSolved() {
  blip(523, 0.14, 0.12);
  blip(659, 0.14, 0.12, 0.1);
  blip(880, 0.3, 0.14, 0.2);
}

/** A warm swell for the lamp lighting and the win. */
export function playWin() {
  [392, 523, 659, 784].forEach((freq, i) => blip(freq, 0.5, 0.12, i * 0.13));
}

/** Start the quiet storm wind that runs under the whole game. */
export function startWind() {
  const ctx = ensureAudio();
  if (!ctx || windNodes) return;
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 320;
  const gain = ctx.createGain();
  gain.gain.value = 0.035;
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start();
  windNodes = { source, gain };
}
