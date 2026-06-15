/**
 * Self-Healing Chaos Lab — UI Generator Engine
 * ---------------------------------------------
 * layouts.js — Layout variant catalogs.
 *
 * Each page has at least 3 layout variants describing:
 *  - where the sidebar sits (left / right / top-collapsed)
 *  - how widgets/cards are arranged (grid columns, order)
 *  - whether a modal or drawer is shown on load
 *
 * pickLayout() in generators.js selects one of these per render
 * (deterministically when a seed is supplied).
 */

export const GLOBAL_LAYOUT_VARIANTS = [
  'sidebar-left',
  'sidebar-right',
  'sidebar-top-collapsed',
];

export const PAGE_LAYOUT_VARIANTS = {
  dashboard: ['grid-3col', 'grid-2col-wide', 'stacked-feature'],
  users: ['table-first', 'cards-first', 'split-panel'],
  orders: ['table-dense', 'table-with-summary', 'kanban-style'],
  reports: ['charts-grid', 'charts-stacked', 'summary-then-charts'],
  settings: ['tabs-horizontal', 'tabs-vertical', 'accordion-sections'],
};

/**
 * Decide whether a modal and/or drawer should be present this render.
 * Each page gets independent probabilities, derived from the rng.
 */
export function rollOverlays(rng) {
  return {
    showModal: rng() < 0.4,
    showDrawer: rng() < 0.35,
  };
}
