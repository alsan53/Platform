import type { Event, EventsResponse } from "@/types/event";
import { MOCK_EVENTS } from "@/data/events";

/**
 * Service layer YUEVENT.
 * Mensimulasikan API sungguhan (latency 1500ms agar LoadingScreen terlihat),
 * lalu mengambil data dari /api/events (Express API via the frontend proxy).
 * Jika jaringan/API gagal → fallback ke mock data yang tetap 100% bertipe.
 *
 * Untuk swap ke backend lain cukup ubah `EVENTS_ENDPOINT`
 * atau ganti isi fetchEvents dengan React Query / fetch eksternal.
 */
const EVENTS_ENDPOINT = "/api/events";
const SIMULATED_LATENCY_MS = 1500;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/** Type-guard runtime untuk payload API. */
function isEventsResponse(value: unknown): value is EventsResponse {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<EventsResponse>;
  if (!Array.isArray(candidate.events)) return false;
  return candidate.events.every(
    (e: Event) =>
      typeof e?.id === "string" &&
      typeof e?.title === "string" &&
      typeof e?.category === "string" &&
      typeof e?.startDate === "string" &&
      typeof e?.websiteUrl === "string",
  );
}

export async function fetchEvents(): Promise<EventsResponse> {
  // Simulasi network latency — LoadingScreen dapat diuji secara konsisten.
  await delay(SIMULATED_LATENCY_MS);

  try {
    const res = await fetch(EVENTS_ENDPOINT, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`API responded with status ${res.status}`);
    const json: unknown = await res.json();
    if (!isEventsResponse(json) || json.events.length === 0) {
      throw new Error("Invalid API payload");
    }
    return json;
  } catch {
    // Mode offline / API belum siap — katalog mock tetap tersedia.
    return {
      events: [...MOCK_EVENTS],
      source: "mock",
      total: MOCK_EVENTS.length,
    };
  }
}