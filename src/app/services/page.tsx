import Link from "next/link";
import { HowItWorksStrip } from "@/components/HowItWorksStrip";
import { JsonLd } from "@/components/JsonLd";
import { PhotoNote } from "@/components/PhotoNote";
import { QuoteForm } from "@/components/QuoteForm";
import { SitePhoto } from "@/components/SitePhoto";
import { PHOTOS, SERVICE_PHOTOS } from "@/lib/images";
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
      <section className="hero-photo">
        <SitePhoto photo={PHOTOS["pier-install"]} sizes="100vw" priority className="hero-media" />
        <div className="hero-shade" />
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
      <HowItWorksStrip />
      <section className="section">
        <div className="wrap">
          <div className="cards">
            {SERVICES.map((service) => (
              <article className="card card-photo" key={service.slug}>
                <SitePhoto photo={PHOTOS[SERVICE_PHOTOS[service.slug]]} sizes="(max-width: 860px) 100vw, 33vw" />
                <div className="card-body">
                  <h2>{service.name}</h2>
                  <p>{service.answer}</p>
                  <Link href={`/services/${service.slug}`}>Open {service.name}</Link>
                </div>
              </article>
            ))}
          </div>
          <PhotoNote />
        </div>
      </section>
    </>
  );
}
