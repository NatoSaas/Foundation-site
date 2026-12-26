import { notFound } from "next/navigation";
import { FaqList } from "@/components/FaqList";
import { HowItWorksStrip } from "@/components/HowItWorksStrip";
import { JsonLd } from "@/components/JsonLd";
import { PhotoNote } from "@/components/PhotoNote";
import { QuoteForm } from "@/components/QuoteForm";
import { SitePhoto } from "@/components/SitePhoto";
import { PHOTOS, SERVICE_PHOTOS } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { SERVICES, getService } from "@/lib/services";

const SERVICE_DETAILS: Record<string, { photo: keyof typeof PHOTOS; caption: string }[]> = {
  "slab-foundation-repair": [
    { photo: "brick-crack", caption: "A vertical crack in brick is one sign homeowners photograph before a visit." },
    { photo: "clay-soil", caption: "Dry clay can shrink away from a slab edge." },
  ],
  "pier-and-beam-repair": [
    { photo: "crawl-space", caption: "Pier and beam houses can often be looked at from the crawl space." },
    { photo: "sticking-door", caption: "A door that no longer sits square is a common upstairs symptom." },
  ],
  "foundation-inspection": [
    { photo: "brick-crack", caption: "Crack width and direction are useful to photograph with a date." },
    { photo: "wall-step-crack", caption: "A crack that continues into steps or flatwork is worth showing a contractor." },
  ],
  "crawl-space-repair": [
    { photo: "pier-beam-house", caption: "A raised house leaves the supports visible under the floor." },
    { photo: "drainage", caption: "Water that stays beside the house can keep a crawl space damp." },
  ],
  "drainage-soil-issues": [
    { photo: "drain-pipe", caption: "A short downspout can dump roof water beside the foundation." },
    { photo: "clay-soil", caption: "Clay that shrinks in drought and swells after rain can move a foundation." },
  ],
  "foundation-repair-cost": [
    { photo: "crack-inspect", caption: "The useful price is a written quote for the house, not a statewide average." },
    { photo: "clay-soil", caption: "Soil, access, and pier count change the scope, and the scope changes the price." },
  ],
};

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
  const photo = PHOTOS[SERVICE_PHOTOS[service.slug]];
  const details = SERVICE_DETAILS[service.slug] ?? [];
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path },
      ])} />
      <JsonLd data={serviceSchema(service.name, service.description, path)} />
      <JsonLd data={faqSchema(service.faqs)} />
      <section className="hero-photo">
        <SitePhoto photo={photo} sizes="100vw" priority className="hero-media" />
        <div className="hero-shade" />
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Texas guide</p>
            <h1>{service.title}</h1>
            <p className="answer">{service.answer}</p>
          </div>
          <QuoteForm pagePath={path} />
        </div>
      </section>
      <HowItWorksStrip />
      <section className="section">
        <div className="wrap">
          <div className="compare-grid">
            {details.map((item) => (
              <figure className="photo-card" key={item.photo}>
                <SitePhoto photo={PHOTOS[item.photo]} sizes="(max-width: 860px) 100vw, 50vw" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
          <PhotoNote />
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
