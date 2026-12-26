import { notFound } from "next/navigation";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { SERVICES, getService } from "@/lib/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata(service.title, service.description, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path },
      ])} />
      <JsonLd data={serviceSchema(service.name, service.description, path)} />
      <JsonLd data={faqSchema(service.faqs)} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Texas guide</p>
            <h1>{service.title}</h1>
            <p className="answer">{service.answer}</p>
          </div>
          <QuoteForm pagePath={path} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {service.sections.map((section) => (
            <article key={section.heading} style={{ marginBottom: 22 }}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </article>
          ))}
          <h2>Frequently asked questions</h2>
          <FaqList faqs={service.faqs} />
        </div>
      </section>
    </>
  );
}
