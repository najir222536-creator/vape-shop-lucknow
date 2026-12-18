import Link from "next/link";
import {
  FiTruck,
  FiShield,
  FiZap,
  FiCheckCircle,
  FiAward,
  FiPhoneCall,
  FiArrowRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { WhatsAppLink, PhoneLink } from "@/components/DynamicContact";
import { SITE_DOMAIN } from "@/lib/site";

const TRUST_HIGHLIGHTS = [
  {
    icon: FiTruck,
    title: "30–45 Min Delivery",
    subtitle: "Express riders across all Lucknow sectors",
  },
  {
    icon: FiShield,
    title: "100% Genuine QR",
    subtitle: "Scratch & scan official brand seal",
  },
  {
    icon: FiZap,
    title: "COD & Instant UPI",
    subtitle: "Pay via Cash, GPay, PhonePe or Paytm",
  },
  {
    icon: FiCheckCircle,
    title: "21+ Adults Only",
    subtitle: "Trusted discreet doorstep packing",
  },
];

export const heroSeoMetadata = {
  title:
    "Vape Shop Lucknow — 100% Authentic Vapes & Express Delivery | VapeShopInLucknow.com",
  description:
    "Order genuine scratch-QR verified disposable vapes, pod systems, and premium e-liquids from Vape Shop Lucknow (vapeshopinlucknow.com) with 30–45 minute delivery.",
};

export default function HeroSeoHighlights() {
  return (
    <section
      aria-labelledby="vape-shop-lucknow-heading"
      itemScope
      itemType="https://schema.org/WebPageElement"
      className="bg-white section-padding"
    >
      <meta itemProp="name" content={heroSeoMetadata.title} />
      <meta itemProp="description" content={heroSeoMetadata.description} />
      <div className="max-w-7xl mx-auto rounded-3xl bg-white border border-[#05172a]/12 border-t-4 border-t-[#bb030d] p-5 sm:p-8 lg:p-10 shadow-[0_14px_40px_rgba(5,23,42,0.06)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* SEO Primary Heading & Local Description */}
          <header className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#bb030d] text-white shadow-xs">
                <FiAward className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Vape Shop Lucknow</span>
              </p>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-[#05172a]/[0.06] text-[#05172a] border border-[#05172a]/15">
                {SITE_DOMAIN}
              </span>
            </div>

            <h1
              id="vape-shop-lucknow-heading"
              className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight leading-[1.15] text-[#05172a]"
            >
              Vape Shop Lucknow —{" "}
              <span className="text-[#bb030d]">100% Authentic Vapes</span> &amp;
              Express Delivery
            </h1>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#05172a]/75 max-w-2xl">
              Order genuine scratch-QR verified disposable vapes, pod systems,
              and premium e-liquids from{" "}
              <strong className="font-bold text-[#05172a]">
                Vape Shop Lucknow ({SITE_DOMAIN})
              </strong>
              . Fast 30–45 minute doorstep delivery across Gomti Nagar,
              Hazratganj, Indira Nagar, Aliganj, and all Lucknow sectors.
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <WhatsAppLink
                message="Hi Vape Shop Lucknow (vapeshopinlucknow.com), I want to place an express order."
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#bb030d] text-white text-xs sm:text-sm font-bold shadow-[0_6px_20px_rgba(187,3,13,0.28)] hover:bg-[#8f020a] transition-all"
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </WhatsAppLink>

              <PhoneLink className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#05172a] text-white text-xs sm:text-sm font-bold hover:bg-[#0a2542] transition-all shadow-sm">
                <FiPhoneCall className="w-4 h-4 text-[#ff4d58]" aria-hidden="true" />
                <span>+91 88168 38978</span>
              </PhoneLink>

              <Link
                href="#featured"
                className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full bg-white text-[#05172a] border border-[#05172a]/20 text-xs sm:text-sm font-semibold hover:border-[#bb030d] hover:text-[#bb030d] transition-colors"
              >
                <span>Browse Catalog</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </header>

          {/* Premium Trust & USP Bento Grid */}
          <ul
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 list-none m-0 p-0"
            aria-label="Vape Shop Lucknow Service Guarantees"
          >
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#05172a]/[0.025] border border-[#05172a]/12 hover:bg-white hover:border-[#bb030d]/60 hover:shadow-[0_10px_28px_rgba(187,3,13,0.08)] transition-all duration-200"
                >
                  <span
                    className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#05172a] text-white border border-[#bb030d]/50 shrink-0 shadow-xs"
                    aria-hidden="true"
                  >
                    <Icon className="w-4 h-4 text-[#ff4d58]" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-[#05172a] truncate">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#05172a]/65 truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
