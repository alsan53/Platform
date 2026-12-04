import { sql } from "drizzle-orm";
import { Router } from "express";
import { db } from "../db/index.js";

const router = Router();

router.get("/", async (_request, response) => {
  if (!db) {
    response.status(503).json({ ok: false });
    return;
  }

  try {
    await db.execute(sql`select 1`);
    response.json({ ok: true });
  } catch (error) {
    console.error("Eventlist health check failed:", error);
    response.status(500).json({ ok: false });
  }
});

export default router;
