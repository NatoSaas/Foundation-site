import { cookies } from "next/headers";
import { adminConfigured, adminOpenLocally, cookieName, requestIsAdmin } from "@/lib/admin-auth";
import { listLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const jar = await cookies();
  const cookie = jar.get(cookieName())?.value;
  const fakeRequest = new Request("https://fixtexasfoundations.com/admin", {
    headers: cookie ? { cookie: `${cookieName()}=${encodeURIComponent(cookie)}` } : {},
  });
  const allowed = requestIsAdmin(fakeRequest);

  if (!allowed) {
    return (
    <section className="section admin-page">
      <div className="wrap">
        <h1>Lead access</h1>
          {!adminConfigured() && !adminOpenLocally() ? (
            <p>Lead access is not configured yet. Set the LEADS_ADMIN_TOKEN secret for this app, then reload this page.</p>
          ) : (
            <form className="quote" method="post" action="/api/admin/login">
              <p>Enter the lead access token from the app secrets. This page is not public.</p>
              <div className="field">
                <label htmlFor="token">Access token</label>
                <input id="token" name="token" type="password" autoComplete="current-password" required />
              </div>
              <button type="submit">Open leads</button>
            </form>
          )}
        </div>
      </section>
    );
  }

  const leads = await listLeads();
  return (
    <section className="section admin-page">
      <div className="wrap">
        <h1>Stored requests</h1>
        {adminOpenLocally() && <p className="muted">Local development access is open because no admin token is set on this machine.</p>}
        <p><a className="button" href="/api/admin/export">Download CSV</a></p>
        <p>{leads.length} most recent requests, up to 500.</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Kind</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>ZIP</th>
                <th>Issue</th>
                <th>Page</th>
                <th>City</th>
                <th>Consent</th>
                <th>Webhook</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>{new Date(lead.created_at).toISOString()}</td>
                  <td>{lead.kind}</td>
                  <td>{lead.name}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.email}</td>
                  <td>{lead.zip}</td>
                  <td>{lead.issue_type}</td>
                  <td>{lead.page_url}</td>
                  <td>{lead.city_slug}</td>
                  <td>{lead.consent_version}</td>
                  <td>{lead.webhook_status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
