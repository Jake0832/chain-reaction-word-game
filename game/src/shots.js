// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh game for a fixed amount of game time, steered by
// a simple autopilot (find the best word the rack can make, submit it, wait
// a few seconds, repeat), so the frame is what a short game really looks
// like and the same seed always gives the same frame.

import { STEP } from './config.js';
import { EVENT_OVER, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './state.js';

const START_SECONDS = 4;
const PLAY_SECONDS = 34;
const END_LIMIT_SECONDS = 200;
/** Game seconds between one autopilot word and the next. */
const MOVE_EVERY_SECONDS = 4;

/**
 * Set `game` to the named scene (start, play or end; any other name is start)
 * and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, game) {
  game.reset();
  if (name !== 'play' && name !== 'end') {
    for (let index = 0; index < START_SECONDS / STEP; index += 1) game.step(STEP);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  game.start();
  const limit = name === 'end' ? END_LIMIT_SECONDS : PLAY_SECONDS;
  let sinceMove = 0;
  for (let index = 0; index < limit / STEP; index += 1) {
    if (game.step(STEP) & EVENT_OVER) break;
    if (game.screen !== SCREEN_PLAY) continue;
    sinceMove += STEP;
    if (sinceMove >= MOVE_EVERY_SECONDS) {
      sinceMove = 0;
      game.autopilotMove();
    }
  }
  const over = game.screen === SCREEN_OVER;
  return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: game.score };
}
