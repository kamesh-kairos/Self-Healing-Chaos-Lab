/**
 * Self-Healing Chaos Lab
 * ----------------------
 * Topbar.jsx — Top navigation bar with search, notifications, and
 * profile menu. Structure, ordering and labels are randomized per
 * render via the chaos engine.
 */

import React from 'react';
import { generateId, generateClass, pickSynonym, shuffle } from '../engine/generators';
import { SYNONYMS } from '../engine/synonyms';
import { ChaosBadge, ChaosInput } from './ChaosPrimitives';

export default function Topbar({ rng, pageTitle, seedInfo, theme, onToggleTheme }) {
  const id = generateId(rng, 'topbar');
  const cls = generateClass(rng, 2);
  const searchLabel = pickSynonym(rng, 'search', SYNONYMS);
  const notifLabel = pickSynonym(rng, 'notifications', SYNONYMS);
  const profileLabel = pickSynonym(rng, 'profile', SYNONYMS);

  // Randomize order of right-side cluster items
  const clusterItems = shuffle(rng, ['search', 'notifications', 'profile', 'theme']);

  const renderItem = (kind) => {
    switch (kind) {
      case 'search':
        return (
          <div key="search" className="hidden w-56 md:block">
            <ChaosInput rng={rng} label="" healId="TOP_SEARCH_INPUT" placeholder={`${searchLabel}...`} />
          </div>
        );
      case 'notifications': {
        const btnId = generateId(rng, 'notif-btn');
        return (
          <button
            key="notif"
            id={btnId}
            data-heal-id="NOTIFICATIONS_BUTTON"
            aria-label={notifLabel}
            className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            🔔
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
          </button>
        );
      }
      case 'profile': {
        const profId = generateId(rng, 'profile-btn');
        return (
          <button
            key="profile"
            id={profId}
            data-heal-id="PROFILE_MENU"
            aria-label={profileLabel}
            className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
              JR
            </div>
            <span className="hidden text-sm font-medium text-slate-700 dark:text-slate-200 sm:inline">{profileLabel}</span>
          </button>
        );
      }
      case 'theme': {
        const themeBtnId = generateId(rng, 'theme-btn');
        return (
          <button
            key="theme"
            id={themeBtnId}
            data-heal-id="THEME_TOGGLE"
            onClick={onToggleTheme}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            title="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        );
      }
      default:
        return null;
    }
  };

  return (
    <header
      id={id}
      data-heal-id="TOP_NAVBAR"
      className={`flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 dark:border-slate-700 dark:bg-slate-900 ${cls}`}
    >
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{pageTitle}</h2>
        <ChaosBadge rng={rng} label={`seed: ${String(seedInfo.seedValue).slice(0, 12)}`} color="blue" />
      </div>
      <div className="flex items-center gap-3">
        {clusterItems.map(renderItem)}
      </div>
    </header>
  );
}
