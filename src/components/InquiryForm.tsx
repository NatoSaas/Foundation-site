"use client";

import { FormEvent, useState } from "react";
import { CONTACT_CONSENT, CONTRACTOR_CONSENT } from "@/lib/consent";

export function InquiryForm({ kind, pagePath }: { kind: "contractor" | "contact"; pagePath: string }) {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);
  const consentText = kind === "contractor" ? CONTRACTOR_CONSENT : CONTACT_CONSENT;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const response = await fetch(kind === "contractor" ? "/api/contractors" : "/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          company: form.get("company"),
          phone: form.get("phone"),
          email: form.get("email"),
          serviceArea: form.get("serviceArea"),
          message: form.get("message"),
          consent: form.get("consent") === "on",
          pageUrl: pagePath,
          companyWebsite: form.get("companyWebsite"),
        }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || "Could not send the request.");
        return;
      }
      setDone(true);
    } catch {
      setError("Could not send the request. Try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return <p className="ok">Thanks. Your message was saved. We will follow up if a response is needed.</p>;
  }

  return (
    <form className="quote" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor={`${kind}-name`}>Name</label>
        <input id={`${kind}-name`} name="name" required autoComplete="name" />
      </div>
      {kind === "contractor" && (
        <div className="field">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" required autoComplete="organization" />
        </div>
      )}
      <div className="field">
        <label htmlFor={`${kind}-phone`}>Phone</label>
        <input id={`${kind}-phone`} name="phone" required={kind === "contractor"} autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor={`${kind}-email`}>Email</label>
        <input id={`${kind}-email`} name="email" type="email" required autoComplete="email" />
      </div>
      {kind === "contractor" && (
        <div className="field">
          <label htmlFor="serviceArea">Service area</label>
          <input id="serviceArea" name="serviceArea" required placeholder="Cities or counties you cover" />
        </div>
      )}
      <div className="field">
        <label htmlFor={`${kind}-message`}>Message</label>
        <textarea id={`${kind}-message`} name="message" rows={4} required={kind === "contact"} />
      </div>
      <label className="choice">
        <input type="checkbox" name="consent" required />
        <span className="consent">{consentText}</span>
      </label>
      <input type="text" name="companyWebsite" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button type="submit" disabled={pending}>{pending ? "Sending…" : "Send"}</button>
      </div>
    </form>
  );
}
