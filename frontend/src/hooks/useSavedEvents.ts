"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "yuevent:saved-events";
const CHANGE_EVENT = "yuevent:saved-events-change";

let fallbackSnapshot: string | null = null;

function getSnapshot(): string | null {
  try {
    fallbackSnapshot = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Keep the in-memory snapshot when storage is unavailable.
  }
  return fallbackSnapshot;
}

function subscribe(onStoreChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function parseSavedIds(snapshot: string | null): ReadonlySet<string> {
  if (!snapshot) return new Set<string>();
  try {
    const parsed: unknown = JSON.parse(snapshot);
    return Array.isArray(parsed)
      ? new Set(parsed.filter((x): x is string => typeof x === "string"))
      : new Set<string>();
  } catch {
    return new Set<string>();
  }
}

function saveSnapshot(ids: ReadonlySet<string>): void {
  const snapshot = JSON.stringify([...ids]);
  fallbackSnapshot = snapshot;
  try {
    window.localStorage.setItem(STORAGE_KEY, snapshot);
  } catch {
    // Keep the updated state for this session when storage is unavailable.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export interface UseSavedEventsResult {
  savedIds: ReadonlySet<string>;
  savedCount: number;
  isSaved: (id: string) => boolean;
  toggleSave: (id: string) => void;
}

/** Bookmark event — persist di localStorage, tahan refresh. */
export function useSavedEvents(): UseSavedEventsResult {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => null,
  );
  const savedIds = useMemo(() => parseSavedIds(snapshot), [snapshot]);

  const toggleSave = useCallback((id: string): void => {
    const next = new Set(parseSavedIds(getSnapshot()));
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    saveSnapshot(next);
  }, []);

  const isSaved = useCallback(
    (id: string): boolean => savedIds.has(id),
    [savedIds],
  );

  return { savedIds, savedCount: savedIds.size, isSaved, toggleSave };
}