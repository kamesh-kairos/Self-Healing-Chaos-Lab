# Self-Healing Chaos Lab

A React + Vite + Tailwind CSS application that simulates a real enterprise
SaaS admin dashboard (Stripe / Notion-admin style) — but on **every page
refresh**, the DOM structure, layout, element ordering, IDs, class names,
and text labels are regenerated.

It exists to stress-test **self-healing test automation tools**: locator
breakage, DOM restructuring, layout shifts, label/synonym drift, and
light/dark theme rotation.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Seed support (reproducible chaos)

Append `?seed=1234` (any string/number) to the URL to get a **reproducible**
UI structure — the same seed always regenerates the same layout, ids,
classes, labels, theme, and overlay state. Examples:

```
http://localhost:5173/?seed=1234
http://localhost:5173/#/users?seed=demo-run-7
```

Without a `seed` param, a fresh random seed is generated on every load, so
the UI is different on every refresh.

## Project structure

```
src/
  engine/
    rng.js          # seeded PRNG (mulberry32) + seed resolution from URL
    generators.js   # generateId, generateClass, pickRandom, pickLayout,
                     # pickTheme, mutateStructure, shuffle, pickSynonym
    synonyms.js      # synonym dictionaries (Login → Sign In → ...)
    layouts.js       # layout variant catalogs per page + overlay rolls
  context/
    ChaosContext.jsx # provides seed/theme/layout + per-label RNGs to pages
  components/
    AppShell.jsx     # arranges Sidebar / Topbar / main / Footer
    Sidebar.jsx      # nav with randomized order/ids/classes/labels
    Topbar.jsx       # search, notifications, profile, theme toggle
    Footer.jsx       # footer links (randomized order)
    ChaosPrimitives.jsx # Button, Card, Input, Badge, Modal, Drawer, Table
  pages/
    Dashboard.jsx    # 3 layout variants: grid-3col, grid-2col-wide, stacked-feature
    Users.jsx        # 3 layout variants: table-first, cards-first, split-panel
    Orders.jsx       # 3 layout variants: table-dense, table-with-summary, kanban-style
    Reports.jsx      # 3 layout variants: charts-grid, charts-stacked, summary-then-charts
    Settings.jsx     # 3 layout variants: tabs-horizontal, tabs-vertical, accordion-sections
```

## Debugging attribute

All key interactive elements carry a stable `data-heal-id` attribute
(e.g. `data-heal-id="USER_TABLE"`, `data-heal-id="LOGIN_BUTTON"`,
`data-heal-id="ADD_USER_BUTTON"`). This attribute:

- is **for debugging self-healing locator tools only**
- is **never read by application rendering logic**
- stays semantically stable across refreshes even though `id`,
  `className`, DOM nesting, ordering, and visible text all change

## What changes on every refresh

- Global layout variant (sidebar left / right / collapsed-to-top)
- Light vs dark theme
- Per-page layout variant (3+ per page)
- Order of sidebar nav items, topbar cluster items, footer links
- Order/grouping of KPI cards, table rows, kanban columns, settings sections
- Every generated `id` and `className`
- Visible text labels via synonym substitution (Login/Sign In/Authenticate/...)
- Presence of a modal and/or drawer on page load
- Extra wrapper `<div>`s inserted around some blocks (DOM depth mutation)
