import { useSyncExternalStore } from 'react';

type ImportedTableMessage = { id: string; name: string; rows: number; columns: number };
type TableSession = { messages: ImportedTableMessage[]; openTableId: string | null; openRevision: number };

const emptySession: TableSession = { messages: [], openTableId: null, openRevision: 0 };
const sessions = new Map<string, TableSession>();
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useTableSession(conversationId: string) {
  return useSyncExternalStore(subscribe, () => sessions.get(conversationId) ?? emptySession, () => emptySession);
}

export function announceImportedTable(conversationId: string, message: ImportedTableMessage) {
  const current = sessions.get(conversationId) ?? emptySession;
  sessions.set(conversationId, { ...current, messages: [...current.messages, message] });
  notify();
}

export function requestOpenImportedTable(conversationId: string, tableId: string) {
  const current = sessions.get(conversationId) ?? emptySession;
  sessions.set(conversationId, { ...current, openTableId: tableId, openRevision: current.openRevision + 1 });
  notify();
}
