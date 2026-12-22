// Synthesized sound only: clicks, dial ticks, keypad beeps, lock clunks. No files.
let ctx = null;

function audioContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function playTone(state, freq, dur = 0.09, type = 'sine', gain = 0.05, delay = 0) {
  if (state.muted) return;
  const ac = audioContext();
  if (!ac) return;
  const t = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export const soundClick = (s) => playTone(s, 660, 0.05, 'triangle', 0.03);
export const soundDialTick = (s) => playTone(s, 1180, 0.04, 'square', 0.018);
export const soundKeypadBeep = (s, d) => playTone(s, 520 + d * 45, 0.07, 'sine', 0.045);
export const soundWrongCode = (s) => { playTone(s, 170, 0.16, 'sawtooth', 0.04); playTone(s, 140, 0.2, 'sawtooth', 0.04, 0.13); };
export const soundLockOpen = (s) => { playTone(s, 392, 0.12, 'triangle', 0.06); playTone(s, 587, 0.14, 'triangle', 0.06, 0.1); playTone(s, 784, 0.22, 'triangle', 0.06, 0.2); };
export const soundEscape = (s) => [523, 659, 784, 1047].forEach((f, i) => playTone(s, f, 0.28, 'triangle', 0.06, i * 0.14));
export const soundPickup = (s) => { playTone(s, 880, 0.08, 'sine', 0.05); playTone(s, 1320, 0.12, 'sine', 0.04, 0.07); };
export const playToneCat = (s) => { playTone(s, 740, 0.14, 'sine', 0.05); playTone(s, 560, 0.2, 'sine', 0.05, 0.12); };
