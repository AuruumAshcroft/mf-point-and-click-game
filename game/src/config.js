// Shared constants for The Last Light of Gull Rock: canvas size, colours,
// inventory item definitions and the walk speed. One job: numbers and names.
export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 720;
export const FLOOR_Y = 566;
export const INVENTORY_Y = 640;
export const INVENTORY_HEIGHT = 80;
export const WALK_SPEED = 300;
export const MARA_ARRIVE = 6;

/** Item ids in the order they first appear in the story. */
export const ITEM_MATCHES = 'matches';
export const ITEM_OIL = 'oil';
export const ITEM_KEY = 'key';
export const ITEM_PIPE = 'pipe';
export const ITEM_CRANK = 'crank';

/** What each inventory object is called and what it looks like in one line. */
export const ITEM_DEFS = {
  [ITEM_MATCHES]: { name: 'Matches', blurb: 'A box of matches. Dry, thank the saints.' },
  [ITEM_OIL]: { name: 'Oil Can', blurb: 'Lamp oil. Half full — enough for one long night.' },
  [ITEM_KEY]: { name: 'Brass Key', blurb: 'The keeper’s brass key, worn smooth by years.' },
  [ITEM_PIPE]: { name: 'Pipe', blurb: 'Tomas’s pipe. He’d lose his own head if it weren’t screwed on.' },
  [ITEM_CRANK]: { name: 'Crank Handle', blurb: 'A crank handle that fits the lens housing.' },
};

/** Scene ids. */
export const SCENE_COTTAGE = 'cottage';
export const SCENE_CLIFF = 'cliff';
export const SCENE_LAMP = 'lamp';

/** Warm cottage palette, storm-cliff palette and lamp-room palette. */
export const PALETTE = {
  cottageWallTop: '#7a5230',
  cottageWallBottom: '#4a2f1c',
  cottageFloor: '#5d3d24',
  cliffSkyTop: '#1c2438',
  cliffSkyBottom: '#4a5a78',
  sea: '#22384f',
  lampWall: '#3a2f45',
};
