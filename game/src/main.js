// Boot: size the canvas to the window, run the fixed-step loop, and handle
// ?shot= modes (start/play/end) with a fixed seed for repeatable screenshots.

import { FIELD, STEP } from './config.js';
import { attachKeyboard, attachMouse } from './input.js';
import { render } from './render.js';
import { stageShot } from './shots.js';
import { Game } from './state.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') || '1') || 1;

const game = new Game(seed);

/** Scale the fixed 1280x720 field to fit the window, letterboxed. */
function resize() {
  const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  canvas.width = Math.round(FIELD.width * scale);
  canvas.height = Math.round(FIELD.height * scale);
  canvas.style.width = `${canvas.width}px`;
  canvas.style.height = `${canvas.height}px`;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function toLogical(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * FIELD.width,
    y: ((clientY - rect.top) / rect.height) * FIELD.height,
  };
}

/** One line for screen readers, updated as the game changes. */
function announce() {
  if (!status) return;
  if (game.screen === 'title') {
    status.textContent = 'Chain Reaction. Title screen. Press Enter or click START.';
  } else if (game.screen === 'play') {
    status.textContent = `Score ${game.score}. ${Math.ceil(game.timeLeft)} seconds left. Chain letter ${game.chainLetter || 'none'}, multiplier x${game.multiplier}. ${game.words.length} words found.`;
  } else if (game.screen === 'over') {
    status.textContent = `Time up. Final score ${game.score}, ${game.words.length} words found, best chain ${game.bestStreak}.`;
  } else {
    status.textContent = 'Get ready.';
  }
}

attachKeyboard(game);
attachMouse(canvas, game, toLogical);
window.addEventListener('resize', resize);
resize();

if (shot) {
  const staged = stageShot(shot, game);
  game.best = staged.best;
  render(ctx, game);
  announce();
} else {
  let last = performance.now();
  let accumulator = 0;
  let announced = '';
  function frame(now) {
    const elapsed = Math.min(0.25, (now - last) / 1000);
    last = now;
    accumulator += elapsed;
    while (accumulator >= STEP) {
      game.step(STEP);
      accumulator -= STEP;
    }
    render(ctx, game);
    const line = `${game.screen}|${game.score}|${Math.ceil(game.timeLeft)}|${game.words.length}`;
    if (line !== announced) {
      announced = line;
      announce();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
