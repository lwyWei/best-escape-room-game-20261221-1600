// Examine / zoom panels for clues: painting, clock, books, note, plant.
import { fillRound, strokeRound, text, wrapText, drawNoteIcon, drawGearIcon } from './draw.js';

export const HOLLOW_BOOK_BUTTON = { x: 430, y: 505, w: 420, h: 52 };
import { ROOM_W } from './state.js';

export function drawPanelFrame(ctx, title, subtitle) {
  ctx.fillStyle = 'rgba(5,10,13,0.72)';
  ctx.fillRect(0, 0, ROOM_W, 720);
  fillRound(ctx, 290, 92, 700, 512, 20, '#f3e9d2');
  strokeRound(ctx, 290, 92, 700, 512, 20, '#8a6a35', 4);
  text(ctx, title, ROOM_W / 2, 140, 34, '#26313a', 'center', '800');
  text(ctx, subtitle, ROOM_W / 2, 176, 17, '#6b5636', 'center', 'italic 600');
  fillRound(ctx, 920, 112, 44, 44, 22, '#8c4444');
  text(ctx, '✕', 942, 135, 22, '#fff', 'center', '800', 'system-ui, sans-serif');
  text(ctx, 'Esc / click ✕ to step back', ROOM_W / 2, 578, 14, '#8a7a5a', 'center', '600', 'system-ui, sans-serif');
}

export function drawCluePanel(ctx, state) {
  if (state.panel === 'painting') {
    drawPanelFrame(ctx, 'The Painting — Clue in Plain Sight', '“Count what the night keeps.”');
    fillRound(ctx, 390, 205, 500, 240, 10, '#10283e');
    [[480, 260], [640, 240], [800, 272]].forEach(([x, y]) => {
      ctx.fillStyle = '#ffe9a8';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 10 : 26;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        if (i === 0) ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        else ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill();
    });
    ctx.fillStyle = '#f7ead0';
    ctx.beginPath(); ctx.arc(640, 332, 42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#10283e';
    ctx.beginPath(); ctx.arc(660, 320, 36, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7fc4c9'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath(); ctx.arc(432 + i * 58, 418, 24, Math.PI, Math.PI * 2); ctx.stroke();
    }
    text(ctx, '3 bright stars   ·   1 crescent moon   ·   8 waves', ROOM_W / 2, 486, 24, '#26313a', 'center', '800');
    text(ctx, 'Three numbers, in that order. A dial somewhere wants them.', ROOM_W / 2, 524, 18, '#6b5636', 'center', '600');
  } else if (state.panel === 'clock') {
    drawPanelFrame(ctx, 'The Stopped Clock', 'It stopped at the moment the door locked.');
    ctx.fillStyle = '#fff8e8';
    ctx.beginPath(); ctx.arc(640, 350, 118, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(640, 350, 118, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      text(ctx, String(i === 0 ? 12 : i), 640 + Math.sin(a) * 92, 350 - Math.cos(a) * 92, 24, '#26313a', 'center', '800', 'system-ui, sans-serif');
    }
    ctx.strokeStyle = '#26313a'; ctx.lineCap = 'round'; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(640, 350);
    ctx.lineTo(640 + Math.sin((7.4 / 12) * Math.PI * 2) * 62, 350 - Math.cos((7.4 / 12) * Math.PI * 2) * 62); ctx.stroke();
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(640, 350);
    ctx.lineTo(640 + Math.sin((24 / 60) * Math.PI * 2) * 92, 350 - Math.cos((24 / 60) * Math.PI * 2) * 92); ctx.stroke();
    text(ctx, '7 : 24 — four digits, if a keypad asks (mind the leading zero).', ROOM_W / 2, 524, 19, '#6b5636', 'center', '700');
  } else if (state.panel === 'books') {
    drawPanelFrame(ctx, 'The Bookshelf', 'Clockmaking, tides, and one book that is not a book.');
    const titles = ['GEARS & TEETH', 'TIDES OF THE BAY', 'A HISTORY OF LOCKS', 'STAR CHARTS', 'THE QUIET ROOM'];
    titles.forEach((t, i) => {
      const x = 400 + i * 98;
      fillRound(ctx, x, 250, 78, 210, 6, ['#b5524a', '#4a7d8c', '#6a8c4f', '#7d5ba6', '#d9a441'][i]);
      ctx.save();
      ctx.translate(x + 40, 355);
      ctx.rotate(-Math.PI / 2);
      text(ctx, t, 0, 0, 16, '#fff3d6', 'center', '800', 'system-ui, sans-serif');
      ctx.restore();
    });
    wrapText(ctx, 'Inside “A History of Locks”, a pencilled margin note: “Every lock in this study answers to something already in the room. Look, don’t guess.”',
      ROOM_W / 2, 480, 620, 24, 17, '#26313a', 'center');
    const hasGear = state.inventory.includes('gear');
    fillRound(ctx, HOLLOW_BOOK_BUTTON.x, HOLLOW_BOOK_BUTTON.y, HOLLOW_BOOK_BUTTON.w, HOLLOW_BOOK_BUTTON.h, 14, hasGear ? '#9a8f7a' : '#2e7d4f');
    if (!hasGear) drawGearIcon(ctx, 478, HOLLOW_BOOK_BUTTON.y + 26, 0.9);
    text(ctx, hasGear ? 'Hollow book — Clock Gear taken ✓' : '📖  OPEN THE HOLLOW BOOK', ROOM_W / 2 + (hasGear ? 0 : 24), HOLLOW_BOOK_BUTTON.y + 27, 19, '#fff', 'center', '800', 'system-ui, sans-serif');
  } else if (state.panel === 'note') {
    drawPanelFrame(ctx, 'Torn Note', 'Found under the rug, in hurried pencil.');
    drawNoteIcon(ctx, 470, 330, 3.2);
    wrapText(ctx, '“Drawer first — the painting counts it out. Safe second — the clock remembers. Then brass key, gear and crank, and the door is yours. — E.”',
      730, 300, 400, 34, 23, '#26313a', 'center');
  } else if (state.panel === 'plant') {
    drawPanelFrame(ctx, 'The Plant Pot', 'Damp soil, three cigarette ends, no key.');
    text(ctx, '🌿', ROOM_W / 2, 330, 120, '#4a7d4f', 'center');
    wrapText(ctx, 'Someone watered it recently. Whoever locked you in expects you to be a while — prove them wrong.',
      ROOM_W / 2, 470, 600, 28, 19, '#26313a', 'center');
  }
}
