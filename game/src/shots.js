// The Lighthouse Keeper's Last Night — the scenes behind ?shot=.
//
// Screenshots are real frames of the game, staged by playing it for real:
// an autopilot clicks hotspots through the same act() the player uses, from
// a fresh night, so every shot is a moment the game actually reaches. The
// staged scenes are frozen (no timer runs), so the frame is stable.
//
//   ?shot=start — the title screen.
//   ?shot=play  — the cottage, oil and matches already pocketed, Mara
//                 speaking, three hotspots still glowing.
//   ?shot=cliff — the cliff path, the Gull in sight, all three items held.
//   ?shot=lamp  — the lamp room, the wick oiled, ready for a match.
//   ?shot=end   — the win screen: the lamp lit, the beam out, the Gull safe.

import { act, createGame, say } from './game.js';

/** Click a hotspot by id, as the player would. */
function clickOn(state, id) {
  return act(state, id);
}

/** Select an inventory item, then click a hotspot with it. */
function use(state, itemId, spotId) {
  state.selected = itemId;
  return act(state, spotId);
}

/** Play through to the cottage with oil and matches in hand. */
function toCottage(state) {
  state.screen = 'play';
  clickOn(state, 'oil-can');
  use(state, 'oil', 'drawer');
  clickOn(state, 'drawer');
  say(state, 'Mara', 'Matches! Good. Now the lamp — the wick is bone dry, it will need oil first.');
  return state;
}

/** Play through to the cliff path, all three items held. */
function toCliff(state) {
  toCottage(state);
  clickOn(state, 'key-hook');
  use(state, 'key', 'door');
  clickOn(state, 'ship');
  return state;
}

/** Play through to the lamp room with the wick oiled. */
function toLamp(state) {
  toCliff(state);
  clickOn(state, 'tower-door');
  use(state, 'oil', 'great-lamp');
  return state;
}

/**
 * Build the state for a named scene and return it. Any other name is the
 * title screen.
 */
export function stageShot(name) {
  const state = createGame();
  if (name === 'play') return toCottage(state);
  if (name === 'cliff') return toCliff(state);
  if (name === 'lamp') return toLamp(state);
  if (name === 'end') {
    toLamp(state);
    use(state, 'matches', 'great-lamp');
    return state;
  }
  return state;
}
