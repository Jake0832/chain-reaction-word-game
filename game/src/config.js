// CHAIN REACTION — every tuning number, colour and rule in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to
// the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds. */
export const STEP = 1 / 60;

/** A round lasts this long, in seconds. */
export const ROUND_SECONDS = 90;

/** How many letter tiles are on the rack. */
export const TILE_COUNT = 8;

/** A word must be at least this many letters. */
export const MIN_WORD = 3;

/** The chain multiplier grows by one per chained word, up to this. */
export const MAX_MULTIPLIER = 4;

/** Seconds of countdown shown on the title screen before the first round. */
export const COUNTDOWN_SECONDS = 3;

/** Letter values, Scrabble-style: rare letters pay more. */
export const LETTER_POINTS = {
  A: 1, E: 1, I: 1, O: 1, U: 1, L: 1, N: 1, S: 1, T: 1, R: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};

/**
 * How often each letter comes out of the bag, in rough English frequency.
 * Vowels are heavy so the rack almost always makes words.
 */
export const BAG = (
  'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ'
).split('');

export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

/** The rack must always hold at least this many vowels, or a refill forces one. */
export const MIN_VOWELS = 2;

export const PALETTE = {
  backdrop: '#141021',
  panel: '#221a38',
  panelEdge: '#3d2f66',
  tile: '#f5e9c8',
  tileUsed: '#4a3f6b',
  tileHot: '#ffd23e',
  text: '#f7f3e8',
  muted: '#a89ec4',
  accent: '#ffd23e',
  green: '#5fd68a',
  red: '#ff6b6b',
  chain: '#ff9f43',
  button: '#ffd23e',
  buttonText: '#241a00',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'chain-reaction.best';
