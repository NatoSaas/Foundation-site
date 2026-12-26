import type { MetadataRoute } from "next";
import { allCities } from "@/lib/cities";
import { SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "/",
    "/services",
    "/locations",
    "/how-it-works",
    "/for-contractors",
    "/contact",
    "/privacy",
    "/terms",
    ...SERVICES.map((service) => `/services/${service.slug}`),
    ...allCities().map((city) => `/locations/${city.slug}`),
  ];
  return paths.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path.startsWith("/locations/") ? "monthly" : "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
