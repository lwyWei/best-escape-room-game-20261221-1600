// The three locks: dial drawer, keypad safe, brass-key door — plus the hint ladder.
import { fillRound, strokeRound, text, drawPadlockIcon, drawBrassKeyIcon, drawCrankIcon, wrapText } from './draw.js';
import { drawPanelFrame } from './clue-panels.js';
import { ROOM_W, DIAL_CLUE_CODE, KEYPAD_CLUE_CODE, hasItem } from './state.js';

export const DIAL_BUTTONS = [];
export const KEYPAD_BUTTONS = [];
export const DOOR_BUTTON = { x: 490, y: 470, w: 300, h: 62 };

export function drawDialLockPanel(ctx, state) {
  drawPanelFrame(ctx, 'Lock 1 — Dial Drawer', state.locks.dialLock ? 'Open. The brass key was inside.' : 'Three dials. Click ▲▼ or press 1–3 then ↑↓. The painting counts the code.');
  fillRound(ctx, 400, 230, 480, 190, 16, state.locks.dialLock ? '#3d5a45' : '#65452f');
  strokeRound(ctx, 400, 230, 480, 190, 16, '#2c1c12', 3);
  DIAL_BUTTONS.length = 0;
  state.dial.forEach((digit, i) => {
    const x = 500 + i * 140;
    // up button
    fillRound(ctx, x - 34, 252, 68, 40, 10, '#d9b36c');
    text(ctx, '▲', x, 273, 22, '#26313a', 'center', '800', 'system-ui, sans-serif');
    DIAL_BUTTONS.push({ x: x - 34, y: 252, w: 68, h: 40, dial: i, delta: 1 });
    ctx.fillStyle = '#e8e2d4';
    ctx.beginPath(); ctx.arc(x, 332, 38, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, 332, 38, 0, Math.PI * 2); ctx.stroke();
    text(ctx, String(digit), x, 334, 44, '#26313a', 'center', '800', 'system-ui, sans-serif');
    fillRound(ctx, x - 34, 382, 68, 40, 10, '#d9b36c');
    text(ctx, '▼', x, 403, 22, '#26313a', 'center', '800', 'system-ui, sans-serif');
    DIAL_BUTTONS.push({ x: x - 34, y: 382, w: 68, h: 40, dial: i, delta: -1 });
  });
  // the painting clue, beside the dials: 3 stars, 1 moon, 8 waves
  fillRound(ctx, 862, 250, 150, 190, 12, '#10283e');
  strokeRound(ctx, 862, 250, 150, 190, 12, '#d9b36c', 2);
  text(ctx, 'CLUE', 937, 276, 15, '#ffd98c', 'center', '800', 'system-ui, sans-serif');
  ctx.fillStyle = '#ffe9a8';
  [[892, 312], [937, 300], [982, 316]].forEach(([x, y]) => {
    ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath(); ctx.arc(937, 352, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10283e';
  ctx.beginPath(); ctx.arc(947, 346, 17, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7fc4c9'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath(); ctx.arc(880 + i * 15, 402, 7, Math.PI, Math.PI * 2); ctx.stroke();
  }
  text(ctx, 'stars · moon · waves', 937, 426, 12, '#f3d9a0', 'center', '700', 'system-ui, sans-serif');
  drawPadlockIcon(ctx, 640, 478, 1.1, state.locks.dialLock);
  text(ctx, state.locks.dialLock ? '✓ DIAL LOCK OPEN — Brass Key added to inventory' : `Dial reads ${state.dial.join(' – ')} … it clicks only on the right three numbers.`,
    ROOM_W / 2, 532, 19, state.locks.dialLock ? '#2e7d4f' : '#6b5636', 'center', '800');
}

export function drawKeypadLockPanel(ctx, state) {
  drawPanelFrame(ctx, 'Lock 2 — Keypad Safe', state.locks.keypadLock ? 'Open. The crank handle was inside.' : 'Four digits. The stopped clock remembers them — mind the leading zero.');
  fillRound(ctx, 450, 205, 380, 330, 18, '#2e3d45');
  strokeRound(ctx, 450, 205, 380, 330, 18, '#9fb4ba', 3);
  const shown = state.locks.keypadLock ? 'OPEN ✓' : (state.keypadEntry.padEnd(4, '•').split('').join(' '));
  fillRound(ctx, 500, 228, 280, 52, 10, state.locks.keypadLock ? '#2e7d4f' : '#10181d');
  text(ctx, shown, 640, 255, 30, state.locks.keypadLock ? '#eafff0' : '#8fe3ae', 'center', '800', 'ui-monospace, monospace');
  KEYPAD_BUTTONS.length = 0;
  const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'];
  labels.forEach((label, i) => {
    const x = 512 + (i % 3) * 92;
    const y = 300 + Math.floor(i / 3) * 56;
    fillRound(ctx, x, y, 76, 46, 10, label === 'C' ? '#8c4444' : '#3d5563');
    strokeRound(ctx, x, y, 76, 46, 10, 'rgba(255,255,255,0.25)', 1.5);
    text(ctx, label, x + 38, y + 24, 24, '#eaffff', 'center', '800', 'system-ui, sans-serif');
    KEYPAD_BUTTONS.push({ x, y, w: 76, h: 46, label });
  });
  // the clue, beside the keypad, hidden in plain sight all along
  fillRound(ctx, 862, 250, 150, 190, 12, '#fff8e8');
  strokeRound(ctx, 862, 250, 150, 190, 12, '#8a6a35', 2);
  text(ctx, 'CLUE', 937, 278, 15, '#8c4444', 'center', '800', 'system-ui, sans-serif');
  ctx.fillStyle = '#fff8e8';
  ctx.beginPath(); ctx.arc(937, 340, 44, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(937, 340, 44, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#26313a'; ctx.lineCap = 'round'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(937, 340);
  ctx.lineTo(937 + Math.sin((7.4 / 12) * Math.PI * 2) * 24, 340 - Math.cos((7.4 / 12) * Math.PI * 2) * 24); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(937, 340);
  ctx.lineTo(937 + Math.sin((24 / 60) * Math.PI * 2) * 34, 340 - Math.cos((24 / 60) * Math.PI * 2) * 34); ctx.stroke();
  text(ctx, 'clock: 7:24', 937, 408, 16, '#26313a', 'center', '800', 'system-ui, sans-serif');
  text(ctx, state.locks.keypadLock ? '✓ KEYPAD LOCK OPEN — Crank Handle added to inventory' : 'Type digits on your keyboard too. Wrong code = buzz, no penalty.',
    ROOM_W / 2, 562, 17, state.locks.keypadLock ? '#2e7d4f' : '#6b5636', 'center', '700');
}

export function drawDoorLockPanel(ctx, state) {
  drawPanelFrame(ctx, 'Lock 3 — The Brass-Key Door', 'Key turned, gear seated, crank wound — in that order.');
  fillRound(ctx, 545, 205, 190, 250, 10, '#5d3d26');
  strokeRound(ctx, 545, 205, 190, 250, 10, '#d9b36c', 3);
  drawPadlockIcon(ctx, 640, 320, 1.6, state.locks.doorLock);
  const ready = hasItem(state, 'brassKey') && hasItem(state, 'gear') && hasItem(state, 'crank');
  text(ctx, hasItem(state, 'gear') ? '⚙ Clock Gear ✓' : '⚙ Clock Gear — missing (hollow book)', ROOM_W / 2, 452, 16, hasItem(state, 'gear') ? '#2e7d4f' : '#8c4444', 'center', '800', 'system-ui, sans-serif');
  if (hasItem(state, 'brassKey')) { drawBrassKeyIcon(ctx, 430, 300, 1.2); text(ctx, 'Brass Key ✓', 430, 345, 16, '#2e7d4f', 'center', '800', 'system-ui, sans-serif'); }
  else text(ctx, 'Brass Key — missing\n(dial drawer)', 430, 320, 16, '#8c4444', 'center', '700', 'system-ui, sans-serif');
  if (hasItem(state, 'crank')) { drawCrankIcon(ctx, 850, 300, 1.2); text(ctx, 'Crank ✓', 850, 345, 16, '#2e7d4f', 'center', '800', 'system-ui, sans-serif'); }
  else text(ctx, 'Crank — missing\n(keypad safe)', 850, 320, 16, '#8c4444', 'center', '700', 'system-ui, sans-serif');
  fillRound(ctx, DOOR_BUTTON.x, DOOR_BUTTON.y, DOOR_BUTTON.w, DOOR_BUTTON.h, 16, ready ? '#2e7d4f' : '#9a8f7a');
  text(ctx, ready ? '🗝  KEY + GEAR + CRANK — ESCAPE' : 'LOCKED — FIND ALL THREE ITEMS', ROOM_W / 2, DOOR_BUTTON.y + 32, 19, '#fff', 'center', '800', 'system-ui, sans-serif');
}

export function checkDialLock(state) {
  return state.dial.every((d, i) => d === DIAL_CLUE_CODE[i]);
}

export function checkKeypadLock(state) {
  return state.keypadEntry === KEYPAD_CLUE_CODE;
}

export function nextHint(state) {
  if (!hasItem(state, 'note')) return 'Hint: lift the rug. Someone hid a note where feet rarely look.';
  if (!state.locks.dialLock) return 'Hint: count the painting — stars, then moon, then waves — and set the desk dials to those three numbers.';
  if (!state.locks.keypadLock) return 'Hint: the clock stopped at 7:24. A four-digit keypad wants 0, 7, 2, 4.';
  if (!hasItem(state, 'gear')) return 'Hint: one book on the shelf is hollow. Open the bookshelf and take the clock gear.';
  if (!state.locks.doorLock) return 'Hint: key, gear and crank in hand — click the door and use all three.';
  return 'Hint: walk out. You have earned it.';
}

export function drawHintToast(ctx, state) {
  if (!state.hintText) return;
  fillRound(ctx, 240, 82, 800, 44, 14, 'rgba(38,49,58,0.95)');
  strokeRound(ctx, 240, 82, 800, 44, 14, '#ffd98c', 2);
  wrapText(ctx, `💡 ${state.hintText}`, ROOM_W / 2, 105, 760, 20, 16, '#fff3d6', 'center');
}
