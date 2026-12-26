import { readdir, readFile } from "node:fs/promises";
import pg from "pg";

function firstEnv(...names) {
  for (const name of names) {
    const value = process.env[name]?.trim() ?? "";
    if (value !== "") return value;
  }
  return "";
}

const url = firstEnv(
  "DATABASE_URL_UNPOOLED",
  "POSTGRES_URL_NON_POOLING",
  "DATABASE_URL",
  "POSTGRES_URL",
  "POSTGRES_PRISMA_URL",
);
const files = (await readdir("migrations").catch(() => []))
  .filter((f) => f.endsWith(".sql"))
  .sort();
if (url === "" || files.length === 0) {
  console.log("migrate: nothing to do");
  process.exit(0);
}

function sslFor(connectionString) {
  if (/sslmode=disable/i.test(connectionString)) return undefined;
  if (
    /sslmode=require/i.test(connectionString) ||
    /\.neon\.tech(?::\d+)?(?:\/|$)/i.test(connectionString) ||
    /vercel-storage\.com/i.test(connectionString)
  ) {
    return { rejectUnauthorized: true };
  }
  return undefined;
}

const client = new pg.Client({
  connectionString: url,
  ssl: sslFor(url),
});
await client.connect();
try {
  await client.query("set lock_timeout = '60s'");
  await client.query("select pg_advisory_lock(7272741)");
  await client.query(
    "create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())",
  );
  const done = new Set(
    (await client.query("select name from schema_migrations")).rows.map((r) => r.name),
  );
  for (const file of files.filter((f) => !done.has(f))) {
    await client.query("begin");
    try {
      await client.query(await readFile(`migrations/${file}`, "utf8"));
      await client.query("insert into schema_migrations (name) values ($1)", [file]);
      await client.query("commit");
      console.log(`migrate: applied ${file}`);
    } catch (error) {
      await client.query("rollback");
      throw error;
    }
  }
  if (files.every((file) => done.has(file))) {
    console.log("migrate: already up to date");
  }
} finally {
  await client.query("select pg_advisory_unlock(7272741)").catch(() => undefined);
  await client.end();
}
