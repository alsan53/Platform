import { randomUUID } from "node:crypto";
import { Router, type Request } from "express";
import { db } from "../db/index.js";
import { feedbackMessages } from "../db/schema.js";

const router = Router();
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

function clientIp(request: Request): string {
  return request.ip || request.socket.remoteAddress || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const kept = (recentHits.get(ip) ?? []).filter((timestamp) => now - timestamp < windowMs);
  if (kept.length >= maxHits) {
    recentHits.set(ip, kept);
    return true;
  }
  kept.push(now);
  recentHits.set(ip, kept);
  return false;
}

router.post("/", async (request, response) => {
  if (isRateLimited(clientIp(request))) {
    response.status(429).json({
      ok: false,
      error: "Too many notes in a short time. Try again in a minute.",
    });
    return;
  }

  const body =
    request.body && typeof request.body === "object"
      ? (request.body as FeedbackBody)
      : {};

  if (typeof body.website === "string" && body.website.trim() !== "") {
    response.json({ ok: true, id: "received", inbox: "hello@yuevent.app" });
    return;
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
    response.status(400).json({ ok: false, errors });
    return;
  }

  if (!db) {
    response.status(503).json({
      ok: false,
      error: "Feedback storage is unavailable. You can still email us directly.",
    });
    return;
  }

  const id = randomUUID();
  try {
    await db.insert(feedbackMessages).values({ id, name, email, message });
  } catch (error) {
    console.error("Failed to save visitor feedback:", error);
    response.status(500).json({
      ok: false,
      error: "We couldn't save your note. You can still email us directly.",
    });
    return;
  }

  response.json({ ok: true, id, inbox: "hello@yuevent.app" });
});

export default router;
