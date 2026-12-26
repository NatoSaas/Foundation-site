import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/metadata";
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
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Texas homeowners</p>
            <h1>Get matched with local foundation repair pros</h1>
            <p className="answer">
              Fix Texas Foundations helps Texas homeowners request free quotes from local foundation repair contractors. Describe the problem, and the request can be shared with partner contractors who serve your area. We are a matching service. We do not inspect foundations, sell repairs, or pretend to be the contractor.
            </p>
            <p className="lede">
              Foundation movement in Texas is often tied to expansive clay, drought and rain cycles, and drainage. A quote is the way to learn what your house needs. This site does not publish prices, ratings, or contractor rankings.
            </p>
          </div>
          <QuoteForm pagePath="/" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Foundation help by topic</h2>
          <div className="cards">
            {SERVICES.map((service) => (
              <article className="card" key={service.slug}>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <Link href={`/services/${service.slug}`}>Read the guide</Link>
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

      <section className="section">
        <div className="wrap">
          <h2>Questions homeowners ask</h2>
          <FaqList faqs={faqs} />
        </div>
      </section>
    </>
  );
}
