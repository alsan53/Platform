import { randomUUID } from "node:crypto";
import { asc } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { events } from "@/db/schema";
import { requireAdmin } from "@/lib/server/adminAuth";
import {
  isUniqueViolation,
  rowToEvent,
  validateEventInput,
} from "@/lib/server/eventValidation";

export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured for the event catalog." },
      { status: 503 },
    );
  }

  try {
    const rows = await db.select().from(events).orderBy(asc(events.startDate));
    return NextResponse.json(
      {
        events: rows.map(rowToEvent),
        source: "database",
        total: rows.length,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("Failed to load the event catalog:", error);
    return NextResponse.json(
      { error: "The event catalog is temporarily unavailable." },
      { status: 503 },
    );
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const authError = requireAdmin(request);
  if (authError) return authError;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "The message could not be read." },
      { status: 400 },
    );
  }

  const { input, error } = validateEventInput(body);
  if (error || !input) {
    return NextResponse.json(
      { error: error ?? "Invalid event details." },
      { status: 400 },
    );
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "Event database is not configured." },
      { status: 503 },
    );
  }

  try {
    const [created] = await db
      .insert(events)
      .values({ ...input, id: randomUUID(), capacity: 0, attendees: 0 })
      .returning();
    return NextResponse.json({ event: rowToEvent(created) }, { status: 201 });
  } catch (err) {
    if (isUniqueViolation(err)) {
      return NextResponse.json(
        { error: "An event with this slug already exists." },
        { status: 409 },
      );
    }
    console.error("Failed to create event:", err);
    return NextResponse.json(
      { error: "Could not create the event." },
      { status: 500 },
    );
  }
}
