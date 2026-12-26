import { parseContractor, rateLimit, saveLead } from "@/lib/leads";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const key = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`contractor:${key}`)) {
    return Response.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }
  const parsed = parseContractor(body);
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 });
  try {
    const lead = await saveLead(parsed.lead, request.headers.get("user-agent"));
    return Response.json({ ok: true, id: lead.id });
  } catch {
    return Response.json({ error: "Could not save the request." }, { status: 500 });
  }
}
