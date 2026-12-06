// Mouse and keyboard input: hovering hotspots, walking Mara to them, and
// using inventory objects. A click on a hotspot walks Mara there first and
// only then runs the action — walking and using answer at once. One job:
// turning clicks into walks and actions.
import { FLOOR_Y, INVENTORY_Y, VIEW_HEIGHT, VIEW_WIDTH, WALK_SPEED, MARA_ARRIVE } from './config.js';
import { clearDialogue, hasItem, say } from './state.js';
import { hotspotAt } from './scenes.js';
import { runHotspotAction } from './puzzles.js';
import { ensureAudio, playClick, playPickup, startWind } from './audio.js';

/** The canvas rectangle's scale from screen pixels to game pixels. */
function toGameCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * VIEW_WIDTH,
    y: ((clientY - rect.top) / rect.height) * VIEW_HEIGHT,
  };
}

/** Wire the canvas up to the game state. */
export function attachInput(canvas, state) {
  canvas.addEventListener('mousemove', (event) => {
    const pos = toGameCoords(canvas, event.clientX, event.clientY);
    state.mouse.x = pos.x;
    state.mouse.y = pos.y;
    state.mouse.inside = true;
    updateHover(state);
  });
  canvas.addEventListener('mouseleave', () => {
    state.mouse.inside = false;
    state.hover = null;
  });
  canvas.addEventListener('click', (event) => {
    ensureAudio();
    startWind();
    const pos = toGameCoords(canvas, event.clientX, event.clientY);
    handleClick(state, pos.x, pos.y);
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      state.selected = null;
      clearDialogue(state);
    }
    if (/^[1-9]$/.test(event.key)) {
      const index = Number(event.key) - 1;
      const item = state.inventory[index];
      if (item) {
        state.selected = state.selected === item ? null : item;
        playClick();
      }
    }
  });
}

/** Which hotspot (if any) the mouse is over right now. */
function updateHover(state) {
  if (state.title || state.ending) {
    state.hover = null;
    return;
  }
  if (state.mouse.y >= INVENTORY_Y) {
    state.hover = null;
    return;
  }
  const h = hotspotAt(state.scene, state.mouse.x, state.mouse.y);
  state.hover = h ? h.id : null;
}

/** One click: title, ending, dialogue, inventory, hotspot, or walk-to. */
export function handleClick(state, x, y) {
  if (state.title) {
    state.title = false;
    say(state, 'MARA', 'The lamp’s been dark all night — and the Gull comes at dawn.', 7);
    return;
  }
  if (state.ending) {
    window.location.reload();
    return;
  }
  if (state.dialogue) {
    clearDialogue(state);
    return;
  }
  if (y >= INVENTORY_Y) {
    clickInventory(state, x, y);
    return;
  }
  const h = hotspotAt(state.scene, x, y);
  if (h) {
    clickHotspot(state, h);
    return;
  }
  // Empty floor: just walk there.
  walkTo(state, x);
}

/** Clicking an inventory slot selects the object, or puts it back. */
function clickInventory(state, x, y) {
  const slotSize = 56;
  const index = Math.floor((x - 120) / 72);
  if (index < 0 || index >= state.inventory.length) return;
  const slotY = INVENTORY_Y + 12;
  if (y < slotY || y > slotY + slotSize) return;
  const item = state.inventory[index];
  state.selected = state.selected === item ? null : item;
  playClick();
}

/** Clicking a hotspot: walk to its stand point, then act on arrival. */
function clickHotspot(state, h) {
  const used = state.selected;
  state.pending = { hotspot: h, usedItem: used };
  state.selected = null;
  walkTo(state, h.standX);
}

/** Set Mara walking toward `x` along the floor. */
export function walkTo(state, x) {
  const clamped = Math.max(40, Math.min(VIEW_WIDTH - 40, x));
  state.mara.targetX = clamped;
  if (Math.abs(state.mara.x - clamped) > MARA_ARRIVE) {
    state.mara.walking = true;
    state.mara.dir = clamped > state.mara.x ? 1 : -1;
  } else {
    state.mara.walking = false;
    arrive(state);
  }
}

/** Step Mara's walk forward by `dt` seconds; act when she arrives. */
export function stepWalk(state, dt) {
  if (!state.mara.walking) return;
  const diff = state.mara.targetX - state.mara.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(diff) <= step) {
    state.mara.x = state.mara.targetX;
    state.mara.walking = false;
    arrive(state);
    return;
  }
  state.mara.x += Math.sign(diff) * step;
  state.mara.step += dt;
}

/** Mara has arrived: run whatever the click was for. */
function arrive(state) {
  const pending = state.pending;
  state.pending = null;
  if (!pending) return;
  runHotspotAction(state, pending.hotspot, pending.usedItem);
}

/** The inventory slot rectangle for item at `index` (for tests and shots). */
export function inventorySlotRect(index) {
  return { x: 120 + index * 72, y: INVENTORY_Y + 12, w: 56, h: 56 };
}
