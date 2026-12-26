import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { CONSENT_VERSION } from "@/lib/consent";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { OPERATOR_NAME } from "@/lib/site";

export const metadata = pageMetadata(
  "Privacy Policy",
  "How Fix Texas Foundations collects, stores, and shares quote requests and contact details.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <section className="hero">
        <div className="wrap">
          <p className="kicker">Privacy</p>
          <h1>Privacy policy</h1>
          <p className="answer">
            Fix Texas Foundations, operated by {OPERATOR_NAME}, collects the information you submit so we can respond and, for homeowner quote requests, share the request with partner foundation repair contractors. We do not sell a public directory of homeowners.
          </p>
          <h2>What we collect</h2>
          <p>Quote requests can include ZIP code, issue type, property type, timeline, home ownership, name, phone, and email. Contractor and contact forms collect the details you type. We also store the time of the request, the page URL, the city page if one applies, the consent text, and the consent version. The current homeowner consent version is {CONSENT_VERSION}.</p>
          <h2>How we use it</h2>
          <p>We use quote requests to operate the matching service and to contact you about the request if you consented. We may share a homeowner request with up to a few partner contractors who serve the area. We use contractor inquiries to discuss lead purchases. We use contact messages to reply.</p>
          <h2>Webhook delivery</h2>
          <p>If a webhook is configured, a copy of a stored request may be sent to that endpoint so the operator can receive it in a customer system such as GoHighLevel. The site still stores the request if no webhook is set.</p>
          <h2>What we do not do</h2>
          <p>We do not publish your request on the website. The lead list is limited to the site operator. We do not use your information to pretend this site is the contractor performing the repair.</p>
          <h2>Retention and requests</h2>
          <p>Requests are kept as long as needed to operate the matching service and meet record needs for consent. To ask about a request, use the contact form and include the email address you submitted.</p>
          <h2>Consent</h2>
          <p>Submitting a form with the consent box checked means you agreed to the contact terms shown next to that button. Consent is not a condition of purchase. Message and data rates may apply.</p>
          <QuoteForm pagePath="/privacy" />
        </div>
      </section>
    </>
  );
}
