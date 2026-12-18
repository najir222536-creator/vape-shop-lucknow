import HeroSlider from "@/components/HeroSlider";
import HeroSeoHighlights from "@/components/HeroSeoHighlights";
import ProductCatalog from "@/components/ProductCatalog";
import LucknowAwarenessSection from "@/components/LucknowAwarenessSection";
import CustomOrderBanner from "@/components/CustomOrderBanner";
import LucknowLocationInfo from "@/components/LucknowLocationInfo";
import LucknowPublicAwareness from "@/components/LucknowPublicAwareness";
import CommunityFeedbackSection from "@/components/CommunityFeedbackSection";
import FaqSection from "@/components/FaqSection";
import { FAQ_ITEMS } from "@/data/faqs";
import { PRODUCTS } from "@/data/products";
import { SITE_URL, SITE_DOMAIN, SITE_NAME, absoluteUrl } from "@/lib/site";

const defaultOgImage = absoluteUrl("/herosectionbanner/banner1.png");

export const metadata = {
  title:
    "Vape Shop Lucknow | #1 Authentic Vapes, Pods & 30–45 Min Express Delivery | VapeShopInLucknow.com",
  description: `Looking for the best Vape Shop in Lucknow? Shop ${PRODUCTS.length}+ 100% genuine scratch-QR verified disposable vapes, Elfbar Ice King 40K, IGET Move B50000, IQOS ILUMA i, Uwell Caliburn pod kits & nic salts on vapeshopinlucknow.com with 30–45 min delivery in Gomti Nagar, Hazratganj, Indira Nagar, Alambagh & all Lucknow. Call/WhatsApp +91 88168 38978.`,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title:
      "Vape Shop Lucknow | Authentic Vapes & 30–45 Min Express Delivery — VapeShopInLucknow.com",
    description:
      "Order 100% genuine scratch-QR verified disposable vapes, IQOS, pod systems, and e-liquids at Vape Shop Lucknow (vapeshopinlucknow.com) with express delivery across Lucknow.",
    url: SITE_URL,
    siteName: `${SITE_NAME} (${SITE_DOMAIN})`,
    type: "website",
    locale: "en_IN",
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
    description: `Shop ${PRODUCTS.length}+ 100% genuine scratch-QR verified vapes, IQOS & pod kits across Lucknow at vapeshopinlucknow.com.`,
    images: [defaultOgImage],
  },
};

export default function Home() {
  const catalogListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Best Selling Vapes & Pod Kits at Vape Shop Lucknow",
    url: SITE_URL,
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/product/${product.slug}`),
      name: product.name,
    })),
  };

  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const homeWebPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: "Vape Shop Lucknow | Authentic Vapes, Pods & 30–45 Min Express Delivery",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#store` },
    inLanguage: "en-IN",
  };

  return (
    <div className="bg-white text-[#05172a] flex flex-col gap-2 sm:gap-4 pb-8 sm:pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />

      <HeroSlider />
      <HeroSeoHighlights />
      <ProductCatalog />
      <CustomOrderBanner />
      <LucknowAwarenessSection />
      <LucknowLocationInfo />
      <LucknowPublicAwareness />
      <CommunityFeedbackSection />
      <FaqSection />
    </div>
  );
}
