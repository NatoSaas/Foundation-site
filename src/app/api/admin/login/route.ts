import { adminConfigured, cookieName, sessionCookieValue, tokenMatches } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!adminConfigured()) {
    return Response.json({ error: "Lead access is not configured." }, { status: 503 });
  }
  const form = await request.formData();
  const candidate = String(form.get("token") ?? "");
  if (!tokenMatches(candidate)) {
    return new Response("Access denied.", { status: 401, headers: { "cache-control": "no-store" } });
  }
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return new Response(null, {
    status: 303,
    headers: {
      location: "/admin",
      "cache-control": "no-store",
      "set-cookie": `${cookieName()}=${encodeURIComponent(sessionCookieValue())}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200${secure}`,
    },
  });
}
