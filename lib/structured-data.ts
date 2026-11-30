import { brand, links, menu, openingHours, visit, waffles, type Category } from "./content";
import { absolute, siteUrl } from "./site";

/**
 * Schema.org structured data for the home page, as one JSON-LD @graph:
 * the business (FoodEstablishment + Organization), its logo, the WebSite and
 * the Menu with every bowl and waffle at every size.
 *
 * Everything here is derived from lib/content.ts — the same menu, prices and
 * hours the page renders — so what Google reads cannot drift from what a
 * visitor sees. Rules this file keeps on purpose:
 *
 *  - No invented facts. There is no street number or postcode for a dessert
 *    cart, so the address says only what the page says ("Near Nexus Westend
 *    Mall, Aundh, Pune"). The `geo` pin is the cart's verified position, and
 *    `hasMap` points at the real Google Maps listing.
 *  - No review or rating markup. Google ignores self-served ratings for a
 *    LocalBusiness and can treat them as spam; the Google rating belongs to
 *    the Business Profile, which shows it in search on its own.
 *  - One node per entity, cross-referenced by @id, so there is a single
 *    Organization/business rather than duplicates on every page.
 */

const ids = {
  business: `${siteUrl}/#business`,
  website: `${siteUrl}/#website`,
  menu: `${siteUrl}/#menu`,
  logo: `${siteUrl}/#logo`,
};

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hhmm = (h: number) => `${String(h).padStart(2, "0")}:00`;

/** a product's public photo, if it has one: /bowls/<id>.png or /waffles/<id>.png */
const BOWL_PHOTOS = new Set([
  "death-by-chocolate",
  "oreo-licious",
  "kitkat-break",
  "tiramisu",
  "strawberry-bliss",
  "biscoff-delight",
  "blueberry-bliss",
  "nutella-bliss",
]);
const WAFFLE_PHOTOS = new Set([
  "waffle-death-by-chocolate",
  "waffle-kitkat-break",
  "waffle-strawberry-bliss",
  "waffle-blueberry-dream",
  "waffle-nutella-indulgence",
  "waffle-biscoff-bliss",
]);

export function productImage(id: string): string | undefined {
  if (BOWL_PHOTOS.has(id)) return absolute(`/bowls/${id}.png`);
  if (WAFFLE_PHOTOS.has(id)) return absolute(`/waffles/${id}.png`);
  return undefined;
}

/** every price the menu charges, for the business's priceRange */
const categories: Category[] = [...menu.categories, waffles.category];

function allPrices(): number[] {
  return categories.flatMap((c) =>
    c.items.flatMap((i) => [i.mini, i.price, ...(i.full ? [i.full] : [])]),
  );
}

function menuSection(category: Category, anchor: string) {
  return {
    "@type": "MenuSection",
    name: category.title,
    url: `${siteUrl}/#${anchor}`,
    hasMenuItem: category.items.map((item) => {
      const sizes: [string, number][] =
        category.kind === "Bowl"
          ? [["Mini", item.mini], ["Medium", item.price], ...(item.full ? [["Full", item.full] as [string, number]] : [])]
          : [["Mini", item.mini], ["Regular", item.price]];
      const image = productImage(item.id);
      return {
        "@type": "MenuItem",
        name: category.kind === "Waffle" ? `${item.name} Waffle` : item.name,
        description: item.note,
        ...(image ? { image } : {}),
        offers: sizes.map(([size, price]) => ({
          "@type": "Offer",
          name: size,
          price: price.toFixed(2),
          priceCurrency: "INR",
        })),
      };
    }),
  };
}

export function homeJsonLd() {
  const prices = allPrices();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        /* FoodEstablishment rather than Restaurant or CafeOrCoffeeShop: it is
           a dessert cart with seating, and schema.org has no closer subtype.
           It is also the Organization: FoodEstablishment → LocalBusiness →
           Organization, so a second Organization node would describe the
           same business twice. Listing both types makes that explicit. */
        "@type": ["FoodEstablishment", "Organization"],
        "@id": ids.business,
        name: brand.name,
        alternateName: `${brand.name} ${brand.descriptor}`,
        description: brand.description,
        url: `${siteUrl}/`,
        logo: { "@id": ids.logo },
        image: [absolute("/cart.jpg"), absolute("/opengraph-image")],
        telephone: `+${links.whatsappNumber}`,
        servesCuisine: ["Desserts", "Chocolate", "Waffles"],
        priceRange: `₹${Math.min(...prices)}–₹${Math.max(...prices)}`,
        currenciesAccepted: "INR",
        acceptsReservations: false,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Near Nexus Westend Mall",
          addressLocality: `${brand.area}, ${brand.city}`,
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "Place", name: `${brand.area}, ${brand.city}` },
          { "@type": "City", name: brand.city },
        ],
        geo: {
          "@type": "GeoCoordinates",
          latitude: 18.56562142492707,
          longitude: 73.80123978465578,
        },
        hasMap: links.maps,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: DAYS.filter((_, i) => !openingHours.closedWeekdays.includes(i)),
            opens: hhmm(openingHours.opens),
            closes: hhmm(openingHours.closes),
          },
        ],
        hasMenu: { "@id": ids.menu },
        sameAs: [links.instagram, links.maps],
        slogan: brand.tagline,
        photo: {
          "@type": "ImageObject",
          url: absolute("/cart.jpg"),
          caption: visit.cartAlt,
        },
      },
      {
        "@type": "ImageObject",
        "@id": ids.logo,
        url: absolute("/brand/logo-lockup.png"),
        caption: `${brand.name} — ${brand.descriptor}`,
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        name: brand.name,
        alternateName: `${brand.name} ${brand.descriptor}`,
        url: `${siteUrl}/`,
        inLanguage: "en-IN",
        publisher: { "@id": ids.business },
      },
      {
        "@type": "Menu",
        "@id": ids.menu,
        name: `${brand.name} menu`,
        url: `${siteUrl}/#menu`,
        inLanguage: "en-IN",
        hasMenuSection: [
          ...menu.categories.map((c) => menuSection(c, c.id)),
          menuSection(waffles.category, "waffles"),
        ],
      },
    ],
  };
}

/** JSON-LD for a <script> tag, with `<` escaped so content can never close it */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
