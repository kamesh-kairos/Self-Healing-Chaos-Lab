/**
 * Self-Healing Chaos Lab
 * ----------------------
 * Dashboard.jsx — Overview page with KPI cards, a chart placeholder,
 * and a recent-activity feed. Three layout variants:
 *   - grid-3col:       3-column KPI grid + 2-col content row
 *   - grid-2col-wide:  2-column KPI grid (wider cards) + stacked content
 *   - stacked-feature: single hero feature card on top, KPIs below
 */

import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import { useChaos } from '../context/ChaosContext';
import { generateId, generateClass, pickLayout, pickSynonym, pickRandomInt, mutateStructure } from '../engine/generators';
import { PAGE_LAYOUT_VARIANTS, rollOverlays } from '../engine/layouts';
import { SYNONYMS } from '../engine/synonyms';
import { ChaosCard, ChaosButton, SectionHeading, ChaosBadge, ChaosModal, ChaosDrawer } from '../components/ChaosPrimitives';

const KPI_DEFS = [
  { key: 'revenue', value: '$84,210', sub: '+12.4% this month', icon: '💰' },
  { key: 'active', value: '1,284', sub: '+3.1% this week', icon: '✅' },
  { key: 'pending', value: '57', sub: '-2 since yesterday', icon: '⏳' },
  { key: 'growth', value: '+18.6%', sub: 'vs last quarter', icon: '📈' },
];

export default function Dashboard() {
  const chaos = useChaos();
  const rng = chaos.getRng('page-dashboard');

  const variant = pickLayout(rng, PAGE_LAYOUT_VARIANTS.dashboard);
  const overlays = rollOverlays(rng);
  const [modalOpen, setModalOpen] = useState(overlays.showModal);
  const [drawerOpen, setDrawerOpen] = useState(overlays.showDrawer);

  const kpiBlocks = mutateStructure(rng, KPI_DEFS.map((k) => ({ key: k.key })));
  const kpis = kpiBlocks.map((block, i) => {
    const def = KPI_DEFS.find((k) => k.key === block.key);
    return { ...def, ...block, title: pickSynonym(rng, def.key, SYNONYMS) };
  });

  const activityItems = [
    'New order #4821 was placed',
    'User Maria Chen updated her profile',
    'Monthly report generated',
    'Payment received from Acme Corp',
    'New team member invited',
  ];
  const shuffledActivity = mutateStructure(rng, activityItems.map((t, i) => ({ key: `act-${i}`, text: t })));

  const kpiGridCols =
    variant === 'grid-3col' ? 'sm:grid-cols-2 lg:grid-cols-3' :
    variant === 'grid-2col-wide' ? 'sm:grid-cols-2' :
    'sm:grid-cols-2 lg:grid-cols-4';

  const heading = pickSynonym(rng, 'dashboard', SYNONYMS);
  const welcome = pickSynonym(rng, 'welcome', SYNONYMS);
  const recentLabel = pickSynonym(rng, 'recentActivity', SYNONYMS);
  const viewLabel = pickSynonym(rng, 'view', SYNONYMS);
  const exportLabel = pickSynonym(rng, 'export', SYNONYMS);
  const refreshLabel = pickSynonym(rng, 'refresh', SYNONYMS);

  const renderKpis = () => (
    <div className={`grid grid-cols-1 gap-4 ${kpiGridCols}`}>
      {kpis.map((kpi) => (
        <ChaosCard
          key={kpi.id}
          rng={rng}
          title={kpi.title}
          value={kpi.value}
          sub={kpi.sub}
          icon={<span>{kpi.icon}</span>}
          healId={`KPI_${kpi.key.toUpperCase()}`}
        />
      ))}
    </div>
  );

  const chartCardId = generateId(rng, 'chart-card');
  const chartCls = generateClass(rng, 1);
  const renderChart = () => (
    <div
      id={chartCardId}
      data-heal-id="DASHBOARD_CHART"
      className={`rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-700 dark:bg-slate-800 ${chartCls}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          {pickSynonym(rng, 'revenue', SYNONYMS)} Trend
        </h3>
        <ChaosBadge rng={rng} label="Last 30 days" color="blue" />
      </div>
      <div className="flex h-48 items-end gap-2">
        {Array.from({ length: 12 }).map((_, i) => {
          const barId = generateId(rng, 'bar');
          const height = pickRandomInt(rng, 20, 100);
          return (
            <div
              key={barId}
              id={barId}
              style={{ height: `${height}%` }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-brand-500 to-brand-300 dark:from-brand-600 dark:to-brand-400"
            />
          );
        })}
      </div>
    </div>
  );

  const activityCardId = generateId(rng, 'activity-card');
  const renderActivity = () => (
    <div
      id={activityCardId}
      data-heal-id="RECENT_ACTIVITY_LIST"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-700 dark:bg-slate-800"
    >
      <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">{recentLabel}</h3>
      <ul className="space-y-3">
        {shuffledActivity.map((item) => (
          <li key={item.id} id={item.id} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-500" />
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <AppShell pageTitle={pickSynonym(rng, 'dashboard', SYNONYMS)}>
      <SectionHeading rng={rng} text={`${welcome}, Jordan`} subtext={`Here's what's happening with your business today.`} />

      <div className="mb-6 flex flex-wrap gap-3">
        <ChaosButton rng={rng} label={refreshLabel} healId="DASHBOARD_REFRESH_BUTTON" variant="secondary" onClick={() => setModalOpen(true)} />
        <ChaosButton rng={rng} label={exportLabel} healId="DASHBOARD_EXPORT_BUTTON" variant="primary" onClick={() => setDrawerOpen(true)} />
        <ChaosButton rng={rng} label={viewLabel} healId="DASHBOARD_VIEW_BUTTON" variant="ghost" />
      </div>

      {variant === 'stacked-feature' && (
        <div className="mb-6">{renderChart()}</div>
      )}

      <div className="mb-6">{renderKpis()}</div>

      {variant === 'grid-3col' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">{renderChart()}</div>
          <div>{renderActivity()}</div>
        </div>
      )}

      {variant === 'grid-2col-wide' && (
        <div className="space-y-6">
          {renderChart()}
          {renderActivity()}
        </div>
      )}

      {variant === 'stacked-feature' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {renderActivity()}
          <div
            data-heal-id="DASHBOARD_TIP_CARD"
            className="rounded-xl border border-dashed border-brand-300 bg-brand-50 p-5 text-sm text-brand-700 dark:border-brand-700 dark:bg-brand-900/20 dark:text-brand-300"
          >
            💡 Tip: Use the {pickSynonym(rng, 'search', SYNONYMS).toLowerCase()} bar above to quickly jump to any record.
          </div>
        </div>
      )}

      {modalOpen && (
        <ChaosModal rng={rng} title={pickSynonym(rng, 'confirmAction', SYNONYMS)} healId="DASHBOARD_REFRESH_MODAL" onClose={() => setModalOpen(false)}>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            This will reload all dashboard widgets with the latest data.
          </p>
          <div className="mt-4 flex justify-end gap-2">
            <ChaosButton rng={rng} label={pickSynonym(rng, 'cancel', SYNONYMS)} healId="DASHBOARD_MODAL_CANCEL" variant="secondary" onClick={() => setModalOpen(false)} />
            <ChaosButton rng={rng} label={pickSynonym(rng, 'submit', SYNONYMS)} healId="DASHBOARD_MODAL_CONFIRM" variant="primary" onClick={() => setModalOpen(false)} />
          </div>
        </ChaosModal>
      )}

      {drawerOpen && (
        <ChaosDrawer rng={rng} title={pickSynonym(rng, 'export', SYNONYMS) + ' Data'} healId="DASHBOARD_EXPORT_DRAWER" onClose={() => setDrawerOpen(false)}>
          <p className="text-sm text-slate-600 dark:text-slate-300">Choose a format to export your dashboard summary.</p>
          <div className="mt-4 flex flex-col gap-2">
            {['CSV', 'PDF', 'JSON'].map((fmt) => {
              const id = generateId(rng, 'export-opt');
              return (
                <label key={id} id={id} className="flex items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700">
                  <input type="radio" name="export-format" />
                  {fmt}
                </label>
              );
            })}
            <ChaosButton rng={rng} label={pickSynonym(rng, 'submit', SYNONYMS)} healId="DASHBOARD_DRAWER_SUBMIT" variant="primary" onClick={() => setDrawerOpen(false)} />
          </div>
        </ChaosDrawer>
      )}
    </AppShell>
  );
}
