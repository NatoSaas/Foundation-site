import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata(
  "Foundation Repair Leads for Texas Contractors",
  "Texas foundation repair contractors can ask about buying homeowner leads in their service area.",
  "/for-contractors",
);

export default function ContractorsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "For contractors", path: "/for-contractors" }])} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">For contractors</p>
            <h1>Buy foundation repair leads in your Texas service area</h1>
            <p className="answer">
              Fix Texas Foundations collects quote requests from homeowners who want to be matched with local foundation repair pros. Contractors can ask about buying those leads for the cities and ZIP codes they serve. Lead volume, exclusivity, and price are discussed directly. This page is not an offer of a set number of leads.
            </p>
            <p>Tell us your company, the areas you cover, and how you want to be reached. We store the inquiry and follow up if there is a fit. Homeowner requests include the consent the homeowner accepted.</p>
          </div>
          <InquiryForm kind="contractor" pagePath="/for-contractors" />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>What contractors should know</h2>
          <ul>
            <li>Leads are homeowner requests, not guaranteed jobs.</li>
            <li>Coverage is discussed by area. We do not claim a contractor network size on this site.</li>
            <li>Homeowners are told they may be contacted by partner contractors.</li>
            <li>You are responsible for your own licensing, insurance, and sales practices.</li>
          </ul>
          <h2>Homeowner quote form</h2>
          <QuoteForm pagePath="/for-contractors" />
        </div>
      </section>
    </>
  );
}
