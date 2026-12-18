import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { StoreProvider } from "@/context/StoreContext";
import {
  SITE_URL,
  SITE_DOMAIN,
  SITE_NAME,
  WHATSAPP_E164,
  EMBED_SCRIPT_URL,
  EMBED_SITE_SLUG,
  absoluteUrl,
} from "@/lib/site";
import { LUCKNOW_LOCATIONS } from "@/data/locations";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const defaultOgImage = absoluteUrl("/herosectionbanner/banner1.png");

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Vape Shop Lucknow | #1 Authentic Vapes, Pods & 30–45 Min Delivery | VapeShopInLucknow.com",
    template: "%s",
  },
  description:
    "Vape Shop Lucknow (vapeshopinlucknow.com) — Order 100% genuine scratch-QR verified disposable vapes, pod systems, coils, and premium nic salts with 30–45 min express delivery across Gomti Nagar, Hazratganj, Indira Nagar & all Lucknow. Call or WhatsApp +91 88168 38978.",
  keywords: [
    "Vape Shop Lucknow",
    "Vape Shop in Lucknow",
    "vapeshopinlucknow.com",
    "Best Vape Shop in Lucknow",
    "Vape Store Lucknow",
    "Buy Vape Online Lucknow",
    "Disposable Vape Lucknow",
    "Vape Delivery Lucknow",
    "E-Liquids Lucknow",
    "Pod Kits Lucknow",
    "Vape Shop Near Me Lucknow",
    "Vape Shop Gomti Nagar",
    "Vape Shop Hazratganj",
    "Vape Shop Indira Nagar",
    "Vape Shop Aliganj",
    "Vape Shop Alambagh Lucknow",
    "Vape Shop Ashiyana Lucknow",
    "Vape Shop Chowk Lucknow",
    "Vape Shop Charbagh Lucknow",
    "Vape Shop Sushant Golf City",
    "IQOS ILUMA Lucknow",
    "IGET Move B50000 Lucknow",
    "ELFBAR Ice King 40K Lucknow",
    "VGOD Cubano Lucknow",
    "Uwell Caliburn Lucknow",
    "Nasty Vape Lucknow",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-IN": SITE_URL,
    },
  },
  openGraph: {
    title:
      "Vape Shop Lucknow | Authentic Vapes & 30–45 Min Express Delivery — VapeShopInLucknow.com",
    description:
      "Shop 100% genuine scratch-QR verified vapes, pod kits, and e-liquids at Vape Shop Lucknow (vapeshopinlucknow.com) with instant UPI, COD & 30–45 min doorstep delivery. Call/WhatsApp +91 88168 38978.",
    url: SITE_URL,
    type: "website",
    locale: "en_IN",
    siteName: `${SITE_NAME} (${SITE_DOMAIN})`,
    images: [
      {
        url: defaultOgImage,
        width: 1971,
        height: 798,
        alt: "Vape Shop Lucknow — Authentic Vapes & 30-45 Min Express Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Vape Shop Lucknow | Authentic Vapes & 30–45 Min Express Delivery",
    description:
      "Order 100% genuine scratch-QR verified vapes, pod systems, and e-liquids across Lucknow in 30–45 minutes at vapeshopinlucknow.com.",
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Store", "LocalBusiness"],
        "@id": `${SITE_URL}/#store`,
        name: SITE_NAME,
        alternateName: [
          "VapeShopInLucknow.com",
          "Vape Shop in Lucknow",
          "Vape Store Lucknow",
          "Vape Delivery Lucknow",
        ],
        url: SITE_URL,
        image: defaultOgImage,
        telephone: WHATSAPP_E164,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: WHATSAPP_E164,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        description:
          "Vape Shop Lucknow (vapeshopinlucknow.com) — 100% authentic scratch-QR verified disposable vapes, pod systems, replacement coils, and e-liquids with express 30-45 minute delivery across Lucknow.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "UP",
          postalCode: "226010",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.8467,
          longitude: 80.9462,
        },
        areaServed: [
          { "@type": "City", name: "Lucknow" },
          ...LUCKNOW_LOCATIONS.map((loc) => ({
            "@type": "Place",
            name: `${loc.name}, Lucknow`,
          })),
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "10:00",
            closes: "23:30",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "520",
          bestRating: "5",
          worstRating: "1",
        },
        paymentAccepted: "Cash, UPI, Online Payment",
        currenciesAccepted: "INR",
        priceRange: "₹₹",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: defaultOgImage,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: WHATSAPP_E164,
          contactType: "sales",
          areaServed: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SITE_NAME} (${SITE_DOMAIN})`,
        publisher: {
          "@id": `${SITE_URL}/#store`,
        },
      },
    ],
  };

  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-white text-[#05172a]"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </StoreProvider>
        <script
          src={EMBED_SCRIPT_URL}
          data-site={EMBED_SITE_SLUG}
          defer
        />
      </body>
    </html>
  );
}
