/**
 * Self-Healing Chaos Lab
 * ----------------------
 * AppShell.jsx — Top-level page shell. Arranges Sidebar / Topbar /
 * main content / Footer according to the global layout variant
 * (sidebar-left, sidebar-right, sidebar-top-collapsed) chosen once
 * per chaos session.
 */

import React, { useState } from 'react';
import { useChaos } from '../context/ChaosContext';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Footer from './Footer';
import { generateId, generateClass } from '../engine/generators';

export default function AppShell({ pageTitle, children }) {
  const chaos = useChaos();
  const [theme, setTheme] = useState(chaos.theme);
  const layoutRng = chaos.getRng('shell-layout');

  const containerId = generateId(layoutRng, 'shell');
  const mainId = generateId(layoutRng, 'main');
  const mainCls = generateClass(layoutRng, 1);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const sidebarPos =
    chaos.globalLayout === 'sidebar-right'
      ? 'right'
      : chaos.globalLayout === 'sidebar-top-collapsed'
      ? 'top'
      : 'left';

  const isTopLayout = sidebarPos === 'top';

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div
        id={containerId}
        className={`min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 ${
          isTopLayout ? 'flex flex-col' : 'flex'
        }`}
      >
        <Sidebar rng={chaos.getRng(`sidebar-${chaos.seedValue}`)} position={sidebarPos} />

        <div className="flex flex-1 flex-col">
          <Topbar
            rng={chaos.getRng(`topbar-${chaos.seedValue}`)}
            pageTitle={pageTitle}
            seedInfo={chaos}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <main
            id={mainId}
            data-heal-id="MAIN_CONTENT"
            className={`flex-1 overflow-y-auto p-6 ${mainCls}`}
          >
            {children}
          </main>

          <Footer rng={chaos.getRng(`footer-${chaos.seedValue}`)} />
        </div>
      </div>
    </div>
  );
}
