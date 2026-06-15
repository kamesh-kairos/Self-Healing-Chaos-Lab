/**
 * Self-Healing Chaos Lab
 * ----------------------
 * Reports.jsx — Analytics/reports page. Three layout variants:
 *   - charts-grid:           2x2 grid of chart cards
 *   - charts-stacked:        full-width stacked charts
 *   - summary-then-charts:   KPI summary row, then charts
 */

import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import { useChaos } from '../context/ChaosContext';
import { generateId, generateClass, pickLayout, pickSynonym, pickRandomInt, mutateStructure } from '../engine/generators';
import { PAGE_LAYOUT_VARIANTS, rollOverlays } from '../engine/layouts';
import { SYNONYMS } from '../engine/synonyms';
import { ChaosButton, ChaosCard, SectionHeading, ChaosBadge, ChaosModal } from '../components/ChaosPrimitives';

function ChartBlock({ rng, title, healId, kind }) {
  const id = generateId(rng, 'chart');
  const cls = generateClass(rng, 1);
  return (
    <div
      id={id}
      data-heal-id={healId}
      className={`rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-700 dark:bg-slate-800 ${cls}`}
    >
      <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
      {kind === 'bar' && (
        <div className="flex h-40 items-end gap-2">
          {Array.from({ length: 8 }).map(() => {
            const barId = generateId(rng, 'rbar');
            const height = pickRandomInt(rng, 15, 100);
            return (
              <div
                key={barId}
                id={barId}
                style={{ height: `${height}%` }}
                className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-500 to-emerald-300 dark:from-emerald-600 dark:to-emerald-400"
              />
            );
          })}
        </div>
      )}
      {kind === 'line' && (
        <svg viewBox="0 0 200 80" className="h-40 w-full">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-brand-500"
            points={Array.from({ length: 10 })
              .map((_, i) => `${i * 22},${80 - pickRandomInt(rng, 10, 70)}`)
              .join(' ')}
          />
        </svg>
      )}
      {kind === 'donut' && (
        <div className="flex h-40 items-center justify-center">
          <svg viewBox="0 0 36 36" className="h-32 w-32">
            <circle cx="18" cy="18" r="16" fill="none" stroke="#e2e8f0" strokeWidth="3" />
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke="#6366f1"
              strokeWidth="3"
              strokeDasharray={`${pickRandomInt(rng, 30, 90)} 100`}
              strokeDashoffset="25"
              transform="rotate(-90 18 18)"
            />
          </svg>
        </div>
      )}
      {kind === 'table' && (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map(() => {
            const rowId = generateId(rng, 'mini-row');
            const pct = pickRandomInt(rng, 10, 100);
            return (
              <div key={rowId} id={rowId} className="flex items-center gap-3 text-sm">
                <div className="h-2 flex-1 rounded-full bg-slate-100 dark:bg-slate-700">
                  <div className="h-2 rounded-full bg-brand-500" style={{ width: `${pct}%` }} />
                </div>
                <span className="w-10 text-right text-slate-500 dark:text-slate-400">{pct}%</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Reports() {
  const chaos = useChaos();
  const rng = chaos.getRng('page-reports');

  const variant = pickLayout(rng, PAGE_LAYOUT_VARIANTS.reports);
  const overlays = rollOverlays(rng);
  const [modalOpen, setModalOpen] = useState(overlays.showModal);

  const heading = pickSynonym(rng, 'reports', SYNONYMS);
  const exportLabel = pickSynonym(rng, 'export', SYNONYMS);
  const applyLabel = pickSynonym(rng, 'apply', SYNONYMS);
  const cancelLabel = pickSynonym(rng, 'cancel', SYNONYMS);

  const chartDefs = mutateStructure(rng, [
    { key: 'revenue', title: `${pickSynonym(rng, 'revenue', SYNONYMS)} Over Time`, kind: 'line', healId: 'REPORT_CHART_REVENUE' },
    { key: 'growth', title: `${pickSynonym(rng, 'growth', SYNONYMS)} by Channel`, kind: 'bar', healId: 'REPORT_CHART_GROWTH' },
    { key: 'split', title: 'Traffic Sources', kind: 'donut', healId: 'REPORT_CHART_TRAFFIC' },
    { key: 'completion', title: 'Goal Completion', kind: 'table', healId: 'REPORT_CHART_GOALS' },
  ]);

  const gridCols = variant === 'charts-grid' ? 'sm:grid-cols-2' : '';

  const summaryRow = (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
      <ChaosCard rng={rng} title={pickSynonym(rng, 'revenue', SYNONYMS)} value="$192,400" sub="+9.4%" healId="REPORT_STAT_REVENUE" />
      <ChaosCard rng={rng} title={pickSynonym(rng, 'growth', SYNONYMS)} value="+18.6%" sub="vs Q1" healId="REPORT_STAT_GROWTH" />
      <ChaosCard rng={rng} title={pickSynonym(rng, 'active', SYNONYMS) + ' Users'} value="1,284" sub="+3.1%" healId="REPORT_STAT_ACTIVE" />
      <ChaosCard rng={rng} title="Churn Rate" value="2.1%" sub="-0.4%" healId="REPORT_STAT_CHURN" />
    </div>
  );

  return (
    <AppShell pageTitle={heading}>
      <SectionHeading rng={rng} text={heading} subtext="Analyze performance trends and key metrics." />

      <div className="mb-6 flex flex-wrap gap-3">
        <ChaosButton rng={rng} label={pickSynonym(rng, 'filter', SYNONYMS)} healId="REPORT_FILTER_BUTTON" variant="secondary" onClick={() => setModalOpen(true)} />
        <ChaosButton rng={rng} label={exportLabel} healId="REPORT_EXPORT_BUTTON" variant="primary" />
      </div>

      {variant === 'summary-then-charts' && summaryRow}

      <div className={`grid grid-cols-1 gap-6 ${gridCols}`}>
        {chartDefs.map((c) => (
          <ChartBlock key={c.id} rng={rng} title={c.title} kind={c.kind} healId={c.healId} />
        ))}
      </div>

      {modalOpen && (
        <ChaosModal rng={rng} title={pickSynonym(rng, 'filter', SYNONYMS) + ' Reports'} healId="REPORT_FILTER_MODAL" onClose={() => setModalOpen(false)}>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Date Range</label>
              <select className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last quarter</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <ChaosButton rng={rng} label={cancelLabel} healId="REPORT_FILTER_CANCEL" variant="secondary" onClick={() => setModalOpen(false)} />
            <ChaosButton rng={rng} label={applyLabel} healId="REPORT_FILTER_APPLY" variant="primary" onClick={() => setModalOpen(false)} />
          </div>
        </ChaosModal>
      )}
    </AppShell>
  );
}
