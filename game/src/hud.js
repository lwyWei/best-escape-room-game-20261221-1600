// HUD: locks opened, timer, moves, hints and controls help.
import { fillRound, strokeRound, text, drawPadlockIcon, wrapText } from './draw.js';
import { ROOM_W, locksOpened, elapsedSeconds, formatClockTime } from './state.js';

export function drawHud(ctx, state, now) {
  fillRound(ctx, 18, 14, ROOM_W - 36, 52, 14, 'rgba(10,18,22,0.86)');
  strokeRound(ctx, 18, 14, ROOM_W - 36, 52, 14, 'rgba(217,179,108,0.75)', 1.5);
  text(ctx, "THE CLOCKMAKER'S STUDY", 42, 41, 19, '#fff3d6', 'left', '800', 'Georgia, serif');
  const opened = locksOpened(state);
  drawPadlockIcon(ctx, 470, 42, 0.72, opened > 0);
  text(ctx, `LOCKS ${opened} / 3 OPEN`, 496, 41, 16, opened === 3 ? '#8fe3ae' : '#f3d9a0', 'left', '800', 'system-ui, sans-serif');
  // three lock pips: dial, keypad, door
  [['DIAL', state.locks.dialLock], ['KEYPAD', state.locks.keypadLock], ['DOOR', state.locks.doorLock]].forEach(([label, open], i) => {
    const x = 690 + i * 92;
    fillRound(ctx, x, 26, 82, 28, 14, open ? 'rgba(46,125,79,0.9)' : 'rgba(255,255,255,0.08)');
    text(ctx, `${open ? '✓' : '🔒'} ${label}`, x + 41, 41, 12, open ? '#eafff0' : '#c8d6da', 'center', '800', 'system-ui, sans-serif');
  });
  text(ctx, `⏱ ${formatClockTime(elapsedSeconds(state, now))}`, 1010, 41, 17, '#fff3d6', 'left', '800', 'system-ui, sans-serif');
  text(ctx, `Moves ${state.moves}`, 1120, 41, 15, '#c8d6da', 'left', '700', 'system-ui, sans-serif');
}

export function drawMessageBar(ctx, state) {
  const y = 598;
  fillRound(ctx, 290, y, ROOM_W - 580, 42, 12, state.messageKind === 'error' ? 'rgba(90,22,22,0.92)' : 'rgba(10,18,22,0.85)');
  strokeRound(ctx, 290, y, ROOM_W - 580, 42, 12, state.messageKind === 'error' ? '#ff9a8a' : 'rgba(217,179,108,0.6)', 1.5);
  wrapText(ctx, state.message, ROOM_W / 2, y + 22, ROOM_W - 620, 20, 16, state.messageKind === 'error' ? '#ffe1da' : '#f7ead0', 'center');
}

export function drawControlsHelp(ctx, state) {
  text(ctx, 'Click hotspots  ·  H hint  ·  Esc close  ·  M sound', 42, 632, 13, 'rgba(230,240,242,0.85)', 'left', '600', 'system-ui, sans-serif');
  text(ctx, state.muted ? 'Sound off' : 'Sound on', ROOM_W - 42, 632, 13, 'rgba(230,240,242,0.85)', 'right', '600', 'system-ui, sans-serif');
}
