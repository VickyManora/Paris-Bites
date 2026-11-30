/**
 * The one public origin of the site.
 *
 * Canonical URLs, the sitemap, robots.txt, structured data and link previews
 * all need ABSOLUTE URLs, and they must all name the same host — a canonical
 * on one host and a sitemap on another tells Google two different things.
 *
 * NEXT_PUBLIC_SITE_URL still wins when set, so a staging deployment can point
 * at itself; a production build without it falls back to the real domain
 * rather than to a *.vercel.app alias, and `next dev` stays on localhost.
 */
export const CANONICAL_ORIGIN = "https://www.parisbites.in";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === "production" ? CANONICAL_ORIGIN : "http://localhost:3000")
).replace(/\/$/, "");

/** `/bowls/x.png` → `https://www.parisbites.in/bowls/x.png` */
export const absolute = (path: string) => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
