import { eq } from "drizzle-orm";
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

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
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
    const { id } = await context.params;
    if (!id || typeof id !== "string") {
      return NextResponse.json(
        { error: "Event ID is invalid." },
        { status: 400 },
      );
    }

    const [updated] = await db
      .update(events)
      .set(input)
      .where(eq(events.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }

    return NextResponse.json({ event: rowToEvent(updated) });
  } catch (err) {
    if (isUniqueViolation(err)) {
      return NextResponse.json(
        { error: "An event with this slug already exists." },
        { status: 409 },
      );
    }
    console.error("Failed to update event:", err);
    return NextResponse.json(
      { error: "Could not update the event." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const authError = requireAdmin(request);
  if (authError) return authError;

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "Event database is not configured." },
      { status: 503 },
    );
  }

  try {
    const { id } = await context.params;
    if (!id || typeof id !== "string") {
      return NextResponse.json(
        { error: "Event ID is invalid." },
        { status: 400 },
      );
    }

    const [deleted] = await db
      .delete(events)
      .where(eq(events.id, id))
      .returning({ id: events.id });

    if (!deleted) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }

    return new NextResponse(null, { status: 204 });
  } catch (err) {
    console.error("Failed to delete event:", err);
    return NextResponse.json(
      { error: "Could not delete the event." },
      { status: 500 },
    );
  }
}
