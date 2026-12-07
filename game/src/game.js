// The Lighthouse Keeper's Last Night — the rules.
//
// Wren, apprentice to old keeper Mara, must relight the lighthouse lamp
// before the storm-tossed ship Gull reaches the rocks. Three scenes, three
// puzzles, one chain: oil the stuck drawer to find the matches, unlock the
// cottage door with the brass key, then oil the lamp's dry wick and light it.
// Mara remembers what you did: her lines change as the night goes on.
//
// The state is plain data; every move goes through act() so the screenshot
// autopilot plays by the same rules as the player.

import { SCENES } from './scenes.js';
import { lineFor } from './dialogue.js';

export const ITEMS = {
  oil: { id: 'oil', name: 'Oil can', blurb: 'Heavy, half full. Smells of lamp oil.' },
  matches: { id: 'matches', name: 'Matches', blurb: 'A dry box of matches. Strike on the side.' },
  key: { id: 'key', name: 'Brass key', blurb: 'Warm brass, worn smooth by years of hands.' },
};

/** A fresh night: title screen, cottage, empty pockets. */
export function createGame() {
  return {
    screen: 'title',
    scene: 'cottage',
    inventory: [],
    selected: null,
    flags: {
      drawerOiled: false,
      matchesTaken: false,
      doorUnlocked: false,
      lampOiled: false,
      lampLit: false,
      talkedMara: false,
      lookedShip: false,
      lookedLamp: false,
    },
    dialogue: null,
    hint: 'Click something that glows. Mara is waiting by the fire.',
    moves: 0,
    solved: 0,
  };
}

/** The scene the player is standing in. */
export function currentScene(state) {
  return SCENES[state.scene];
}

/** Does the player carry this item? */
export function hasItem(state, id) {
  return state.inventory.includes(id);
}

/** Say something in the dialogue bar. */
export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

/** Take an item into the inventory (no duplicates). */
export function takeItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

/**
 * The one verb: the player clicks a hotspot. With an inventory item
 * selected, the click tries to use it there; otherwise the hotspot answers
 * for itself (take it, talk to them, walk through it, or look at it).
 * Returns a short event name for sound and tests.
 */
export function act(state, hotspotId) {
  const scene = currentScene(state);
  const spot = scene.hotspots.find((h) => h.id === hotspotId);
  if (!spot) return 'none';
  state.moves += 1;

  if (state.selected) {
    const used = state.selected;
    state.selected = null;
    return useOn(state, used, spot);
  }
  return touch(state, spot);
}

/** Clicking a hotspot with nothing in hand. */
function touch(state, spot) {
  switch (spot.kind) {
    case 'take': {
      if (hasItem(state, spot.gives)) {
        say(state, 'Wren', 'Nothing more here.');
        return 'look';
      }
      if (spot.needs && !state.flags[spot.needs]) {
        say(state, 'Wren', spot.blocked);
        state.hint = spot.hint;
        return 'blocked';
      }
      takeItem(state, spot.gives);
      state.flags[`${spot.gives}Taken`] = true;
      say(state, 'Wren', spot.took);
      state.hint = spot.nextHint;
      return 'take';
    }
    case 'talk': {
      state.flags.talkedMara = true;
      say(state, 'Mara', lineFor(state, 'mara'));
      state.hint = 'Mara knows this lighthouse better than anyone.';
      return 'talk';
    }
    case 'door': {
      if (spot.needs && !state.flags[spot.needs]) {
        say(state, 'Wren', spot.blocked);
        state.hint = spot.hint;
        return 'blocked';
      }
      state.scene = spot.to;
      state.dialogue = null;
      state.hint = spot.arriveHint;
      return 'travel';
    }
    case 'look':
    default: {
      say(state, 'Wren', spot.look);
      if (spot.flag) state.flags[spot.flag] = true;
      state.hint = spot.hint;
      return 'look';
    }
  }
}

/** Clicking a hotspot while holding an inventory item. */
function useOn(state, itemId, spot) {
  const item = ITEMS[itemId];
  // The right tool for the job: oil on the stuck drawer, key on the door,
  // oil then matches on the great lamp.
  if (spot.accepts && spot.accepts[itemId]) {
    const done = spot.accepts[itemId];
    if (done.needs && !state.flags[done.needs]) {
      say(state, 'Wren', done.blocked);
      state.hint = done.hint;
      return 'blocked';
    }
    if (done.set) state.flags[done.set] = true;
    if (done.take) {
      takeItem(state, done.take);
      state.flags[`${done.take}Taken`] = true;
    }
    if (done.goto) {
      state.scene = done.goto;
      state.dialogue = null;
    }
    if (done.win) {
      state.flags.lampLit = true;
      state.screen = 'win';
      state.solved += 1;
      say(state, 'Mara', lineFor(state, 'win'));
      state.hint = 'The light is back.';
      return 'win';
    }
    state.solved += done.count === false ? 0 : 1;
    say(state, 'Wren', done.said);
    state.hint = done.nextHint;
    return 'solve';
  }
  say(state, 'Wren', `The ${item.name.toLowerCase()} doesn't help with that.`);
  state.hint = 'Try it somewhere else — or click the hotspot with empty hands to look closer.';
  return 'wrong';
}

/** The puzzles solved so far, for the win screen. */
export function puzzlesSolved(state) {
  return state.solved;
}
