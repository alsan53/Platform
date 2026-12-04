import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

function resolveSslConfig(
  connectionString: string,
): false | { rejectUnauthorized: false } {
  const isLocalHost =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1");
  const isSslDisabled = connectionString.includes("sslmode=disable");

  if (isLocalHost || isSslDisabled) {
    return false;
  }

  // Supabase PostgreSQL connections require TLS across pooled and direct endpoints.
  return { rejectUnauthorized: false };
}

const globalForDb = globalThis as unknown as {
  yueventPgPool?: Pool;
  yueventDb?: NodePgDatabase<typeof schema>;
};

export function getDb(): NodePgDatabase<typeof schema> | null {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    return null;
  }

  if (!globalForDb.yueventPgPool) {
    globalForDb.yueventPgPool = new Pool({
      connectionString: databaseUrl,
      max: 5,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 10_000,
      ssl: resolveSslConfig(databaseUrl),
    });
  }

  if (!globalForDb.yueventDb) {
    globalForDb.yueventDb = drizzle(globalForDb.yueventPgPool, { schema });
  }

  return globalForDb.yueventDb;
}
