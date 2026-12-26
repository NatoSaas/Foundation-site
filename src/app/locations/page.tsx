import Link from "next/link";
import { HowItWorksStrip } from "@/components/HowItWorksStrip";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { SitePhoto } from "@/components/SitePhoto";
import { citiesByMetro } from "@/lib/cities";
import { PHOTOS } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata(
  "Texas Foundation Repair by City",
  "City guides for foundation concerns across Texas, including Houston, Dallas-Fort Worth, Austin, San Antonio, and other communities.",
  "/locations",
);

export default function LocationsPage() {
  const groups = citiesByMetro();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Texas cities", path: "/locations" }])} />
      <section className="hero-photo">
        <SitePhoto photo={PHOTOS["city-house"]} sizes="100vw" priority className="hero-media" />
        <div className="hero-shade" />
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Texas locations</p>
            <h1>Foundation repair matching across Texas</h1>
            <p className="answer">
              Foundation problems in Texas depend on local soil, drainage, and climate. Gulf Coast cities often deal with clay and slow drainage. Dallas-Fort Worth and the Blackland Prairie deal with expansive clay and drought cycles. Austin and San Antonio change from clay to limestone across town. West Texas is more often about arid soils, settlement, and sudden runoff. Open a city page for local context, then request free quotes.
            </p>
          </div>
          <QuoteForm pagePath="/locations" />
        </div>
      </section>
      <HowItWorksStrip />
      <section className="section">
        <div className="wrap">
          {groups.map((group) => (
            <div key={group.metro} style={{ marginBottom: 24 }}>
              <h2>{group.metro}</h2>
              <div className="cards">
                {group.cities.map((city) => (
                  <article className="card" key={city.slug}>
                    <h3>{city.name}</h3>
                    <p>{city.county}</p>
                    <Link href={`/locations/${city.slug}`}>{city.name} foundation guide</Link>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
