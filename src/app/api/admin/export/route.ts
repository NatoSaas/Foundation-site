import { requestIsAdmin } from "@/lib/admin-auth";
import { listLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";

function csvCell(value: string | null): string {
  const text = value ?? "";
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  if (!requestIsAdmin(request)) {
    return new Response("Unauthorized", { status: 401, headers: { "cache-control": "no-store" } });
  }
  const leads = await listLeads();
  const header = [
    "id", "created_at", "kind", "zip", "issue_type", "property_type", "timeline", "owns_home",
    "name", "phone", "email", "company", "service_area", "message", "page_url", "city_slug",
    "consent_version", "consent_text", "webhook_status",
  ];
  const lines = [
    header.join(","),
    ...leads.map((lead) =>
      [
        lead.id, lead.created_at, lead.kind, lead.zip, lead.issue_type, lead.property_type, lead.timeline,
        lead.owns_home, lead.name, lead.phone, lead.email, lead.company, lead.service_area, lead.message,
        lead.page_url, lead.city_slug, lead.consent_version, lead.consent_text, lead.webhook_status,
      ].map((value) => csvCell(value == null ? null : String(value))).join(","),
    ),
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=fixtexasfoundations-leads.csv",
      "cache-control": "private, no-store",
    },
  });
}
