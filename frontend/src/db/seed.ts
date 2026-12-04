import { MOCK_EVENTS } from "../data/events";
import { getDb } from "./index";
import { events } from "./schema";

async function seed() {
  const db = getDb();
  if (!db) {
    throw new Error("DATABASE_URL is not configured.");
  }

  for (const item of MOCK_EVENTS) {
    await db
      .insert(events)
      .values({
        id: item.id,
        slug: item.slug,
        title: item.title,
        tagline: item.tagline,
        category: item.category,
        description: item.description,
        fullDescription: [...item.fullDescription],
        startDate: new Date(item.startDate),
        endDate: new Date(item.endDate),
        timeLabel: item.timeLabel,
        venue: item.venue,
        city: item.city,
        country: item.country,
        priceLabel: item.priceLabel,
        imageUrl: item.imageUrl,
        imageAlt: item.imageAlt,
        websiteUrl: item.websiteUrl,
        organizer: item.organizer,
        capacity: 0,
        attendees: 0,
        tags: [...item.tags],
        speakers: item.speakers.map((s) => ({ ...s })),
        schedule: item.schedule.map((s) => ({ ...s })),
        featured: item.featured,
      })
      .onConflictDoNothing({ target: events.slug });
  }

  console.log(`Seeded up to ${MOCK_EVENTS.length} events into Supabase.`);
  process.exit(0);
}

seed().catch((error) => {
  console.error("Failed to seed events:", error);
  process.exit(1);
});
