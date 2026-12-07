// The Lighthouse Keeper's Last Night — the hands.
//
// Clicks and hovers, nothing else. A hotspot click goes to the rules; an
// inventory click selects an item to use (click it again to put it away).
// Hovering a hotspot shows its name in the tooltip line and lights the ring
// (the CSS does the glowing). Keyboard: Tab reaches every hotspot and
// inventory slot, Enter clicks it.

import { act } from './game.js';
import { chime, click, setMuted, solveChime } from './sound.js';

/**
 * Wire every control. `onChange` re-renders after each move; `onStart`
 * begins the night from the title screen; `onAgain` starts a new night
 * from the win screen.
 */
export function bindInput(state, onChange, onStart, onAgain) {
  document.getElementById('hotspots').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-spot]');
    if (!btn || btn.classList.contains('spent')) return;
    const result = act(state, btn.dataset.spot);
    if (result === 'take') click();
    else if (result === 'solve') solveChime();
    else if (result === 'win') solveChime();
    else click();
    onChange();
  });

  document.getElementById('hotspots').addEventListener('mouseover', (event) => {
    const btn = event.target.closest('[data-spot]');
    if (!btn) return;
    document.getElementById('tooltip').textContent = btn.getAttribute('aria-label');
  });
  document.getElementById('hotspots').addEventListener('mouseleave', () => {
    document.getElementById('tooltip').textContent = '';
  });

  document.getElementById('inventory').addEventListener('click', (event) => {
    const slot = event.target.closest('[data-item]');
    if (!slot || !slot.classList.contains('filled')) return;
    const id = slot.dataset.item;
    state.selected = state.selected === id ? null : id;
    click();
    onChange();
  });

  document.getElementById('btn-start').addEventListener('click', () => {
    chime();
    onStart();
  });
  document.getElementById('btn-again').addEventListener('click', () => {
    chime();
    onAgain();
  });
  document.getElementById('btn-mute').addEventListener('click', (event) => {
    const btn = event.currentTarget;
    const muted = btn.dataset.muted === '1';
    btn.dataset.muted = muted ? '0' : '1';
    btn.textContent = muted ? 'Sound: on' : 'Sound: off';
    setMuted(!muted);
  });
}
