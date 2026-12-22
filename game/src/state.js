// Escape room state: one room, three locks, one inventory.
export const ROOM_W = 1280;
export const ROOM_H = 720;

export const DIAL_CLUE_CODE = [3, 1, 8];      // painting: 3 stars, 1 moon, 8 waves
export const KEYPAD_CLUE_CODE = '0724';      // the stopped clock reads 7:24

export function newEscapeRoomState() {
  return {
    screen: 'title',            // title | room | escape
    panel: null,                // clock | painting | books | dial | keypad | door | note | plant
    locks: { dialLock: false, keypadLock: false, doorLock: false },
    inventory: [],              // 'note' | 'brassKey' | 'crank'
    dial: [0, 0, 0],
    keypadEntry: '',
    message: 'The door clicks shut behind you. Three locks. One room. Find a way out.',
    messageKind: 'info',
    shake: 0,
    startedAt: 0,
    elapsedBefore: 0,
    moves: 0,
    hintsUsed: 0,
    muted: false,
    hover: null,
    lampOn: true,
    rugLifted: false,
    plantSearched: false,
    finishedIn: 0,
  };
}

export function locksOpened(state) {
  return [state.locks.dialLock, state.locks.keypadLock, state.locks.doorLock].filter(Boolean).length;
}

export function hasItem(state, item) {
  return state.inventory.includes(item);
}

export function addToInventory(state, item) {
  if (!hasItem(state, item)) state.inventory.push(item);
}

export function elapsedSeconds(state, now) {
  if (state.screen === 'escape') return state.finishedIn;
  if (!state.startedAt) return 0;
  return state.elapsedBefore + Math.floor((now - state.startedAt) / 1000);
}

export function formatClockTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function say(state, message, kind = 'info') {
  state.message = message;
  state.messageKind = kind;
  const el = document.getElementById('status');
  if (el) el.textContent = message;
}
