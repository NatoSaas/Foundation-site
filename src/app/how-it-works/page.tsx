import { FaqList } from "@/components/FaqList";
import { HowItWorksStrip } from "@/components/HowItWorksStrip";
import { JsonLd } from "@/components/JsonLd";
import { PhotoNote } from "@/components/PhotoNote";
import { QuoteForm } from "@/components/QuoteForm";
import { SitePhoto } from "@/components/SitePhoto";
import { PHOTOS } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const faqs = [
  {
    q: "Is Fix Texas Foundations a foundation repair company?",
    a: "No. Fix Texas Foundations is a matching service. Local contractors, not this website, inspect and repair foundations.",
  },
  {
    q: "Who will contact me?",
    a: "If you consent, fixtexasfoundations.com and up to a few partner contractors may contact you about your request by phone, text, or email.",
  },
  {
    q: "Do I have to hire anyone?",
    a: "No. Requesting quotes does not obligate you to hire a contractor.",
  },
];

export const metadata = pageMetadata(
  "How It Works",
  "How Fix Texas Foundations matches Texas homeowners with local foundation repair contractors for free quotes.",
  "/how-it-works",
);

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "How it works", path: "/how-it-works" }])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="hero-photo">
        <SitePhoto photo={PHOTOS["crack-inspect"]} sizes="100vw" priority className="hero-media" />
        <div className="hero-shade" />
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">How it works</p>
            <h1>Free quotes, without pretending to be the contractor</h1>
            <p className="answer">
              Fix Texas Foundations collects a short request from a homeowner and can share it with partner foundation repair contractors who serve that area. The homeowner decides whether to talk with a contractor and whether to hire one. This site does not diagnose a foundation or perform repairs.
            </p>
          </div>
          <QuoteForm pagePath="/how-it-works" />
        </div>
      </section>
      <HowItWorksStrip />
      <section className="section">
        <div className="wrap">
          <div className="compare-grid">
            <figure className="photo-card">
              <SitePhoto photo={PHOTOS["brick-crack"]} sizes="(max-width: 860px) 100vw, 50vw" />
              <figcaption>Start with what you can see: cracks, gaps, and doors that changed.</figcaption>
            </figure>
            <figure className="photo-card">
              <SitePhoto photo={PHOTOS["pier-install"]} sizes="(max-width: 860px) 100vw, 50vw" />
              <figcaption>A local contractor, not this site, decides whether repair work is needed.</figcaption>
            </figure>
          </div>
          <PhotoNote />
          <h2>The steps</h2>
          <ol>
            <li>Enter the property ZIP code and describe the issue, property type, timeline, and whether you own the home.</li>
            <li>Add your name, phone, and email, and accept the contact consent.</li>
            <li>The request is stored with the time, the page you used, and the consent text version.</li>
            <li>Partner contractors who serve that area may contact you about the request.</li>
            <li>You compare written quotes and decide whether to hire anyone.</li>
          </ol>
          <h2>What this site does not do</h2>
          <p>We do not send our own crew, publish star ratings, or guarantee that a contractor is available. We do not set repair prices. Ask any contractor for license and insurance details, a written scope, and references before you hire.</p>
          <h2>Questions</h2>
          <FaqList faqs={faqs} />
        </div>
      </section>
    </>
  );
}
