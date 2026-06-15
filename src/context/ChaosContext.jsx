/**
 * Self-Healing Chaos Lab — UI Generator Engine
 * ---------------------------------------------
 * ChaosContext.jsx — React context providing a single shared "chaos
 * session" to the whole app:
 *
 *   - seed info (resolveSeed)
 *   - root rng (createRng)
 *   - global layout variant (sidebar position)
 *   - theme (light/dark)
 *
 * Individual pages derive their own sub-rng via deriveSeed() so that
 * each page's structure is independent but still reproducible for a
 * given top-level seed.
 */

import React, { createContext, useContext, useMemo } from "react";
import { resolveSeed, createRng, deriveSeed } from "../engine/rng";
import { pickRandom, pickTheme } from "../engine/generators";
import { GLOBAL_LAYOUT_VARIANTS } from "../engine/layouts";

const ChaosContext = createContext(null);

export function ChaosProvider({ children }) {
  const value = useMemo(() => {
    const { seedValue, seedNumber, isFixed } = resolveSeed();
    const rootRng = createRng(seedNumber);

    const theme = pickTheme(rootRng);
    const globalLayout = pickRandom(rootRng, GLOBAL_LAYOUT_VARIANTS);

    return {
      seedValue,
      seedNumber,
      isFixed,
      theme,
      globalLayout,
      /**
       * Get a fresh, independent RNG for a given label (e.g. page name).
       * Deterministic per seed, but distinct across labels.
       */
      getRng: (label) => createRng(deriveSeed(seedNumber, label)),
    };
  }, []);

  return (
    <ChaosContext.Provider value={value}>{children}</ChaosContext.Provider>
  );
}

export function useChaos() {
  const ctx = useContext(ChaosContext);
  if (!ctx) throw new Error("useChaos must be used within a ChaosProvider");
  return ctx;
}
