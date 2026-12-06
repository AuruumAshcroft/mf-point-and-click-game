// Everything the player sees, painted on one canvas with no image files:
// the three rooms, Mara and Tomas, the hotspots, the dialogue bar, the
// inventory strip, the custom cursor, and the title and ending screens.
// One job: the picture.
import {
  FLOOR_Y,
  INVENTORY_HEIGHT,
  INVENTORY_Y,
  ITEM_CRANK,
  ITEM_DEFS,
  ITEM_KEY,
  ITEM_MATCHES,
  ITEM_OIL,
  ITEM_PIPE,
  PALETTE,
  SCENE_CLIFF,
  SCENE_COTTAGE,
  SCENE_LAMP,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from './config.js';
import { hotspotsOf } from './scenes.js';

const GOLD = '#e8b64c';
const CREAM = '#f5e9c8';
const DIALOGUE_BG = 'rgba(12, 10, 18, 0.88)';

/** Round-rectangle path helper (works without ctx.roundRect). */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Wrap `text` into lines that fit `maxWidth` in the current font. */
function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Draw the whole game for this frame. */
export function render(ctx, state) {
  ctx.clearRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  if (state.title) {
    drawTitle(ctx, state);
    return;
  }
  if (state.ending) {
    drawEnding(ctx, state);
    return;
  }
  if (state.scene === SCENE_COTTAGE) drawCottage(ctx, state);
  else if (state.scene === SCENE_CLIFF) drawCliff(ctx, state);
  else drawLampRoom(ctx, state);
  drawHotspots(ctx, state);
  drawMara(ctx, state);
  if (state.scene === SCENE_CLIFF) drawTomas(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  drawCursor(ctx, state);
}

/* ---------------- the cottage ---------------- */

function drawCottage(ctx, state) {
  const wall = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  wall.addColorStop(0, PALETTE.cottageWallTop);
  wall.addColorStop(1, PALETTE.cottageWallBottom);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW_WIDTH, FLOOR_Y);
  // Wooden floor.
  ctx.fillStyle = PALETTE.cottageFloor;
  ctx.fillRect(0, FLOOR_Y, VIEW_WIDTH, INVENTORY_Y - FLOOR_Y);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let x = 0; x < VIEW_WIDTH; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, FLOOR_Y);
    ctx.lineTo(x - 30, INVENTORY_Y);
    ctx.stroke();
  }
  // Fireplace glow, far left.
  const glow = ctx.createRadialGradient(70, 500, 10, 70, 500, 190);
  glow.addColorStop(0, 'rgba(255, 150, 50, 0.55)');
  glow.addColorStop(1, 'rgba(255, 150, 50, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 330, 260, 240);
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(20, 440, 110, 126);
  ctx.fillStyle = '#ff9a2e';
  ctx.beginPath();
  ctx.moveTo(45, 566);
  ctx.quadraticCurveTo(60, 500, 75, 566);
  ctx.quadraticCurveTo(90, 520, 105, 566);
  ctx.closePath();
  ctx.fill();
  // Chest of drawers (the drawer hotspot).
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(150, 420, 150, 146);
  ctx.fillStyle = '#7d5230';
  ctx.fillRect(158, 428, 134, 60);
  ctx.fillRect(158, 496, 134, 62);
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(225, 458, 7, 0, Math.PI * 2);
  ctx.arc(225, 527, 7, 0, Math.PI * 2);
  ctx.fill();
  if (state.flags.drawerOpen) {
    ctx.fillStyle = '#8a5f36';
    ctx.fillRect(170, 440, 110, 26);
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(185, 446, 34, 14);
  }
  // Tall cupboard.
  ctx.fillStyle = '#5a3a20';
  ctx.fillRect(330, 330, 140, 236);
  ctx.fillStyle = '#6e4a2a';
  ctx.fillRect(340, 340, 120, 216);
  ctx.strokeStyle = '#3d2712';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(400, 340);
  ctx.lineTo(400, 556);
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(392, 450, 5, 0, Math.PI * 2);
  ctx.arc(408, 450, 5, 0, Math.PI * 2);
  ctx.fill();
  // Table with the keeper's note.
  ctx.fillStyle = '#4e3018';
  ctx.fillRect(520, 480, 140, 14);
  ctx.fillRect(535, 494, 12, 72);
  ctx.fillRect(633, 494, 12, 72);
  ctx.fillStyle = '#f5e9c8';
  ctx.save();
  ctx.translate(585, 460);
  ctx.rotate(-0.06);
  ctx.fillRect(-32, -18, 64, 40);
  ctx.strokeStyle = '#7a6a4a';
  ctx.lineWidth = 1;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-24, -8 + i * 9);
    ctx.lineTo(24, -8 + i * 9);
    ctx.stroke();
  }
  ctx.restore();
  // Armchair.
  ctx.fillStyle = '#7a2e2e';
  ctx.fillRect(700, 470, 170, 96);
  ctx.fillRect(700, 430, 40, 90);
  ctx.fillRect(830, 430, 40, 90);
  ctx.fillStyle = '#8f3a3a';
  ctx.fillRect(710, 440, 150, 40);
  if (!state.flags.pipeTaken) {
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(770, 452, 26, 10);
  }
  // Brass key on its hook.
  ctx.fillStyle = '#2c1c10';
  ctx.beginPath();
  ctx.arc(950, 310, 8, 0, Math.PI * 2);
  ctx.fill();
  if (!state.flags.keyTaken) drawKeyIcon(ctx, 950, 330, 34);
  // Window with rain and moon.
  ctx.fillStyle = '#1c2a44';
  ctx.fillRect(1010, 240, 180, 150);
  ctx.fillStyle = '#e8e4c8';
  ctx.beginPath();
  ctx.arc(1140, 285, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(180, 200, 230, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i += 1) {
    const rx = 1025 + ((i * 23 + state.time * 60) % 160);
    const ry = 250 + ((i * 31 + state.time * 120) % 130);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 6, ry + 16);
    ctx.stroke();
  }
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 6;
  ctx.strokeRect(1010, 240, 180, 150);
  ctx.beginPath();
  ctx.moveTo(1100, 240);
  ctx.lineTo(1100, 390);
  ctx.moveTo(1010, 315);
  ctx.lineTo(1190, 315);
  ctx.stroke();
  // The door out.
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(1130, 330, 120, 236);
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(1140, 340, 100, 216);
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(1228, 450, 6, 0, Math.PI * 2);
  ctx.fill();
  // Rug.
  ctx.fillStyle = '#5e2f2f';
  ctx.beginPath();
  ctx.ellipse(640, 600, 260, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 600, 230, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
}

/* ---------------- the cliff path ---------------- */

function drawCliff(ctx, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, PALETTE.cliffSkyTop);
  sky.addColorStop(1, PALETTE.cliffSkyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, 430);
  // Moon and scudding cloud.
  ctx.fillStyle = '#e8e4c8';
  ctx.beginPath();
  ctx.arc(180, 110, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(200, 210, 230, 0.25)';
  const cloudX = (state.time * 12) % 1400 - 100;
  ctx.beginPath();
  ctx.ellipse(cloudX, 90, 130, 26, 0, 0, Math.PI * 2);
  ctx.ellipse(cloudX + 90, 105, 100, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  // The sea.
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(0, 420, VIEW_WIDTH, 146);
  ctx.strokeStyle = 'rgba(220, 235, 250, 0.5)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i += 1) {
    const wy = 445 + i * 22;
    ctx.beginPath();
    for (let x = 0; x <= VIEW_WIDTH; x += 40) {
      const y = wy + Math.sin(x / 90 + state.time * 2 + i) * 4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // Rain streaks.
  ctx.strokeStyle = 'rgba(190, 205, 230, 0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 26; i += 1) {
    const rx = (i * 97 + state.time * 260) % 1320 - 20;
    const ry = (i * 53 + state.time * 480) % 560;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 8, ry + 22);
    ctx.stroke();
  }
  // The lighthouse tower, striped, with its dark lamp room.
  ctx.fillStyle = '#d8d2c0';
  ctx.beginPath();
  ctx.moveTo(1000, 566);
  ctx.lineTo(1020, 130);
  ctx.lineTo(1110, 130);
  ctx.lineTo(1130, 566);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a2f2f';
  ctx.beginPath();
  ctx.moveTo(1008, 420);
  ctx.lineTo(1014, 330);
  ctx.lineTo(1116, 330);
  ctx.lineTo(1122, 420);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1016, 230);
  ctx.lineTo(1020, 160);
  ctx.lineTo(1110, 160);
  ctx.lineTo(1114, 230);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#20242e';
  ctx.fillRect(1015, 92, 100, 44);
  ctx.fillStyle = state.flags.lampLit ? '#ffd76a' : '#3a3f4a';
  ctx.fillRect(1025, 100, 80, 28);
  ctx.fillStyle = '#20242e';
  ctx.beginPath();
  ctx.moveTo(1005, 92);
  ctx.lineTo(1065, 60);
  ctx.lineTo(1125, 92);
  ctx.closePath();
  ctx.fill();
  // Door in the tower base.
  ctx.fillStyle = '#2c1c10';
  ctx.fillRect(1030, 470, 70, 96);
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(1090, 520, 5, 0, Math.PI * 2);
  ctx.fill();
  // Rocks below.
  ctx.fillStyle = '#2a2f3a';
  ctx.beginPath();
  ctx.moveTo(0, 566);
  ctx.lineTo(120, 500);
  ctx.lineTo(240, 540);
  ctx.lineTo(360, 510);
  ctx.lineTo(420, 566);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8f0f8';
  ctx.beginPath();
  ctx.ellipse(150, 552, 90, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(300, 548, 70, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // The cliff path.
  ctx.fillStyle = '#4a3a28';
  ctx.fillRect(0, 566, VIEW_WIDTH, INVENTORY_Y - FLOOR_Y);
  ctx.fillStyle = '#5a4a34';
  ctx.beginPath();
  ctx.ellipse(640, 600, 480, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Signpost.
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(460, 430, 12, 136);
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(425, 420, 84, 34);
  ctx.fillStyle = CREAM;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LIGHT', 467, 434);
  ctx.fillText('▲', 467, 449);
  // The gull.
  ctx.strokeStyle = '#f0f0e8';
  ctx.lineWidth = 4;
  const gx = 235 + Math.sin(state.time * 0.7) * 14;
  const gy = 235 + Math.cos(state.time * 0.9) * 8;
  ctx.beginPath();
  ctx.moveTo(gx - 26, gy);
  ctx.quadraticCurveTo(gx - 8, gy - 12, gx, gy);
  ctx.quadraticCurveTo(gx + 8, gy - 12, gx + 26, gy);
  ctx.stroke();
  // Path-back arrow, bottom right.
  ctx.fillStyle = 'rgba(20, 16, 24, 0.6)';
  roundRect(ctx, 1120, 588, 150, 44, 8);
  ctx.fill();
  ctx.fillStyle = CREAM;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('◀ BACK TO COTTAGE', 1195, 615);
}

/* ---------------- the lamp room ---------------- */

function drawLampRoom(ctx, state) {
  const wall = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  wall.addColorStop(0, '#241d2e');
  wall.addColorStop(1, PALETTE.lampWall);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW_WIDTH, FLOOR_Y);
  ctx.fillStyle = '#332839';
  ctx.fillRect(0, FLOOR_Y, VIEW_WIDTH, INVENTORY_Y - FLOOR_Y);
  // Arched sea window.
  ctx.fillStyle = '#1c2a44';
  ctx.beginPath();
  ctx.moveTo(120, 350);
  ctx.lineTo(120, 230);
  ctx.quadraticCurveTo(220, 150, 320, 230);
  ctx.lineTo(320, 350);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(200, 215, 235, 0.4)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const rx = 140 + ((i * 37 + state.time * 90) % 160);
    const ry = 200 + ((i * 29 + state.time * 150) % 130);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 14);
    ctx.stroke();
  }
  ctx.strokeStyle = '#17121e';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(120, 350);
  ctx.lineTo(120, 230);
  ctx.quadraticCurveTo(220, 150, 320, 230);
  ctx.lineTo(320, 350);
  ctx.closePath();
  ctx.stroke();
  // The great lamp: brass base, glass dome, lens rings.
  const lit = state.flags.lampLit;
  if (lit) {
    const glow = ctx.createRadialGradient(640, 300, 20, 640, 300, 330);
    glow.addColorStop(0, 'rgba(255, 205, 90, 0.5)');
    glow.addColorStop(1, 'rgba(255, 205, 90, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(300, 0, 680, 640);
  }
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(580, 430, 120, 40);
  ctx.fillRect(600, 460, 80, 106);
  ctx.fillStyle = '#6e5220';
  ctx.fillRect(560, 380, 160, 54);
  const glass = ctx.createLinearGradient(520, 180, 760, 180);
  glass.addColorStop(0, lit ? '#ffe9a8' : '#9fb4c8');
  glass.addColorStop(0.5, lit ? '#ffd76a' : '#c8d8e8');
  glass.addColorStop(1, lit ? '#ffbe3d' : '#8aa4ba');
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.moveTo(520, 380);
  ctx.quadraticCurveTo(520, 200, 640, 180);
  ctx.quadraticCurveTo(760, 200, 760, 380);
  ctx.closePath();
  ctx.fill();
  // Fresnel lens rings.
  ctx.strokeStyle = lit ? 'rgba(120, 70, 0, 0.55)' : 'rgba(40, 60, 80, 0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.ellipse(640, 290, 40 + i * 26, 78 - i * 8, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (lit) {
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.arc(640, 290, 26, 0, Math.PI * 2);
    ctx.fill();
    // The beam, when the lens is aimed.
    if (state.flags.lensAligned) {
      const beam = ctx.createLinearGradient(640, 290, 220, 290);
      beam.addColorStop(0, 'rgba(255, 230, 140, 0.55)');
      beam.addColorStop(1, 'rgba(255, 230, 140, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(640, 270);
      ctx.lineTo(220, 210);
      ctx.lineTo(220, 350);
      ctx.lineTo(640, 310);
      ctx.closePath();
      ctx.fill();
    }
  }
  // Lens crank wheel on the wall.
  ctx.strokeStyle = '#5a4a34';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(875, 395, 42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(875, 353);
  ctx.lineTo(875, 437);
  ctx.moveTo(833, 395);
  ctx.lineTo(917, 395);
  ctx.stroke();
  ctx.fillStyle = '#8a6a2a';
  ctx.beginPath();
  ctx.arc(875, 395, 10, 0, Math.PI * 2);
  ctx.fill();
  if (state.flags.lensAligned) {
    ctx.fillStyle = GOLD;
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('AIMED AT THE SEA', 875, 470);
  }
  // Stairs down.
  ctx.fillStyle = '#241d2e';
  ctx.fillRect(1080, 480, 140, 86);
  ctx.fillStyle = '#3a2f45';
  for (let i = 0; i < 4; i += 1) ctx.fillRect(1080 + i * 10, 500 + i * 16, 140 - i * 10, 10);
}

/* ---------------- people ---------------- */

/** Mara: a small figure in a red coat, read by silhouette, bobbing as she walks. */
function drawMara(ctx, state) {
  const m = state.mara;
  const bob = m.walking ? Math.abs(Math.sin(m.step * 10)) * 4 : 0;
  const x = m.x;
  const y = FLOOR_Y - bob;
  // Legs.
  ctx.strokeStyle = '#2c2018';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  const swing = m.walking ? Math.sin(m.step * 10) * 10 : 0;
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 34);
  ctx.lineTo(x - 6 + swing, y);
  ctx.moveTo(x + 4, y - 34);
  ctx.lineTo(x + 6 - swing, y);
  ctx.stroke();
  // Red coat.
  ctx.fillStyle = '#a33327';
  ctx.beginPath();
  ctx.moveTo(x - 20, y - 34);
  ctx.lineTo(x - 14, y - 82);
  ctx.lineTo(x + 14, y - 82);
  ctx.lineTo(x + 20, y - 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7e241b';
  ctx.fillRect(x - 20, y - 40, 40, 6);
  // Head and hair.
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath();
  ctx.arc(x, y - 96, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2418';
  ctx.beginPath();
  ctx.arc(x, y - 100, 13, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 13, y - 102, 5, 22);
  ctx.fillRect(x + 8, y - 102, 5, 22);
  // Hooded lamp-light halo when she carries the light's hope: a soft rim.
  ctx.strokeStyle = 'rgba(232, 182, 76, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y - 96, 17, 0, Math.PI * 2);
  ctx.stroke();
}

/** Old Tomas: blue coat, white beard, flat cap, leaning on his stick. */
function drawTomas(ctx, state) {
  const x = 825;
  const y = FLOOR_Y;
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 34, y - 96);
  ctx.lineTo(x + 38, y);
  ctx.stroke();
  // Blue coat.
  ctx.fillStyle = '#2e4a6b';
  ctx.beginPath();
  ctx.moveTo(x - 24, y);
  ctx.lineTo(x - 18, y - 92);
  ctx.lineTo(x + 18, y - 92);
  ctx.lineTo(x + 24, y);
  ctx.closePath();
  ctx.fill();
  // Head, beard, cap.
  ctx.fillStyle = '#e8c8a0';
  ctx.beginPath();
  ctx.arc(x, y - 106, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e8e0';
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 100);
  ctx.quadraticCurveTo(x, y - 74, x + 12, y - 100);
  ctx.quadraticCurveTo(x, y - 88, x - 12, y - 100);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2e4a6b';
  ctx.beginPath();
  ctx.arc(x, y - 114, 14, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 16, y - 118, 32, 5);
  // A small wave when Mara has his pipe back.
  if (state.flags.pipeGiven) {
    ctx.strokeStyle = '#e8c8a0';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 16, y - 84);
    ctx.lineTo(x + 34, y - 108 + Math.sin(state.time * 3) * 4);
    ctx.stroke();
  }
}

/* ---------------- hotspots, dialogue, inventory, cursor ---------------- */

function drawHotspots(ctx, state) {
  const list = hotspotsOf(state.scene);
  for (const h of list) {
    const [hx, hy, hw, hh] = h.rect;
    const hovered = state.hover === h.id;
    const labelled = state.showLabels || hovered;
    if (hovered) {
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(hx, hy, hw, hh);
      ctx.setLineDash([]);
    }
    if (labelled) {
      const cx = hx + hw / 2;
      const cy = hy - 14;
      ctx.font = 'bold 15px Georgia, serif';
      const label = h.label;
      const w = ctx.measureText(label).width + 20;
      ctx.fillStyle = 'rgba(12, 10, 18, 0.85)';
      roundRect(ctx, cx - w / 2, cy - 16, w, 24, 6);
      ctx.fill();
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = CREAM;
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, cy + 1);
      ctx.fillStyle = GOLD;
      ctx.beginPath();
      ctx.arc(cx, hy + hh / 2, 3.5 + Math.sin(state.time * 4) * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawDialogue(ctx, state) {
  if (!state.dialogue) return;
  const { speaker, text } = state.dialogue;
  ctx.fillStyle = DIALOGUE_BG;
  roundRect(ctx, 40, 540, VIEW_WIDTH - 80, 92, 12);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(speaker, 62, 568);
  ctx.fillStyle = CREAM;
  ctx.font = '20px Georgia, serif';
  const lines = wrapText(ctx, text, VIEW_WIDTH - 160);
  lines.slice(0, 2).forEach((line, i) => ctx.fillText(line, 62, 596 + i * 26));
}

function drawInventory(ctx, state) {
  ctx.fillStyle = '#1d1610';
  ctx.fillRect(0, INVENTORY_Y, VIEW_WIDTH, INVENTORY_HEIGHT);
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(0, INVENTORY_Y, VIEW_WIDTH, 3);
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('POCKETS', 20, INVENTORY_Y + 46);
  const slotSize = 56;
  state.inventory.forEach((item, i) => {
    const x = 120 + i * 72;
    const y = INVENTORY_Y + 12;
    const selected = state.selected === item;
    ctx.fillStyle = selected ? '#4a3416' : '#2c2118';
    roundRect(ctx, x, y, slotSize, slotSize, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? GOLD : '#5a4632';
    ctx.lineWidth = selected ? 3 : 1;
    ctx.stroke();
    drawItemIcon(ctx, item, x + slotSize / 2, y + slotSize / 2, 40);
    if (selected) {
      ctx.fillStyle = CREAM;
      ctx.font = '15px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(ITEM_DEFS[item].name, 120 + state.inventory.length * 72 + 12, INVENTORY_Y + 34);
      ctx.fillStyle = '#b8a888';
      ctx.font = '13px Georgia, serif';
      const blurb = wrapText(ctx, ITEM_DEFS[item].blurb, 420);
      blurb.slice(0, 2).forEach((line, j) => ctx.fillText(line, 120 + state.inventory.length * 72 + 12, INVENTORY_Y + 54 + j * 16));
    }
  });
  // Hint line, right side.
  ctx.fillStyle = '#8a7a62';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Click a hotspot to walk there · Click an object, then a hotspot, to use it', VIEW_WIDTH - 20, INVENTORY_Y + 46);
}

/** The little picture of an inventory object, drawn with shapes. */
export function drawItemIcon(ctx, item, cx, cy, size) {
  const s = size / 40;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  if (item === ITEM_MATCHES) {
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(-14, -10, 28, 20);
    ctx.fillStyle = '#f5e9c8';
    ctx.fillRect(-14, -3, 28, 6);
    ctx.fillStyle = '#2c2018';
    ctx.fillRect(8, -14, 4, 8);
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.arc(10, -16, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (item === ITEM_OIL) {
    ctx.fillStyle = '#3a3f4a';
    ctx.fillRect(-12, -8, 22, 22);
    ctx.fillStyle = '#565d68';
    ctx.beginPath();
    ctx.moveTo(10, -8);
    ctx.lineTo(18, -16);
    ctx.lineTo(18, -6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a6a2a';
    ctx.fillRect(-6, -14, 12, 6);
    ctx.fillStyle = '#e8b64c';
    ctx.fillRect(-8, 2, 14, 6);
  } else if (item === ITEM_KEY) {
    drawKeyIcon(ctx, 0, 0, 34);
  } else if (item === ITEM_PIPE) {
    ctx.strokeStyle = '#5a3a1a';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, 6);
    ctx.lineTo(10, 6);
    ctx.lineTo(14, -4);
    ctx.stroke();
    ctx.fillStyle = '#3a2410';
    ctx.beginPath();
    ctx.arc(15, -8, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a8a8a';
    ctx.beginPath();
    ctx.arc(15, -9, 6, Math.PI, Math.PI * 2);
    ctx.fill();
  } else if (item === ITEM_CRANK) {
    ctx.strokeStyle = '#8a8a96';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, -12);
    ctx.lineTo(12, -12);
    ctx.lineTo(12, 10);
    ctx.stroke();
    ctx.fillStyle = '#c8a03a';
    ctx.beginPath();
    ctx.arc(-12, -12, 6, 0, Math.PI * 2);
    ctx.arc(12, 10, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** A brass key, used both in the cottage wall and the inventory. */
function drawKeyIcon(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.6);
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(-10, 0, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-6, -2, 20, 4);
  ctx.fillRect(10, -2, 3, 8);
  ctx.fillRect(14, -2, 3, 6);
  ctx.restore();
}

/* ---------------- cursor, title, ending ---------------- */

function drawCursor(ctx, state) {
  if (!state.mouse.inside) return;
  const { x, y } = state.mouse;
  let label = null;
  if (state.hover) {
    const h = hotspotsOf(state.scene).find((item) => item.id === state.hover);
    if (h) {
      label = state.selected
        ? `Use ${ITEM_DEFS[state.selected].name} on ${h.label}`
        : `${h.verb} ${h.label}`;
    }
  } else if (state.selected) {
    label = `Use ${ITEM_DEFS[state.selected].name}`;
  }
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(x, y, 2.5, 0, Math.PI * 2);
  ctx.fill();
  if (label) {
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(label).width + 18;
    ctx.fillStyle = 'rgba(12, 10, 18, 0.9)';
    roundRect(ctx, x + 14, y - 26, w, 24, 6);
    ctx.fill();
    ctx.fillStyle = CREAM;
    ctx.textAlign = 'left';
    ctx.fillText(label, x + 23, y - 9);
  }
}

function drawTitle(ctx, state) {
  ctx.fillStyle = '#12100e';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  // The lighthouse, dark against a storm sky, its beam sweeping.
  const sky = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
  sky.addColorStop(0, '#1c2438');
  sky.addColorStop(1, '#0e1118');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  const sweep = Math.sin(state.time * 0.5) * 0.5;
  const beam = ctx.createLinearGradient(640, 200, 200 + sweep * 200, 260);
  beam.addColorStop(0, 'rgba(255, 230, 140, 0.35)');
  beam.addColorStop(1, 'rgba(255, 230, 140, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(640, 200);
  ctx.lineTo(150 + sweep * 200, 120);
  ctx.lineTo(150 + sweep * 200, 330);
  ctx.lineTo(640, 230);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d8d2c0';
  ctx.beginPath();
  ctx.moveTo(610, 560);
  ctx.lineTo(622, 180);
  ctx.lineTo(658, 180);
  ctx.lineTo(670, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#20242e';
  ctx.fillRect(616, 150, 48, 34);
  ctx.fillStyle = '#3a3f4a';
  ctx.fillRect(622, 156, 36, 22);
  ctx.fillStyle = '#1d1610';
  ctx.fillRect(0, 560, VIEW_WIDTH, 160);
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LAST LIGHT', 640, 330);
  ctx.fillText('OF GULL ROCK', 640, 395);
  ctx.fillStyle = CREAM;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('A point-and-click tale of one dark lamp, one storm, and one stubborn apprentice.', 640, 445);
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 20px Georgia, serif';
  const pulse = 0.6 + Math.sin(state.time * 3) * 0.4;
  ctx.globalAlpha = pulse;
  ctx.fillText('— CLICK TO BEGIN —', 640, 505);
  ctx.globalAlpha = 1;
}

/** The ending: a screen of its own — the lighthouse, its beam sweeping the
 *  sea, Mara watching from the cliff, and the news that the Gull is safe. */
function drawEnding(ctx, state) {
  ctx.fillStyle = '#0b0e15';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  const sky = ctx.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, '#1c2438');
  sky.addColorStop(1, '#0e1118');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, 560);
  ctx.fillStyle = '#e8e4c8';
  ctx.beginPath();
  ctx.arc(180, 110, 30, 0, Math.PI * 2);
  ctx.fill();
  // The sea.
  ctx.fillStyle = '#22384f';
  ctx.fillRect(0, 420, VIEW_WIDTH, 140);
  ctx.strokeStyle = 'rgba(220, 235, 250, 0.4)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    const wy = 445 + i * 24;
    ctx.beginPath();
    for (let x = 0; x <= VIEW_WIDTH; x += 40) {
      const y = wy + Math.sin(x / 90 + state.time * 2 + i) * 4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // The lighthouse, lit at last, its beam sweeping out to sea.
  const lampX = 1030;
  const lampY = 210;
  const sweep = Math.sin(state.time * 0.4) * 40;
  const beam = ctx.createLinearGradient(lampX, lampY, 120, lampY + sweep);
  beam.addColorStop(0, 'rgba(255, 230, 140, 0.6)');
  beam.addColorStop(1, 'rgba(255, 230, 140, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(lampX, lampY - 14);
  ctx.lineTo(120, lampY - 90 + sweep);
  ctx.lineTo(120, lampY + 90 + sweep);
  ctx.lineTo(lampX, lampY + 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d8d2c0';
  ctx.beginPath();
  ctx.moveTo(1000, 560);
  ctx.lineTo(1012, 180);
  ctx.lineTo(1048, 180);
  ctx.lineTo(1060, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a2f2f';
  ctx.fillRect(1006, 380, 48, 80);
  ctx.fillStyle = '#20242e';
  ctx.fillRect(1008, 150, 44, 34);
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(1014, 156, 32, 22);
  ctx.fillStyle = '#20242e';
  ctx.beginPath();
  ctx.moveTo(1002, 150);
  ctx.lineTo(1030, 128);
  ctx.lineTo(1058, 150);
  ctx.closePath();
  ctx.fill();
  // Mara, watching from the cliff.
  drawMara(ctx, state);
  // The news, on the left where the beam does not cross it.
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 46px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LIGHT IS BACK', 460, 300);
  ctx.fillStyle = CREAM;
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Oil, flame, lens — Mara did it all before dawn.', 460, 350);
  ctx.fillText('Out at sea, the Gull turns toward the light, and comes home safe.', 460, 384);
  const againText = '— CLICK TO PLAY AGAIN —';
  const againW = ctx.measureText(againText).width + 28;
  ctx.fillStyle = 'rgba(12, 10, 18, 0.9)';
  roundRect(ctx, 460 - againW / 2, 430, againW, 32, 8);
  ctx.fill();
  ctx.fillStyle = '#e8b64c';
  const pulse = 0.65 + Math.sin(state.time * 3) * 0.35;
  ctx.globalAlpha = pulse;
  ctx.fillText(againText, 460, 452);
  ctx.globalAlpha = 1;
}
