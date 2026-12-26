import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata(
  "Contact",
  "Contact Fix Texas Foundations about the matching service, a quote request, or a general question.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Contact</p>
            <h1>Contact Fix Texas Foundations</h1>
            <p className="answer">
              Use this form for a general question about the matching service. If you need foundation repair quotes, use the quote form instead. We do not publish a public phone number on this site. Messages are stored and reviewed by the site operator.
            </p>
            <InquiryForm kind="contact" pagePath="/contact" />
          </div>
          <QuoteForm pagePath="/contact" />
        </div>
      </section>
    </>
  );
}
