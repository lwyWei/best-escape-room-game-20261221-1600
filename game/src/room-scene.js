// The room in a single frame: bookshelf, clue painting, stopped clock, desk with
// dial lock, keypad safe and the three-lock door — all visible at once.
import { fillRound, strokeRound, text, plaque, drawPadlockIcon } from './draw.js';
import { ROOM_W, ROOM_H } from './state.js';

export const HOTSPOTS = [
  { id: 'books', x: 52, y: 150, w: 170, h: 330, label: 'Bookshelf' },
  { id: 'painting', x: 300, y: 128, w: 300, h: 205, label: 'Painting — clue in plain sight' },
  { id: 'clock', x: 648, y: 118, w: 132, h: 190, label: 'Stopped clock' },
  { id: 'dial', x: 300, y: 430, w: 330, h: 118, label: 'Desk drawer — dial lock' },
  { id: 'keypad', x: 690, y: 392, w: 190, h: 168, label: 'Wall safe — keypad lock' },
  { id: 'door', x: 1010, y: 118, w: 205, h: 452, label: 'Door — final lock' },
  { id: 'cat', x: 640, y: 532, w: 125, h: 66, label: 'The study cat' },
  { id: 'plant', x: 880, y: 470, w: 105, h: 105, label: 'Plant pot' },
  { id: 'rug', x: 360, y: 545, w: 430, h: 48, label: 'Rug' },
  { id: 'lamp', x: 238, y: 360, w: 70, h: 150, label: 'Lamp' },
];

function drawWallAndFloor(ctx, state) {
  const wall = ctx.createLinearGradient(0, 0, 0, 520);
  wall.addColorStop(0, '#274b52');
  wall.addColorStop(0.7, '#1d3a41');
  wall.addColorStop(1, '#173038');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, ROOM_W, 528);
  // wall panels
  ctx.strokeStyle = 'rgba(217,179,108,0.20)';
  ctx.lineWidth = 2;
  for (let x = 40; x < ROOM_W; x += 160) ctx.strokeRect(x, 92, 132, 400);
  ctx.fillStyle = '#12262d';
  ctx.fillRect(0, 500, ROOM_W, 28);
  // wooden floor in perspective
  const floor = ctx.createLinearGradient(0, 528, 0, ROOM_H);
  floor.addColorStop(0, '#6d4a2f');
  floor.addColorStop(1, '#4a2f1d');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 528, ROOM_W, ROOM_H - 528);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  for (let i = 0; i <= 12; i++) {
    ctx.beginPath();
    ctx.moveTo(640 + (i - 6) * 70, 528);
    ctx.lineTo(640 + (i - 6) * 150, ROOM_H);
    ctx.stroke();
  }
  for (let y = 552; y < ROOM_H; y += 34) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(ROOM_W, y); ctx.stroke();
  }
  if (state.lampOn) {
    const glow = ctx.createRadialGradient(272, 380, 10, 272, 380, 340);
    glow.addColorStop(0, 'rgba(255,214,140,0.34)');
    glow.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 60, 700, 560);
  }
}

function drawBookshelf(ctx) {
  fillRound(ctx, 52, 150, 170, 330, 8, '#4a3120');
  strokeRound(ctx, 52, 150, 170, 330, 8, '#d9b36c', 2);
  const colors = ['#b5524a', '#d9a441', '#4a7d8c', '#6a8c4f', '#7d5ba6', '#c46a8a', '#4f6fb5', '#a67c52'];
  for (let shelf = 0; shelf < 4; shelf++) {
    const y = 168 + shelf * 80;
    let x = 66;
    for (let b = 0; b < 7; b++) {
      const w = 16 + ((shelf * 7 + b * 13) % 9);
      const h = 52 + ((shelf + b * 5) % 12);
      fillRound(ctx, x, y + 62 - h, w, h, 2, colors[(shelf * 3 + b) % colors.length]);
      ctx.fillStyle = 'rgba(255,240,200,0.75)';
      ctx.fillRect(x + 3, y + 70 - h, w - 6, 3);
      x += w + 3;
      if (x > 198) break;
    }
    ctx.fillStyle = '#5d3d26';
    ctx.fillRect(58, y + 62, 158, 8);
  }
  plaque(ctx, 137, 486, 'BOOKSHELF');
}

function drawCluePainting(ctx) {
  // The clue hidden in plain sight: 3 stars, 1 moon, 8 waves.
  fillRound(ctx, 300, 128, 300, 205, 8, '#8a6a35');
  fillRound(ctx, 312, 140, 276, 181, 5, '#10283e');
  const sky = ctx.createLinearGradient(0, 140, 0, 321);
  sky.addColorStop(0, '#16324e');
  sky.addColorStop(1, '#0d2036');
  ctx.fillStyle = sky;
  ctx.fillRect(312, 140, 276, 181);
  // exactly 3 bright stars
  [[360, 176], [450, 162], [540, 188]].forEach(([x, y]) => {
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 6 : 15;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  });
  // exactly 1 moon
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath(); ctx.arc(450, 218, 27, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#16324e';
  ctx.beginPath(); ctx.arc(464, 210, 23, 0, Math.PI * 2); ctx.fill();
  // exactly 8 waves
  ctx.strokeStyle = '#7fc4c9';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const x = 332 + i * 33;
    ctx.beginPath();
    ctx.arc(x + 12, 292, 13, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  text(ctx, '“Count what the night keeps.”', 450, 346, 15, '#f3d9a0', 'center', 'italic 600');
  plaque(ctx, 450, 356, 'CLUE IN PLAIN SIGHT');
}

function drawStoppedClock(ctx, now = 0) {
  fillRound(ctx, 660, 118, 108, 178, 14, '#4a3120');
  strokeRound(ctx, 660, 118, 108, 178, 14, '#d9b36c', 2);
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath(); ctx.arc(714, 172, 42, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(714, 172, 42, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    text(ctx, String(i === 0 ? 12 : i), 714 + Math.sin(a) * 32, 172 - Math.cos(a) * 32, 11, '#26313a', 'center', '800', 'system-ui, sans-serif');
  }
  // hands stopped at 7:24
  ctx.strokeStyle = '#26313a'; ctx.lineCap = 'round';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(714, 172);
  ctx.lineTo(714 + Math.sin((7.4 / 12) * Math.PI * 2) * 24, 172 - Math.cos((7.4 / 12) * Math.PI * 2) * 24); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(714, 172);
  ctx.lineTo(714 + Math.sin((24 / 60) * Math.PI * 2) * 34, 172 - Math.cos((24 / 60) * Math.PI * 2) * 34); ctx.stroke();
  // pendulum, still swinging though the hands stopped
  const swing = Math.sin(now / 620) * 16;
  ctx.strokeStyle = '#d9b36c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(714, 222); ctx.lineTo(714 + swing, 268); ctx.stroke();
  ctx.fillStyle = '#d9b36c';
  ctx.beginPath(); ctx.arc(714 + swing, 274, 11, 0, Math.PI * 2); ctx.fill();
  plaque(ctx, 714, 300, 'CLOCK · 7:24');
}

function drawDeskDialLock(ctx, state) {
  fillRound(ctx, 290, 420, 350, 22, 6, '#6d4a2f');
  fillRound(ctx, 306, 442, 318, 104, 8, '#54382a');
  strokeRound(ctx, 306, 442, 318, 104, 8, '#d9b36c', 1.5);
  // drawer front
  fillRound(ctx, 330, 458, 270, 72, 8, state.locks.dialLock ? '#3d5a45' : '#65452f');
  strokeRound(ctx, 330, 458, 270, 72, 8, '#2c1c12', 2);
  // three dial wheels on the drawer
  state.dial.forEach((digit, i) => {
    const x = 392 + i * 58;
    ctx.fillStyle = '#e8e2d4';
    ctx.beginPath(); ctx.arc(x, 494, 24, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, 494, 24, 0, Math.PI * 2); ctx.stroke();
    text(ctx, String(digit), x, 495, 26, '#26313a', 'center', '800', 'system-ui, sans-serif');
  });
  drawPadlockIcon(ctx, 566, 492, 0.85, state.locks.dialLock);
  // desk clutter: papers, ink, gears
  fillRound(ctx, 330, 398, 74, 24, 3, '#f3e5c3');
  text(ctx, '✎ notes', 367, 411, 12, '#6b5636', 'center', '700', 'system-ui, sans-serif');
  ctx.strokeStyle = '#d9b36c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(588, 408, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(612, 414, 10, 0, Math.PI * 2); ctx.stroke();
  plaque(ctx, 465, 518, state.locks.dialLock ? '✓ DIAL LOCK OPEN' : 'LOCK 1 · DIAL DRAWER', state.locks.dialLock);
}

function drawKeypadSafe(ctx, state) {
  fillRound(ctx, 690, 392, 190, 168, 12, '#2e3d45');
  strokeRound(ctx, 690, 392, 190, 168, 12, '#9fb4ba', 3);
  fillRound(ctx, 706, 408, 158, 136, 10, '#24333b');
  strokeRound(ctx, 706, 408, 158, 136, 10, 'rgba(217,179,108,0.7)', 2);
  // mini keypad grid, readable in the room frame
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const label = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'][r * 3 + c];
      const x = 728 + c * 42;
      const y = 452 + r * 24;
      fillRound(ctx, x, y, 34, 19, 5, '#3d5563');
      text(ctx, label, x + 17, y + 10, 12, '#eaffff', 'center', '800', 'system-ui, sans-serif');
    }
  }
  fillRound(ctx, 726, 420, 118, 24, 5, state.locks.keypadLock ? '#2e7d4f' : '#10181d');
  text(ctx, state.locks.keypadLock ? 'OPEN ✓' : '• • • •', 785, 433, 15, state.locks.keypadLock ? '#eafff0' : '#8fe3ae', 'center', '800', 'ui-monospace, monospace');
  drawPadlockIcon(ctx, 852, 430, 0.62, state.locks.keypadLock, '#cfd8dc');
  plaque(ctx, 785, 530, state.locks.keypadLock ? '✓ KEYPAD SAFE OPEN' : 'LOCK 2 · KEYPAD SAFE', state.locks.keypadLock);
}

function drawDoor(ctx, state) {
  fillRound(ctx, 1006, 110, 214, 462, 10, '#3a281a');
  fillRound(ctx, 1020, 124, 186, 434, 8, state.locks.doorLock ? '#7a5a36' : '#5d3d26');
  strokeRound(ctx, 1020, 124, 186, 434, 8, '#d9b36c', 2);
  [150, 300].forEach((y) => {
    strokeRound(ctx, 1044, y, 138, 118, 8, 'rgba(0,0,0,0.4)', 3);
    strokeRound(ctx, 1056, y + 12, 114, 94, 6, 'rgba(255,230,180,0.25)', 2);
  });
  // three lock badges down the door edge
  const badges = [
    ['1 DIAL', state.locks.dialLock],
    ['2 KEYPAD', state.locks.keypadLock],
    ['3 KEY', state.locks.doorLock],
  ];
  badges.forEach(([label, open], i) => {
    const y = 176 + i * 62;
    fillRound(ctx, 1036, y, 104, 34, 17, open ? 'rgba(46,125,79,0.95)' : 'rgba(12,20,24,0.88)');
    strokeRound(ctx, 1036, y, 104, 34, 17, open ? '#8fe3ae' : '#d9b36c', 1.5);
    text(ctx, `${open ? '✓' : '🔒'} ${label}`, 1088, y + 18, 13, open ? '#eafff0' : '#f3d9a0', 'center', '800', 'system-ui, sans-serif');
  });
  // handle + keyhole
  ctx.fillStyle = '#d9b36c';
  ctx.beginPath(); ctx.arc(1176, 356, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(1146, 350, 32, 11);
  drawPadlockIcon(ctx, 1176, 408, 1.05, state.locks.doorLock);
  text(ctx, state.locks.doorLock ? 'ESCAPE →' : 'EXIT', 1113, 512, 24, state.locks.doorLock ? '#8fe3ae' : '#f3d9a0', 'center', '800', 'Georgia, serif');
  plaque(ctx, 1113, 578, state.locks.doorLock ? '✓ DOOR OPEN — ESCAPE!' : 'LOCK 3 · BRASS-KEY DOOR', state.locks.doorLock);
}

function drawPlantRugLamp(ctx, state, now = 0) {
  // rug (note hidden underneath)
  ctx.fillStyle = state.rugLifted ? '#7a3b3b' : '#8c4444';
  ctx.beginPath();
  ctx.moveTo(400, 548); ctx.lineTo(760, 548); ctx.lineTo(810, 594); ctx.lineTo(350, 594);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d9b36c'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = 'rgba(243,217,160,0.6)';
  ctx.beginPath();
  ctx.moveTo(430, 558); ctx.lineTo(730, 558); ctx.lineTo(762, 586); ctx.lineTo(398, 586);
  ctx.closePath(); ctx.stroke();
  if (state.rugLifted) text(ctx, 'corner lifted…', 580, 572, 14, '#ffe9c9', 'center', 'italic 600');
  // plant
  ctx.fillStyle = '#a85f3d';
  ctx.beginPath();
  ctx.moveTo(902, 528); ctx.lineTo(964, 528); ctx.lineTo(954, 576); ctx.lineTo(912, 576);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a7d4f'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  [[933, 528, 900, 478], [933, 528, 933, 466], [933, 528, 966, 480], [933, 528, 912, 492], [933, 528, 956, 496]].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2, y1 - 34, x2, y2); ctx.stroke();
    ctx.fillStyle = '#5d9c63';
    ctx.beginPath(); ctx.ellipse(x2, y2, 15, 8, (x2 - x1) / 40, 0, Math.PI * 2); ctx.fill();
  });
  // lamp
  ctx.strokeStyle = '#26313a'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(272, 512); ctx.lineTo(272, 402); ctx.stroke();
  ctx.fillStyle = state.lampOn ? '#ffd98c' : '#8a7a5a';
  ctx.beginPath();
  ctx.moveTo(238, 402); ctx.lineTo(306, 402); ctx.lineTo(290, 356); ctx.lineTo(254, 356);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 2; ctx.stroke();
  // cat silhouette on the rug — the room's only other prisoner
  ctx.fillStyle = '#141c20';
  ctx.beginPath(); ctx.ellipse(706, 578, 34, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(738, 566, 13, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(730, 556); ctx.lineTo(728, 542); ctx.lineTo(738, 552);
  ctx.moveTo(744, 554); ctx.lineTo(748, 541); ctx.lineTo(752, 554);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#141c20'; ctx.lineWidth = 6;
  const tailWag = Math.sin(now / 480) * 7;
  ctx.beginPath(); ctx.moveTo(674, 578); ctx.quadraticCurveTo(648, 566 + tailWag, 656 + tailWag, 548); ctx.stroke();
}

function drawWindowAndSconces(ctx, now = 0) {
  // arched window: moon, rooftops, curtains — the night outside the locked study
  fillRound(ctx, 806, 112, 172, 238, 70, '#3a281a');
  const sky = ctx.createLinearGradient(0, 120, 0, 342);
  sky.addColorStop(0, '#0e2438');
  sky.addColorStop(1, '#1d4258');
  ctx.fillStyle = sky;
  roundRectPath(ctx, 818, 124, 148, 214, 58);
  ctx.fill();
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath(); ctx.arc(928, 172, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#122e42';
  ctx.beginPath(); ctx.arc(940, 164, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  [[848, 156], [884, 196], [852, 226], [946, 228]].forEach(([x, y], i) => {
    const tw = 2 + Math.sin(now / 700 + i * 2) * 0.9;
    ctx.beginPath(); ctx.arc(x, y, tw, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#0a1a26';
  ctx.beginPath();
  ctx.moveTo(818, 338); ctx.lineTo(818, 292); ctx.lineTo(862, 262); ctx.lineTo(906, 292);
  ctx.lineTo(936, 270); ctx.lineTo(966, 296); ctx.lineTo(966, 338);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd98c';
  [[852, 306], [922, 308], [884, 318]].forEach(([x, y]) => ctx.fillRect(x, y, 9, 12));
  ctx.strokeStyle = '#d9b36c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(892, 124); ctx.lineTo(892, 338); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(818, 232); ctx.lineTo(966, 232); ctx.stroke();
  // curtains
  ctx.fillStyle = '#7a3b4a';
  ctx.beginPath(); ctx.moveTo(806, 112); ctx.lineTo(852, 112); ctx.quadraticCurveTo(830, 230, 846, 350); ctx.lineTo(806, 350); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(978, 112); ctx.lineTo(932, 112); ctx.quadraticCurveTo(954, 230, 938, 350); ctx.lineTo(978, 350); ctx.closePath(); ctx.fill();
  plaque(ctx, 892, 356, 'MOONLIT WINDOW');
  // wall sconces flanking the clue painting
  [262, 638].forEach((x) => {
    const flicker = 0.75 + Math.sin(now / 260 + x) * 0.25;
    const glow = ctx.createRadialGradient(x, 210, 4, x, 210, 74);
    glow.addColorStop(0, `rgba(255,201,110,${0.5 * flicker})`);
    glow.addColorStop(1, 'rgba(255,201,110,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 80, 130, 160, 170);
    ctx.fillStyle = '#8a6a35';
    ctx.fillRect(x - 3, 216, 6, 34);
    ctx.fillStyle = '#ffd98c';
    ctx.beginPath(); ctx.ellipse(x, 202, 9, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3d6';
    ctx.beginPath(); ctx.ellipse(x, 206, 4, 8, 0, 0, Math.PI * 2); ctx.fill();
  });
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawChandelierAndGears(ctx, now = 0) {
  // chandelier over the rug, candles flickering
  ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(450, 66); ctx.lineTo(450, 92); ctx.stroke();
  ctx.beginPath(); ctx.arc(450, 104, 66, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  [-64, -32, 0, 32, 64].forEach((dx, i) => {
    const x = 450 + dx;
    const y = 104 + Math.abs(dx) * 0.24;
    const flicker = 0.7 + Math.sin(now / 240 + i * 1.7) * 0.3;
    const glow = ctx.createRadialGradient(x, y - 18, 2, x, y - 18, 42);
    glow.addColorStop(0, `rgba(255,214,140,${0.55 * flicker})`);
    glow.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 44, y - 62, 88, 88);
    ctx.fillStyle = '#f3e5c3';
    ctx.fillRect(x - 4, y - 14, 8, 18);
    ctx.fillStyle = '#ffd98c';
    ctx.beginPath(); ctx.ellipse(x, y - 20, 5, 9, 0, 0, Math.PI * 2); ctx.fill();
  });
  // decorative clock gears on the wall, slowly turning
  [[250, 118, 26], [1040, 92, 20]].forEach(([cx, cy, r], gi) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(now / (gi ? -5200 : 4200));
    ctx.fillStyle = 'rgba(201,162,39,0.85)';
    for (let i = 0; i < 8; i++) {
      ctx.save(); ctx.rotate((i * Math.PI) / 4); ctx.fillRect(-4, -r - 7, 8, 10); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d3a41';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });
}

export function drawRoomScene(ctx, state, now) {
  drawWallAndFloor(ctx, state);
  drawChandelierAndGears(ctx, now);
  drawWindowAndSconces(ctx, now);
  drawBookshelf(ctx);
  drawCluePainting(ctx);
  drawStoppedClock(ctx, now);
  drawDeskDialLock(ctx, state);
  drawKeypadSafe(ctx, state);
  drawDoor(ctx, state);
  drawPlantRugLamp(ctx, state, now);
  // dust motes drifting in the lamp light
  ctx.fillStyle = 'rgba(255,233,168,0.55)';
  for (let i = 0; i < 26; i++) {
    const mx = 180 + ((i * 173 + now / 28) % 760);
    const my = 150 + ((i * 97 + Math.sin(now / 900 + i) * 22 + 420) % 420);
    ctx.beginPath(); ctx.arc(mx, my, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  // hover highlight + tooltip
  const hot = HOTSPOTS.find((h) => h.id === state.hover);
  if (hot && !state.panel) {
    strokeRound(ctx, hot.x - 4, hot.y - 4, hot.w + 8, hot.h + 8, 12, 'rgba(255,233,168,0.9)', 3);
    plaque(ctx, Math.min(Math.max(hot.x + hot.w / 2, 150), ROOM_W - 150), Math.max(hot.y - 34, 76), hot.label.toUpperCase());
  }
}
