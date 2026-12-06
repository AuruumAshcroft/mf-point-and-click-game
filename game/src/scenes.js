// The three rooms of the game and everything clickable in them. A hotspot
// is a labelled rectangle with a verb, a place for Mara to stand, and the
// action the puzzles file runs when she gets there. One job: the world.
import {
  ITEM_CRANK,
  ITEM_KEY,
  ITEM_MATCHES,
  ITEM_OIL,
  ITEM_PIPE,
  SCENE_CLIFF,
  SCENE_COTTAGE,
  SCENE_LAMP,
} from './config.js';

/**
 * Hotspot fields: id, label, verb (the cursor word), rect [x, y, w, h],
 * standX (where Mara stops), and kind: 'take' | 'talk' | 'use' | 'go' |
 * 'look'. The verb is what the cursor says will answer back.
 */
export const SCENES = {
  [SCENE_COTTAGE]: {
    name: 'The Keeper’s Cottage',
    exits: [],
    hotspots: [
      { id: 'drawer', label: 'the drawer', verb: 'Open', rect: [150, 420, 150, 130], standX: 225, kind: 'take' },
      { id: 'cupboard', label: 'the cupboard', verb: 'Open', rect: [330, 330, 140, 220], standX: 400, kind: 'take' },
      { id: 'note', label: 'the keeper’s note', verb: 'Read', rect: [540, 430, 90, 60], standX: 585, kind: 'look' },
      { id: 'cushion', label: 'the armchair', verb: 'Search', rect: [700, 430, 170, 120], standX: 785, kind: 'take' },
      { id: 'keyhook', label: 'the brass key', verb: 'Take', rect: [920, 300, 60, 60], standX: 950, kind: 'take' },
      { id: 'window', label: 'the window', verb: 'Look', rect: [1010, 240, 180, 150], standX: 1080, kind: 'look' },
      { id: 'door', label: 'the door out', verb: 'Go out', rect: [1130, 330, 120, 220], standX: 1160, kind: 'go', target: SCENE_CLIFF },
    ],
  },
  [SCENE_CLIFF]: {
    name: 'The Cliff Path',
    exits: [],
    hotspots: [
      { id: 'tomas', label: 'Old Tomas', verb: 'Talk', rect: [760, 380, 130, 186], standX: 700, kind: 'talk' },
      { id: 'lighthouse', label: 'the lighthouse door', verb: 'Open', rect: [990, 300, 150, 266], standX: 1000, kind: 'go', target: SCENE_LAMP },
      { id: 'gull', label: 'the gull', verb: 'Look', rect: [180, 200, 110, 70], standX: 260, kind: 'look' },
      { id: 'signpost', label: 'the signpost', verb: 'Read', rect: [430, 420, 70, 140], standX: 465, kind: 'look' },
      { id: 'rocks', label: 'the rocks below', verb: 'Look', rect: [60, 490, 300, 70], standX: 210, kind: 'look' },
      { id: 'path', label: 'the path back', verb: 'Go back', rect: [1120, 490, 160, 70], standX: 1180, kind: 'go', target: SCENE_COTTAGE },
    ],
  },
  [SCENE_LAMP]: {
    name: 'The Lamp Room',
    exits: [],
    hotspots: [
      { id: 'lamp', label: 'the lamp', verb: 'Use', rect: [520, 180, 240, 260], standX: 640, kind: 'use' },
      { id: 'lenscrank', label: 'the lens crank', verb: 'Turn', rect: [820, 330, 110, 130], standX: 830, kind: 'use' },
      { id: 'seawindow', label: 'the sea window', verb: 'Look', rect: [120, 180, 200, 170], standX: 220, kind: 'look' },
      { id: 'stairs', label: 'the stairs down', verb: 'Go down', rect: [1080, 480, 140, 90], standX: 1120, kind: 'go', target: SCENE_CLIFF },
    ],
  },
};

/** The hotspots of the scene Mara is standing in. */
export function hotspotsOf(scene) {
  return SCENES[scene].hotspots;
}

/** The hotspot whose rectangle holds (x, y), or null. */
export function hotspotAt(scene, x, y) {
  const list = hotspotsOf(scene);
  for (let i = 0; i < list.length; i += 1) {
    const h = list[i];
    const [hx, hy, hw, hh] = h.rect;
    if (x >= hx && x <= hx + hw && y >= hy && y <= hy + hh) return h;
  }
  return null;
}

/** The first hotspot with this id in this scene. */
export function hotspotById(scene, id) {
  return hotspotsOf(scene).find((h) => h.id === id) || null;
}

/** Every item the story ever lets Mara carry, in story order. */
export const ALL_ITEMS = [ITEM_MATCHES, ITEM_OIL, ITEM_KEY, ITEM_PIPE, ITEM_CRANK];
