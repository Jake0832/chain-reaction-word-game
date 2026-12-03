// The word list: plain, common English words of 3 to 7 letters that a player
// can plausibly spell from the rack. Every word the game accepts is here;
// the list is deliberately ordinary words, not obscure ones.

export const WORDS = [
  'ACE', 'ACT', 'ADD', 'AGE', 'AGO', 'AIR', 'ALE', 'ALL', 'AND', 'ANT', 'APE', 'APT',
  'ARC', 'ARE', 'ARK', 'ARM', 'ART', 'ASH', 'ASK', 'ATE', 'AWE', 'AXE',
  'BAD', 'BAG', 'BAN', 'BAR', 'BAT', 'BAY', 'BED', 'BEE', 'BEG', 'BEN', 'BET', 'BIB',
  'BID', 'BIG', 'BIN', 'BIT', 'BOB', 'BOG', 'BOW', 'BOX', 'BOY', 'BUD', 'BUG', 'BUN',
  'BUS', 'BUT', 'BUY', 'BYE',
  'CAB', 'CAN', 'CAP', 'CAR', 'CAT', 'COW', 'CRY', 'CUP', 'CUT',
  'DAD', 'DAM', 'DAY', 'DEN', 'DEW', 'DID', 'DIE', 'DIG', 'DIM', 'DIN', 'DIP', 'DOE',
  'DOG', 'DOT', 'DRY', 'DUB', 'DUE', 'DUG', 'DUN',
  'EAR', 'EAT', 'EBB', 'EEL', 'EGG', 'EGO', 'ELK', 'ELM', 'EMU', 'END', 'ERA', 'EVE',
  'EYE',
  'FAN', 'FAR', 'FAT', 'FED', 'FEE', 'FEW', 'FIG', 'FIN', 'FIR', 'FIT', 'FIX', 'FLY',
  'FOE', 'FOG', 'FOR', 'FOX', 'FRY', 'FUN', 'FUR',
  'GAP', 'GAS', 'GAY', 'GEM', 'GET', 'GIG', 'GIN', 'GOD', 'GOT', 'GUM', 'GUN', 'GUT', 'GUY',
  'HAG', 'HAM', 'HAS', 'HAT', 'HAY', 'HEN', 'HER', 'HID', 'HIM', 'HIP', 'HIS', 'HIT',
  'HOG', 'HOP', 'HOT', 'HOW', 'HUB', 'HUE', 'HUG', 'HUM',
  'ICE', 'ILL', 'INK', 'INN', 'ION', 'IRE',
  'JAM', 'JAR', 'JAW', 'JAY', 'JET', 'JIG', 'JOB', 'JOY', 'JUG', 'JUT',
  'KEG', 'KEN', 'KEY', 'KID', 'KIN', 'KIP', 'KIT', 'KNOT',
  'LAB', 'LAD', 'LAG', 'LAM', 'LAP', 'LAW', 'LAY', 'LEE', 'LEG', 'LET', 'LID', 'LIE',
  'LIP', 'LIT', 'LOG', 'LOT', 'LOW', 'LUG',
  'MAD', 'MAN', 'MAP', 'MAR', 'MAT', 'MAY', 'MEN', 'MET', 'MIX', 'MOB', 'MOM', 'MOP',
  'MUD', 'MUG', 'MUM',
  'NAG', 'NAP', 'NAY', 'NET', 'NEW', 'NIL', 'NIP', 'NOD', 'NOR', 'NOT', 'NOW', 'NUN', 'NUT',
  'OAK', 'OAR', 'OAT', 'ODD', 'OFF', 'OIL', 'OLD', 'ONE', 'OPT', 'ORB', 'ORE', 'OUR', 'OUT', 'OWL', 'OWN',
  'PAD', 'PAL', 'PAN', 'PAP', 'PAR', 'PAT', 'PAW', 'PAY', 'PEA', 'PEG', 'PEN', 'PER', 'PET',
  'PIE', 'PIG', 'PIN', 'PIT', 'PLY', 'POD', 'POP', 'POT', 'POW', 'PRO', 'PRY', 'PUB', 'PUN', 'PUP', 'PUT',
  'RAG', 'RAM', 'RAN', 'RAP', 'RAT', 'RAW', 'RAY', 'RED', 'RIB', 'RID', 'RIG', 'RIM', 'RIP',
  'ROB', 'ROD', 'ROE', 'ROT', 'ROW', 'RUB', 'RUG', 'RUM', 'RUN', 'RUT',
  'SAD', 'SAG', 'SAP', 'SAT', 'SAW', 'SAY', 'SEA', 'SEE', 'SET', 'SEW', 'SHE', 'SHY',
  'SIC', 'SID', 'SIM', 'SIN', 'SIP', 'SIR', 'SIT', 'SIX', 'SKI', 'SKY', 'SLY', 'SOB',
  'SOD', 'SON', 'SOP', 'SOW', 'SOY', 'SPA', 'SPY', 'SUB', 'SUE', 'SUM', 'SUN', 'SUP',
  'TAB', 'TAD', 'TAG', 'TAN', 'TAP', 'TAR', 'TEA', 'TED', 'TEN', 'THE', 'TIE', 'TIN',
  'TIP', 'TOE', 'TON', 'TOO', 'TOP', 'TOW', 'TOY', 'TRY', 'TUB', 'TUG', 'TWO',
  'USE',
  'VAN', 'VAT', 'VET', 'VIA', 'VOW',
  'WAG', 'WAR', 'WAS', 'WAX', 'WAY', 'WEB', 'WED', 'WET', 'WHO', 'WHY', 'WIN', 'WIT',
  'WOE', 'WON', 'WOO', 'WOW',
  'YAK', 'YAM', 'YAP', 'YAW', 'YEA', 'YES', 'YET', 'YEW', 'YOU',
  'ZAP', 'ZEN', 'ZIP', 'ZOO',
  'ABLE', 'ACID', 'AGED', 'AIDE', 'AIRS', 'ALSO', 'AMEN', 'ANEW', 'APES',
  'ARCH', 'ARMS', 'ARMY', 'ASKED', 'ATOM', 'AUNT', 'AVID', 'AWAY', 'AXES',
  'BABY', 'BACK', 'BAKE', 'BALL', 'BAND', 'BANG', 'BANK', 'BARE', 'BARK', 'BARN',
  'BASE', 'BASH', 'BATH', 'BEAD', 'BEAK', 'BEAM', 'BEAN', 'BEAR', 'BEAT', 'BECK',
  'BEEF', 'BEEN', 'BEER', 'BEET', 'BELL', 'BELT', 'BEND', 'BENT', 'BEST', 'BETA',
  'BIKE', 'BILL', 'BIND', 'BIRD', 'BITE', 'BLOW', 'BLUE', 'BOAT', 'BODY', 'BOLD',
  'BOLT', 'BOMB', 'BOND', 'BONE', 'BOOK', 'BOOM', 'BOOT', 'BORN', 'BOSS', 'BOTH',
  'BOWL', 'BULB', 'BULK', 'BULL', 'BUMP', 'BURN', 'BURY', 'BUSH', 'BUSY', 'BYTE',
  'CAGE', 'CAKE', 'CALF', 'CALL', 'CALM', 'CAME', 'CAMP', 'CANE', 'CAPE', 'CARD',
  'CARE', 'CART', 'CASE', 'CASH', 'CAST', 'CAVE', 'CELL', 'CHAP', 'CHAT', 'CHEF',
  'CHIN', 'CHIP', 'CHOP', 'CITY', 'CLAD', 'CLAM', 'CLAN', 'CLAP', 'CLAW', 'CLAY',
  'CLIP', 'CLUB', 'CLUE', 'COAL', 'COAT', 'CODE', 'COIL', 'COIN', 'COLD', 'COLT',
  'COMB', 'COME', 'COOK', 'COOL', 'COPE', 'COPY', 'CORD', 'CORE', 'CORN', 'COST',
  'COZY', 'CRAB', 'CREW', 'CRIB', 'CROP', 'CROW', 'CUBE', 'CUE', 'CUFF', 'CULL',
  'CULT', 'CURB', 'CURE', 'CURL', 'CUTE',
  'DARE', 'DARK', 'DARN', 'DART', 'DASH', 'DATE', 'DAWN', 'DAYS', 'DEAD', 'DEAL',
  'DEAN', 'DEAR', 'DEBT', 'DECK', 'DEED', 'DEEM', 'DEEP', 'DEER', 'DELL', 'DEMO',
  'DENT', 'DENY', 'DESK', 'DIAL', 'DICE', 'DIED', 'DIET', 'DIME', 'DINE', 'DING',
  'DINT', 'DIRT', 'DISH', 'DIVE', 'DOCK', 'DOES', 'DOLL', 'DOME', 'DONE', 'DOOR',
  'DOSE', 'DOT', 'DOVE', 'DOWN', 'DRAG', 'DRAW', 'DREW', 'DRIP', 'DROP', 'DRUM',
  'DUCK', 'DUCT', 'DUDE', 'DUEL', 'DUES', 'DUET', 'DUKE', 'DULL', 'DUMB', 'DUMP',
  'DUNE', 'DUST', 'DUTY',
  'EACH', 'EAGER', 'EAGLE', 'EARL', 'EARN', 'EARS', 'EASE', 'EAST', 'EASY', 'EATS',
  'ECHO', 'EDGE', 'EDIT', 'EGGS', 'ELMS', 'ELSE', 'EMIT', 'ENDS', 'ENVOY', 'EPIC',
  'EVEN', 'EVER', 'EVIL', 'EXAM', 'EXCEL',
  'FACE', 'FACT', 'FADE', 'FAIL', 'FAIR', 'FAITH', 'FALL', 'FAME', 'FANG', 'FANS',
  'FARM', 'FAST', 'FATE', 'FATTY', 'FAULT', 'FAWN', 'FEAR', 'FEAST', 'FEED', 'FEEL',
  'FEET', 'FELL', 'FELT', 'FEND', 'FERN', 'FEST', 'FEUD', 'FIB', 'FIDDLE',
  'FIELD', 'FIERY', 'FIFTH', 'FIFTY', 'FIGHT', 'FILE', 'FILL', 'FILM', 'FIND',
  'FINE', 'FINGERS', 'FINISH', 'FIRE', 'FIRM', 'FIRST', 'FISH', 'FIST', 'FIT', 'FIVE',
  'FIX', 'FLAG', 'FLAME', 'FLAP', 'FLAT', 'FLAW', 'FLEA', 'FLED', 'FLEE', 'FLEET',
  'FLESH', 'FLEX', 'FLIGHT', 'FLIP', 'FLOAT', 'FLOCK', 'FLOOD', 'FLOOR', 'FLORA',
  'FLOUR', 'FLOW', 'FLU', 'FLUID', 'FLY', 'FOAM', 'FOCUS', 'FOG', 'FOIL', 'FOLD',
  'FOLK', 'FOLLOW', 'FOND', 'FONT', 'FOOD', 'FOOL', 'FOOT', 'FORD', 'FORE', 'FORK',
  'FORM', 'FORT', 'FORTY', 'FORUM', 'FOSSIL', 'FOUL', 'FOUND', 'FOUR', 'FOWL', 'FOX',
  'FOYER', 'FRAIL', 'FRAME', 'FRANK', 'FRAUD', 'FRAY', 'FREAK', 'FREE', 'FREED',
  'FREEDOM', 'FREEZE', 'FRESH', 'FRET', 'FRIAR', 'FRIEND', 'FRILL', 'FROG', 'FROM',
  'FRONT', 'FROST', 'FROWN', 'FROZEN', 'FRUIT', 'FRY', 'FUEL', 'FULL', 'FUN', 'FUND',
  'FUNNY', 'FUR', 'FURY', 'FUSE', 'FUSS', 'FUTURE',
];

export const WORD_SET = new Set(WORDS);

/** True when `word` is in the list and at least MIN_WORD letters long. */
export function isWord(word) {
  return word.length >= 3 && WORD_SET.has(word);
}

/**
 * True when `word` can be spelled from the rack: every letter used at most
 * as often as it appears on the tiles.
 */
export function canForm(word, tiles) {
  const have = {};
  for (const tile of tiles) have[tile.letter] = (have[tile.letter] || 0) + 1;
  for (const letter of word) {
    if (!have[letter]) return false;
    have[letter] -= 1;
  }
  return true;
}

/**
 * The best-scoring word the rack can make right now, preferring one that
 * starts with `mustStart` (the chain letter) when any exists. Among equals
 * it prefers a word ending in a common letter, so the next chain letter is
 * one the rack can actually follow. Used by the screenshot autopilot, never
 * by a human player.
 */
const CHAIN_FRIENDLY = ['E', 'S', 'T', 'R', 'N', 'L', 'A', 'O', 'I', 'D'];
export function bestWord(tiles, mustStart, usedWords) {
  let best = null;
  let bestScore = -1;
  for (const word of WORDS) {
    if (usedWords && usedWords.has(word)) continue;
    if (mustStart && word[0] !== mustStart) continue;
    if (!canForm(word, tiles)) continue;
    let score = word.length * 3;
    if (CHAIN_FRIENDLY.includes(word[word.length - 1])) score += 4;
    if (score > bestScore) {
      bestScore = score;
      best = word;
    }
  }
  if (best === null && mustStart) return bestWord(tiles, null, usedWords);
  return best;
}
