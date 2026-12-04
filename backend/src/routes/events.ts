import { randomUUID } from "node:crypto";
import { asc, eq } from "drizzle-orm";
import { Router } from "express";
import { db } from "../db/index.js";
import { events, type EventRow } from "../db/schema.js";
import { requireAdmin } from "../middleware/adminAuth.js";

const router = Router();
const categories = new Set(["technology", "music", "business", "gaming", "design"]);
const allowedFields = new Set([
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

interface EventInput {
  slug: string;
  title: string;
  tagline: string;
  category: string;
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

function validateEventInput(value: unknown): {
  input?: EventInput;
  error?: string;
} {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { error: "Event details must be an object." };
  }
  const body = value as Record<string, unknown>;
  if (Object.keys(body).some((key) => !allowedFields.has(key))) {
    return { error: "Event details contain an unsupported field." };
  }

  const stringFields = [
    "slug", "title", "tagline", "category", "description", "timeLabel",
    "venue", "city", "country", "imageUrl", "imageAlt",
    "websiteUrl", "organizer",
  ] as const;
  for (const field of stringFields) {
    if (typeof body[field] !== "string" || body[field].trim().length === 0) {
      return { error: `${field} is required.` };
    }
    if (body[field].trim().length > 5000) {
      return { error: `${field} is too long.` };
    }
  }

  const slug = (body.slug as string).trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { error: "Slug may contain lowercase letters, numbers, and hyphens." };
  }
  if (!categories.has(body.category as string)) {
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
    typeof body.priceLabel === "string" ? body.priceLabel.trim() || null : null;
  if (priceLabel && priceLabel.length > 5000) {
    return { error: "priceLabel is too long." };
  }
  for (const field of ["imageUrl", "websiteUrl"] as const) {
    try {
      const value = body[field] as string;
      const isRootRelativeImage =
        field === "imageUrl" && value.startsWith("/") && !value.startsWith("//");
      const url = new URL(value);
      if (
        !isRootRelativeImage &&
        !["http:", "https:"].includes(url.protocol)
      ) {
        return { error: `${field} must use http or https.` };
      }
    } catch {
      if (
        field !== "imageUrl" ||
        !((body[field] as string).startsWith("/") &&
          !(body[field] as string).startsWith("//"))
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
    return { error: "Enter valid event dates; the end must be after the start." };
  }

  if (typeof body.featured !== "boolean") {
    return { error: "Featured must be true or false." };
  }

  const isStringArray = (item: unknown): item is string[] =>
    Array.isArray(item) &&
    item.length <= 100 &&
    item.every((entry) => typeof entry === "string" && entry.trim().length > 0);
  if (!isStringArray(body.fullDescription) || !isStringArray(body.tags)) {
    return { error: "Descriptions and tags must be lists of non-empty text." };
  }

  if (!Array.isArray(body.speakers) || body.speakers.length > 100) {
    return { error: "Speakers must be a list." };
  }
  const speakers: EventInput["speakers"] = [];
  for (const item of body.speakers) {
    if (
      !item ||
      typeof item !== "object" ||
      Array.isArray(item)
    ) {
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
  for (const item of body.schedule) {
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.time !== "string" ||
      typeof item.title !== "string" ||
      (item.description !== undefined && typeof item.description !== "string")
    ) {
      return { error: "Each schedule item needs a time and title." };
    }
  }

  return {
    input: {
      ...(body as Omit<EventInput, "startDate" | "endDate">),
      slug,
      priceLabel,
      speakers,
      startDate,
      endDate,
    } as EventInput,
  };
}

function rowToEvent(row: EventRow) {
  const { capacity: _capacity, attendees: _attendees, ...event } = row;
  return {
    ...event,
    startDate: event.startDate.toISOString(),
    endDate: event.endDate.toISOString(),
  };
}

router.get("/", async (_request, response) => {
  if (!db) {
    response.status(503).json({ error: "DATABASE_URL is not configured for the event catalog." });
    return;
  }

  try {
    const rows = await db.select().from(events).orderBy(asc(events.startDate));
    response.setHeader("Cache-Control", "no-store");
    response.json({
      events: rows.map(rowToEvent),
      source: "database",
      total: rows.length,
    });
  } catch (error) {
    console.error("Failed to load the event catalog:", error);
    response.status(503).json({ error: "The event catalog is temporarily unavailable." });
  }
});

router.post("/", requireAdmin, async (request, response) => {
  const { input, error } = validateEventInput(request.body);
  if (error || !input) {
    response.status(400).json({ error: error ?? "Invalid event details." });
    return;
  }
  if (!db) {
    response.status(503).json({ error: "Event database is not configured." });
    return;
  }

  try {
    const [created] = await db
      .insert(events)
      .values({ ...input, id: randomUUID(), capacity: 0, attendees: 0 })
      .returning();
    response.status(201).json({ event: rowToEvent(created) });
  } catch (error) {
    if (isUniqueViolation(error)) {
      response.status(409).json({ error: "An event with this slug already exists." });
      return;
    }
    console.error("Failed to create event:", error);
    response.status(500).json({ error: "Could not create the event." });
  }
});

router.put("/:id", requireAdmin, async (request, response) => {
  const { input, error } = validateEventInput(request.body);
  if (error || !input) {
    response.status(400).json({ error: error ?? "Invalid event details." });
    return;
  }
  if (!db) {
    response.status(503).json({ error: "Event database is not configured." });
    return;
  }

  try {
    const id = request.params.id;
    if (typeof id !== "string") {
      response.status(400).json({ error: "Event ID is invalid." });
      return;
    }
    const [updated] = await db
      .update(events)
      .set(input)
      .where(eq(events.id, id))
      .returning();
    if (!updated) {
      response.status(404).json({ error: "Event not found." });
      return;
    }
    response.json({ event: rowToEvent(updated) });
  } catch (error) {
    if (isUniqueViolation(error)) {
      response.status(409).json({ error: "An event with this slug already exists." });
      return;
    }
    console.error("Failed to update event:", error);
    response.status(500).json({ error: "Could not update the event." });
  }
});

router.delete("/:id", requireAdmin, async (request, response) => {
  if (!db) {
    response.status(503).json({ error: "Event database is not configured." });
    return;
  }
  try {
    const id = request.params.id;
    if (typeof id !== "string") {
      response.status(400).json({ error: "Event ID is invalid." });
      return;
    }
    const [deleted] = await db
      .delete(events)
      .where(eq(events.id, id))
      .returning({ id: events.id });
    if (!deleted) {
      response.status(404).json({ error: "Event not found." });
      return;
    }
    response.status(204).end();
  } catch (error) {
    console.error("Failed to delete event:", error);
    response.status(500).json({ error: "Could not delete the event." });
  }
});

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "23505"
  );
}

export default router;
