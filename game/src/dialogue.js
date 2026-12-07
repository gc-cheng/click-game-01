// The Lighthouse Keeper's Last Night — the words.
//
// Mara is the one NPC, and she remembers what you did: her lines change as
// the night goes on. Wren's own thoughts are the look lines in scenes.js.
// lineFor picks the line that fits the state right now.

/**
 * Mara's line for the moment. She answers differently once you have the
 * oil, the matches, the key — and once the lamp is lit, she is someone else
 * entirely.
 */
export function lineFor(state, key) {
  if (key === 'win') {
    return 'There she blows! The Gull will see us now. You did it, keeper — you did it.';
  }
  if (key !== 'mara') return '';
  if (state.flags.lampOiled) {
    return 'The wick has oil now — strike a match and let her shine. The Gull is waiting on us.';
  }
  if (state.flags.matchesTaken) {
    return 'Matches! Good. Now the lamp — the wick is bone dry, it will need oil first.';
  }
  if (state.flags.doorUnlocked) {
    return 'You are out in the storm already? Mind the path, child. The lamp room is at the top.';
  }
  if (hasItem(state, 'key')) {
    return 'The brass key — aye, that opens the door. Go on, the night will not wait.';
  }
  if (hasItem(state, 'oil')) {
    return "That oil is for the lamp, mind — and the drawer sticks something awful. A drop of oil works wonders on it.";
  }
  if (state.flags.talkedMara) {
    return 'The lamp has gone out, Wren. The Gull is out there in this storm — if the light does not come back, she will find the rocks, not the harbour.';
  }
  return 'The lamp has gone out, Wren. The Gull is out there in this storm — if the light does not come back, she will find the rocks, not the harbour.';
}

function hasItem(state, id) {
  return state.inventory.includes(id);
}

/** The title screen's opening line, and the win screen's closing line. */
export const OPENING =
  'The storm came in after dark, and the lighthouse lamp went out. ' +
  'One apprentice, one old keeper, one ship out on a black sea.';

export const WIN_TEXT =
  'The beam sweeps out across the water, and the Gull turns toward it — ' +
  'toward the harbour, toward home. The night is yours, keeper.';
