/**
 * Self-Healing Chaos Lab
 * ----------------------
 * Sidebar.jsx — Sidebar navigation. Item order, icons, ids and classes
 * are all randomized per render via the chaos engine, but the set of
 * destinations (and their routes) stays stable so the app remains
 * navigable.
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { generateId, generateClass, pickSynonym, shuffle } from '../engine/generators';
import { SYNONYMS } from '../engine/synonyms';

const NAV_ITEMS = [
  { key: 'dashboard', path: '/', icon: '◇' },
  { key: 'users', path: '/users', icon: '◎' },
  { key: 'orders', path: '/orders', icon: '▣' },
  { key: 'reports', path: '/reports', icon: '◈' },
  { key: 'settings', path: '/settings', icon: '◐' },
];

export default function Sidebar({ rng, position = 'left' }) {
  const location = useLocation();
  const id = generateId(rng, 'sidebar');
  const cls = generateClass(rng, 2);
  const brandId = generateId(rng, 'brand');

  // Randomize order of nav items (but keep them all present)
  const items = shuffle(rng, NAV_ITEMS);

  const positionClasses =
    position === 'right'
      ? 'order-3 border-l'
      : position === 'top'
      ? 'w-full flex-row items-center border-b'
      : 'order-1 border-r';

  return (
    <aside
      id={id}
      data-heal-id="SIDEBAR_NAV"
      className={`${
        position === 'top' ? 'flex h-16 px-4' : 'flex w-64 flex-col px-4 py-6'
      } ${positionClasses} border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 ${cls}`}
    >
      <div id={brandId} className={`flex items-center gap-2 ${position === 'top' ? 'mr-8' : 'mb-8 px-2'}`}>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
          C
        </div>
        <span className="text-base font-semibold text-slate-900 dark:text-white">Chaos Lab</span>
      </div>
      <nav className={`flex ${position === 'top' ? 'flex-row gap-2' : 'flex-col gap-1'} flex-1`}>
        {items.map((item) => {
          const navId = generateId(rng, `nav-${item.key}`);
          const navCls = generateClass(rng, 1);
          const isActive = location.pathname === item.path;
          const label = pickSynonym(rng, item.key, SYNONYMS);
          return (
            <Link
              key={navId}
              id={navId}
              to={item.path}
              data-heal-id={`NAV_${item.key.toUpperCase()}`}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${navCls} ${
                isActive
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span aria-hidden="true">{item.icon}</span>
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
