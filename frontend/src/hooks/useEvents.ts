"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fetchEvents } from "@/services/eventApi";
import type {
  Event,
  EventsResponse,
  UseEventsResult,
} from "@/types/event";

/**
 * State machine data event: loading → data | error, dengan refetch aman
 * dari race condition. Siap di-swap ke React Query tanpa mengubah komponen.
 */
export function useEvents(): UseEventsResult {
  const [events, setEvents] = useState<readonly Event[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<EventsResponse["source"] | null>(null);
  const requestIdRef = useRef(0);

  const load = useCallback(async (): Promise<void> => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetchEvents();
      if (requestIdRef.current !== requestId) return;
      setEvents(res.events);
      setSource(res.source);
    } catch (err) {
      if (requestIdRef.current !== requestId) return;
      setError(
        err instanceof Error
          ? err.message
          : "An unknown error occurred while loading events.",
      );
    } finally {
      if (requestIdRef.current === requestId) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const requestId = ++requestIdRef.current;
    let isCurrent = true;
    void fetchEvents()
      .then((res) => {
        if (!isCurrent || requestIdRef.current !== requestId) return;
        setEvents(res.events);
        setSource(res.source);
      })
      .catch((err: unknown) => {
        if (!isCurrent || requestIdRef.current !== requestId) return;
        setError(
          err instanceof Error
            ? err.message
            : "An unknown error occurred while loading events.",
        );
      })
      .finally(() => {
        if (isCurrent && requestIdRef.current === requestId) {
          setIsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const refetch = useCallback((): void => {
    void load();
  }, [load]);

  return { events, isLoading, error, source, refetch };
}