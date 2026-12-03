// Keyboard and mouse input. Keys type letters, Enter submits, Backspace
// undoes, R restarts. Clicks hit the areas render.js draws (tiles, buttons).

import { hitAreas } from './render.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './state.js';

/** Wire up keyboard input on the window. */
export function attachKeyboard(game) {
  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (game.screen === SCREEN_TITLE && (key === 'Enter' || key === ' ')) {
      game.start();
      event.preventDefault();
      return;
    }
    if (game.screen === SCREEN_OVER && (key === 'r' || key === 'R' || key === 'Enter')) {
      game.start();
      event.preventDefault();
      return;
    }
    if (game.screen !== SCREEN_PLAY) return;
    if (key === 'Enter') {
      game.submit();
      event.preventDefault();
    } else if (key === 'Backspace') {
      game.backspace();
      event.preventDefault();
    } else if (key === 'Escape') {
      game.clear();
    } else if (/^[a-zA-Z]$/.test(key)) {
      game.pickLetter(key.toUpperCase());
    }
  });
}

/**
 * Wire up mouse input on the canvas. `toLogical` converts a client point to
 * the 1280x720 logical coordinates render.js draws in.
 */
export function attachMouse(canvas, game, toLogical) {
  canvas.addEventListener('click', (event) => {
    const point = toLogical(event.clientX, event.clientY);
    for (const area of hitAreas(game)) {
      const rect = area.rect;
      if (point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h) {
        if (area.name === 'start' || area.name === 'again') game.start();
        else if (area.name === 'submit') game.submit();
        else if (area.name === 'clear') game.clear();
        else if (area.name.startsWith('tile:')) {
          const index = Number(area.name.slice(5));
          game.pickTile(game.tiles[index]);
        }
        return;
      }
    }
  });
}
