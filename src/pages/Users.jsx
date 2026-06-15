/**
 * Self-Healing Chaos Lab
 * ----------------------
 * Users.jsx — User management page. Three layout variants:
 *   - table-first:  search/filter bar + table, cards in sidebar
 *   - cards-first:  user summary cards on top, table below
 *   - split-panel:  table on left, detail/edit panel on right
 */

import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import { useChaos } from '../context/ChaosContext';
import { generateId, generateClass, pickLayout, pickSynonym, shuffle } from '../engine/generators';
import { PAGE_LAYOUT_VARIANTS, rollOverlays } from '../engine/layouts';
import { SYNONYMS } from '../engine/synonyms';
import { ChaosButton, ChaosInput, ChaosTable, ChaosBadge, SectionHeading, ChaosCard, ChaosModal } from '../components/ChaosPrimitives';

const USERS = [
  { name: 'Maria Chen', email: 'maria.chen@acme.io', role: 'Admin', status: 'Active' },
  { name: 'David Okafor', email: 'd.okafor@acme.io', role: 'Editor', status: 'Active' },
  { name: 'Priya Nair', email: 'priya.nair@acme.io', role: 'Viewer', status: 'Pending' },
  { name: 'Liam Walsh', email: 'liam.walsh@acme.io', role: 'Editor', status: 'Active' },
  { name: 'Sofia Rossi', email: 'sofia.rossi@acme.io', role: 'Admin', status: 'Inactive' },
];

export default function Users() {
  const chaos = useChaos();
  const rng = chaos.getRng('page-users');

  const variant = pickLayout(rng, PAGE_LAYOUT_VARIANTS.users);
  const overlays = rollOverlays(rng);
  const [modalOpen, setModalOpen] = useState(overlays.showModal);

  const heading = pickSynonym(rng, 'users', SYNONYMS);
  const addLabel = pickSynonym(rng, 'add', SYNONYMS);
  const searchLabel = pickSynonym(rng, 'search', SYNONYMS);
  const filterLabel = pickSynonym(rng, 'filter', SYNONYMS);
  const editLabel = pickSynonym(rng, 'edit', SYNONYMS);
  const deleteLabel = pickSynonym(rng, 'delete', SYNONYMS);
  const submitLabel = pickSynonym(rng, 'submit', SYNONYMS);
  const cancelLabel = pickSynonym(rng, 'cancel', SYNONYMS);

  const columns = [
    pickSynonym(rng, 'name', SYNONYMS),
    pickSynonym(rng, 'email', SYNONYMS),
    pickSynonym(rng, 'role', SYNONYMS),
    pickSynonym(rng, 'status', SYNONYMS),
    pickSynonym(rng, 'actions', SYNONYMS),
  ];

  const statusColor = (s) => (s === 'Active' ? 'green' : s === 'Pending' ? 'amber' : 'slate');

  const shuffledUsers = shuffle(rng, USERS);

  const rows = shuffledUsers.map((u) => {
    const editId = generateId(rng, 'edit-btn');
    const delId = generateId(rng, 'del-btn');
    return [
      u.name,
      u.email,
      <ChaosBadge key={generateId(rng, 'role-badge')} rng={rng} label={u.role} color="blue" />,
      <ChaosBadge key={generateId(rng, 'status-badge')} rng={rng} label={u.status} color={statusColor(u.status)} />,
      <div key={generateId(rng, 'actions-cell')} className="flex gap-2">
        <button id={editId} data-heal-id="USER_ROW_EDIT" className="text-brand-600 hover:underline dark:text-brand-400">{editLabel}</button>
        <button id={delId} data-heal-id="USER_ROW_DELETE" className="text-rose-600 hover:underline dark:text-rose-400">{deleteLabel}</button>
      </div>,
    ];
  });

  const filterBar = (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <div className="w-64">
        <ChaosInput rng={rng} label="" healId="USER_SEARCH_INPUT" placeholder={`${searchLabel} ${heading.toLowerCase()}...`} />
      </div>
      <ChaosButton rng={rng} label={filterLabel} healId="USER_FILTER_BUTTON" variant="secondary" />
      <div className="flex-1" />
      <ChaosButton rng={rng} label={`${addLabel} User`} healId="ADD_USER_BUTTON" variant="primary" onClick={() => setModalOpen(true)} />
    </div>
  );

  const table = <ChaosTable rng={rng} columns={columns} rows={rows} healId="USER_TABLE" />;

  const summaryCards = (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <ChaosCard rng={rng} title="Total Users" value="248" sub="+14 this month" healId="USER_STAT_TOTAL" />
      <ChaosCard rng={rng} title={pickSynonym(rng, 'active', SYNONYMS)} value="221" sub="89% of total" healId="USER_STAT_ACTIVE" />
      <ChaosCard rng={rng} title={pickSynonym(rng, 'pending', SYNONYMS)} value="9" sub="Awaiting approval" healId="USER_STAT_PENDING" />
    </div>
  );

  return (
    <AppShell pageTitle={heading}>
      <SectionHeading rng={rng} text={heading} subtext="Manage team members, roles, and permissions." />

      {variant === 'cards-first' && <div className="mb-6">{summaryCards}</div>}

      {variant === 'split-panel' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {filterBar}
            {table}
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-700 dark:bg-slate-800" data-heal-id="USER_DETAIL_PANEL">
            <h3 className="mb-3 text-base font-semibold text-slate-900 dark:text-white">{pickSynonym(rng, 'details', SYNONYMS)}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Select a user to view full account details, activity history, and permissions.</p>
            <div className="mt-4 space-y-3">
              <ChaosInput rng={rng} label={pickSynonym(rng, 'name', SYNONYMS)} healId="USER_DETAIL_NAME" placeholder="—" />
              <ChaosInput rng={rng} label={pickSynonym(rng, 'email', SYNONYMS)} healId="USER_DETAIL_EMAIL" placeholder="—" />
            </div>
          </div>
        </div>
      ) : (
        <>
          {filterBar}
          {table}
          {variant === 'table-first' && <div className="mt-6">{summaryCards}</div>}
        </>
      )}

      {modalOpen && (
        <ChaosModal rng={rng} title={`${addLabel} User`} healId="ADD_USER_MODAL" onClose={() => setModalOpen(false)}>
          <div className="space-y-3">
            <ChaosInput rng={rng} label={pickSynonym(rng, 'name', SYNONYMS)} healId="ADD_USER_NAME_INPUT" placeholder="e.g. Alex Johnson" />
            <ChaosInput rng={rng} label={pickSynonym(rng, 'email', SYNONYMS)} healId="ADD_USER_EMAIL_INPUT" placeholder="e.g. alex@company.com" type="email" />
            <ChaosInput rng={rng} label={pickSynonym(rng, 'role', SYNONYMS)} healId="ADD_USER_ROLE_INPUT" placeholder="e.g. Editor" />
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <ChaosButton rng={rng} label={cancelLabel} healId="ADD_USER_CANCEL" variant="secondary" onClick={() => setModalOpen(false)} />
            <ChaosButton rng={rng} label={submitLabel} healId="ADD_USER_SUBMIT" variant="primary" onClick={() => setModalOpen(false)} />
          </div>
        </ChaosModal>
      )}
    </AppShell>
  );
}
