// Inventory bar: everything you have found, always visible at the foot of the room.
import { fillRound, strokeRound, text, drawBrassKeyIcon, drawCrankIcon, drawNoteIcon, drawGearIcon } from './draw.js';
import { ROOM_W } from './state.js';

export const INVENTORY_ITEMS = {
  note: { label: 'Torn Note', draw: drawNoteIcon },
  brassKey: { label: 'Brass Key', draw: drawBrassKeyIcon },
  gear: { label: 'Clock Gear', draw: drawGearIcon },
  crank: { label: 'Crank Handle', draw: drawCrankIcon },
};

export function drawInventoryBar(ctx, state) {
  const y = 648;
  fillRound(ctx, 18, y, ROOM_W - 36, 58, 14, 'rgba(10,18,22,0.88)');
  strokeRound(ctx, 18, y, ROOM_W - 36, 58, 14, '#d9b36c', 2);
  text(ctx, 'INVENTORY', 44, y + 30, 16, '#f3d9a0', 'left', '800', 'system-ui, sans-serif');
  text(ctx, 'what you have found', 44, y + 48, 11, '#9fb4ba', 'left', '600', 'system-ui, sans-serif');
  const slots = ['note', 'brassKey', 'gear', 'crank'];
  slots.forEach((item, i) => {
    const x = 228 + i * 196;
    const found = state.inventory.includes(item);
    fillRound(ctx, x, y + 7, 182, 44, 10, found ? 'rgba(217,179,108,0.20)' : 'rgba(255,255,255,0.05)');
    strokeRound(ctx, x, y + 7, 182, 44, 10, found ? '#d9b36c' : 'rgba(255,255,255,0.18)', 1.5);
    if (found) {
      INVENTORY_ITEMS[item].draw(ctx, x + 32, y + 29, 0.8);
      text(ctx, INVENTORY_ITEMS[item].label, x + 62, y + 30, 15, '#fff3d6', 'left', '700', 'system-ui, sans-serif');
    } else {
      text(ctx, '?  not found yet', x + 91, y + 30, 13, '#7d929a', 'center', '600', 'system-ui, sans-serif');
    }
  });
  text(ctx, `${state.inventory.length} / 4 found`, ROOM_W - 36, y + 30, 14, '#f3d9a0', 'right', '700', 'system-ui, sans-serif');
}
