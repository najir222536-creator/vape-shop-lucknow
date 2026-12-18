import { PRODUCTS } from "../data/products.js";
import { LUCKNOW_LOCATIONS, CATEGORY_PAGES } from "../data/locations.js";
import { SITE_URL, absoluteUrl } from "../lib/site.js";

const LAST_MODIFIED = new Date("2026-12-18T13:30:00+05:30");

export default function sitemap() {
  // 1. Static Core Pages
  const staticRoutes = [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        absoluteUrl("/herosectionbanner/banner1.png"),
        absoluteUrl("/herosectionbanner/banner2.png"),
      ],
    },
    {
      url: absoluteUrl("/vaping-awareness-lucknow"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  // 2. Category Pages
  const categoryRoutes = CATEGORY_PAGES.map((cat) => ({
    url: absoluteUrl(`/category/${cat.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  // 3. Lucknow Location / Area Pages (All 16 Hyper-Local Lucknow Hubs)
  const locationRoutes = LUCKNOW_LOCATIONS.map((loc) => ({
    url: absoluteUrl(`/location/${loc.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 0.95,
  }));

  // 4. Dynamic Product Detail Routes (All 55 Products + AVIF Images)
  const productRoutes = PRODUCTS.map((product) => ({
    url: absoluteUrl(`/product/${product.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 0.9,
    images: [absoluteUrl(product.image)],
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...locationRoutes,
    ...productRoutes,
  ];
}
