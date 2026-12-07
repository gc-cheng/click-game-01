// The Lighthouse Keeper's Last Night — the sound.
//
// Tiny WebAudio chimes, no files: a soft click for a move, a warm two-note
// chime when a puzzle is solved. The context is made lazily on the first
// gesture (browsers will not start one earlier), and the mute button
// silences it outright. If WebAudio is missing, every call is a no-op.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

function audio() {
  if (muted || typeof window === 'undefined' || !window.AudioContext) return null;
  if (!ctx) {
    try {
      ctx = new window.AudioContext();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, when, length, gain) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0.0001, ac.currentTime + when);
  amp.gain.exponentialRampToValueAtTime(gain, ac.currentTime + when + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + length);
  osc.connect(amp);
  amp.connect(ac.destination);
  osc.start(ac.currentTime + when);
  osc.stop(ac.currentTime + when + length + 0.05);
}

/** A soft click for a move. */
export function click() {
  tone(620, 0, 0.08, 0.05);
}

/** A two-note chime for a solved puzzle. */
export function chime() {
  tone(523, 0, 0.18, 0.06);
  tone(784, 0.1, 0.24, 0.06);
}

/** A rising three-note chime when a puzzle clicks into place. */
export function solveChime() {
  tone(392, 0, 0.16, 0.06);
  tone(523, 0.09, 0.16, 0.06);
  tone(659, 0.18, 0.28, 0.07);
}
