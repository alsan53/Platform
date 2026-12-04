import type { EventRow } from "@/db/schema";
import type { EventCategory } from "@/types/event";

const CATEGORIES = new Set<EventCategory>([
  "technology",
  "music",
  "business",
  "gaming",
  "design",
]);

const ALLOWED_FIELDS = new Set([
  "slug",
  "title",
  "tagline",
  "category",
  "description",
  "fullDescription",
  "startDate",
  "endDate",
  "timeLabel",
  "venue",
  "city",
  "country",
  "priceLabel",
  "imageUrl",
  "imageAlt",
  "websiteUrl",
  "organizer",
  "tags",
  "speakers",
  "schedule",
  "featured",
]);

export interface EventInput {
  slug: string;
  title: string;
  tagline: string;
  category: EventCategory;
  description: string;
  fullDescription: string[];
  startDate: Date;
  endDate: Date;
  timeLabel: string;
  venue: string;
  city: string;
  country: string;
  priceLabel: string | null;
  imageUrl: string;
  imageAlt: string;
  websiteUrl: string;
  organizer: string;
  tags: string[];
  speakers: { name: string; role: string }[];
  schedule: { time: string; title: string; description?: string }[];
  featured: boolean;
}

export function validateEventInput(value: unknown): {
  input?: EventInput;
  error?: string;
} {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { error: "Event details must be an object." };
  }

  const body = value as Record<string, unknown>;
  if (Object.keys(body).some((key) => !ALLOWED_FIELDS.has(key))) {
    return { error: "Event details contain an unsupported field." };
  }

  const stringFields = [
    "slug",
    "title",
    "tagline",
    "category",
    "description",
    "timeLabel",
    "venue",
    "city",
    "country",
    "imageAlt",
    "websiteUrl",
    "organizer",
  ] as const;

  for (const field of stringFields) {
    const fieldVal = body[field];
    if (typeof fieldVal !== "string" || fieldVal.trim().length === 0) {
      return { error: `${field} is required.` };
    }
    if (fieldVal.trim().length > 5000) {
      return { error: `${field} is too long.` };
    }
  }

  if (typeof body.imageUrl !== "string") {
    return { error: "imageUrl must be text." };
  }
  if (body.imageUrl.trim().length > 5000) {
    return { error: "imageUrl is too long." };
  }

  const slug = (body.slug as string).trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { error: "Slug may contain lowercase letters, numbers, and hyphens." };
  }

  if (!CATEGORIES.has(body.category as EventCategory)) {
    return { error: "Choose a valid event category." };
  }

  if (
    body.priceLabel !== undefined &&
    body.priceLabel !== null &&
    typeof body.priceLabel !== "string"
  ) {
    return { error: "priceLabel must be text when provided." };
  }

  const priceLabel =
    typeof body.priceLabel === "string"
      ? body.priceLabel.trim() || null
      : null;
  if (priceLabel && priceLabel.length > 5000) {
    return { error: "priceLabel is too long." };
  }

  for (const field of ["imageUrl", "websiteUrl"] as const) {
    const raw = (body[field] as string).trim();
    if (field === "imageUrl" && raw.length === 0) {
      continue;
    }
    try {
      const isRootRelativeImage =
        field === "imageUrl" && raw.startsWith("/") && !raw.startsWith("//");
      const url = new URL(raw);
      if (
        !isRootRelativeImage &&
        !["http:", "https:"].includes(url.protocol)
      ) {
        return { error: `${field} must use http or https.` };
      }
    } catch {
      if (
        field !== "imageUrl" ||
        !(raw.startsWith("/") && !raw.startsWith("//"))
      ) {
        return { error: `${field} must be a valid URL or path.` };
      }
    }
  }

  const startDate = new Date(body.startDate as string);
  const endDate = new Date(body.endDate as string);
  if (
    typeof body.startDate !== "string" ||
    typeof body.endDate !== "string" ||
    !Number.isFinite(startDate.getTime()) ||
    !Number.isFinite(endDate.getTime()) ||
    startDate >= endDate
  ) {
    return {
      error: "Enter valid event dates; the end must be after the start.",
    };
  }

  if (typeof body.featured !== "boolean") {
    return { error: "Featured must be true or false." };
  }

  const isStringArray = (item: unknown): item is string[] =>
    Array.isArray(item) &&
    item.length <= 100 &&
    item.every((entry) => typeof entry === "string" && entry.trim().length > 0);

  if (!isStringArray(body.fullDescription) || !isStringArray(body.tags)) {
    return {
      error: "Descriptions and tags must be lists of non-empty text.",
    };
  }

  if (!Array.isArray(body.speakers) || body.speakers.length > 100) {
    return { error: "Speakers must be a list." };
  }
  const speakers: EventInput["speakers"] = [];
  for (const item of body.speakers) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return { error: "Each speaker needs a name and role." };
    }
    const speaker = item as Record<string, unknown>;
    if (typeof speaker.name !== "string" || typeof speaker.role !== "string") {
      return { error: "Each speaker needs a name and role." };
    }
    speakers.push({ name: speaker.name, role: speaker.role });
  }

  if (!Array.isArray(body.schedule) || body.schedule.length > 200) {
    return { error: "Schedule must be a list." };
  }
  const schedule: EventInput["schedule"] = [];
  for (const item of body.schedule) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return { error: "Each schedule item needs a time and title." };
    }
    const slot = item as Record<string, unknown>;
    if (
      typeof slot.time !== "string" ||
      typeof slot.title !== "string" ||
      (slot.description !== undefined && typeof slot.description !== "string")
    ) {
      return { error: "Each schedule item needs a time and title." };
    }
    schedule.push({
      time: slot.time,
      title: slot.title,
      ...(typeof slot.description === "string"
        ? { description: slot.description }
        : {}),
    });
  }

  return {
    input: {
      slug,
      title: (body.title as string).trim(),
      tagline: (body.tagline as string).trim(),
      category: body.category as EventCategory,
      description: (body.description as string).trim(),
      fullDescription: body.fullDescription.map((s) => s.trim()),
      startDate,
      endDate,
      timeLabel: (body.timeLabel as string).trim(),
      venue: (body.venue as string).trim(),
      city: (body.city as string).trim(),
      country: (body.country as string).trim(),
      priceLabel,
      imageUrl: (body.imageUrl as string).trim(),
      imageAlt: (body.imageAlt as string).trim(),
      websiteUrl: (body.websiteUrl as string).trim(),
      organizer: (body.organizer as string).trim(),
      tags: body.tags.map((t) => t.trim()),
      speakers,
      schedule,
      featured: body.featured,
    },
  };
}

export function rowToEvent(row: EventRow) {
  const { capacity: _capacity, attendees: _attendees, ...event } = row;
  void _capacity;
  void _attendees;
  return {
    ...event,
    category: event.category as EventCategory,
    startDate: event.startDate.toISOString(),
    endDate: event.endDate.toISOString(),
  };
}

export function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "23505"
  );
}
