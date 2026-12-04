import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { feedbackMessages } from "@/db/schema";
import { getClientIp } from "@/lib/server/adminAuth";

export const dynamic = "force-dynamic";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const windowMs = 60_000;
const maxHits = 5;
const recentHits = new Map<string, number[]>();

interface FeedbackBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const kept = (recentHits.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < windowMs,
  );
  if (kept.length >= maxHits) {
    recentHits.set(ip, kept);
    return true;
  }
  kept.push(now);
  recentHits.set(ip, kept);
  return false;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many notes in a short time. Try again in a minute.",
      },
      { status: 429 },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "The message could not be read." },
      { status: 400 },
    );
  }

  const body =
    rawBody && typeof rawBody === "object" ? (rawBody as FeedbackBody) : {};

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({
      ok: true,
      id: "received",
      inbox: "hello@yuevent.app",
    });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const errors: Partial<Record<"name" | "email" | "message", string>> = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = "Enter your name (2–80 characters).";
  }
  if (!emailPattern.test(email) || email.length > 120) {
    errors.email = "Enter a valid email so we can reply.";
  }
  if (message.length < 12 || message.length > 2000) {
    errors.message = "Write a little more — 12 to 2000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Feedback storage is unavailable. You can still email us directly.",
      },
      { status: 503 },
    );
  }

  const id = randomUUID();
  try {
    await db.insert(feedbackMessages).values({ id, name, email, message });
  } catch (error) {
    console.error("Failed to save visitor feedback:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "We couldn't save your note. You can still email us directly.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, id, inbox: "hello@yuevent.app" });
}
