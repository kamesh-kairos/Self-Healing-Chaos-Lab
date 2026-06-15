/**
 * Self-Healing Chaos Lab — UI Generator Engine
 * ---------------------------------------------
 * generators.js — Core primitives for runtime DOM mutation:
 *   generateId()     -> random element id
 *   generateClass()  -> random class name(s)
 *   pickRandom()     -> pick a random item from a list
 *   pickLayout()     -> pick a layout variant
 *   pickTheme()      -> pick light/dark theme
 *   mutateStructure()-> shuffle/mutate an array of structural blocks
 *
 * All functions accept an `rng` function (from rng.js, createRng())
 * so behaviour is deterministic per-seed but chaotic across refreshes.
 */

const ID_PREFIXES = [
  'el', 'node', 'frag', 'blk', 'cmp', 'ui', 'wgt', 'unit', 'cell', 'slot',
];

const CLASS_PREFIXES = [
  'box', 'panel', 'tile', 'shell', 'wrap', 'frame', 'zone', 'plate',
  'surface', 'card', 'pod', 'slab',
];

const CLASS_SUFFIXES = [
  'a1', 'b2', 'c3', 'x9', 'q7', 'z4', 'm5', 'k8', 'r2', 'v6', 'n3', 'p1',
];

/**
 * Generate a random-looking but valid HTML id, e.g. "node-7f2k9q".
 * Two calls with the same rng-state never collide because the rng
 * sequence advances on every call.
 */
export function generateId(rng, hint = '') {
  const prefix = pickRandom(rng, ID_PREFIXES);
  const rand = Math.floor(rng() * 1e8).toString(36);
  const hintPart = hint ? `-${hint}` : '';
  return `${prefix}${hintPart}-${rand}`;
}

/**
 * Generate one or more random class names. The classes carry no
 * semantic meaning on purpose — they exist purely to break brittle
 * class-based selectors used by naive automation scripts.
 */
export function generateClass(rng, count = 1) {
  const classes = [];
  for (let i = 0; i < count; i++) {
    const prefix = pickRandom(rng, CLASS_PREFIXES);
    const suffix = pickRandom(rng, CLASS_SUFFIXES);
    const rand = Math.floor(rng() * 1e6).toString(36);
    classes.push(`${prefix}-${suffix}-${rand}`);
  }
  return classes.join(' ');
}

/**
 * Pick a random element from an array using the supplied rng.
 */
export function pickRandom(rng, arr) {
  const idx = Math.floor(rng() * arr.length);
  return arr[idx];
}

/**
 * Pick a random integer in [min, max] inclusive.
 */
export function pickRandomInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

/**
 * Pick a layout variant by name from a provided list of variant names.
 * Centralized here so every page asks the same engine for variants.
 */
export function pickLayout(rng, variants) {
  return pickRandom(rng, variants);
}

/**
 * Pick a theme — 'light' or 'dark' — rotated per refresh/seed.
 */
export function pickTheme(rng) {
  return pickRandom(rng, ['light', 'dark']);
}

/**
 * Shuffle an array in-place using Fisher-Yates with the supplied rng.
 * Returns a new array (does not mutate the input).
 */
export function shuffle(rng, arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * mutateStructure(rng, blocks)
 *
 * Takes an array of "structural block" descriptors, e.g.
 *   [{ key: 'sidebar', ... }, { key: 'main', ... }, { key: 'footer', ... }]
 *
 * Returns a new array where:
 *  - order may be shuffled
 *  - a random subset of blocks may be marked `wrapped: true`
 *    (meaning the renderer should wrap them in an extra container div)
 *  - each block gets a fresh randomized `id` and `className`
 *
 * This is the main entry point pages call to chaotically restructure
 * their DOM on every render while keeping the same logical content.
 */
export function mutateStructure(rng, blocks, { allowReorder = true } = {}) {
  let working = allowReorder ? shuffle(rng, blocks) : [...blocks];

  return working.map((block) => {
    const wrapped = rng() < 0.35; // ~35% chance of extra wrapper div
    const extraClasses = pickRandomInt(rng, 1, 2);
    return {
      ...block,
      id: generateId(rng, block.key),
      className: generateClass(rng, extraClasses),
      wrapped,
      wrapperId: wrapped ? generateId(rng, `${block.key}-wrap`) : null,
      wrapperClass: wrapped ? generateClass(rng, 1) : null,
    };
  });
}

/**
 * pickSynonym(rng, key, dictionary)
 *
 * Given a synonym dictionary like:
 *   { login: ['Login', 'Sign In', 'Authenticate', 'Access Account'] }
 *
 * returns a random label for `key`. Falls back to the key itself if
 * not found.
 */
export function pickSynonym(rng, key, dictionary) {
  const options = dictionary[key];
  if (!options || options.length === 0) return key;
  return pickRandom(rng, options);
}
