"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiPhoneCall,
} from "react-icons/fi";
import { FaHeart, FaWhatsapp } from "react-icons/fa";
import AnnouncementBar from "@/components/AnnouncementBar";
import StoreDrawers from "@/components/StoreDrawers";
import { PhoneLink, PhoneText } from "@/components/DynamicContact";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import logo from "@/app/vape shop lucknow logo.png";

const NAV_LINKS = [
  { label: "Products", href: "/#featured" },
  { label: "Categories", href: "/#categories" },
  { label: "Lucknow Areas", href: "/#lucknow-info" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQs", href: "/#faqs" },
];

const NAVBAR_WHATSAPP_MESSAGE =
  "Hi Vape Shop Lucknow (vapeshopinlucknow.com), I would like to place an order.";

export default function Navbar() {
  const {
    cartCount,
    wishlistCount,
    setCartOpen,
    setWishlistOpen,
    addToCart,
    toggleWishlist,
    isWishlisted,
    getWhatsAppUrl,
  } = useStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = trimmedQuery
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery) ||
          p.brand.toLowerCase().includes(trimmedQuery)
      )
    : [];

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <AnnouncementBar />

        <nav
          aria-label="Primary Navigation"
          className={`w-full bg-white/95 backdrop-blur-xl transition-all duration-300 border-b ${
            scrolled
              ? "border-[#05172a]/15 shadow-[0_12px_34px_rgba(5,23,42,0.08)]"
              : "border-[#05172a]/10"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-[76px] gap-3 lg:gap-5">
              {/* Left: Clean Brand Logo Only on Pure White */}
              <Link
                href="/"
                className="flex items-center shrink-0 group focus:outline-none bg-white py-1 pr-2"
                aria-label="Vape Shop Lucknow Home — vapeshopinlucknow.com"
              >
                <Image
                  src={logo}
                  alt="Vape Shop Lucknow Logo — vapeshopinlucknow.com"
                  priority
                  className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>

              {/* Center: Editorial Underline Navigation */}
              <div className="hidden xl:flex items-center gap-6 shrink-0">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="relative py-2 text-[13.5px] font-bold tracking-wide text-[#05172a] hover:text-[#bb030d] transition-colors group whitespace-nowrap"
                  >
                    <span>{item.label}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-[2.5px] bg-[#bb030d] rounded-full transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </div>

              {/* Right: Search + Call + Wishlist + Cart + WhatsApp */}
              <div className="flex items-center gap-2 flex-1 xl:flex-initial justify-end">
                {/* Desktop Live Search */}
                <div
                  ref={searchRef}
                  role="search"
                  aria-label="Search Vape Shop Lucknow products"
                  className="relative hidden md:block w-full max-w-[220px] lg:max-w-[250px]"
                >
                  <div className="relative flex items-center">
                    <FiSearch
                      className="w-4 h-4 text-[#05172a]/50 absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onFocus={() => setSearchFocused(true)}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setSearchFocused(true);
                      }}
                      placeholder="Search Elfbar, Caliburn..."
                      aria-label="Search vapes, pods, and e-liquids"
                      className="w-full h-10 pl-9.5 pr-8 rounded-xl bg-[#05172a]/[0.03] border border-[#05172a]/12 text-[12.5px] text-[#05172a] placeholder:text-[#05172a]/45 focus:outline-none focus:bg-white focus:border-[#bb030d] focus:shadow-[0_0_0_3px_rgba(187,3,13,0.10)] transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search"
                        className="absolute right-3 text-[#05172a]/45 hover:text-[#bb030d] cursor-pointer"
                      >
                        <FiX className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {/* Live Search Results Dropdown */}
                  {searchFocused && trimmedQuery && (
                    <div className="absolute left-0 right-0 mt-2 w-80 -ml-10 lg:ml-0 bg-white rounded-2xl border border-[#05172a]/15 shadow-2xl overflow-hidden z-50">
                      {filteredProducts.length === 0 ? (
                        <p className="p-4 text-xs text-[#05172a]/60 text-center">
                          No products found for &ldquo;{searchQuery}&rdquo;
                        </p>
                      ) : (
                        <ul className="divide-y divide-[#05172a]/10 max-h-80 overflow-y-auto">
                          {filteredProducts.map((product) => (
                            <li
                              key={product.id}
                              className="flex items-center justify-between gap-2.5 p-2.5 hover:bg-[#bb030d]/[0.04] transition-colors"
                            >
                              <Link
                                href={`/product/${product.slug}`}
                                onClick={() => setSearchFocused(false)}
                                className="flex items-center gap-2.5 min-w-0 flex-1"
                              >
                                <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white shrink-0 border border-[#05172a]/10">
                                  <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    sizes="40px"
                                    className="object-cover"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[10px] font-bold uppercase text-[#bb030d]">
                                    {product.brand} • {product.category}
                                  </p>
                                  <p className="text-xs font-semibold text-[#05172a] truncate hover:text-[#bb030d]">
                                    {product.name}
                                  </p>
                                  <p className="text-xs font-bold text-[#05172a]">
                                    ₹{product.price.toLocaleString("en-IN")}
                                  </p>
                                </div>
                              </Link>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => toggleWishlist(product)}
                                  aria-label={`Toggle wishlist for ${product.name}`}
                                  className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                                    isWishlisted(product.id)
                                      ? "bg-[#bb030d] border-[#bb030d] text-white"
                                      : "border-[#05172a]/15 text-[#05172a]/60 hover:border-[#bb030d] hover:text-[#bb030d]"
                                  }`}
                                >
                                  {isWishlisted(product.id) ? (
                                    <FaHeart className="w-3 h-3" aria-hidden="true" />
                                  ) : (
                                    <FiHeart className="w-3 h-3" aria-hidden="true" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    addToCart(product);
                                    setSearchFocused(false);
                                    setCartOpen(true);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-[#bb030d] text-white text-[11px] font-semibold hover:bg-[#8f020a] cursor-pointer"
                                >
                                  + Cart
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>

                {/* Mobile Search Toggle */}
                <button
                  type="button"
                  onClick={() => setMobileSearchOpen((prev) => !prev)}
                  aria-label="Toggle search"
                  className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#05172a]/15 shadow-xs text-[#05172a] hover:border-[#bb030d] hover:text-[#bb030d] transition-colors cursor-pointer"
                >
                  <FiSearch className="w-4 h-4" aria-hidden="true" />
                </button>

                {/* Quick Call Pill (Desktop) */}
                <PhoneLink
                  className="hidden 2xl:inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl bg-[#05172a]/[0.05] text-[#05172a] border border-[#05172a]/15 text-xs font-bold hover:bg-[#05172a] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  aria-label="Call Vape Shop Lucknow"
                >
                  <FiPhoneCall className="w-3.5 h-3.5 text-[#bb030d] shrink-0" aria-hidden="true" />
                  <PhoneText />
                </PhoneLink>

                {/* Wishlist Button */}
                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setWishlistOpen(true);
                  }}
                  aria-label={`Open wishlist (${wishlistCount} items)`}
                  className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#05172a]/15 shadow-xs text-[#05172a] hover:border-[#bb030d] hover:shadow-sm transition-all duration-200 cursor-pointer shrink-0"
                >
                  {wishlistCount > 0 ? (
                    <FaHeart className="w-[17px] h-[17px] text-[#bb030d]" aria-hidden="true" />
                  ) : (
                    <FiHeart className="w-[18px] h-[18px]" aria-hidden="true" />
                  )}
                  <span
                    aria-live="polite"
                    className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#bb030d] text-white text-[11px] font-bold flex items-center justify-center shadow-xs"
                  >
                    {wishlistCount}
                  </span>
                </button>

                {/* Cart Button */}
                <button
                  type="button"
                  onClick={() => {
                    setWishlistOpen(false);
                    setCartOpen(true);
                  }}
                  aria-label={`Open cart (${cartCount} items)`}
                  className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#05172a]/15 shadow-xs text-[#05172a] hover:border-[#bb030d] hover:shadow-sm transition-all duration-200 cursor-pointer shrink-0"
                >
                  <FiShoppingCart className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span
                    aria-live="polite"
                    className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#05172a] text-white text-[11px] font-bold flex items-center justify-center shadow-xs"
                  >
                    {cartCount}
                  </span>
                </button>

                {/* WhatsApp Order CTA */}
                <a
                  href={getWhatsAppUrl(NAVBAR_WHATSAPP_MESSAGE)}
                  data-whatsapp-link=""
                  data-whatsapp-text={NAVBAR_WHATSAPP_MESSAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#bb030d] text-white text-[13px] font-bold shadow-[0_6px_18px_rgba(187,3,13,0.26)] hover:bg-[#8f020a] transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Order</span>
                </a>

                {/* Mobile/Tablet Hamburger */}
                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-label="Toggle menu"
                  aria-expanded={mobileOpen}
                  className="xl:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-[#05172a]/15 text-[#05172a] hover:border-[#bb030d] hover:text-[#bb030d] transition-colors cursor-pointer shrink-0"
                >
                  {mobileOpen ? (
                    <FiX className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <FiMenu className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Mobile Search Bar */}
            {mobileSearchOpen && (
              <div className="md:hidden pb-3 pt-1 border-t border-[#05172a]/10">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search vapes, pods, flavors..."
                  autoFocus
                  className="w-full h-10 px-4 rounded-xl bg-[#05172a]/[0.03] border border-[#05172a]/15 text-sm text-[#05172a] placeholder:text-[#05172a]/45 focus:outline-none focus:border-[#bb030d] focus:bg-white"
                />
                {trimmedQuery && (
                  <div className="mt-2 bg-white rounded-2xl border border-[#05172a]/15 shadow-lg divide-y divide-[#05172a]/10 max-h-72 overflow-y-auto">
                    {filteredProducts.length === 0 ? (
                      <p className="p-3 text-xs text-[#05172a]/60 text-center">
                        No products found
                      </p>
                    ) : (
                      filteredProducts.map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center justify-between gap-2 p-3"
                        >
                          <Link
                            href={`/product/${product.slug}`}
                            onClick={() => setMobileSearchOpen(false)}
                            className="min-w-0 flex-1"
                          >
                            <p className="text-xs font-semibold text-[#05172a] truncate">
                              {product.name}
                            </p>
                            <p className="text-xs font-bold text-[#bb030d]">
                              ₹{product.price.toLocaleString("en-IN")}
                            </p>
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product);
                              setMobileSearchOpen(false);
                              setCartOpen(true);
                            }}
                            className="px-3 py-1 rounded-lg bg-[#bb030d] text-white text-xs font-semibold shrink-0"
                          >
                            + Cart
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile / Tablet Drawer */}
          {mobileOpen && (
            <div className="xl:hidden bg-white border-t border-[#05172a]/10 px-4 py-4 space-y-2 shadow-xl">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-[#05172a] hover:bg-[#bb030d]/[0.05] hover:text-[#bb030d] transition-colors"
                >
                  <span>{item.label}</span>
                </Link>
              ))}

              <div className="pt-2 border-t border-[#05172a]/10 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <PhoneLink className="flex items-center justify-center gap-2 w-full h-11 rounded-xl bg-[#05172a] text-white text-sm font-bold hover:bg-[#0a2542]">
                  <FiPhoneCall className="w-4 h-4 text-[#ff4d58]" aria-hidden="true" />
                  <span>
                    Call <PhoneText />
                  </span>
                </PhoneLink>
                <a
                  href={getWhatsAppUrl(NAVBAR_WHATSAPP_MESSAGE)}
                  data-whatsapp-link=""
                  data-whatsapp-text={NAVBAR_WHATSAPP_MESSAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full h-11 rounded-xl bg-[#bb030d] text-white text-sm font-bold sm:hidden"
                >
                  <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Order</span>
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      <StoreDrawers />
    </>
  );
}
