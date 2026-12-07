// The Lighthouse Keeper's Last Night — the boot.
//
// A normal visit opens the title screen and waits for the player. A visit
// with ?shot=start|play|cliff|lamp|end stages one frozen scene instead (the
// screenshots are taken this way): the game is played for real to reach
// that moment, then the frame holds still.

import { createGame } from './game.js';
import { bindInput } from './input.js';
import { render, renderTitle } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

if (shot) {
  const state = stageShot(shot);
  render(state);
  renderTitle();
} else {
  const state = createGame();
  renderTitle();
  bindInput(
    state,
    () => render(state),
    () => {
      state.screen = 'play';
      render(state);
    },
    () => {
      const fresh = createGame();
      Object.assign(state, fresh);
      state.screen = 'play';
      render(state);
    },
  );
  render(state);
}
