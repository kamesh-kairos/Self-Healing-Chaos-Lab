/**
 * Self-Healing Chaos Lab
 * ----------------------
 * ChaosPrimitives.jsx — Low-level building blocks used by every page.
 *
 * Each primitive:
 *  - accepts an `rng` to generate its own id/className
 *  - accepts a `healId` (data-heal-id) for automation debugging only
 *  - renders randomized wrapper structure sometimes (extra <div>/<span>)
 *
 * IMPORTANT: data-heal-id is for debugging self-healing tools ONLY.
 * It must never be read by rendering logic itself.
 */

import React from 'react';
import { generateId, generateClass, pickRandomInt } from '../engine/generators';

/** Randomly wrap children in an extra div to mutate DOM depth. */
export function MaybeWrap({ rng, chance = 0.4, children, className = '' }) {
  if (rng() < chance) {
    const id = generateId(rng, 'wrap');
    const cls = generateClass(rng, 1);
    return (
      <div id={id} className={`${cls} ${className}`}>
        {children}
      </div>
    );
  }
  return <>{children}</>;
}

export function ChaosButton({ rng, label, healId, variant = 'primary', onClick, type = 'button' }) {
  const id = generateId(rng, 'btn');
  const cls = generateClass(rng, 2);
  const base =
    'inline-flex items-center justify-center rounded-lg text-sm font-medium px-4 py-2 transition-colors shadow-soft focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variants = {
    primary:
      'bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500 dark:bg-brand-500 dark:hover:bg-brand-600',
    secondary:
      'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 focus:ring-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700',
    ghost:
      'bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-200 dark:text-slate-300 dark:hover:bg-slate-800',
    danger:
      'bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500',
  };
  return (
    <button
      id={id}
      type={type}
      className={`${base} ${variants[variant] || variants.primary} ${cls}`}
      data-heal-id={healId}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export function ChaosCard({ rng, title, value, sub, healId, icon, children }) {
  const id = generateId(rng, 'card');
  const titleId = generateId(rng, 'card-title');
  const cls = generateClass(rng, 2);
  return (
    <div
      id={id}
      className={`rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-700 dark:bg-slate-800 ${cls}`}
      data-heal-id={healId}
    >
      <div className="flex items-start justify-between">
        <div>
          <p id={titleId} className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>
          {value !== undefined && (
            <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
          )}
          {sub && <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">{sub}</p>}
        </div>
        {icon && (
          <div className="rounded-lg bg-brand-50 p-2 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
            {icon}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

export function ChaosInput({ rng, label, healId, placeholder, type = 'text' }) {
  const id = generateId(rng, 'input');
  const labelId = generateId(rng, 'label');
  const cls = generateClass(rng, 1);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} id={labelId} className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        data-heal-id={healId}
        className={`rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white ${cls}`}
      />
    </div>
  );
}

export function ChaosBadge({ rng, label, color = 'slate' }) {
  const id = generateId(rng, 'badge');
  const cls = generateClass(rng, 1);
  const colors = {
    slate: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
    green: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    amber: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    red: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  };
  return (
    <span id={id} className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[color]} ${cls}`}>
      {label}
    </span>
  );
}

export function ChaosModal({ rng, title, healId, onClose, children }) {
  const id = generateId(rng, 'modal');
  const overlayId = generateId(rng, 'overlay');
  const cls = generateClass(rng, 1);
  return (
    <div
      id={overlayId}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <div
        id={id}
        data-heal-id={healId}
        className={`w-full max-w-md rounded-xl bg-white p-6 shadow-2xl dark:bg-slate-800 ${cls}`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700"
            data-heal-id={healId ? `${healId}_CLOSE` : undefined}
          >
            ✕
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

export function ChaosDrawer({ rng, title, healId, side = 'right', onClose, children }) {
  const id = generateId(rng, 'drawer');
  const cls = generateClass(rng, 1);
  const sideClasses = side === 'right' ? 'right-0' : 'left-0';
  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-slate-900/40">
      <div
        id={id}
        data-heal-id={healId}
        className={`h-full w-full max-w-sm bg-white p-6 shadow-2xl dark:bg-slate-800 ${sideClasses} ${cls} absolute`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700"
            data-heal-id={healId ? `${healId}_CLOSE` : undefined}
          >
            ✕
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

export function ChaosTable({ rng, columns, rows, healId, caption }) {
  const id = generateId(rng, 'table');
  const cls = generateClass(rng, 1);
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card dark:border-slate-700 dark:bg-slate-800">
      <table id={id} data-heal-id={healId} className={`min-w-full divide-y divide-slate-200 dark:divide-slate-700 ${cls}`}>
        {caption && <caption className="px-4 py-2 text-left text-sm text-slate-500 dark:text-slate-400">{caption}</caption>}
        <thead className="bg-slate-50 dark:bg-slate-900/40">
          <tr>
            {columns.map((col) => {
              const thId = generateId(rng, 'th');
              return (
                <th
                  key={thId}
                  id={thId}
                  scope="col"
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
                >
                  {col}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
          {rows.map((row, rIdx) => {
            const trId = generateId(rng, 'row');
            return (
              <tr key={trId} id={trId} className="hover:bg-slate-50 dark:hover:bg-slate-900/30">
                {row.map((cell, cIdx) => {
                  const tdId = generateId(rng, 'cell');
                  return (
                    <td key={tdId} id={tdId} className="whitespace-nowrap px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
                      {cell}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function SectionHeading({ rng, text, subtext }) {
  const id = generateId(rng, 'heading');
  const subId = generateId(rng, 'subheading');
  return (
    <div className={pickRandomInt(rng, 0, 1) === 0 ? 'mb-6' : 'mb-6 flex items-end justify-between'}>
      <div>
        <h1 id={id} className="text-2xl font-bold text-slate-900 dark:text-white">{text}</h1>
        {subtext && <p id={subId} className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtext}</p>}
      </div>
    </div>
  );
}
