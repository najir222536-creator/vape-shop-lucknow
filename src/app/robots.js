import { absoluteUrl } from "../lib/site.js";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: "www.vapeshopinlucknow.com",
  };
}
