"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiShield,
  FiShoppingBag,
  FiHeart,
  FiZap,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaHeart, FaWhatsapp, FaStar } from "react-icons/fa";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  getDiscountPercent,
} from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { absoluteUrl } from "@/lib/site";

export const productCatalogSeo = {
  title:
    "Best Selling Vapes & Pod Kits in Lucknow | VapeShopInLucknow.com",
  description: `Browse ${PRODUCTS.length}+ authentic disposable vapes, pod kits, nic salts, and coils at Vape Shop Lucknow (vapeshopinlucknow.com) with 30–45 minute delivery.`,
};

export default function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const { addToCart, toggleWishlist, isWishlisted, setCartOpen, getWhatsAppUrl } =
    useStore();

  const categoryCounts = useMemo(() => {
    const counts = { "All Products": PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredProducts =
    selectedCategory === "All Products"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="featured"
      aria-labelledby="catalog-heading"
      itemScope
      itemType="https://schema.org/WebPageElement"
      className="bg-white section-padding"
    >
      <meta itemProp="name" content={productCatalogSeo.title} />
      <meta itemProp="description" content={productCatalogSeo.description} />
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header + Category Filter Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-7 sm:mb-9 pb-6 border-b border-[#05172a]/10">
          <header className="max-w-2xl">
            <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#bb030d]/[0.08] text-[#bb030d] border border-[#bb030d]/25 mb-3">
              <FiShield className="w-3.5 h-3.5 text-[#bb030d]" aria-hidden="true" />
              <span>{PRODUCTS.length} Authentic Devices In Stock</span>
            </p>

            <h2
              id="catalog-heading"
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#05172a]"
            >
              Signature Vapes &amp; Pod Kits in{" "}
              <span className="text-[#bb030d]">Lucknow</span>
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-[#05172a]/70">
              Official Elfbar, Nasty, Lost Mary, Uwell Caliburn &amp; Vaporesso
              stock with 30–45 min delivery across Lucknow.
            </p>
          </header>

          {/* Category Filter Tabs */}
          <nav
            id="categories"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category] || 0;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#05172a] text-white border-[#05172a] shadow-[0_8px_20px_rgba(5,23,42,0.18)]"
                      : "bg-white text-[#05172a] border-[#05172a]/15 hover:border-[#bb030d] hover:text-[#bb030d]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                      isActive
                        ? "bg-[#bb030d] text-white"
                        : "bg-[#05172a]/[0.06] text-[#05172a]/75"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Redesigned Luxury Product Grid: 2 cols on mobile, 3 on tablet, 4 on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {filteredProducts.map((product) => {
            const discount = getDiscountPercent(
              product.price,
              product.originalPrice
            );
            const savings = Math.max(0, product.originalPrice - product.price);
            const wishlisted = isWishlisted(product.id);
            const productUrl = absoluteUrl(`/product/${product.slug}`);
            const whatsappMessage = `Hi Vape Shop Lucknow, I want to order:\n\nProduct: ${product.name}\nPrice: ₹${product.price.toLocaleString(
              "en-IN"
            )}\nProduct Link: ${productUrl}`;
            const whatsappUrl = getWhatsAppUrl(whatsappMessage);

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#05172a]/12 bg-white overflow-hidden shadow-[0_4px_18px_rgba(5,23,42,0.04)] hover:-translate-y-1 hover:border-[#bb030d]/60 hover:shadow-[0_18px_38px_rgba(5,23,42,0.10)] transition-all duration-300"
              >
                {/* Top Crimson Accent Line on Hover */}
                <span
                  className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-[#bb030d] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20"
                  aria-hidden="true"
                />

                <div>
                  {/* Full-Bleed Image Stage */}
                  <div className="relative aspect-[1/1] w-full overflow-hidden bg-[#05172a]/[0.02] border-b border-[#05172a]/8">
                    <Link
                      href={`/product/${product.slug}`}
                      className="relative block w-full h-full"
                    >
                      <Image
                        src={product.image}
                        alt={`${product.name} — Buy at Vape Shop Lucknow (vapeshopinlucknow.com)`}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    {/* Top-Left Discount Tag */}
                    {discount > 0 && (
                      <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-md text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-wider bg-[#bb030d] text-white shadow-xs">
                        -{discount}%
                      </span>
                    )}

                    {/* Top-Right Wishlist Button */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      aria-label={
                        wishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      className={`absolute top-2 right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer shadow-xs ${
                        wishlisted
                          ? "bg-[#bb030d] border-[#bb030d] text-white"
                          : "bg-white/95 border-[#05172a]/15 text-[#05172a]/70 hover:border-[#bb030d] hover:text-[#bb030d]"
                      }`}
                    >
                      {wishlisted ? (
                        <FaHeart className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      ) : (
                        <FiHeart className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {/* Bottom-Left Frosted Rating Chip */}
                    <span className="pointer-events-none inline-flex items-center gap-1 absolute bottom-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/95 text-[#05172a] border border-[#05172a]/10 shadow-xs">
                      <FaStar className="w-2.5 h-2.5 text-[#bb030d]" aria-hidden="true" />
                      <span>{product.rating}</span>
                    </span>

                    {/* Bottom-Right Quick View Arrow (Desktop Hover) */}
                    <Link
                      href={`/product/${product.slug}`}
                      aria-label={`View details for ${product.name}`}
                      className="hidden sm:flex items-center justify-center absolute bottom-2 right-2 w-7 h-7 rounded-lg bg-[#05172a] text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 hover:bg-[#bb030d]"
                    >
                      <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Body Content */}
                  <div className="p-2.5 sm:p-4 pb-1.5 sm:pb-2">
                    {/* Brand & Spec Chips */}
                    <div className="flex items-center justify-between gap-1.5 mb-1.5">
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

                    {/* Product Title */}
                    <Link
                      href={`/product/${product.slug}`}
                      className="block focus:outline-none"
                    >
                      <h3 className="text-[12px] sm:text-[14.5px] font-bold text-[#05172a] leading-snug line-clamp-2 min-h-[32px] sm:min-h-[40px] group-hover:text-[#bb030d] transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                  </div>
                </div>

                {/* Price & Action Footer */}
                <div className="p-2.5 sm:p-4 pt-2 sm:pt-2.5 border-t border-[#05172a]/8 bg-[#05172a]/[0.015]">
                  <div className="flex items-center justify-between gap-1 mb-2 sm:mb-2.5">
                    <div className="flex items-baseline gap-1 sm:gap-2 min-w-0">
                      <span className="text-[13.5px] sm:text-lg font-extrabold text-[#05172a]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[10px] sm:text-xs text-[#05172a]/40 line-through truncate">
                        ₹{product.originalPrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                    {savings > 0 && (
                      <span className="hidden sm:inline-block text-[10px] font-bold text-[#bb030d] bg-[#bb030d]/[0.08] px-2 py-0.5 rounded-md shrink-0">
                        Save ₹{savings.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product);
                        setCartOpen(true);
                      }}
                      className="flex items-center justify-center gap-1 h-8 sm:h-9 rounded-xl border border-[#05172a]/20 bg-white text-[#05172a] text-[10.5px] sm:text-xs font-bold hover:bg-[#05172a] hover:text-white transition-all cursor-pointer"
                    >
                      <FiShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>

                    <a
                      href={whatsappUrl}
                      data-whatsapp-link=""
                      data-whatsapp-text={whatsappMessage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 h-8 sm:h-9 rounded-xl bg-[#bb030d] text-white text-[10.5px] sm:text-xs font-bold hover:bg-[#8f020a] transition-all shadow-xs"
                    >
                      <FaWhatsapp className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      <span>Order</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
