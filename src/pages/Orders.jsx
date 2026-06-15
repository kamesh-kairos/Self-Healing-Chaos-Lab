/**
 * Self-Healing Chaos Lab
 * ----------------------
 * Orders.jsx — Orders/transactions page. Three layout variants:
 *   - table-dense:        compact table with toolbar
 *   - table-with-summary: KPI summary row above table
 *   - kanban-style:       orders grouped into status columns
 */

import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import { useChaos } from '../context/ChaosContext';
import { generateId, generateClass, pickLayout, pickSynonym, shuffle, mutateStructure } from '../engine/generators';
import { PAGE_LAYOUT_VARIANTS, rollOverlays } from '../engine/layouts';
import { SYNONYMS } from '../engine/synonyms';
import { ChaosButton, ChaosInput, ChaosTable, ChaosBadge, SectionHeading, ChaosCard, ChaosDrawer } from '../components/ChaosPrimitives';

const ORDERS = [
  { id: 'ORD-1042', customer: 'Acme Corp', amount: '$1,240.00', status: 'Completed', date: '2026-06-12' },
  { id: 'ORD-1043', customer: 'Globex Inc', amount: '$320.50', status: 'Pending', date: '2026-06-13' },
  { id: 'ORD-1044', customer: 'Initech', amount: '$89.99', status: 'Completed', date: '2026-06-13' },
  { id: 'ORD-1045', customer: 'Umbrella LLC', amount: '$2,015.00', status: 'Cancelled', date: '2026-06-14' },
  { id: 'ORD-1046', customer: 'Hooli', amount: '$540.00', status: 'Pending', date: '2026-06-14' },
  { id: 'ORD-1047', customer: 'Stark Industries', amount: '$7,890.00', status: 'Completed', date: '2026-06-15' },
];

export default function Orders() {
  const chaos = useChaos();
  const rng = chaos.getRng('page-orders');

  const variant = pickLayout(rng, PAGE_LAYOUT_VARIANTS.orders);
  const overlays = rollOverlays(rng);
  const [drawerOpen, setDrawerOpen] = useState(overlays.showDrawer);

  const heading = pickSynonym(rng, 'orders', SYNONYMS);
  const searchLabel = pickSynonym(rng, 'search', SYNONYMS);
  const filterLabel = pickSynonym(rng, 'filter', SYNONYMS);
  const exportLabel = pickSynonym(rng, 'export', SYNONYMS);
  const viewLabel = pickSynonym(rng, 'view', SYNONYMS);

  const statusColor = (s) => (s === 'Completed' ? 'green' : s === 'Pending' ? 'amber' : 'red');
  const statusLabel = (s) => {
    if (s === 'Completed') return pickSynonym(rng, 'completed', SYNONYMS);
    if (s === 'Pending') return pickSynonym(rng, 'pending', SYNONYMS);
    return 'Cancelled';
  };

  const shuffledOrders = shuffle(rng, ORDERS);

  const columns = [
    pickSynonym(rng, 'id', SYNONYMS),
    'Customer',
    pickSynonym(rng, 'amount', SYNONYMS),
    pickSynonym(rng, 'status', SYNONYMS),
    pickSynonym(rng, 'date', SYNONYMS),
    pickSynonym(rng, 'actions', SYNONYMS),
  ];

  const rows = shuffledOrders.map((o) => {
    const viewId = generateId(rng, 'view-order-btn');
    return [
      <span className="font-mono text-xs">{o.id}</span>,
      o.customer,
      o.amount,
      <ChaosBadge key={generateId(rng, 'order-status')} rng={rng} label={statusLabel(o.status)} color={statusColor(o.status)} />,
      o.date,
      <button id={viewId} data-heal-id="ORDER_ROW_VIEW" className="text-brand-600 hover:underline dark:text-brand-400">{viewLabel}</button>,
    ];
  });

  const toolbar = (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <div className="w-64">
        <ChaosInput rng={rng} label="" healId="ORDER_SEARCH_INPUT" placeholder={`${searchLabel} orders...`} />
      </div>
      <ChaosButton rng={rng} label={filterLabel} healId="ORDER_FILTER_BUTTON" variant="secondary" />
      <div className="flex-1" />
      <ChaosButton rng={rng} label={exportLabel} healId="ORDER_EXPORT_BUTTON" variant="secondary" onClick={() => setDrawerOpen(true)} />
    </div>
  );

  const table = <ChaosTable rng={rng} columns={columns} rows={rows} healId="ORDER_TABLE" />;

  const summaryRow = (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <ChaosCard rng={rng} title={`${pickSynonym(rng, 'total', SYNONYMS)} ${heading}`} value="6" sub="This week" healId="ORDER_STAT_TOTAL" />
      <ChaosCard rng={rng} title={pickSynonym(rng, 'completed', SYNONYMS)} value="3" sub="50% of total" healId="ORDER_STAT_COMPLETED" />
      <ChaosCard rng={rng} title={`${pickSynonym(rng, 'revenue', SYNONYMS)}`} value="$12,095.49" sub="+8.2% vs last week" healId="ORDER_STAT_REVENUE" />
    </div>
  );

  const kanbanColumns = mutateStructure(
    rng,
    [
      { key: 'Pending', label: pickSynonym(rng, 'pending', SYNONYMS) },
      { key: 'Completed', label: pickSynonym(rng, 'completed', SYNONYMS) },
      { key: 'Cancelled', label: 'Cancelled' },
    ],
    { allowReorder: true }
  );

  const renderKanban = () => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {kanbanColumns.map((col) => {
        const colOrders = shuffledOrders.filter((o) => o.status === col.key);
        return (
          <div
            key={col.id}
            id={col.id}
            data-heal-id={`ORDER_KANBAN_${col.key.toUpperCase()}`}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-700 dark:bg-slate-800"
          >
            <h3 className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white">
              {col.label}
              <ChaosBadge rng={rng} label={String(colOrders.length)} color={statusColor(col.key)} />
            </h3>
            <div className="space-y-2">
              {colOrders.map((o) => {
                const cardId = generateId(rng, 'kanban-card');
                return (
                  <div key={cardId} id={cardId} className="rounded-lg border border-slate-100 p-3 text-sm dark:border-slate-700">
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{o.id}</p>
                    <p className="font-medium text-slate-800 dark:text-slate-100">{o.customer}</p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{o.amount}</p>
                  </div>
                );
              })}
              {colOrders.length === 0 && (
                <p className="text-xs text-slate-400 dark:text-slate-500">No orders</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <AppShell pageTitle={heading}>
      <SectionHeading rng={rng} text={heading} subtext="Track and manage customer transactions." />

      {variant === 'table-with-summary' && summaryRow}

      {variant === 'kanban-style' ? (
        <>
          {toolbar}
          {renderKanban()}
        </>
      ) : (
        <>
          {toolbar}
          {table}
        </>
      )}

      {drawerOpen && (
        <ChaosDrawer rng={rng} title={`${exportLabel} ${heading}`} healId="ORDER_EXPORT_DRAWER" onClose={() => setDrawerOpen(false)}>
          <p className="text-sm text-slate-600 dark:text-slate-300">Choose a date range and format to export order data.</p>
          <div className="mt-4 space-y-3">
            <ChaosInput rng={rng} label="From" healId="ORDER_EXPORT_FROM" type="date" />
            <ChaosInput rng={rng} label="To" healId="ORDER_EXPORT_TO" type="date" />
            <ChaosButton rng={rng} label={pickSynonym(rng, 'submit', SYNONYMS)} healId="ORDER_EXPORT_SUBMIT" variant="primary" onClick={() => setDrawerOpen(false)} />
          </div>
        </ChaosDrawer>
      )}
    </AppShell>
  );
}
