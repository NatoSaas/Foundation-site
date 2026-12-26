"use client";

import { FormEvent, useMemo, useState } from "react";
import { HOMEOWNER_CONSENT } from "@/lib/consent";

const ISSUES = [
  ["slab", "Slab foundation"],
  ["pier-and-beam", "Pier and beam"],
  ["inspection", "Foundation inspection"],
  ["crawl-space", "Crawl space"],
  ["drainage", "Drainage or soil"],
  ["cracks", "Cracks or sticking doors"],
  ["not-sure", "Not sure"],
] as const;

const PROPERTIES = [
  ["single-family", "Single-family home"],
  ["townhome", "Townhome"],
  ["condo", "Condo"],
  ["other", "Other"],
] as const;

const TIMELINES = [
  ["asap", "As soon as possible"],
  ["1-3-months", "Within 1 to 3 months"],
  ["3-plus-months", "More than 3 months"],
  ["researching", "Just researching"],
] as const;

type Props = { citySlug?: string; pagePath: string };

export function QuoteForm({ citySlug, pagePath }: Props) {
  const [step, setStep] = useState(0);
  const [zip, setZip] = useState("");
  const [issueType, setIssueType] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [timeline, setTimeline] = useState("");
  const [ownsHome, setOwnsHome] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  const steps = 6;
  const canContinue = useMemo(() => {
    if (step === 0) return /^\d{5}$/.test(zip);
    if (step === 1) return issueType !== "";
    if (step === 2) return propertyType !== "";
    if (step === 3) return timeline !== "";
    if (step === 4) return ownsHome !== "";
    return name.trim().length > 1 && phone.trim().length >= 10 && email.includes("@") && consent;
  }, [step, zip, issueType, propertyType, timeline, ownsHome, name, phone, email, consent]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (step < steps - 1) {
      if (!canContinue) {
        setError("Please complete this step.");
        return;
      }
      setError("");
      setStep((value) => value + 1);
      return;
    }
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          zip,
          issueType,
          propertyType,
          timeline,
          ownsHome,
          name,
          phone,
          email,
          consent,
          pageUrl: pagePath,
          citySlug: citySlug ?? "",
          companyWebsite: "",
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
    return (
      <div className="quote" id="quote">
        <h2>Request received</h2>
        <p className="ok">
          Thanks. Your request was saved. If a local partner contractor is available for your area, they may contact you about your foundation repair request.
        </p>
      </div>
    );
  }

  return (
    <form className="quote" id="quote" onSubmit={onSubmit} noValidate>
      <p className="kicker">Free quote request</p>
      <h2>Get matched with local foundation pros</h2>
      <p className="muted">Step {step + 1} of {steps}. This site is a matching service, not a contractor.</p>
      <div className="progress" aria-hidden="true"><span style={{ width: `${((step + 1) / steps) * 100}%` }} /></div>

      {step === 0 && (
        <div className="field">
          <label htmlFor="zip">Property ZIP code</label>
          <input id="zip" name="zip" inputMode="numeric" autoComplete="postal-code" value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))} required />
        </div>
      )}
      {step === 1 && (
        <fieldset className="field">
          <legend>What is going on?</legend>
          <div className="choices">
            {ISSUES.map(([value, label]) => (
              <label className="choice" key={value}>
                <input type="radio" name="issueType" checked={issueType === value} onChange={() => setIssueType(value)} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {step === 2 && (
        <fieldset className="field">
          <legend>Property type</legend>
          <div className="choices">
            {PROPERTIES.map(([value, label]) => (
              <label className="choice" key={value}>
                <input type="radio" name="propertyType" checked={propertyType === value} onChange={() => setPropertyType(value)} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {step === 3 && (
        <fieldset className="field">
          <legend>When do you want help?</legend>
          <div className="choices">
            {TIMELINES.map(([value, label]) => (
              <label className="choice" key={value}>
                <input type="radio" name="timeline" checked={timeline === value} onChange={() => setTimeline(value)} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {step === 4 && (
        <fieldset className="field">
          <legend>Do you own the home?</legend>
          <div className="choices">
            <label className="choice"><input type="radio" name="ownsHome" checked={ownsHome === "yes"} onChange={() => setOwnsHome("yes")} /> Yes</label>
            <label className="choice"><input type="radio" name="ownsHome" checked={ownsHome === "no"} onChange={() => setOwnsHome("no")} /> No</label>
          </div>
        </fieldset>
      )}
      {step === 5 && (
        <>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <label className="choice">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span className="consent">{HOMEOWNER_CONSENT}</span>
          </label>
        </>
      )}

      <input type="text" name="companyWebsite" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        {step > 0 && <button type="button" className="secondary" onClick={() => setStep((value) => value - 1)}>Back</button>}
        <button type="submit" disabled={pending}>{step === steps - 1 ? (pending ? "Sending…" : "Request free quotes") : "Continue"}</button>
      </div>
    </form>
  );
}
