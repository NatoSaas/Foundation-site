import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { HowItWorksStrip } from "@/components/HowItWorksStrip";
import { JsonLd } from "@/components/JsonLd";
import { PhotoNote } from "@/components/PhotoNote";
import { QuoteForm } from "@/components/QuoteForm";
import { SitePhoto } from "@/components/SitePhoto";
import { pageMetadata } from "@/lib/metadata";
import { PHOTOS, SERVICE_PHOTOS } from "@/lib/images";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { SERVICES } from "@/lib/services";
import { allCities } from "@/lib/cities";

const faqs = [
  {
    q: "What is Fix Texas Foundations?",
    a: "Fix Texas Foundations is a matching service. Homeowners describe a foundation concern and can be connected with local foundation repair contractors for quotes. We do not perform repairs.",
  },
  {
    q: "Does it cost anything to request quotes?",
    a: "The homeowner request is free. Any repair you later hire is a separate agreement between you and the contractor.",
  },
  {
    q: "Are the contractors vetted?",
    a: "We ask partner contractors for the business details needed to receive leads in their area. Homeowners should still confirm licensing, insurance, and the written scope before hiring anyone. This site does not publish contractor ratings.",
  },
  {
    q: "What foundation problems are common in Texas?",
    a: "In much of Texas, expansive clay shrinks in drought and swells when it gets wet. Drainage, plumbing leaks, trees, and fill also move foundations. Symptoms include sticking doors, brick cracks, and uneven floors.",
  },
];

const symptoms = [
  { photo: PHOTOS["brick-crack"], label: "Brick cracks" },
  { photo: PHOTOS["sticking-door"], label: "Sticking doors" },
  { photo: PHOTOS["clay-soil"], label: "Dry, shrinking clay" },
  { photo: PHOTOS.drainage, label: "Water at the foundation" },
];

export const metadata = pageMetadata(
  "Texas Foundation Repair Quotes",
  "Get matched with local foundation repair pros in Texas. Free quotes for slab, pier and beam, inspection, crawl space, and drainage concerns.",
  "/",
);

export default function HomePage() {
  const cities = allCities().slice(0, 12);
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }])} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={serviceSchema(
          "Foundation repair contractor matching",
          "Matching Texas homeowners with local foundation repair contractors for free quotes.",
          "/",
        )}
      />
      <section className="hero-photo">
        <SitePhoto photo={PHOTOS["hero-house"]} sizes="100vw" priority className="hero-media" />
        <div className="hero-shade" />
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Texas homeowners</p>
            <h1>Cracks, sticking doors, or uneven floors?</h1>
            <p className="hero-lead">
              Request free quotes from local foundation repair pros. Fix Texas Foundations is a matching service. We do not inspect foundations or perform repairs.
            </p>
            <ul className="trust-row">
              <li>Free quote request</li>
              <li>No obligation to hire</li>
              <li>You choose the contractor</li>
            </ul>
            <p className="answer">
              Describe the problem, and the request can be shared with partner contractors who serve your area. This site does not publish prices, ratings, or contractor rankings.
            </p>
          </div>
          <QuoteForm pagePath="/" />
        </div>
      </section>

      <HowItWorksStrip />

      <section className="section">
        <div className="wrap">
          <p className="kicker">Common signs</p>
          <h2>What homeowners often notice first</h2>
          <p className="lede">A single crack is not proof a foundation is failing. A pattern of new cracks, sticking doors, and water sitting beside the house is a better reason to ask for an evaluation.</p>
          <div className="photo-grid">
            {symptoms.map((item) => (
              <figure className="photo-card" key={item.label}>
                <SitePhoto photo={item.photo} sizes="(max-width: 860px) 100vw, 25vw" />
                <figcaption>{item.label}</figcaption>
              </figure>
            ))}
          </div>
          <PhotoNote />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">From symptom to repair visit</p>
          <h2>What a closer look can involve</h2>
          <div className="compare-grid">
            <figure className="photo-card">
              <SitePhoto photo={PHOTOS["crack-inspect"]} sizes="(max-width: 860px) 100vw, 50vw" />
              <figcaption>Documenting a brick crack before anyone quotes a repair</figcaption>
            </figure>
            <figure className="photo-card">
              <SitePhoto photo={PHOTOS["pier-install"]} sizes="(max-width: 860px) 100vw, 50vw" />
              <figcaption>Pier sections staged beside a slab foundation</figcaption>
            </figure>
          </div>
          <p className="muted">These are separate illustrative photos, not a before-and-after of the same house.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Foundation help by topic</h2>
          <div className="cards">
            {SERVICES.map((service) => (
              <article className="card card-photo" key={service.slug}>
                <SitePhoto photo={PHOTOS[SERVICE_PHOTOS[service.slug]]} sizes="(max-width: 860px) 100vw, 33vw" />
                <div className="card-body">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <Link href={`/services/${service.slug}`}>Read the guide</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>How matching works</h2>
            <p>Tell us the ZIP code, the issue, and how to reach you. The request is stored with the page you used and the consent you accepted. Partner contractors who buy leads in that area may contact you. You choose whether to hire anyone.</p>
            <p><Link href="/how-it-works">See the full process</Link></p>
          </div>
          <div>
            <h2>Cities we cover</h2>
            <p>Start with Houston, Dallas-Fort Worth, Austin, San Antonio, and other Texas cities. Each city page covers local soil, climate, warning signs, and cost caveats.</p>
            <p>
              {cities.map((city, index) => (
                <span key={city.slug}>
                  {index > 0 ? " · " : ""}
                  <Link href={`/locations/${city.slug}`}>{city.name}</Link>
                </span>
              ))}
            </p>
            <p><Link href="/locations">All Texas city pages</Link></p>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap cta-band-inner">
          <div>
            <h2>Ready to request local quotes?</h2>
            <p>The form takes a few minutes. You can stop at any time, and you do not have to hire anyone.</p>
          </div>
          <Link className="button" href="/#quote">Get free foundation quotes</Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Questions homeowners ask</h2>
          <FaqList faqs={faqs} />
        </div>
      </section>
    </>
  );
}
