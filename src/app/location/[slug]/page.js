import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  FiMapPin,
  FiClock,
  FiCheckCircle,
  FiShield,
  FiArrowRight,
  FiPhoneCall,
  FiZap,
} from "react-icons/fi";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import { LUCKNOW_LOCATIONS, CATEGORY_PAGES } from "@/data/locations";
import { PRODUCTS, getDiscountPercent } from "@/data/products";
import {
  SITE_URL,
  SITE_DOMAIN,
  SITE_NAME,
  WHATSAPP_E164,
  absoluteUrl,
} from "@/lib/site";
import { WhatsAppLink, PhoneLink } from "@/components/DynamicContact";

export function generateStaticParams() {
  return LUCKNOW_LOCATIONS.map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = LUCKNOW_LOCATIONS.find((l) => l.slug === slug);

  if (!loc) {
    return {
      title: `Location Not Found | ${SITE_NAME}`,
    };
  }

  const pageUrl = absoluteUrl(`/location/${loc.slug}`);

  return {
    title: `${loc.title} | ${SITE_DOMAIN}`,
    description: `${loc.description} Order online at ${SITE_DOMAIN} or call/WhatsApp +91 88168 38978.`,
    keywords: [
      `Vape Shop in ${loc.name}`,
      `Vape Shop ${loc.name} Lucknow`,
      `Vape Delivery ${loc.name} Lucknow`,
      `Buy Vape ${loc.name}`,
      `Disposable Vape ${loc.name}`,
      `Vape Store ${loc.name}`,
      "Vape Shop Lucknow",
      SITE_DOMAIN,
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: loc.title,
      description: loc.description,
      url: pageUrl,
      type: "website",
      locale: "en_IN",
      siteName: `${SITE_NAME} (${SITE_DOMAIN})`,
      images: [
        {
          url: absoluteUrl("/herosectionbanner/banner1.png"),
          width: 1971,
          height: 798,
          alt: `Vape Shop in ${loc.name}, Lucknow — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: loc.title,
      description: loc.description,
      images: [absoluteUrl("/herosectionbanner/banner1.png")],
    },
  };
}

export default async function LocationPage({ params }) {
  const { slug } = await params;
  const loc = LUCKNOW_LOCATIONS.find((l) => l.slug === slug);

  if (!loc) {
    notFound();
  }

  const otherLocations = LUCKNOW_LOCATIONS.filter((l) => l.slug !== loc.slug);
  const featuredProducts = PRODUCTS.slice(0, 8);
  const pageUrl = absoluteUrl(`/location/${loc.slug}`);

  const localServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Express Vape Delivery in ${loc.name}, Lucknow`,
    description: loc.description,
    url: pageUrl,
    serviceType: "Vape & E-Liquid Express Delivery",
    provider: {
      "@type": "Store",
      "@id": `${SITE_URL}/#store`,
      name: SITE_NAME,
      telephone: WHATSAPP_E164,
    },
    areaServed: [
      { "@type": "Place", name: `${loc.name}, Lucknow` },
      ...loc.areas.map((area) => ({
        "@type": "Place",
        name: `${area}, ${loc.name}, Lucknow`,
      })),
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: `${loc.name}, Lucknow`,
        item: pageUrl,
      },
    ],
  };

  const locationFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `How fast is vape delivery in ${loc.name}, Lucknow?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Vape Shop Lucknow (${SITE_DOMAIN}) delivers authentic disposable vapes, pod kits, and e-liquids across ${loc.name} (${loc.areas.join(", ")}) in ${loc.deliveryTime}.`,
        },
      },
      {
        "@type": "Question",
        name: `How do I order vapes in ${loc.name}, Lucknow?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Call or WhatsApp +91 88168 38978 or order online via ${SITE_DOMAIN}. Cash on Delivery (COD) and instant UPI are available.`,
        },
      },
    ],
  };

  const whatsappOrderMessage = `Hi Vape Shop Lucknow (vapeshopinlucknow.com), I want to order for delivery in ${loc.name}, Lucknow.`;

  return (
    <div className="bg-white text-[#05172a] py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationFaqSchema) }}
      />
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-500 mb-6"
        >
          <Link href="/" className="hover:text-[#bb030d] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/#lucknow-info"
            className="hover:text-[#bb030d] transition-colors"
          >
            Lucknow Delivery Areas
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#05172a] font-semibold">{loc.name}</span>
        </nav>

        {/* Hero Card */}
        <header className="rounded-3xl border border-zinc-200 border-t-4 border-t-[#bb030d] bg-white p-6 sm:p-10 shadow-[0_12px_40px_rgba(5,23,42,0.06)] mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#bb030d] text-white">
              <FiMapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{loc.name}, Lucknow Hub</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#bb030d]/[0.08] text-[#bb030d] border border-[#bb030d]/25">
              <FiClock className="w-3.5 h-3.5 text-[#bb030d]" aria-hidden="true" />
              <span>Express Delivery: {loc.deliveryTime}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#05172a]">
            Vape Shop in{" "}
            <span className="text-[#bb030d]">{loc.name}, Lucknow</span>
          </h1>

          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-3xl leading-relaxed">
            {loc.description}
          </p>

          {/* Localities Covered */}
          <div className="mt-6 pt-5 border-t border-zinc-100">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
              Key Localities &amp; Landmarks Covered in {loc.name}:
            </p>
            <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
              {loc.areas.map((area) => (
                <li
                  key={area}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs font-semibold text-[#05172a]"
                >
                  <FiCheckCircle
                    className="w-3.5 h-3.5 text-[#bb030d] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA & Guarantees */}
          <div className="mt-6 pt-5 border-t border-zinc-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-zinc-700">
              <span className="inline-flex items-center gap-1.5">
                <FiShield className="w-4 h-4 text-[#bb030d]" />
                100% Genuine Scratch QR
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiCheckCircle className="w-4 h-4 text-[#bb030d]" />
                Cash on Delivery &amp; UPI
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiClock className="w-4 h-4 text-[#bb030d]" />
                10:00 AM – 11:30 PM (All 7 Days)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <PhoneLink className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#05172a] text-white text-xs sm:text-sm font-bold hover:bg-[#0a2542] transition-all">
                <FiPhoneCall className="w-4 h-4 text-[#ff4d58]" />
                <span>+91 88168 38978</span>
              </PhoneLink>
              <WhatsAppLink
                message={whatsappOrderMessage}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#bb030d] text-white text-xs sm:text-sm font-bold shadow-md hover:bg-[#8f020a] transition-all"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Order for {loc.name}</span>
              </WhatsAppLink>
            </div>
          </div>
        </header>

        {/* Featured Products: 2 columns on mobile */}
        <section
          aria-labelledby="available-products-heading"
          className="mb-12"
        >
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2
                id="available-products-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#05172a]"
              >
                Available for Fast Delivery in{" "}
                <span className="text-[#bb030d]">{loc.name}</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
                Top rated disposable vapes, pods &amp; e-liquids
              </p>
            </div>
            <Link
              href="/#featured"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#05172a] hover:text-[#bb030d] transition-colors shrink-0"
            >
              <span>View All</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {featuredProducts.map((product) => {
              const discount = getDiscountPercent(
                product.price,
                product.originalPrice
              );
              const productUrl = absoluteUrl(`/product/${product.slug}`);
              const productWaMessage = `Hi Vape Shop Lucknow, I want to order for ${loc.name}, Lucknow:\n\nProduct: ${product.name}\nPrice: ₹${product.price.toLocaleString(
                "en-IN"
              )}\nProduct Link: ${productUrl}`;

              return (
                <article
                  key={product.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#05172a]/12 bg-white overflow-hidden shadow-xs hover:-translate-y-1 hover:border-[#bb030d]/60 hover:shadow-lg transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden bg-[#05172a]/[0.02] border-b border-[#05172a]/8">
                      <Link
                        href={`/product/${product.slug}`}
                        className="relative block w-full h-full"
                      >
                        <Image
                          src={product.image}
                          alt={`${product.name} in ${loc.name}, Lucknow`}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      {discount > 0 && (
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[9.5px] font-extrabold bg-[#bb030d] text-white">
                          -{discount}%
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 absolute bottom-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/95 text-[#05172a] border border-[#05172a]/10">
                        <FaStar className="w-2.5 h-2.5 text-[#bb030d]" aria-hidden="true" />
                        <span>{product.rating}</span>
                      </span>
                    </div>

                    <div className="p-2.5 sm:p-4 pb-1.5 sm:pb-2">
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md bg-[#05172a] text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider truncate">
                          {product.brand}
                        </span>
                        {product.puffs && (
                          <span className="inline-flex items-center gap-0.5 text-[9.5px] sm:text-[10.5px] font-semibold text-[#05172a]/70 truncate">
                            <FiZap className="w-2.5 h-2.5 text-[#bb030d] shrink-0" aria-hidden="true" />
                            <span className="truncate">{product.puffs.split("(")[0].trim()}</span>
                          </span>
                        )}
                      </div>
                      <Link href={`/product/${product.slug}`} className="block">
                        <h3 className="text-[12px] sm:text-sm font-bold text-[#05172a] line-clamp-2 min-h-[32px] sm:min-h-[38px] group-hover:text-[#bb030d]">
                          {product.name}
                        </h3>
                      </Link>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-4 pt-2 border-t border-[#05172a]/8 bg-[#05172a]/[0.015]">
                    <div className="flex items-baseline gap-1.5 mb-2">
                      <span className="text-[13.5px] sm:text-base font-extrabold text-[#05172a]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[10px] sm:text-xs text-[#05172a]/40 line-through">
                        ₹{product.originalPrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <Link
                        href={`/product/${product.slug}`}
                        className="flex items-center justify-center h-8 rounded-xl border border-[#05172a]/20 bg-white text-[#05172a] text-[10.5px] sm:text-xs font-bold hover:bg-[#05172a] hover:text-white transition-all"
                      >
                        Details
                      </Link>
                      <WhatsAppLink
                        message={productWaMessage}
                        className="flex items-center justify-center gap-1 h-8 rounded-xl bg-[#bb030d] text-white text-[10.5px] sm:text-xs font-bold hover:bg-[#8f020a] transition-all"
                      >
                        <FaWhatsapp className="w-3 h-3" aria-hidden="true" />
                        <span>Order</span>
                      </WhatsAppLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Browse Categories Cross-Links */}
        <section aria-labelledby="loc-cat-heading" className="pt-6 border-t border-zinc-200 mb-8">
          <h2
            id="loc-cat-heading"
            className="text-base sm:text-lg font-bold text-[#05172a] mb-3"
          >
            Shop by Category in {loc.name}:
          </h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_PAGES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-zinc-200 text-xs font-semibold text-[#05172a] hover:border-[#bb030d] hover:text-[#bb030d] transition-colors"
              >
                <span>{cat.name}</span>
                <FiArrowRight className="w-3.5 h-3.5 text-[#bb030d]" />
              </Link>
            ))}
          </div>
        </section>

        {/* Local SEO FAQ Section matching FAQPage Schema */}
        <section
          aria-labelledby="loc-faq-heading"
          className="pt-6 pb-8 border-t border-zinc-200 mb-6"
        >
          <h2
            id="loc-faq-heading"
            className="text-lg sm:text-xl font-bold text-[#05172a] mb-4"
          >
            Vape Delivery FAQs in{" "}
            <span className="text-[#bb030d]">{loc.name}, Lucknow</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <article className="rounded-2xl border border-[#05172a]/12 bg-white p-5">
              <h3 className="text-sm font-bold text-[#05172a]">
                How fast is vape delivery in {loc.name}, Lucknow?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#05172a]/70 leading-relaxed">
                Vape Shop Lucknow ({SITE_DOMAIN}) delivers authentic disposable
                vapes, pod kits, and e-liquids across {loc.name} (
                {loc.areas.join(", ")}) in {loc.deliveryTime}.
              </p>
            </article>
            <article className="rounded-2xl border border-[#05172a]/12 bg-white p-5">
              <h3 className="text-sm font-bold text-[#05172a]">
                How do I order vapes in {loc.name}, Lucknow?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#05172a]/70 leading-relaxed">
                Call or WhatsApp +91 88168 38978 or order online via{" "}
                {SITE_DOMAIN}. Cash on Delivery (COD) and instant UPI are
                available.
              </p>
            </article>
          </div>
        </section>

        {/* Other Delivery Locations */}
        <section aria-labelledby="other-locations-heading" className="pt-6 border-t border-zinc-200">
          <h2
            id="other-locations-heading"
            className="text-lg sm:text-xl font-bold text-[#05172a] mb-4"
          >
            Explore Other Vape Delivery Hubs in Lucknow:
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {otherLocations.map((other) => (
              <Link
                key={other.slug}
                href={`/location/${other.slug}`}
                className="flex items-center justify-between p-3.5 rounded-xl border border-zinc-200 bg-white hover:border-[#bb030d] transition-all group"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#05172a] group-hover:text-[#bb030d] truncate">
                    {other.name}
                  </p>
                  <p className="text-[10px] text-zinc-500 truncate">
                    ETA: {other.deliveryTime}
                  </p>
                </div>
                <FiArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#bb030d] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
