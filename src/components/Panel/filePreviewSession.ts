import { useSyncExternalStore } from 'react';

export type FilePreview = { name: string; url: string };
const previews = new Map<string, FilePreview>();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useFilePreview(conversationId: string) {
  return useSyncExternalStore(subscribe, () => previews.get(conversationId), () => undefined);
}

export function openFilePreview(conversationId: string, preview: FilePreview) {
  previews.set(conversationId, preview);
  listeners.forEach((listener) => listener());
}

export function closeFilePreview(conversationId: string) {
  previews.delete(conversationId);
  listeners.forEach((listener) => listener());
}
