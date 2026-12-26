import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata(
  "Terms of Use",
  "Terms for using the Fix Texas Foundations matching service.",
  "/terms",
);

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Terms", path: "/terms" }])} />
      <section className="hero">
        <div className="wrap">
          <p className="kicker">Terms</p>
          <h1>Terms of use</h1>
          <p className="answer">
            Fix Texas Foundations is a matching service for Texas homeowners who want foundation repair quotes. Using the site does not hire a contractor, and this site does not perform foundation inspections or repairs.
          </p>
          <h2>No contractor relationship</h2>
          <p>We are not a party to any repair contract between you and a contractor. We do not guarantee that a contractor will call, that a quote will be offered, or that a repair will succeed. Confirm licensing, insurance, scope, price, and warranty with the contractor before you hire.</p>
          <h2>Information on this site</h2>
          <p>Guides describe common conditions and general cost ranges. They are not an inspection, an engineering opinion, or a quote for your home. Soil and prices vary by property.</p>
          <h2>Quote requests</h2>
          <p>You agree that the information you submit is accurate and that you are allowed to request contact. If you check the consent box, you agree to the contact terms shown on the form. You can ask contractors to stop contacting you.</p>
          <h2>Contractors</h2>
          <p>Contractors who buy or receive leads are responsible for their own licensing, advertising, and communications. Submitting the contractor form does not guarantee that leads will be sold.</p>
          <h2>Limitation</h2>
          <p>The site is provided as a matching tool. To the extent allowed by law, Fix Texas Foundations is not liable for contractor work, missed calls, or decisions you make after receiving a quote.</p>
          <QuoteForm pagePath="/terms" />
        </div>
      </section>
    </>
  );
}
