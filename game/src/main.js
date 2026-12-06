// The entry point: size the canvas, run the frame loop, and stage the
// screenshot scenes the maker asked for with ?shot=. One job: the loop.
import { VIEW_HEIGHT, VIEW_WIDTH } from './config.js';
import { createGameState, clearDialogue } from './state.js';
import { render } from './render.js';
import { attachInput, stepWalk } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

/** Fit the 1280x720 game into the window, keeping its shape. */
function resizeCanvas() {
  const scale = Math.min(window.innerWidth / VIEW_WIDTH, window.innerHeight / VIEW_HEIGHT);
  canvas.width = VIEW_WIDTH;
  canvas.height = VIEW_HEIGHT;
  canvas.style.width = `${Math.floor(VIEW_WIDTH * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_HEIGHT * scale)}px`;
}

const state = createGameState();
window.__gameState = state;
attachInput(canvas, state);

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(shot, state);
} else {
  resizeCanvas();
}

let last = performance.now();

/** One frame: advance the clock, walk Mara, fade old dialogue, draw. */
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time += dt;
  stepWalk(state, dt);
  if (state.dialogue && state.dialogueUntil > 0 && state.time >= state.dialogueUntil) {
    clearDialogue(state);
  }
  resizeCanvas();
  render(ctx, state);
  if (state.dialogue) {
    status.textContent = `${state.dialogue.speaker}: ${state.dialogue.text}`;
  }
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
