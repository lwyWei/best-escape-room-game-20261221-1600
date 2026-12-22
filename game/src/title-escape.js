// Title screen and escape / win screen, drawn over the room itself.
import { fillRound, strokeRound, text, drawPadlockIcon, drawBrassKeyIcon, wrapText } from './draw.js';
import { ROOM_W, formatClockTime } from './state.js';
import { drawRoomScene } from './room-scene.js';

export const START_BUTTON = { x: 490, y: 500, w: 300, h: 64 };
export const RESTART_BUTTON = { x: 490, y: 512, w: 300, h: 64 };

export function drawTitleScreen(ctx, state, now) {
  drawRoomScene(ctx, state, now);
  ctx.fillStyle = 'rgba(6,12,16,0.62)';
  ctx.fillRect(0, 0, ROOM_W, 720);
  fillRound(ctx, 240, 92, 800, 520, 24, 'rgba(16,30,36,0.94)');
  strokeRound(ctx, 240, 92, 800, 520, 24, '#d9b36c', 3);
  drawPadlockIcon(ctx, 640, 168, 1.5, false);
  text(ctx, "THE CLOCKMAKER'S STUDY", ROOM_W / 2, 238, 46, '#fff3d6', 'center', '800');
  text(ctx, 'An escape room in a single frame', ROOM_W / 2, 282, 21, '#f3d9a0', 'center', 'italic 600');
  wrapText(ctx, 'One room. Three locks — a dial drawer, a keypad safe and a brass-key door. Every code is hidden in plain sight: count the painting, read the stopped clock, and keep what you find in your inventory.',
    ROOM_W / 2, 338, 680, 28, 19, '#dfe9ec', 'center');
  const features = ['🖼 Clue in plain sight', '🔢 Keypad + dial locks', '🎒 Inventory of finds', '💡 Hints, timer, moves'];
  features.forEach((f, i) => {
    const x = 330 + (i % 2) * 330;
    const y = 408 + Math.floor(i / 2) * 44;
    fillRound(ctx, x, y, 310, 36, 18, 'rgba(217,179,108,0.16)');
    text(ctx, f, x + 155, y + 19, 16, '#f3d9a0', 'center', '700', 'system-ui, sans-serif');
  });
  fillRound(ctx, START_BUTTON.x, START_BUTTON.y, START_BUTTON.w, START_BUTTON.h, 18, '#2e7d4f');
  strokeRound(ctx, START_BUTTON.x, START_BUTTON.y, START_BUTTON.w, START_BUTTON.h, 18, '#8fe3ae', 2);
  text(ctx, '▶  ENTER THE ROOM', ROOM_W / 2, START_BUTTON.y + 33, 24, '#fff', 'center', '800', 'system-ui, sans-serif');
  text(ctx, 'Click hotspots · keyboard for codes · H for a hint · Enter to start', ROOM_W / 2, 592, 15, '#9fb4ba', 'center', '600', 'system-ui, sans-serif');
}

export function drawEscapeScreen(ctx, state, now) {
  // door open, morning light flooding the room
  const open = { ...state, locks: { dialLock: true, keypadLock: true, doorLock: true }, panel: null, hover: null };
  drawRoomScene(ctx, open, now);
  const light = ctx.createLinearGradient(1000, 0, 1280, 720);
  light.addColorStop(0, 'rgba(255,236,180,0.0)');
  light.addColorStop(1, 'rgba(255,236,180,0.55)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, ROOM_W, 720);
  fillRound(ctx, 290, 110, 700, 500, 24, 'rgba(16,30,36,0.94)');
  strokeRound(ctx, 290, 110, 700, 500, 24, '#8fe3ae', 3);
  drawPadlockIcon(ctx, 640, 190, 1.6, true, '#8fe3ae');
  text(ctx, 'YOU ESCAPED!', ROOM_W / 2, 268, 54, '#eafff0', 'center', '800');
  text(ctx, 'All three locks open — dial, keypad and brass key.', ROOM_W / 2, 314, 20, '#f3d9a0', 'center', 'italic 600');
  drawBrassKeyIcon(ctx, 640, 362, 1.3);
  const rating = state.hintsUsed === 0 ? '★★★  Master clockmaker — no hints!' : state.hintsUsed <= 2 ? '★★☆  Sharp-eyed escape' : '★☆☆  Out is out!';
  text(ctx, rating, ROOM_W / 2, 420, 24, '#ffd98c', 'center', '800', 'system-ui, sans-serif');
  text(ctx, `Time ${formatClockTime(state.finishedIn)}    ·    Moves ${state.moves}    ·    Hints ${state.hintsUsed}    ·    Items found ${state.inventory.length}/4`,
    ROOM_W / 2, 462, 19, '#dfe9ec', 'center', '700', 'system-ui, sans-serif');
  fillRound(ctx, RESTART_BUTTON.x, RESTART_BUTTON.y, RESTART_BUTTON.w, RESTART_BUTTON.h, 18, '#2e7d4f');
  strokeRound(ctx, RESTART_BUTTON.x, RESTART_BUTTON.y, RESTART_BUTTON.w, RESTART_BUTTON.h, 18, '#8fe3ae', 2);
  text(ctx, '↻  PLAY AGAIN', ROOM_W / 2, RESTART_BUTTON.y + 33, 24, '#fff', 'center', '800', 'system-ui, sans-serif');
}
