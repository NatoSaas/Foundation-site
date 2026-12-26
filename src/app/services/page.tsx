import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { SERVICES } from "@/lib/services";

export const metadata = pageMetadata(
  "Foundation Repair Services in Texas",
  "Guides to slab repair, pier and beam, inspections, crawl spaces, drainage, and foundation repair cost in Texas.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Services</p>
            <h1>Foundation topics for Texas homeowners</h1>
            <p className="answer">
              These guides explain common Texas foundation issues in plain language. Fix Texas Foundations does not perform the work. Use a guide to understand the problem, then request free quotes from local pros.
            </p>
          </div>
          <QuoteForm pagePath="/services" />
        </div>
      </section>
      <section className="section">
        <div className="wrap cards">
          {SERVICES.map((service) => (
            <article className="card" key={service.slug}>
              <h2>{service.name}</h2>
              <p>{service.answer}</p>
              <Link href={`/services/${service.slug}`}>Open {service.name}</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
