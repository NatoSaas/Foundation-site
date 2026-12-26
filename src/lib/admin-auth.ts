import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE = "ftf_admin";

export function adminConfigured(): boolean {
  return (process.env.LEADS_ADMIN_TOKEN?.trim() ?? "") !== "";
}

export function adminOpenLocally(): boolean {
  return process.env.NODE_ENV !== "production" && !adminConfigured();
}

function token(): string {
  return process.env.LEADS_ADMIN_TOKEN?.trim() ?? "";
}

function sign(value: string): string {
  return createHmac("sha256", token()).update(value).digest("hex");
}

export function sessionCookieValue(): string {
  const issued = String(Date.now());
  return `${issued}.${sign(issued)}`;
}

export function cookieName(): string {
  return COOKIE;
}

export function requestIsAdmin(request: Request): boolean {
  if (adminOpenLocally()) return true;
  if (!adminConfigured()) return false;
  const header = request.headers.get("cookie") ?? "";
  const match = header.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${COOKIE}=`));
  if (!match) return false;
  const value = decodeURIComponent(match.slice(COOKIE.length + 1));
  const [issued, signature] = value.split(".");
  if (!issued || !signature) return false;
  const age = Date.now() - Number(issued);
  if (!Number.isFinite(age) || age < 0 || age > 12 * 60 * 60 * 1000) return false;
  const expected = sign(issued);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function tokenMatches(candidate: string): boolean {
  const expected = token();
  if (!expected || !candidate) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function cookieSecure(request: Request): boolean {
  const forwarded = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (forwarded) return forwarded === "https";
  return new URL(request.url).protocol === "https:";
}
