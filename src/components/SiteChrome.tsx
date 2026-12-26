import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <h2>{SITE_NAME}</h2>
          <p>Fix Texas Foundations helps Texas homeowners request free quotes from local foundation repair contractors. We do not inspect or repair foundations, and we do not guarantee that a contractor will accept a request.</p>
          <p>Photos on this site are illustrative. They are not pictures of repairs performed by Fix Texas Foundations.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <p><Link href="/services">Services</Link></p>
          <p><Link href="/locations">Texas cities</Link></p>
          <p><Link href="/how-it-works">How it works</Link></p>
          <p><Link href="/for-contractors">For contractors</Link></p>
        </div>
        <div>
          <h2>Company</h2>
          <p><Link href="/contact">Contact</Link></p>
          <p><Link href="/privacy">Privacy</Link></p>
          <p><Link href="/terms">Terms</Link></p>
        </div>
      </div>
    </footer>
  );
}

export function StickyCta() {
  return (
    <div className="sticky-cta">
      <Link href="/#quote">Get free foundation quotes</Link>
    </div>
  );
}
