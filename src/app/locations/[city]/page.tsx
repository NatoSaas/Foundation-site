import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { allCities, getCity } from "@/lib/cities";
import { COST_CAVEAT } from "@/lib/costs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return allCities().map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return pageMetadata(city.title, city.description, `/locations/${city.slug}`);
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  const path = `/locations/${city.slug}`;
  const nearby = city.nearby.map((item) => getCity(item)).filter((item) => item !== undefined);

  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Texas cities", path: "/locations" },
        { name: city.name, path },
      ])} />
      <JsonLd data={serviceSchema(`Foundation repair quotes in ${city.name}, TX`, city.description, path)} />
      <JsonLd data={faqSchema(city.faqs)} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">{city.county} · {city.region}</p>
            <h1>{city.title}</h1>
            <p className="answer">{city.answer}</p>
          </div>
          <QuoteForm pagePath={path} citySlug={city.slug} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Soil and site conditions in {city.name}</h2>
          <p>{city.soil}</p>
          <h2>Climate and seasonal movement</h2>
          <p>{city.climate}</p>
          <h2>Housing and foundations</h2>
          <p>{city.housing}</p>
          <h2>Warning signs worth documenting</h2>
          <ul>
            {city.signs.map((sign) => <li key={sign}>{sign}</li>)}
          </ul>
          <h2>Typical cost, with caveats</h2>
          <p>{city.costNote}</p>
          <p>{COST_CAVEAT}</p>
          <p>Many Texas residential underpinning jobs are commonly discussed in a broad range of about $5,000 to $15,000. Smaller repairs can cost less, and extensive work can cost more. That is a general range, not a quote for a home in {city.name}. See the <Link href="/services/foundation-repair-cost">foundation repair cost guide</Link>.</p>
          <h2>{city.name} foundation questions</h2>
          <FaqList faqs={city.faqs} />
          {nearby.length > 0 && (
            <>
              <h2>Nearby city guides</h2>
              <p>
                {nearby.map((item, index) => (
                  <span key={item.slug}>
                    {index > 0 ? " · " : ""}
                    <Link href={`/locations/${item.slug}`}>{item.name}</Link>
                  </span>
                ))}
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
