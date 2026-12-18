"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiCheckCircle,
  FiShield,
  FiTruck,
  FiPackage,
  FiShoppingBag,
  FiHeart,
  FiPlus,
  FiMinus,
  FiZap,
  FiArrowRight,
  FiPhoneCall,
} from "react-icons/fi";
import { FaStar, FaHeart, FaWhatsapp } from "react-icons/fa";
import { getDiscountPercent } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { PhoneLink } from "@/components/DynamicContact";
import { absoluteUrl } from "@/lib/site";

export default function ProductDetailClient({ product, relatedProducts }) {
  const { addToCart, toggleWishlist, isWishlisted, setCartOpen, getWhatsAppUrl } =
    useStore();
  const [selectedFlavor, setSelectedFlavor] = useState(
    product.flavors?.[0] || ""
  );
  const [quantity, setQuantity] = useState(1);

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const savings = Math.max(0, product.originalPrice - product.price);
  const totalPrice = product.price * quantity;
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setCartOpen(true);
  };

  const productUrl = absoluteUrl(`/product/${product.slug}`);
  const whatsappOrderText = `Hi Vape Shop Lucknow, I want to order:\n\nProduct: ${product.name}\nVariant/Flavor: ${
    selectedFlavor || "Standard"
  }\nQuantity: ${quantity}\nTotal: ₹${totalPrice.toLocaleString("en-IN")}\nProduct Link: ${productUrl}`;
  const whatsappOrderUrl = getWhatsAppUrl(whatsappOrderText);

  const specs = [
    { label: "Brand", value: product.brand },
    { label: "Category", value: product.category },
    { label: "Capacity / Output", value: product.puffs },
    { label: "Nicotine / Pod", value: product.nicotine },
    { label: "Battery / Ratio", value: product.battery },
    { label: "Authenticity", value: "100% QR Verified" },
    { label: "Dispatch Hub", value: "Lucknow Express Hub" },
    { label: "Delivery Time", value: "30 – 45 Minutes" },
    { label: "Packaging", value: "100% Discreet Box" },
  ];

  return (
    <div className="bg-white text-[#05172a] py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-500 mb-6"
        >
          <Link href="/" className="hover:text-[#bb030d] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/#featured"
            className="hover:text-[#bb030d] transition-colors"
          >
            Products
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#05172a] font-semibold truncate">
            {product.name}
          </span>
        </nav>

        {/* SEO Product Banner */}
        <section
          aria-label="Lucknow Express Delivery Banner"
          className="mb-6 rounded-3xl bg-gradient-to-r from-[#fff5f5] via-white to-[#fff5f5] p-5 sm:p-6 border border-[#bb030d]/25 shadow-[0_10px_30px_rgba(187,3,13,0.07)] relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#bb030d] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                <FiZap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Lucknow Same-Day Express Delivery (30–45 Mins)</span>
              </div>
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#05172a]">
                Buy <span className="text-[#bb030d]">{product.name}</span> Online
                in Lucknow
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 max-w-2xl">
                100% authentic factory-sealed device with scratch QR code
                verification. Express doorstep delivery across Gomti Nagar,
                Hazratganj, Indira Nagar &amp; all Lucknow areas.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
              <div className="px-4 py-2 rounded-xl bg-white border border-zinc-200 text-center shadow-2xs">
                <span className="block text-[11px] text-zinc-500 uppercase font-semibold">
                  Special Offer
                </span>
                <span className="text-lg sm:text-xl font-extrabold text-[#bb030d]">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-zinc-400 line-through ml-1.5">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <a
                href={whatsappOrderUrl}
                data-whatsapp-link=""
                data-whatsapp-text={whatsappOrderText}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#bb030d] hover:bg-[#8f020a] text-white text-xs sm:text-sm font-bold shadow-md hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                <span>Instant Order</span>
              </a>
            </div>
          </div>
        </section>

        {/* Main Product Card */}
        <article className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-[0_12px_40px_rgba(17,19,21,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column: Image & Micro Guarantees */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
                <Image
                  src={product.image}
                  alt={`${product.name} — Buy at Vape Shop Lucknow (vapeshopinlucknow.com)`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />

                {discount > 0 && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-[#bb030d] text-white shadow-xs">
                    {discount}% OFF
                  </span>
                )}

                <span className="inline-flex items-center gap-1.5 absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#05172a] border border-zinc-200 shadow-xs">
                  <FiCheckCircle
                    className="w-3.5 h-3.5 text-[#bb030d]"
                    aria-hidden="true"
                  />
                  <span>100% Original</span>
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="flex flex-col items-center text-center p-3 rounded-xl bg-zinc-50 border border-zinc-200/80">
                  <FiShield
                    className="w-4 h-4 text-[#bb030d] mb-1"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold text-[#05172a]">
                    QR Scan Code
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    Official Brand Seal
                  </span>
                </div>
                <div className="flex flex-col items-center text-center p-3 rounded-xl bg-zinc-50 border border-zinc-200/80">
                  <FiTruck
                    className="w-4 h-4 text-[#bb030d] mb-1"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold text-[#05172a]">
                    45-Min Express
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    Across Lucknow
                  </span>
                </div>
                <div className="flex flex-col items-center text-center p-3 rounded-xl bg-zinc-50 border border-zinc-200/80">
                  <FiPackage
                    className="w-4 h-4 text-[#bb030d] mb-1"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold text-[#05172a]">
                    100% Discreet
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    Plain Outer Box
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Product Info & Actions */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#bb030d] text-white">
                    Brand: {product.brand}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#05172a]">
                    <FiCheckCircle
                      className="w-4 h-4 text-[#bb030d]"
                      aria-hidden="true"
                    />
                    <span>In Stock in Lucknow</span>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#05172a]">
                  {product.name}
                </h1>

                <div className="flex items-center gap-2 mt-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-0.5 text-[#bb030d]">
                    <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
                    <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
                    <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
                    <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
                    <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="font-bold text-[#05172a]">
                    {product.rating}
                  </span>
                  <span className="text-zinc-500">
                    • {product.reviewsCount} Verified Lucknow Buyers
                  </span>
                </div>

                {/* Price Box */}
                <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-zinc-50 border border-zinc-200">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#05172a]">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-base text-zinc-400 line-through">
                      ₹{product.originalPrice.toLocaleString("en-IN")}
                    </span>
                    {savings > 0 && (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#bb030d] text-white">
                        You Save ₹{savings.toLocaleString("en-IN")} ({discount}
                        % OFF)
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-zinc-600">
                    Inclusive of all local dispatch taxes • Free express rider
                    delivery in Lucknow on orders over ₹1,500
                  </p>
                </div>

                {/* Flavor / Variant Selector */}
                {product.flavors && product.flavors.length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
                      Available Options / Flavors:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.flavors.map((flavor) => {
                        const active = selectedFlavor === flavor;
                        return (
                          <button
                            key={flavor}
                            type="button"
                            onClick={() => setSelectedFlavor(flavor)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                              active
                                ? "bg-[#bb030d] text-white border-[#bb030d]"
                                : "bg-white text-[#05172a] border-zinc-200 hover:border-[#bb030d] hover:text-[#bb030d]"
                            }`}
                          >
                            {flavor}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Quantity + Wishlist */}
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-zinc-600">
                      Quantity:
                    </span>
                    <div className="flex items-center rounded-full border border-zinc-200 bg-white px-1 py-0.5">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#05172a] hover:text-[#bb030d] cursor-pointer"
                      >
                        <FiMinus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="px-3 text-sm font-bold text-[#05172a]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#05172a] hover:text-[#bb030d] cursor-pointer"
                      >
                        <FiPlus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[#05172a]">
                      Total: ₹{totalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
                      wishlisted
                        ? "bg-[#bb030d] text-white border-[#bb030d]"
                        : "bg-white text-[#05172a] border-zinc-200 hover:border-[#bb030d] hover:text-[#bb030d]"
                    }`}
                  >
                    {wishlisted ? (
                      <FaHeart className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <FiHeart className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{wishlisted ? "Saved in Wishlist" : "Save"}</span>
                  </button>
                </div>

                {/* Primary CTAs */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={whatsappOrderUrl}
                    data-whatsapp-link=""
                    data-whatsapp-text={whatsappOrderText}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 h-12 rounded-full bg-[#bb030d] text-white text-sm font-bold shadow-[0_6px_20px_rgba(187,3,13,0.28)] hover:bg-[#8f020a] transition-all"
                  >
                    <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                    <span>Order via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex items-center justify-center gap-2 h-12 rounded-full bg-[#05172a] text-white text-sm font-bold hover:bg-[#0a2542] transition-all cursor-pointer"
                  >
                    <FiShoppingBag className="w-4 h-4 text-[#ff4d58]" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </button>

                  <PhoneLink className="flex items-center justify-center gap-2 h-12 rounded-full border-2 border-zinc-200 bg-white text-[#05172a] text-sm font-bold hover:border-[#bb030d] hover:text-[#bb030d] transition-all">
                    <FiPhoneCall className="w-4 h-4 text-[#bb030d]" aria-hidden="true" />
                    <span>88168 38978</span>
                  </PhoneLink>
                </div>
              </div>

              {/* Local Lucknow Dispatch Info */}
              <ul className="mt-6 pt-5 border-t border-zinc-100 space-y-1.5 text-xs text-zinc-600 list-none p-0">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#bb030d]" />
                  <span>
                    <strong className="text-[#05172a]">Lucknow Delivery:</strong>{" "}
                    30–45 Minutes (Gomti Nagar, Hazratganj, Alambagh, Indira
                    Nagar)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#bb030d]" />
                  <span>
                    <strong className="text-[#05172a]">Payment Modes:</strong>{" "}
                    Cash on Delivery (COD), UPI (GPay, PhonePe, Paytm)
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </article>

        {/* About & Specifications Section */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section
            aria-labelledby="about-product-heading"
            className="lg:col-span-7 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs"
          >
            <h2
              id="about-product-heading"
              className="text-xl font-bold text-[#05172a]"
            >
              About {product.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {product.description}
            </p>

            <h3 className="mt-6 text-base font-bold text-[#05172a]">
              Why Buy {product.name} from Vape Shop Lucknow?
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-600 list-disc pl-5">
              <li>
                <strong className="text-[#05172a]">Fastest Local Delivery:</strong>{" "}
                Express riders stationed across Gomti Nagar, Hazratganj, and
                Indira Nagar deliver in 30–45 minutes.
              </li>
              <li>
                <strong className="text-[#05172a]">100% Genuine Guaranteed:</strong>{" "}
                Every unit features an un-scratched QR code for official
                manufacturer verification.
              </li>
              <li>
                <strong className="text-[#05172a]">Complete Privacy:</strong>{" "}
                Packaged in a plain, opaque outer carton with discreet billing.
              </li>
              <li>
                <strong className="text-[#05172a]">Direct Support:</strong>{" "}
                Call or WhatsApp +91 88168 38978 for instant dispatch updates.
              </li>
            </ul>
          </section>

          <section
            aria-labelledby="specs-heading"
            className="lg:col-span-5 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs"
          >
            <h2
              id="specs-heading"
              className="flex items-center gap-2 text-xl font-bold text-[#05172a] mb-4"
            >
              <FiZap className="w-5 h-5 text-[#bb030d]" aria-hidden="true" />
              <span>Product Specifications</span>
            </h2>
            <dl className="divide-y divide-zinc-100">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <dt className="text-zinc-500">{spec.label}</dt>
                  <dd className="font-semibold text-[#05172a] text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* Frequently Bought Together in Lucknow (2 cols on mobile) */}
        <section aria-labelledby="related-heading" className="mt-12">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2
                id="related-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#05172a]"
              >
                Frequently Bought Together in{" "}
                <span className="text-[#bb030d]">Lucknow</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
                Other trending devices at Vape Shop Lucknow (vapeshopinlucknow.com)
              </p>
            </div>
            <Link
              href="/#featured"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#05172a] hover:text-[#bb030d] transition-colors"
            >
              <span>View All Products</span>
              <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.slug}`}
                className="group rounded-2xl border border-zinc-200 bg-white p-2.5 sm:p-3.5 hover:border-[#bb030d]/70 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-zinc-50">
                  <Image
                    src={item.image}
                    alt={`${item.name} — Vape Shop Lucknow`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="mt-2.5 sm:mt-3 text-[10px] sm:text-[11px] font-bold uppercase text-[#bb030d] truncate">
                  {item.brand}
                </p>
                <h3 className="text-xs sm:text-sm font-bold text-[#05172a] line-clamp-2 mt-0.5 group-hover:text-[#bb030d]">
                  {item.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1.5 sm:gap-2">
                  <span className="text-sm sm:text-base font-extrabold text-[#05172a]">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[11px] sm:text-xs text-zinc-400 line-through">
                    ₹{item.originalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
