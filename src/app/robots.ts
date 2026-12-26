import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const aiAgents = ["GPTBot", "PerplexityBot", "ClaudeBot", "Google-Extended", "Googlebot", "Bingbot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
      ...aiAgents.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/admin", "/api/"],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
