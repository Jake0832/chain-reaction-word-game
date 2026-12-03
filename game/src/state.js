// The game itself: screens, the rack of letter tiles, the chain rule and the
// score. No drawing here — render.js draws whatever state this holds.

import {
  BAG, BEST_KEY, COUNTDOWN_SECONDS, LETTER_POINTS, MAX_MULTIPLIER, MIN_VOWELS,
  MIN_WORD, ROUND_SECONDS, TILE_COUNT, VOWELS,
} from './config.js';
import { makeRng, pickOne } from './random.js';
import { bestWord, canForm, isWord } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_COUNTDOWN = 'countdown';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

export const EVENT_NONE = 0;
export const EVENT_OVER = 1;

/** One letter tile on the rack. */
function makeTile(letter) {
  return { letter, used: false, id: Math.random().toString(36).slice(2, 8) };
}

export class Game {
  constructor(seed) {
    this.rng = makeRng(seed === undefined ? (Math.random() * 0xffffffff) >>> 0 : seed);
    this.screen = SCREEN_TITLE;
    this.best = 0;
    try {
      this.best = Number(localStorage.getItem(BEST_KEY)) || 0;
    } catch {
      this.best = 0;
    }
    this.reset();
  }

  reset() {
    this.tiles = [];
    this.dealAll();
    this.current = [];
    this.chainLetter = null;
    this.multiplier = 1;
    this.streak = 0;
    this.bestStreak = 0;
    this.score = 0;
    this.words = [];
    this.timeLeft = ROUND_SECONDS;
    this.countdown = COUNTDOWN_SECONDS;
    this.message = '';
    this.messageGood = true;
    this.lastWord = null;
    this.lastPoints = 0;
    this.shake = 0;
  }

  /** Deal a fresh rack of tiles. */
  dealAll() {
    this.tiles = [];
    for (let i = 0; i < TILE_COUNT; i += 1) this.tiles.push(makeTile(pickOne(this.rng, BAG)));
    this.ensureVowels();
  }

  /** Count vowels on the rack. */
  vowelCount() {
    let n = 0;
    for (const tile of this.tiles) if (VOWELS.includes(tile.letter)) n += 1;
    return n;
  }

  /** Swap consonants for vowels until the rack holds enough of them. */
  ensureVowels() {
    while (this.vowelCount() < MIN_VOWELS) {
      for (const tile of this.tiles) {
        if (!VOWELS.includes(tile.letter)) {
          tile.letter = pickOne(this.rng, VOWELS);
          break;
        }
      }
    }
  }

  /** Start the countdown, then play. */
  start() {
    this.reset();
    this.screen = SCREEN_COUNTDOWN;
  }

  /** The letters the player has picked so far, as a word. */
  currentWord() {
    return this.current.map((tile) => tile.letter).join('');
  }

  /** Pick a tile into the current word (mouse or keyboard). */
  pickTile(tile) {
    if (this.screen !== SCREEN_PLAY || tile.used) return;
    tile.used = true;
    this.current.push(tile);
    this.message = '';
  }

  /** Pick the first unused tile showing `letter` (keyboard typing). */
  pickLetter(letter) {
    if (this.screen !== SCREEN_PLAY) return;
    for (const tile of this.tiles) {
      if (!tile.used && tile.letter === letter) {
        this.pickTile(tile);
        return;
      }
    }
  }

  /** Take the last letter back off the current word. */
  backspace() {
    const tile = this.current.pop();
    if (tile) tile.used = false;
    this.message = '';
  }

  /** Clear the whole current word. */
  clear() {
    while (this.current.length > 0) this.backspace();
  }

  /** Points for a word before the chain multiplier. */
  basePoints(word) {
    let points = 0;
    for (const letter of word) points += LETTER_POINTS[letter] || 1;
    return points + word.length;
  }

  /** Submit the current word. Returns true when it was accepted. */
  submit() {
    if (this.screen !== SCREEN_PLAY) return false;
    const word = this.currentWord();
    if (word.length < MIN_WORD) {
      this.reject(`TOO SHORT — ${MIN_WORD} LETTERS MINIMUM`);
      return false;
    }
    if (!isWord(word)) {
      this.reject(`"${word}" IS NOT A WORD`);
      return false;
    }
    if (this.words.some((entry) => entry.word === word)) {
      this.clear();
      this.reject(`"${word}" ALREADY USED — TRY ANOTHER`);
      return false;
    }
    const chained = this.chainLetter !== null && word[0] === this.chainLetter;
    if (chained) {
      this.multiplier = Math.min(MAX_MULTIPLIER, this.multiplier + 1);
    } else {
      this.multiplier = 1;
      this.streak = 0;
    }
    const points = this.basePoints(word) * this.multiplier;
    this.score += points;
    this.lastWord = word;
    this.lastPoints = points;
    if (chained) {
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
    }
    this.words.push({ word, points, chained, mult: this.multiplier });
    const hadChain = this.chainLetter !== null;
    this.chainLetter = word[word.length - 1];
    this.message = chained
      ? `CHAIN x${this.multiplier}! +${points} — NEXT WORD STARTS WITH "${this.chainLetter}"`
      : hadChain
        ? `+${points} — CHAIN BROKEN, BACK TO x1 — NEXT WORD STARTS WITH "${this.chainLetter}"`
        : `+${points} — NEXT WORD STARTS WITH "${this.chainLetter}"`;
    this.messageGood = true;
    this.refill();
    this.clear();
    return true;
  }

  /** Show a red rejection message and shake the word. */
  reject(text) {
    this.message = text;
    this.messageGood = false;
    this.shake = 0.35;
  }

  /** Replace the used tiles with fresh letters from the bag. One fresh tile
   *  always matches the chain letter, so a chain is never dead on arrival. */
  refill() {
    const fresh = [];
    for (const tile of this.tiles) {
      if (tile.used) {
        tile.letter = pickOne(this.rng, BAG);
        tile.used = false;
        fresh.push(tile);
      }
    }
    this.ensureVowels();
    if (this.chainLetter && fresh.length > 0 && !this.tiles.some((tile) => tile.letter === this.chainLetter)) {
      fresh[0].letter = this.chainLetter;
    }
  }

  /** One fixed simulation step. `dt` seconds of play time pass. */
  step(dt) {
    if (this.screen === SCREEN_COUNTDOWN) {
      this.countdown -= dt;
      if (this.countdown <= 0) this.screen = SCREEN_PLAY;
      return EVENT_NONE;
    }
    if (this.screen !== SCREEN_PLAY) return EVENT_NONE;
    this.timeLeft -= dt;
    if (this.shake > 0) this.shake -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.finish();
      return EVENT_OVER;
    }
    return EVENT_NONE;
  }

  /** End the round and remember the best score. */
  finish() {
    this.screen = SCREEN_OVER;
    if (this.score > this.best) {
      this.best = this.score;
      try {
        localStorage.setItem(BEST_KEY, String(this.best));
      } catch {
        /* private mode: the best score just lives for this visit */
      }
    }
  }

  /** The autopilot's one move: find a word and submit it, or pass. */
  autopilotMove() {
    if (this.screen !== SCREEN_PLAY) return false;
    const used = new Set(this.words.map((entry) => entry.word));
    const word = bestWord(this.tiles, this.chainLetter, used);
    if (!word || !canForm(word, this.tiles)) return false;
    for (const letter of word) this.pickLetter(letter);
    return this.submit();
  }
}
