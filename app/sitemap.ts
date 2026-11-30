import type { MetadataRoute } from "next";

import { menu, waffles, type Bowl } from "@/lib/content";
import { absolute, siteUrl } from "@/lib/site";
import { productImage } from "@/lib/structured-data";

/**
 * sitemap.xml
 *
 * The site is one page — the menu, waffles and directions are sections of
 * it, and #fragments are not separate URLs to a crawler — so there is one
 * entry. What it adds is an image sitemap of the product photography, which
 * is what gets the bowls and waffles into Google Images for searches like
 * "chocolate bowl Pune".
 *
 * Admin, API and the offline fallback are deliberately absent.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const products: Bowl[] = [
    ...menu.categories.flatMap((c): Bowl[] => c.items),
    ...waffles.category.items,
  ];
  const productImages = products
    .map((item) => productImage(item.id))
    .filter((url): url is string => Boolean(url));

  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
      images: [absolute("/cart.jpg"), ...productImages],
    },
  ];
}
