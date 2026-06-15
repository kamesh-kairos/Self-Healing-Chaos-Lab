/**
 * Self-Healing Chaos Lab
 * ----------------------
 * Footer.jsx — Page footer. Content order and ids randomized per render.
 */

import React from 'react';
import { generateId, generateClass, shuffle } from '../engine/generators';

export default function Footer({ rng }) {
  const id = generateId(rng, 'footer');
  const cls = generateClass(rng, 1);

  const links = shuffle(rng, ['Privacy Policy', 'Terms of Service', 'Documentation', 'Support']);

  return (
    <footer
      id={id}
      data-heal-id="PAGE_FOOTER"
      className={`flex flex-col gap-2 border-t border-slate-200 bg-white px-6 py-4 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between ${cls}`}
    >
      <span>© 2026 Chaos Lab Inc. All rights reserved.</span>
      <div className="flex gap-4">
        {links.map((link) => {
          const linkId = generateId(rng, 'footer-link');
          return (
            <a key={linkId} id={linkId} href="#" className="hover:text-slate-700 dark:hover:text-slate-200">
              {link}
            </a>
          );
        })}
      </div>
    </footer>
  );
}
