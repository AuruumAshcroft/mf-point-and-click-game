// The puzzles: what happens when Mara reaches a hotspot, with or without an
// inventory object in hand. Every puzzle is solved from the story — oil
// before flame, the pipe before the crank, the key before the door — never
// by combining everything with everything. One job: the rules.
import {
  ITEM_CRANK,
  ITEM_KEY,
  ITEM_MATCHES,
  ITEM_OIL,
  ITEM_PIPE,
  SCENE_CLIFF,
  SCENE_LAMP,
} from './config.js';
import { addItem, hasItem, isWon, removeItem, say } from './state.js';
import { examineLine, talkToTomas, wrongUseLine } from './dialogue.js';
import { playPickup, playSolved, playThud, playWin } from './audio.js';

/**
 * Run the action for hotspot `h` in `state`, after Mara has walked to it.
 * `usedItem` is the inventory id she is holding, or null for a plain click.
 */
export function runHotspotAction(state, h, usedItem) {
  if (usedItem) {
    useItemOn(state, h, usedItem);
    return;
  }
  switch (h.id) {
    case 'drawer':
      if (!state.flags.matchesTaken) {
        state.flags.drawerOpen = true;
        state.flags.matchesTaken = true;
        addItem(state, ITEM_MATCHES);
        playPickup();
        say(state, 'MARA', 'Matches. Dry, thank the saints. The drawer sticks, but it gave them up.', 6);
      } else {
        say(state, 'MARA', 'Just old charts and a broken compass now.', 4);
      }
      break;
    case 'cupboard':
      if (!state.flags.oilTaken) {
        state.flags.oilTaken = true;
        addItem(state, ITEM_OIL);
        playPickup();
        say(state, 'MARA', 'Oil for the lamp. Half full — enough for one long night.', 6);
      } else {
        say(state, 'MARA', 'Empty jars and a tin of biscuits. The biscuits stay. Priorities.', 5);
      }
      break;
    case 'cushion':
      if (!state.flags.pipeTaken) {
        state.flags.pipeTaken = true;
        addItem(state, ITEM_PIPE);
        playPickup();
        say(state, 'MARA', 'Something hard under the cushion — Tomas’s pipe! He loses it in every armchair on the rock.', 7);
      } else {
        say(state, 'MARA', 'Springs and dust. The pipe’s already safe in my pocket.', 4);
      }
      break;
    case 'keyhook':
      if (!state.flags.keyTaken) {
        state.flags.keyTaken = true;
        addItem(state, ITEM_KEY);
        playPickup();
        say(state, 'MARA', 'The keeper’s brass key. The lighthouse door won’t argue with this.', 6);
      } else {
        say(state, 'MARA', 'The hook hangs empty. The key’s with me now.', 4);
      }
      break;
    case 'tomas':
      talkToTomas(state);
      break;
    case 'lighthouse':
      openLighthouseDoor(state);
      break;
    case 'lamp':
      say(state, 'MARA', 'The great lamp, cold and dark. It needs oil first, then a spark.', 6);
      break;
    case 'lenscrank':
      if (state.flags.lensAligned) {
        say(state, 'MARA', 'The lens is aimed true at the sea. All she needs now is the light.', 5);
      } else {
        say(state, 'MARA', 'The lens housing is rusted stiff. It needs the crank handle to turn at all.', 6);
      }
      break;
    case 'door':
    case 'path':
    case 'stairs':
      changeScene(state, h.target);
      break;
    default:
      say(state, 'MARA', examineLine(state, h.id), 6);
      break;
  }
}

/** Using an inventory object on a hotspot. */
function useItemOn(state, h, item) {
  if (h.id === 'lamp') {
    if (item === ITEM_OIL) {
      if (state.flags.lampOiled) {
        say(state, 'MARA', 'She’s already oiled. A spark is all she’s waiting for.', 5);
      } else {
        state.flags.lampOiled = true;
        removeItem(state, ITEM_OIL);
        playSolved();
        say(state, 'MARA', 'Oil in the reservoir. Now — a spark.', 5);
      }
      return;
    }
    if (item === ITEM_MATCHES) {
      if (!state.flags.lampOiled) {
        playThud();
        say(state, 'MARA', 'The wick is bone dry. A match would just sulk and go out — oil first.', 6);
      } else if (state.flags.lampLit) {
        say(state, 'MARA', 'She’s already burning bright.', 4);
      } else {
        state.flags.lampLit = true;
        removeItem(state, ITEM_MATCHES);
        playSolved();
        say(state, 'MARA', 'There she goes! Burning! Now the lens — turn it to the sea!', 6);
        checkWin(state);
      }
      return;
    }
  }
  if (h.id === 'lenscrank') {
    if (item === ITEM_CRANK) {
      if (state.flags.lensAligned) {
        say(state, 'MARA', 'The lens is already aimed true.', 4);
      } else {
        state.flags.lensAligned = true;
        removeItem(state, ITEM_CRANK);
        playSolved();
        say(state, 'MARA', 'The crank bites — and the lens swings round to face the sea!', 6);
        checkWin(state);
      }
      return;
    }
  }
  if (h.id === 'lighthouse' && item === ITEM_KEY) {
    openLighthouseDoor(state);
    return;
  }
  playThud();
  say(state, 'MARA', wrongUseLine(itemName(item), h.label), 5);
}

/** The lighthouse door: locked until the brass key opens it. */
function openLighthouseDoor(state) {
  if (state.flags.doorUnlocked) {
    changeScene(state, SCENE_LAMP);
    return;
  }
  if (hasItem(state, ITEM_KEY)) {
    state.flags.doorUnlocked = true;
    playSolved();
    say(state, 'MARA', 'The brass key turns with a clunk. The lighthouse is open.', 5);
    changeScene(state, SCENE_LAMP);
    return;
  }
  playThud();
  say(state, 'MARA', 'Locked tight. The keeper’s brass key would open it — it hangs in the cottage.', 7);
}

/** Walk Mara into another scene, at that scene's door. */
function changeScene(state, target) {
  if (!target) return;
  state.scene = target;
  state.selected = null;
  state.pending = null;
  state.mara.x = target === SCENE_LAMP ? 1120 : target === SCENE_CLIFF ? 1180 : 1160;
  state.mara.targetX = state.mara.x;
  state.mara.walking = false;
}

/** When the lamp burns and the lens is aimed, the light goes out to sea. */
function checkWin(state) {
  if (isWon(state) && !state.ending) {
    state.ending = true;
    state.endingAt = state.time;
    playWin();
  }
}

/** The display name of an inventory item. */
function itemName(item) {
  const names = {
    [ITEM_MATCHES]: 'Matches',
    [ITEM_OIL]: 'Oil Can',
    [ITEM_KEY]: 'Brass Key',
    [ITEM_PIPE]: 'Pipe',
    [ITEM_CRANK]: 'Crank Handle',
  };
  return names[item] || item;
}
