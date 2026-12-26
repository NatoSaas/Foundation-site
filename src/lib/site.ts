export const SITE_NAME = "Fix Texas Foundations";
export const SITE_DOMAIN = "fixtexasfoundations.com";
export const SITE_URL = "https://fixtexasfoundations.com";
export const SITE_TAGLINE = "Free quotes from vetted local foundation repair pros";

export const OPERATOR_NAME = "Nato Guajardo";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Texas cities" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/for-contractors", label: "For contractors" },
  { href: "/contact", label: "Contact" },
] as const;
