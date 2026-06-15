/**
 * Self-Healing Chaos Lab — UI Generator Engine
 * ---------------------------------------------
 * rng.js — Seeded pseudo-random number generator.
 *
 * If ?seed=1234 is present in the URL, the same seed always produces
 * the same sequence of "random" values, making the generated UI
 * reproducible for a given seed. Without a seed, a random seed is
 * derived from Date.now() + Math.random(), so every refresh differs.
 */

// Mulberry32 - small, fast, seedable PRNG
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Convert any string into a 32-bit integer hash (used to turn a seed
// string like "1234" or "abc" into a numeric seed for mulberry32).
function hashStringToSeed(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return (h ^= h >>> 16) >>> 0;
}

/**
 * Resolve the seed for this session.
 * - If ?seed=XYZ is present, use it (string or number).
 * - Otherwise, generate a random seed so every refresh is different.
 */
export function resolveSeed() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get('seed');
    if (fromUrl !== null && fromUrl !== '') {
      return {
        seedValue: fromUrl,
        seedNumber: hashStringToSeed(String(fromUrl)),
        isFixed: true,
      };
    }
  } catch (e) {
    // window may not exist in non-browser contexts (SSR/tests)
  }
  const random = `${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
  return {
    seedValue: random,
    seedNumber: hashStringToSeed(random),
    isFixed: false,
  };
}

/**
 * Create a new RNG function bound to a numeric seed.
 * Each call to the returned function returns a float in [0, 1).
 */
export function createRng(seedNumber) {
  return mulberry32(seedNumber >>> 0);
}

/**
 * Derive a child seed from a parent seed + a label.
 * Useful so that "Dashboard page layout" and "Dashboard sidebar order"
 * can vary independently but still be deterministic per seed.
 */
export function deriveSeed(seedNumber, label) {
  return hashStringToSeed(`${seedNumber}:${label}`);
}
