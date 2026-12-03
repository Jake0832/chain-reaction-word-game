// Everything the player sees, drawn on one canvas in a fixed 1280x720 space.
// The screens: title (rules + start), countdown, play (rack, word, chain,
// score, timer, word history) and over (final score + stats + play again).
// Buttons are drawn here and their hit areas are exported for input.js.

import { FIELD, FONT, MIN_WORD, PALETTE, ROUND_SECONDS } from './config.js';
import { SCREEN_COUNTDOWN, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './state.js';

const TILE = 96;
const TILE_GAP = 12;
const RACK_Y = 430;
const RACK_WIDTH = 8 * TILE + 7 * TILE_GAP;

function rackX() {
  return (FIELD.width - RACK_WIDTH) / 2;
}

export function tileRect(index) {
  return { x: rackX() + index * (TILE + TILE_GAP), y: RACK_Y, w: TILE, h: TILE };
}

export function submitRect() {
  return { x: FIELD.width / 2 - 210, y: 560, w: 200, h: 64 };
}

export function clearRect() {
  return { x: FIELD.width / 2 + 10, y: 560, w: 200, h: 64 };
}

export function startRect() {
  return { x: FIELD.width / 2 - 160, y: 560, w: 320, h: 72 };
}

export function againRect() {
  return { x: FIELD.width / 2 - 160, y: 560, w: 320, h: 72 };
}

/** The clickable areas for the current screen, as { name, rect }. */
export function hitAreas(game) {
  if (game.screen === SCREEN_TITLE) return [{ name: 'start', rect: startRect() }];
  if (game.screen === SCREEN_OVER) return [{ name: 'again', rect: againRect() }];
  if (game.screen !== SCREEN_PLAY) return [];
  const areas = game.tiles.map((tile, index) => ({ name: `tile:${index}`, rect: tileRect(index) }));
  areas.push({ name: 'submit', rect: submitRect() });
  areas.push({ name: 'clear', rect: clearRect() });
  return areas;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, weight, align) {
  ctx.fillStyle = color;
  ctx.font = `${weight || 700} ${size}px ${FONT}`;
  ctx.textAlign = align || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function button(ctx, rect, label, enabled) {
  ctx.fillStyle = enabled ? PALETTE.button : PALETTE.tileUsed;
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 14);
  ctx.fill();
  text(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, 30, PALETTE.buttonText, 800);
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawHud(ctx, game) {
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(0, 0, FIELD.width, 84);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, 84, FIELD.width, 3);
  text(ctx, `SCORE  ${game.score}`, 24, 44, 34, PALETTE.text, 800, 'left');
  const urgent = game.timeLeft <= 10;
  text(ctx, formatTime(game.timeLeft), FIELD.width / 2, 44, 40, urgent ? PALETTE.red : PALETTE.text, 800);
  const chain = game.chainLetter
    ? `CHAIN  ${game.chainLetter}  x${game.multiplier}`
    : 'CHAIN  —  x1';
  text(ctx, chain, FIELD.width - 24, 30, 30, PALETTE.chain, 800, 'right');
  text(ctx, `BEST ${Math.max(game.best, game.score)}`, FIELD.width - 24, 64, 20, PALETTE.muted, 600, 'right');
}

function drawWordLine(ctx, game) {
  const word = game.currentWord();
  const shakeX = game.shake > 0 ? (Math.random() - 0.5) * 14 : 0;
  const shown = word || (game.chainLetter ? `start with ${game.chainLetter}…` : 'type or tap letters…');
  text(ctx, shown, FIELD.width / 2 + shakeX, 190, 64, word ? PALETTE.text : PALETTE.muted, 800);
  const hint = game.current.length === 0
    ? (game.chainLetter ? `CHAIN LETTER: ${game.chainLetter} — a word starting with it scores more` : 'Spell any word, 3 letters or more')
    : `${game.current.length} letters — ENTER to submit`;
  text(ctx, hint, FIELD.width / 2, 248, 24, PALETTE.muted, 600);
  if (game.message) {
    text(ctx, game.message, FIELD.width / 2, 300, 28, game.messageGood ? PALETTE.green : PALETTE.red, 700);
  }
}

function drawRack(ctx, game) {
  for (let index = 0; index < game.tiles.length; index += 1) {
    const tile = game.tiles[index];
    const rect = tileRect(index);
    const hot = game.chainLetter && tile.letter === game.chainLetter && !tile.used;
    ctx.fillStyle = tile.used ? PALETTE.tileUsed : hot ? PALETTE.tileHot : PALETTE.tile;
    roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 14);
    ctx.fill();
    if (hot) {
      ctx.strokeStyle = PALETTE.chain;
      ctx.lineWidth = 4;
      roundRect(ctx, rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4, 12);
      ctx.stroke();
    }
    if (!tile.used) {
      text(ctx, tile.letter, rect.x + rect.w / 2, rect.y + rect.h / 2 - 6, 52, '#241a00', 800);
    }
  }
}

function drawHistory(ctx, game) {
  const recent = game.words.slice(-6).reverse();
  text(ctx, 'WORDS FOUND', 1080, 130, 22, PALETTE.muted, 700, 'left');
  recent.forEach((entry, i) => {
    const y = 164 + i * 34;
    const label = `${entry.word}  +${entry.points}${entry.chained ? `  x${entry.mult}` : ''}`;
    text(ctx, label, 1080, y, 24, entry.chained ? PALETTE.chain : PALETTE.text, 700, 'left');
  });
  if (game.words.length === 0) {
    text(ctx, '— none yet —', 1080, 164, 22, PALETTE.muted, 600, 'left');
  }
  text(ctx, `ROUND: ${ROUND_SECONDS}s  •  MIN WORD: ${MIN_WORD} LETTERS`, 24, 700, 20, PALETTE.muted, 600, 'left');
  text(ctx, `BEST CHAIN: ${game.bestStreak}  •  WORDS: ${game.words.length}`, FIELD.width - 24, 700, 20, PALETTE.muted, 600, 'right');
}

function drawTitle(ctx, game) {
  ctx.fillStyle = PALETTE.backdrop;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  text(ctx, 'CHAIN REACTION', FIELD.width / 2, 110, 88, PALETTE.accent, 900);
  text(ctx, 'the word game where every word sets up the next one', FIELD.width / 2, 178, 30, PALETTE.text, 600);
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, 140, 220, 1000, 250, 18);
  ctx.fill();
  const rules = [
    '1  Spell words from the 8 letter tiles — type or tap, ENTER to submit.',
    '2  THE TWIST: the last letter of your word becomes the CHAIN LETTER.',
    '3  Start the next word with it: the multiplier climbs x2, x3, x4.',
    '    One fresh tile always matches it, so a chain is never dead.',
    '4  Break the chain and you fall back to x1. 90 seconds — how far',
    '    can one chain of words take you?',
  ];
  rules.forEach((line, i) => {
    text(ctx, line, FIELD.width / 2, 252 + i * 36, 26, PALETTE.text, 600);
  });
  button(ctx, startRect(), game.best > 0 ? `▶  START  (BEST ${game.best})` : '▶  START', true);
  text(ctx, 'Keyboard: letters to pick · ENTER submit · BACKSPACE undo', FIELD.width / 2, 668, 22, PALETTE.muted, 600);
}

function drawCountdown(ctx, game) {
  drawHud(ctx, game);
  const n = Math.ceil(game.countdown);
  text(ctx, String(n), FIELD.width / 2, 340, 150, PALETTE.accent, 900);
  text(ctx, 'get ready…', FIELD.width / 2, 460, 32, PALETTE.muted, 600);
}

function drawOver(ctx, game) {
  ctx.fillStyle = PALETTE.backdrop;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  text(ctx, "TIME'S UP!", FIELD.width / 2, 100, 80, PALETTE.accent, 900);
  text(ctx, 'FINAL SCORE', FIELD.width / 2, 190, 30, PALETTE.muted, 700);
  text(ctx, String(game.score), FIELD.width / 2, 270, 110, PALETTE.text, 900);
  if (game.score >= game.best && game.score > 0) {
    text(ctx, '★ NEW BEST! ★', FIELD.width / 2, 350, 32, PALETTE.green, 800);
  }
  const bestWord = game.words.reduce((best, entry) => (entry.points > (best?.points || 0) ? entry : best), null);
  const stats = [
    `WORDS FOUND: ${game.words.length}`,
    `BEST CHAIN: ${game.bestStreak} IN A ROW`,
    `BEST WORD: ${bestWord ? `${bestWord.word} (+${bestWord.points})` : '—'}`,
    `BEST SCORE: ${game.best}`,
  ];
  stats.forEach((line, i) => {
    text(ctx, line, FIELD.width / 2, 412 + i * 36, 28, PALETTE.text, 700);
  });
  button(ctx, againRect(), '↻  PLAY AGAIN  (R)', true);
}

/** Draw the whole game for the current screen. */
export function render(ctx, game) {
  ctx.fillStyle = PALETTE.backdrop;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  if (game.screen === SCREEN_TITLE) {
    drawTitle(ctx, game);
    return;
  }
  if (game.screen === SCREEN_COUNTDOWN) {
    drawCountdown(ctx, game);
    return;
  }
  if (game.screen === SCREEN_OVER) {
    drawOver(ctx, game);
    return;
  }
  drawHud(ctx, game);
  drawWordLine(ctx, game);
  drawRack(ctx, game);
  drawHistory(ctx, game);
  button(ctx, submitRect(), 'SUBMIT ↵', game.current.length >= MIN_WORD);
  button(ctx, clearRect(), 'CLEAR', game.current.length > 0);
}
