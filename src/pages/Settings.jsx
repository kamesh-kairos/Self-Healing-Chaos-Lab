/**
 * Self-Healing Chaos Lab
 * ----------------------
 * Settings.jsx — Settings page. Three layout variants:
 *   - tabs-horizontal: top tab bar switching sections
 *   - tabs-vertical:   left vertical tab list + content panel
 *   - accordion-sections: all sections stacked as accordions
 */

import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import { useChaos } from '../context/ChaosContext';
import { generateId, generateClass, pickLayout, pickSynonym, shuffle } from '../engine/generators';
import { PAGE_LAYOUT_VARIANTS } from '../engine/layouts';
import { SYNONYMS } from '../engine/synonyms';
import { ChaosButton, ChaosInput, SectionHeading } from '../components/ChaosPrimitives';

export default function Settings() {
  const chaos = useChaos();
  const rng = chaos.getRng('page-settings');

  const variant = pickLayout(rng, PAGE_LAYOUT_VARIANTS.settings);

  const heading = pickSynonym(rng, 'settings', SYNONYMS);
  const saveLabel = pickSynonym(rng, 'submit', SYNONYMS);
  const cancelLabel = pickSynonym(rng, 'cancel', SYNONYMS);

  const sections = shuffle(rng, [
    {
      key: 'profile',
      label: pickSynonym(rng, 'profile', SYNONYMS),
      healId: 'SETTINGS_SECTION_PROFILE',
      render: () => (
        <div className="space-y-4">
          <ChaosInput rng={rng} label={pickSynonym(rng, 'name', SYNONYMS)} healId="SETTINGS_PROFILE_NAME" placeholder="Jordan Reyes" />
          <ChaosInput rng={rng} label={pickSynonym(rng, 'email', SYNONYMS)} healId="SETTINGS_PROFILE_EMAIL" placeholder="jordan@company.com" type="email" />
          <ChaosInput rng={rng} label={pickSynonym(rng, 'description', SYNONYMS)} healId="SETTINGS_PROFILE_BIO" placeholder="Product designer at Chaos Lab" />
        </div>
      ),
    },
    {
      key: 'security',
      label: pickSynonym(rng, 'security', SYNONYMS),
      healId: 'SETTINGS_SECTION_SECURITY',
      render: () => (
        <div className="space-y-4">
          <ChaosInput rng={rng} label={`Current ${pickSynonym(rng, 'password', SYNONYMS)}`} healId="SETTINGS_CURRENT_PASSWORD" placeholder="••••••••" type="password" />
          <ChaosInput rng={rng} label={`New ${pickSynonym(rng, 'password', SYNONYMS)}`} healId="SETTINGS_NEW_PASSWORD" placeholder="••••••••" type="password" />
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input type="checkbox" className="rounded border-slate-300" />
            Enable two-factor authentication
          </label>
        </div>
      ),
    },
    {
      key: 'theme',
      label: pickSynonym(rng, 'theme', SYNONYMS),
      healId: 'SETTINGS_SECTION_THEME',
      render: () => (
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{pickSynonym(rng, 'theme', SYNONYMS)}</label>
            <div className="mt-2 flex gap-3">
              {['Light', 'Dark', 'System'].map((opt) => {
                const id = generateId(rng, 'theme-opt');
                return (
                  <label key={id} id={id} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700">
                    <input type="radio" name="theme-pref" />
                    {opt}
                  </label>
                );
              })}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{pickSynonym(rng, 'language', SYNONYMS)}</label>
            <select className="mt-1 w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white">
              <option>English (US)</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>
        </div>
      ),
    },
    {
      key: 'billing',
      label: pickSynonym(rng, 'billing', SYNONYMS),
      healId: 'SETTINGS_SECTION_BILLING',
      render: () => (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-200 p-4 text-sm dark:border-slate-700">
            <p className="font-medium text-slate-800 dark:text-slate-100">Pro Plan</p>
            <p className="text-slate-500 dark:text-slate-400">$49/month · renews on July 15, 2026</p>
          </div>
          <ChaosButton rng={rng} label="Manage Subscription" healId="SETTINGS_MANAGE_BILLING" variant="secondary" />
        </div>
      ),
    },
  ]);

  const [activeKey, setActiveKey] = useState(sections[0].key);
  const [openAccordions, setOpenAccordions] = useState(() => new Set([sections[0].key]));

  const toggleAccordion = (key) => {
    setOpenAccordions((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const SaveBar = () => (
    <div className="mt-6 flex justify-end gap-2">
      <ChaosButton rng={rng} label={cancelLabel} healId="SETTINGS_CANCEL_BUTTON" variant="secondary" />
      <ChaosButton rng={rng} label={saveLabel} healId="SETTINGS_SAVE_BUTTON" variant="primary" />
    </div>
  );

  const renderHorizontalTabs = () => (
    <div>
      <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-700">
        {sections.map((s) => {
          const tabId = generateId(rng, 'tab');
          const isActive = activeKey === s.key;
          return (
            <button
              key={tabId}
              id={tabId}
              data-heal-id={`SETTINGS_TAB_${s.key.toUpperCase()}`}
              onClick={() => setActiveKey(s.key)}
              className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
      <div data-heal-id={sections.find((s) => s.key === activeKey)?.healId} className="rounded-xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-700 dark:bg-slate-800">
        {sections.find((s) => s.key === activeKey)?.render()}
        <SaveBar />
      </div>
    </div>
  );

  const renderVerticalTabs = () => (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
      <div className="flex flex-col gap-1 md:col-span-1">
        {sections.map((s) => {
          const tabId = generateId(rng, 'vtab');
          const isActive = activeKey === s.key;
          return (
            <button
              key={tabId}
              id={tabId}
              data-heal-id={`SETTINGS_TAB_${s.key.toUpperCase()}`}
              onClick={() => setActiveKey(s.key)}
              className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
      <div data-heal-id={sections.find((s) => s.key === activeKey)?.healId} className="rounded-xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-700 dark:bg-slate-800 md:col-span-3">
        {sections.find((s) => s.key === activeKey)?.render()}
        <SaveBar />
      </div>
    </div>
  );

  const renderAccordions = () => (
    <div className="space-y-3">
      {sections.map((s) => {
        const headerId = generateId(rng, 'accordion-header');
        const isOpen = openAccordions.has(s.key);
        return (
          <div key={headerId} className="rounded-xl border border-slate-200 bg-white shadow-card dark:border-slate-700 dark:bg-slate-800">
            <button
              id={headerId}
              data-heal-id={s.healId + '_TOGGLE'}
              onClick={() => toggleAccordion(s.key)}
              className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white"
            >
              {s.label}
              <span>{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div data-heal-id={s.healId} className="border-t border-slate-100 px-5 py-4 dark:border-slate-700">
                {s.render()}
              </div>
            )}
          </div>
        );
      })}
      <SaveBar />
    </div>
  );

  return (
    <AppShell pageTitle={heading}>
      <SectionHeading rng={rng} text={heading} subtext="Manage your account preferences and configuration." />
      {variant === 'tabs-horizontal' && renderHorizontalTabs()}
      {variant === 'tabs-vertical' && renderVerticalTabs()}
      {variant === 'accordion-sections' && renderAccordions()}
    </AppShell>
  );
}
