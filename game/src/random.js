// A tiny seeded random number generator (mulberry32), so a screenshot scene
// with a fixed seed always deals the same rack and the same refill letters.
// Real play seeds it from Math.random; ?shot= modes pass a fixed seed.

export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** An integer in [0, n) from the given rng. */
export function pickInt(rng, n) {
  return Math.floor(rng() * n);
}

/** One element of `items`, chosen by the given rng. */
export function pickOne(rng, items) {
  return items[pickInt(rng, items.length)];
}
