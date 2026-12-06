// Every line of dialogue in the game. Old Tomas is the one NPC, and he
// remembers what Mara did: whether she spoke to him before, whether she
// brought his pipe back, and whether he already handed over the crank.
// One job: the words, and the memory behind them.
import { ITEM_CRANK, ITEM_PIPE } from './config.js';
import { addItem, hasItem, removeItem, say } from './state.js';

/** Mara's first line when the game begins, over the cottage. */
export const INTRO_LINE = 'The lamp’s been dark all night — and the Gull comes at dawn.';

/**
 * Talk to Old Tomas. His lines change with what Mara has done, and giving
 * him his pipe back is the moment he decides to trust her with the crank.
 * Returns nothing; it speaks through `say` and hands over the crank.
 */
export function talkToTomas(state) {
  if (!state.flags.pipeGiven && hasItem(state, ITEM_PIPE)) {
    state.flags.pipeGiven = true;
    state.flags.crankTaken = true;
    removeItem(state, ITEM_PIPE);
    addItem(state, ITEM_CRANK);
    say(
      state,
      'TOMAS',
      'My pipe! You found it in the cottage! You’re a good soul, Mara. Take the crank — the lens housing sticks without it. Oil first, then flame, then turn the lens.',
      9,
    );
    return;
  }
  if (state.flags.pipeGiven && !state.flags.lensAligned) {
    say(
      state,
      'TOMAS',
      'The lamp drinks oil, then a spark, then the lens. You’ll get her burning, I know it.',
      7,
    );
    return;
  }
  if (state.flags.pipeGiven) {
    say(state, 'TOMAS', 'Look at her burn! The Gull will see us from miles off.', 6);
    return;
  }
  if (!state.flags.talkedTomas) {
    state.flags.talkedTomas = true;
    say(
      state,
      'TOMAS',
      'Mara! The light’s out and the Gull comes at dawn. I left my lucky pipe in your cottage, mind — bring it back and I’ll owe you one.',
      9,
    );
    return;
  }
  say(
    state,
    'TOMAS',
    'My pipe’s still in your cottage, I’d wager. Check under the cushions — I always lose things in armchairs.',
    8,
  );
}

/** Mara's examine line for a hotspot that is only there to be looked at. */
export function examineLine(state, hotspotId) {
  switch (hotspotId) {
    case 'note':
      state.flags.noteRead = true;
      return '“The lamp drinks oil, the lens turns with the crank, the light wakes with a spark. — Keeper Anselm.”';
    case 'window':
      return 'Rain hammers the glass. Somewhere out there, the Gull is fighting the storm toward us.';
    case 'gull':
      return 'A gull rides the wind like it owns the sky. Lucky bird — it never has to light a lamp.';
    case 'signpost':
      return '“GULL ROCK LIGHT — KEEP OFF THE CLIFF EDGE IN A STORM.” Sound advice, tonight of all nights.';
    case 'rocks':
      return 'White water smashing on black rock. If the Gull misses the light, this is where she ends up.';
    case 'seawindow':
      return 'Through the glass, the sea is one long grey bruise. The Gull will be at the rocks by dawn.';
    default:
      return 'Nothing more to see here.';
  }
}

/** Mara's line when she tries to use the wrong thing on a hotspot. */
export function wrongUseLine(itemName, hotspotLabel) {
  return `The ${itemName.toLowerCase()} won’t do a thing to ${hotspotLabel}.`;
}
