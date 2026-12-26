import { parseHomeowner, rateLimit, saveLead } from "@/lib/leads";

export const dynamic = "force-dynamic";

function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

export async function POST(request: Request) {
  if (!rateLimit(`lead:${clientKey(request)}`)) {
    return Response.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }
  const parsed = parseHomeowner(body);
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 });
  try {
    const lead = await saveLead(parsed.lead, request.headers.get("user-agent"));
    return Response.json({ ok: true, id: lead.id });
  } catch {
    return Response.json({ error: "Could not save the request." }, { status: 500 });
  }
}
