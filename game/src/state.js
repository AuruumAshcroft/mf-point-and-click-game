// The game's mutable state: where Mara is, what she carries, what the
// story remembers, and what is on screen right now. One job: the state.
import { SCENE_COTTAGE } from './config.js';

/** A fresh game: title screen up, Mara in the cottage, empty pockets. */
export function createGameState() {
  return {
    scene: SCENE_COTTAGE,
    title: true,
    ending: false,
    endingAt: 0,
    mara: { x: 640, y: 566, targetX: 640, walking: false, dir: 1, step: 0 },
    inventory: [],
    selected: null,
    flags: {
      drawerOpen: false,
      matchesTaken: false,
      oilTaken: false,
      keyTaken: false,
      pipeTaken: false,
      noteRead: false,
      talkedTomas: false,
      pipeGiven: false,
      crankTaken: false,
      doorUnlocked: false,
      lampOiled: false,
      lampLit: false,
      lensAligned: false,
    },
    dialogue: null,
    dialogueUntil: 0,
    hover: null,
    mouse: { x: -100, y: -100, inside: false },
    pending: null,
    showLabels: false,
    shotName: null,
    time: 0,
  };
}

/** True when the inventory holds the item. */
export function hasItem(state, item) {
  return state.inventory.includes(item);
}

/** Add an item to the inventory (once) and return true when it was new. */
export function addItem(state, item) {
  if (hasItem(state, item)) return false;
  state.inventory.push(item);
  return true;
}

/** Remove an item from the inventory. */
export function removeItem(state, item) {
  const at = state.inventory.indexOf(item);
  if (at >= 0) state.inventory.splice(at, 1);
  if (state.selected === item) state.selected = null;
}

/** Put a line of dialogue on screen for `seconds` (0 = until clicked away). */
export function say(state, speaker, text, seconds = 0) {
  state.dialogue = { speaker, text };
  state.dialogueUntil = seconds > 0 ? state.time + seconds : 0;
}

/** Clear the dialogue line. */
export function clearDialogue(state) {
  state.dialogue = null;
  state.dialogueUntil = 0;
}

/** The game is won when the lamp burns and the lens is aimed at the sea. */
export function isWon(state) {
  return state.flags.lampLit && state.flags.lensAligned;
}
