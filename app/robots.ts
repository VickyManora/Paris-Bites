import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

/**
 * robots.txt — crawl everything public, keep crawlers out of the order desk,
 * the API and the offline fallback page.
 *
 * Disallow is not access control (the admin is behind its own session) and
 * those pages also carry `noindex` themselves; this just stops crawl budget
 * being spent on URLs that can never rank.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/~offline"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
