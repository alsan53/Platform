import "dotenv/config";
import express, { type ErrorRequestHandler } from "express";
import { pool } from "./db/index.js";
import eventsRouter from "./routes/events.js";
import adminRouter from "./routes/admin.js";
import feedbackRouter from "./routes/feedback.js";
import healthRouter from "./routes/health.js";

const app = express();
const port = Number(process.env.PORT ?? 4300);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}

app.set("trust proxy", "loopback");
app.use(express.json({ limit: "64kb" }));
app.use("/api/events", eventsRouter);
app.use("/api/admin", adminRouter);
app.use("/api/feedback", feedbackRouter);
app.use("/api/health", healthRouter);

const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    response.status(400).json({ ok: false, error: "The message could not be read." });
    return;
  }

  console.error("Unhandled Eventlist API error:", error);
  response.status(500).json({ ok: false, error: "An unexpected API error occurred." });
};

app.use(errorHandler);

const server = app.listen(port, () => {
  console.log(`Eventlist API listening on http://localhost:${port}`);
  if (!pool) {
    console.warn("DATABASE_URL is not configured; database-backed API routes will return 503.");
  }
});

function shutdown(): void {
  server.close((error) => {
    if (error) {
      console.error("Failed to stop Eventlist API cleanly:", error);
      process.exitCode = 1;
    }
    if (pool) {
      void pool.end().catch((poolError: unknown) => {
        console.error("Failed to close the Eventlist database pool:", poolError);
        process.exitCode = 1;
      });
    }
  });
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
