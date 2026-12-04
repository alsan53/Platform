import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export interface DbSpeaker {
  name: string;
  role: string;
}

export interface DbScheduleItem {
  time: string;
  title: string;
  description?: string;
}

export const events = pgTable("events", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  tagline: text("tagline").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  fullDescription: jsonb("full_description").$type<string[]>().notNull(),
  startDate: timestamp("start_date", { withTimezone: true }).notNull(),
  endDate: timestamp("end_date", { withTimezone: true }).notNull(),
  timeLabel: text("time_label").notNull(),
  venue: text("venue").notNull(),
  city: text("city").notNull(),
  country: text("country").notNull(),
  priceLabel: text("price_label"),
  imageUrl: text("image_url").notNull(),
  imageAlt: text("image_alt").notNull(),
  websiteUrl: text("website_url").notNull(),
  organizer: text("organizer").notNull(),
  capacity: integer("capacity").notNull().default(0),
  attendees: integer("attendees").notNull().default(0),
  tags: jsonb("tags").$type<string[]>().notNull(),
  speakers: jsonb("speakers").$type<DbSpeaker[]>().notNull(),
  schedule: jsonb("schedule").$type<DbScheduleItem[]>().notNull(),
  featured: boolean("featured").notNull().default(false),
});

export const feedbackMessages = pgTable("feedback_messages", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type EventRow = typeof events.$inferSelect;
