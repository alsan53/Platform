/**
 * YUEVENT — kontrak data ketat untuk seluruh aplikasi.
 * Semua layer (mock, service, API route, komponen) mengacu ke tipe ini.
 */

export type EventCategory =
  | "technology"
  | "music"
  | "business"
  | "gaming"
  | "design";

export type CategoryFilterValue = EventCategory | "all";

export type SortOption = "date-asc" | "date-desc";

export interface Speaker {
  readonly name: string;
  readonly role: string;
}

export interface ScheduleItem {
  readonly time: string;
  readonly title: string;
  readonly description?: string;
}

export interface Event {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly category: EventCategory;
  readonly description: string;
  readonly fullDescription: readonly string[];
  /** ISO 8601 dengan offset zona waktu lokal event */
  readonly startDate: string;
  readonly endDate: string;
  readonly timeLabel: string;
  readonly venue: string;
  readonly city: string;
  readonly country: string;
  readonly priceLabel: string | null;
  readonly imageUrl: string;
  readonly imageAlt: string;
  /** URL resmi eksternal — dibuka di tab baru */
  readonly websiteUrl: string;
  readonly organizer: string;
  readonly tags: readonly string[];
  readonly speakers: readonly Speaker[];
  readonly schedule: readonly ScheduleItem[];
  readonly featured: boolean;
}

export interface EventsResponse {
  readonly events: readonly Event[];
  readonly source: "database" | "mock";
  readonly total: number;
}

export interface UseEventsResult {
  events: readonly Event[];
  isLoading: boolean;
  error: string | null;
  source: EventsResponse["source"] | null;
  refetch: () => void;
}