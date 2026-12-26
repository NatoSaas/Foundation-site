import { PGlite } from "@electric-sql/pglite";
import pg from "pg";
import { LEAD_SCHEMA_MIGRATION, LEAD_SCHEMA_SQL } from "./lead-schema";

const cache = globalThis as unknown as {
  dbPool?: pg.Pool;
  dbLocal?: Promise<PGlite>;
  dbReady?: Promise<void>;
};

function firstEnv(...names: string[]): string {
  for (const name of names) {
    const value = process.env[name]?.trim() ?? "";
    if (value !== "") return value;
  }
  return "";
}

export function databaseUrl(): string {
  return firstEnv("DATABASE_URL", "POSTGRES_URL", "POSTGRES_PRISMA_URL");
}

function isBuild(): boolean {
  return (
    process.env.npm_lifecycle_event === "build" ||
    process.env.NEXT_PHASE === "phase-production-build"
  );
}

function sslFor(url: string): pg.PoolConfig["ssl"] {
  if (/sslmode=disable/i.test(url)) return undefined;
  if (
    /sslmode=require/i.test(url) ||
    /\.neon\.tech(?::\d+)?(?:\/|$)/i.test(url) ||
    /vercel-storage\.com/i.test(url)
  ) {
    return { rejectUnauthorized: true };
  }
  return undefined;
}

function poolFor(url: string): pg.Pool {
  cache.dbPool ??= new pg.Pool({
    connectionString: url,
    max: process.env.VERCEL ? 1 : 5,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
    ssl: sslFor(url),
  });
  return cache.dbPool;
}

async function ensurePostgres(pool: pg.Pool): Promise<void> {
  cache.dbReady ??= (async () => {
    await pool.query(
      "create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())",
    );
    const done = await pool.query("select name from schema_migrations where name = $1", [
      LEAD_SCHEMA_MIGRATION,
    ]);
    if ((done.rowCount ?? 0) === 0) {
      await pool.query(LEAD_SCHEMA_SQL);
      await pool.query(
        "insert into schema_migrations (name) values ($1) on conflict (name) do nothing",
        [LEAD_SCHEMA_MIGRATION],
      );
    }
  })().catch((error: unknown) => {
    cache.dbReady = undefined;
    throw error;
  });
  await cache.dbReady;
}

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const url = databaseUrl();
  if (url !== "") {
    const pool = poolFor(url);
    await ensurePostgres(pool);
    return (await pool.query(text, params)).rows as T[];
  }
  if (process.env.NODE_ENV === "production" && !isBuild()) {
    throw new Error("DATABASE_URL or POSTGRES_URL is not set");
  }
  cache.dbLocal ??= startLocal().catch((error: unknown) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return (await (await cache.dbLocal).query<T>(text, params)).rows;
}

async function startLocal(): Promise<PGlite> {
  const db = new PGlite(process.env.NODE_ENV === "production" ? undefined : ".pglite");
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = await db.query<{ name: string }>(
      "select name from schema_migrations where name = $1",
      [LEAD_SCHEMA_MIGRATION],
    );
    if (done.rows.length === 0) {
      await db.transaction(async (tx) => {
        await tx.exec(LEAD_SCHEMA_SQL);
        await tx.query("insert into schema_migrations (name) values ($1)", [LEAD_SCHEMA_MIGRATION]);
      });
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}
