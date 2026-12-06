// The screenshot scenes behind ?shot=cover|cliff|lamp|ending. Each one sets
// the game to a real state a player can reach — the cover is the cottage
// with two objects in the inventory and a dialogue line up — and turns the
// hotspot labels on, so the frame shows the game at its most complete.
// One job: staging honest screenshots.
import { ITEM_CRANK, ITEM_KEY, ITEM_MATCHES, ITEM_OIL, ITEM_PIPE, SCENE_CLIFF, SCENE_COTTAGE, SCENE_LAMP } from './config.js';
import { say } from './state.js';

/**
 * Put `state` into the named scene (cover, cliff, lamp or ending; any other
 * name is the cover) and return the scene it staged.
 */
export function stageShot(name, state) {
  state.title = false;
  state.showLabels = true;
  state.shotName = name;
  if (name === 'cliff') {
    state.scene = SCENE_CLIFF;
    state.mara.x = 460;
    state.mara.targetX = 460;
    state.inventory = [ITEM_MATCHES, ITEM_OIL, ITEM_PIPE];
    state.mouse = { x: 825, y: 470, inside: true };
    state.hover = 'tomas';
    say(state, 'TOMAS', 'My pipe’s still in your cottage, I’d wager. Check under the cushions — I always lose things in armchairs.', 0);
    return SCENE_CLIFF;
  }
  if (name === 'lamp') {
    state.scene = SCENE_LAMP;
    state.flags.lampOiled = true;
    state.flags.lampLit = true;
    state.mara.x = 800;
    state.mara.targetX = 800;
    state.inventory = [ITEM_CRANK, ITEM_KEY];
    state.mouse = { x: 875, y: 395, inside: true };
    state.hover = 'lenscrank';
    say(state, 'MARA', 'There she goes! Burning! Now the lens — turn it to the sea!', 0);
    return SCENE_LAMP;
  }
  if (name === 'ending') {
    state.scene = SCENE_LAMP;
    state.flags.lampOiled = true;
    state.flags.lampLit = true;
    state.flags.lensAligned = true;
    state.ending = true;
    state.endingAt = 0;
    state.mara.x = 320;
    state.mara.targetX = 320;
    state.inventory = [];
    state.mouse = { x: -100, y: -100, inside: false };
    return SCENE_LAMP;
  }
  state.scene = SCENE_COTTAGE;
  state.flags.drawerOpen = true;
  state.flags.matchesTaken = true;
  state.flags.oilTaken = true;
  state.mara.x = 640;
  state.mara.targetX = 640;
  state.inventory = [ITEM_MATCHES, ITEM_OIL];
  state.mouse = { x: 225, y: 470, inside: true };
  state.hover = 'drawer';
  say(state, 'MARA', 'The lamp’s been dark all night — and the Gull comes at dawn.', 0);
  return SCENE_COTTAGE;
}
