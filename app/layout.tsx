import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/700-italic.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./globals.css";
import { brand, installedApp } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import { CartProvider } from "@/components/cart/CartContext";
import { OfflineBanner } from "@/components/pwa/OfflineBanner";

// one sentence, shared with the manifest so the two cannot drift apart
const description = brand.description;

/* Link previews and canonicals need ABSOLUTE URLs — WhatsApp, Instagram and
   X fetch og:image on their own servers, where a relative path means nothing.
   lib/site.ts owns the origin (https://www.parisbites.in in production) so
   the canonical, sitemap, robots.txt and structured data all agree. */

/* The title search results show. Leads with what people search for — the
   dessert, the place — and keeps the brand; ~60 characters so Google does
   not cut it off. */
const title = `Chocolate Bowls & Waffles in ${brand.area}, ${brand.city} | ${brand.name}`;

/**
 * `viewportFit: "cover"` is what lets the page paint behind an iPhone's notch
 * and home indicator once the app is installed and there is no browser
 * chrome to sit under them. It hands us the safe-area insets in exchange —
 * see `.safe-*` in globals.css for where they are spent.
 *
 * Zoom is deliberately left alone. Locking it would be one line, and it would
 * take a magnifier away from anyone who needs one to read a price.
 */
export const viewport: Viewport = {
  themeColor: installedApp.theme,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: title,
    template: `%s · ${brand.name}`,
  },
  description,
  applicationName: brand.name,
  category: "food",
  /* the WhatsApp number in the structured data is not meant to be a
     tappable phone link wherever iOS spots digits in the copy */
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: brand.name,
    locale: "en_IN",
    title: `${brand.name} — ${brand.descriptor} in ${brand.area}, ${brand.city}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.descriptor} in ${brand.area}, ${brand.city}`,
    description,
  },
  /* iOS does not read the manifest for this: without it, a home-screen
     launch opens in Safari's chrome instead of standalone. */
  appleWebApp: {
    capable: true,
    title: installedApp.shortName,
    statusBarStyle: "default",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <OfflineBanner />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
