import { useSyncExternalStore } from 'react';
import type { ImportedDataTable } from './parseDataTable';

export type TableAdjustment = {
  original: ImportedDataTable;
  adjusted: ImportedDataTable;
  plan: string;
  revision: number;
  status: 'pending' | 'accepted' | 'rejected';
  source: 'local-rule' | 'external';
  tableName: string;
  question: string;
  createdAt: number;
  decidedAt?: number;
};

export type AdjustmentHistory = { tableId: string; adjustment: TableAdjustment };

const adjustments = new Map<string, TableAdjustment>();
const histories = new Map<string, AdjustmentHistory[]>();
const listeners = new Map<string, Set<() => void>>();
const historyListeners = new Map<string, Set<() => void>>();
const emptyHistory: AdjustmentHistory[] = [];
const copy = (table: ImportedDataTable): ImportedDataTable => ({ name: table.name, columns: [...table.columns], rows: table.rows.map((row) => [...row]) });

function notify(conversationId: string, tableId: string) {
  listeners.get(keyFor(conversationId, tableId))?.forEach((listener) => listener());
  historyListeners.get(conversationId)?.forEach((listener) => listener());
}

function record(conversationId: string, tableId: string, adjustment: TableAdjustment) {
  const key = keyFor(conversationId, tableId);
  adjustments.set(key, adjustment);
  histories.set(conversationId, [...(histories.get(conversationId) ?? []), { tableId, adjustment }]);
  notify(conversationId, tableId);
}
const keyFor = (conversationId: string, tableId: string) => `${conversationId}:${tableId}`;

// The producer must identify the source table and supply the full adjusted result.
// A new result replaces the previous proposal; the original snapshot remains unchanged.
export function publishTableAdjustment(conversationId: string, tableId: string, original: ImportedDataTable, adjusted: ImportedDataTable, plan: string, question = '') {
  if (!conversationId || !tableId || !plan.trim() || !adjusted.columns.length ||
      adjusted.rows.some((row) => row.length !== adjusted.columns.length)) {
    throw new Error('调整结果需要来源表、完整的调整后表格和计划说明');
  }
  if (adjustments.get(keyFor(conversationId, tableId))?.status === 'pending') throw new Error('请先处理当前待确认的提议');
  const revision = (histories.get(conversationId) ?? []).filter((item) => item.tableId === tableId).length + 1;
  record(conversationId, tableId, { original: copy(original), adjusted: copy(adjusted), plan: plan.trim(), question, tableName: original.name,
    revision, status: 'pending', source: 'external', createdAt: Date.now() });
}

export function useAdjustmentHistory(conversationId: string): AdjustmentHistory[] {
  return useSyncExternalStore((listener) => {
    const bucket = historyListeners.get(conversationId) ?? new Set<() => void>();
    bucket.add(listener);
    historyListeners.set(conversationId, bucket);
    return () => { bucket.delete(listener); if (!bucket.size) historyListeners.delete(conversationId); };
  }, () => histories.get(conversationId) ?? emptyHistory, () => emptyHistory);
}

export function useTableAdjustment(conversationId: string, tableId: string | null): TableAdjustment | undefined {
  const key = tableId ? keyFor(conversationId, tableId) : '';
  return useSyncExternalStore(
    (listener) => {
      if (!key) return () => {};
      const bucket = listeners.get(key) ?? new Set<() => void>();
      bucket.add(listener);
      listeners.set(key, bucket);
      return () => { bucket.delete(listener); if (!bucket.size) listeners.delete(key); };
    },
    () => adjustments.get(key),
    () => undefined,
  );
}

export type TableChange = { column: string; before: string; after: string; kind: 'added' | 'removed' | 'changed' };

export function compareTables(original: ImportedDataTable, adjusted: ImportedDataTable): TableChange[] {
  const changes: TableChange[] = [];
  const beforeColumns = new Set(original.columns);
  const afterColumns = new Set(adjusted.columns);
  for (const column of original.columns) if (!afterColumns.has(column)) changes.push({ column, before: column, after: '', kind: 'removed' });
  for (const column of adjusted.columns) if (!beforeColumns.has(column)) changes.push({ column, before: '', after: column, kind: 'added' });
  if (original.columns.join('\u0000') === adjusted.columns.join('\u0000')) {
    const remaining = new Map<string, number>();
    adjusted.rows.forEach((row) => remaining.set(JSON.stringify(row), (remaining.get(JSON.stringify(row)) ?? 0) + 1));
    original.rows.forEach((row, index) => {
      const key = JSON.stringify(row);
      const count = remaining.get(key) ?? 0;
      if (count) remaining.set(key, count - 1);
      else changes.push({ column: `第 ${index + 1} 行`, before: row.join(' | '), after: '', kind: 'removed' });
    });
    const originalCounts = new Map<string, number>();
    original.rows.forEach((row) => originalCounts.set(JSON.stringify(row), (originalCounts.get(JSON.stringify(row)) ?? 0) + 1));
    adjusted.rows.forEach((row, index) => {
      const key = JSON.stringify(row);
      const count = originalCounts.get(key) ?? 0;
      if (count) originalCounts.set(key, count - 1);
      else changes.push({ column: `第 ${index + 1} 行`, before: '', after: row.join(' | '), kind: 'added' });
    });
  } else {
    for (let row = 0; row < Math.max(original.rows.length, adjusted.rows.length); row++) {
      for (const column of adjusted.columns.filter((name) => beforeColumns.has(name))) {
        const before = original.rows[row]?.[original.columns.indexOf(column)] ?? '';
        const after = adjusted.rows[row]?.[adjusted.columns.indexOf(column)] ?? '';
        if (before !== after) changes.push({ column: `${row + 1} · ${column}`, before, after, kind: 'changed' });
      }
    }
  }
  return changes;
}
