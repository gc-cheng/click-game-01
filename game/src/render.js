// The Lighthouse Keeper's Last Night — the painter.
//
// One job: turn the state into what the player sees. The stage holds the
// scene's painted SVG, the hotspots sit on it as glowing buttons, the
// dialogue bar speaks, and the inventory strip shows what Wren carries.
// Hotspots that are spent (the oil can once taken, the key once pocketed)
// fade out; the drawer changes its label once it is oiled.

import { ITEMS, currentScene } from './game.js';
import { SCENES } from './scenes.js';
import { OPENING, WIN_TEXT } from './dialogue.js';

/** Small inline icons for the inventory strip, one per item. */
const ICONS = {
  oil: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 22 h16 l4 14 a4 4 0 0 1 -4 5 H18 a4 4 0 0 1 -4 -5z" fill="#3f5a3a"/><path d="M30 22 l8 -8 4 4 -8 8z" fill="#2c4426"/><rect x="12" y="18" width="20" height="5" rx="2" fill="#6b8a5a"/></svg>',
  matches: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="16" width="28" height="18" rx="3" fill="#a33327"/><rect x="10" y="16" width="28" height="6" rx="3" fill="#c94f3d"/><rect x="14" y="34" width="3" height="8" fill="#e8dcc8"/><rect x="21" y="34" width="3" height="8" fill="#e8dcc8"/><circle cx="15" cy="33" r="2" fill="#ffd23f"/><circle cx="22" cy="33" r="2" fill="#ffd23f"/></svg>',
  key: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="16" cy="24" r="9" fill="none" stroke="#d8b25e" stroke-width="5"/><path d="M24 24 h16 M34 24 v7 M40 24 v5" stroke="#d8b25e" stroke-width="5" stroke-linecap="round" fill="none"/></svg>',
};

/** Whether a hotspot is spent and should fade out of the scene. */
function isSpent(state, spot) {
  if (spot.kind === 'take' && state.inventory.includes(spot.gives)) return true;
  return false;
}

/** The label a hotspot shows right now (the drawer changes as it opens). */
function spotLabel(state, spot) {
  if (spot.id === 'drawer') {
    if (state.inventory.includes('matches')) return 'Empty drawer';
    if (state.flags.drawerOiled) return 'Open drawer';
  }
  if (spot.id === 'door' && state.flags.doorUnlocked) return 'Open door';
  if (spot.id === 'great-lamp' && state.flags.lampOiled && !state.flags.lampLit) return 'Oiled lamp';
  if (spot.id === 'great-lamp' && state.flags.lampLit) return 'The lit lamp';
  return spot.label;
}

/** Paint the whole play screen for the state. */
export function render(state) {
  const title = document.getElementById('screen-title');
  const play = document.getElementById('screen-play');
  const over = document.getElementById('screen-win');
  title.hidden = state.screen !== 'title';
  play.hidden = state.screen !== 'play';
  over.hidden = state.screen !== 'win';
  if (state.screen === 'title') return;
  if (state.screen === 'win') {
    renderWin(state);
    return;
  }
  renderScene(state);
  renderDialogue(state);
  renderInventory(state);
  renderHint(state);
}

function renderScene(state) {
  const scene = currentScene(state);
  const stage = document.getElementById('stage');
  stage.innerHTML = scene.art;
  stage.classList.toggle('lit', state.flags.lampLit);
  const layer = document.getElementById('hotspots');
  layer.innerHTML = '';
  for (const spot of scene.hotspots) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot' + (isSpent(state, spot) ? ' spent' : '');
    btn.style.left = `${spot.x}%`;
    btn.style.top = `${spot.y}%`;
    btn.dataset.spot = spot.id;
    btn.setAttribute('aria-label', spotLabel(state, spot));
    const ring = document.createElement('span');
    ring.className = 'ring';
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = spotLabel(state, spot);
    btn.append(ring, tag);
    layer.appendChild(btn);
  }
  document.getElementById('scene-name').textContent = scene.name;
}

function renderDialogue(state) {
  const bar = document.getElementById('dialogue');
  if (!state.dialogue) {
    bar.hidden = true;
    return;
  }
  bar.hidden = false;
  document.getElementById('dialogue-speaker').textContent = state.dialogue.speaker;
  document.getElementById('dialogue-text').textContent = state.dialogue.text;
}

function renderInventory(state) {
  const strip = document.getElementById('inventory');
  strip.innerHTML = '';
  const slots = ['oil', 'matches', 'key'];
  for (const id of slots) {
    const item = ITEMS[id];
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'slot' + (state.inventory.includes(id) ? ' filled' : '') + (state.selected === id ? ' selected' : '');
    slot.dataset.item = id;
    slot.setAttribute('aria-label', item.name);
    if (state.inventory.includes(id)) {
      slot.innerHTML = `${ICONS[id]}<span class="slot-name">${item.name}</span>`;
      slot.title = item.blurb;
    } else {
      slot.innerHTML = '<span class="slot-empty">·</span>';
    }
    strip.appendChild(slot);
  }
}

function renderHint(state) {
  document.getElementById('hint').textContent = state.hint;
}

function renderWin(state) {
  const stage = document.getElementById('win-stage');
  stage.innerHTML = SCENES.lamp.art;
  stage.classList.add('lit');
  document.getElementById('win-text').textContent = WIN_TEXT;
  document.getElementById('win-moves').textContent = `${state.moves} clicks`;
  document.getElementById('win-puzzles').textContent = `${state.solved} of 3 puzzles`;
}

/** The opening line on the title screen. */
export function renderTitle() {
  document.getElementById('opening').textContent = OPENING;
}
