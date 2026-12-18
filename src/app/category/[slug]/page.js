import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiShield, FiClock, FiPhoneCall, FiMapPin, FiZap } from "react-icons/fi";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import { CATEGORY_PAGES, LUCKNOW_LOCATIONS } from "@/data/locations";
import { PRODUCTS, getDiscountPercent } from "@/data/products";
import { SITE_URL, SITE_DOMAIN, SITE_NAME, absoluteUrl } from "@/lib/site";
import { WhatsAppLink, PhoneLink } from "@/components/DynamicContact";

export function generateStaticParams() {
  return CATEGORY_PAGES.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = CATEGORY_PAGES.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: `Category Not Found | ${SITE_NAME}`,
    };
  }

  const pageUrl = absoluteUrl(`/category/${category.slug}`);

  return {
    title: `${category.title} | ${SITE_DOMAIN}`,
    description: `${category.description} Order on ${SITE_DOMAIN} or call/WhatsApp +91 88168 38978.`,
    keywords: [
      category.name,
      `${category.name} Lucknow`,
      `Buy ${category.name} Lucknow`,
      "Vape Shop Lucknow",
      "Vape Delivery Lucknow",
      SITE_DOMAIN,
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: category.title,
      description: category.description,
      url: pageUrl,
      type: "website",
      locale: "en_IN",
      siteName: `${SITE_NAME} (${SITE_DOMAIN})`,
      images: [
        {
          url: absoluteUrl("/herosectionbanner/banner1.png"),
          width: 1971,
          height: 798,
          alt: `${category.name} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: category.title,
      description: category.description,
      images: [absoluteUrl("/herosectionbanner/banner1.png")],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = CATEGORY_PAGES.find((c) => c.slug === slug);

  if (!cat) {
    notFound();
  }

  const filteredProducts = PRODUCTS.filter((p) => p.category === cat.category);
  const otherCategories = CATEGORY_PAGES.filter((c) => c.slug !== cat.slug);
  const pageUrl = absoluteUrl(`/category/${cat.slug}`);

  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: cat.title,
    description: cat.description,
    url: pageUrl,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: filteredProducts.length,
      itemListElement: filteredProducts.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/product/${product.slug}`),
        name: product.name,
      })),
    },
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
        name: cat.name,
        item: pageUrl,
      },
    ],
  };

  const whatsappMessage = `Hi Vape Shop Lucknow (vapeshopinlucknow.com), I want to order from ${cat.name}.`;

  return (
    <div className="bg-white text-[#05172a] py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(categorySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
          <Link href="/#categories" className="hover:text-[#bb030d] transition-colors">
            Categories
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#05172a] font-semibold">{cat.name}</span>
        </nav>

        {/* Header */}
        <header className="rounded-3xl border border-[#05172a]/12 border-t-4 border-t-[#bb030d] bg-white p-6 sm:p-10 shadow-[0_12px_40px_rgba(5,23,42,0.06)] mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#bb030d] text-white mb-4">
            <FiShield className="w-3.5 h-3.5" aria-hidden="true" />
            <span>100% Genuine In Lucknow • {filteredProducts.length} Items</span>
          </span>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#05172a]">
            {cat.name} in <span className="text-[#bb030d]">Lucknow</span>
          </h1>

          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-3xl leading-relaxed">
            {cat.description}
          </p>

          <div className="mt-6 pt-5 border-t border-zinc-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-zinc-700">
              <span className="inline-flex items-center gap-1.5">
                <FiClock className="w-4 h-4 text-[#bb030d]" />
                30–45 Minute Delivery Across Lucknow
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiShield className="w-4 h-4 text-[#bb030d]" />
                Scratch QR Authenticity Verified
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <PhoneLink className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#05172a] text-white text-xs sm:text-sm font-bold hover:bg-[#0a2542] transition-all">
                <FiPhoneCall className="w-4 h-4 text-[#ff4d58]" />
                <span>+91 88168 38978</span>
              </PhoneLink>
              <WhatsAppLink
                message={whatsappMessage}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#bb030d] text-white text-xs sm:text-sm font-bold shadow-md hover:bg-[#8f020a] transition-all"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Order via WhatsApp</span>
              </WhatsAppLink>
            </div>
          </div>
        </header>

        {/* Product Grid: 2 columns on mobile */}
        <section aria-label={`${cat.name} products`} className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((product) => {
              const discount = getDiscountPercent(
                product.price,
                product.originalPrice
              );
              const productUrl = absoluteUrl(`/product/${product.slug}`);
              const productWaMessage = `Hi Vape Shop Lucknow, I want to order:\n\nProduct: ${product.name}\nPrice: ₹${product.price.toLocaleString(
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
                          alt={`${product.name} — Buy in Lucknow`}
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
                        <h2 className="text-[12px] sm:text-sm font-bold text-[#05172a] line-clamp-2 min-h-[32px] sm:min-h-[38px] group-hover:text-[#bb030d]">
                          {product.name}
                        </h2>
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

        {/* Other Categories */}
        <section aria-labelledby="other-cat-heading" className="pt-8 border-t border-zinc-200 mb-10">
          <h2
            id="other-cat-heading"
            className="text-lg sm:text-xl font-bold text-[#05172a] mb-4"
          >
            Explore Other Categories:
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/category/${other.slug}`}
                className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 bg-white hover:border-[#bb030d] transition-all group"
              >
                <span className="text-xs sm:text-sm font-bold text-[#05172a] group-hover:text-[#bb030d]">
                  {other.name}
                </span>
                <FiArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#bb030d]" />
              </Link>
            ))}
          </div>
        </section>

        {/* Delivery Areas Cross-Links */}
        <section aria-labelledby="cat-locations-heading" className="pt-6 border-t border-zinc-200">
          <h2
            id="cat-locations-heading"
            className="text-base sm:text-lg font-bold text-[#05172a] mb-3"
          >
            Fast {cat.name} Delivery Across Lucknow Areas:
          </h2>
          <div className="flex flex-wrap gap-2">
            {LUCKNOW_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/location/${loc.slug}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-zinc-200 text-xs font-semibold text-[#05172a] hover:border-[#bb030d] hover:text-[#bb030d] transition-colors"
              >
                <FiMapPin className="w-3.5 h-3.5 text-[#bb030d]" aria-hidden="true" />
                <span>{loc.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
