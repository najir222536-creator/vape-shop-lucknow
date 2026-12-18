import Image from "next/image";
import Link from "next/link";
import {
  FiMapPin,
  FiClock,
  FiChevronRight,
  FiAlertTriangle,
  FiPhoneCall,
  FiGlobe,
  FiShield,
  FiTruck,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { WhatsAppLink, PhoneText, PhoneLink } from "@/components/DynamicContact";
import { SITE_DOMAIN } from "@/lib/site";
import logo from "@/app/vape shop lucknow logo.png";

const FOOTER_WHATSAPP_MESSAGE =
  "Hi Vape Shop Lucknow (vapeshopinlucknow.com), I would like to connect with support / place an order.";

const CATEGORIES = [
  { label: "Disposable Vapes", href: "/category/disposable-vapes" },
  { label: "Smart Screen Vapes", href: "/category/disposable-vapes" },
  { label: "Refillable Pod Kits", href: "/category/pod-kits" },
  { label: "Nicotine Salts & Juices", href: "/category/nicotine-salts" },
  { label: "Replacement Coils", href: "/category/coils-and-pods" },
];

const LUCKNOW_AREAS = [
  { label: "Gomti Nagar", href: "/location/gomti-nagar" },
  { label: "Hazratganj", href: "/location/hazratganj" },
  { label: "Indira Nagar", href: "/location/indira-nagar" },
  { label: "Aliganj", href: "/location/aliganj" },
  { label: "Alambagh", href: "/location/alambagh" },
  { label: "Ashiyana", href: "/location/ashiyana" },
  { label: "Jankipuram", href: "/location/jankipuram" },
  { label: "Mahanagar", href: "/location/mahanagar" },
  { label: "Aminabad", href: "/location/aminabad" },
  { label: "Vikas Nagar", href: "/location/vikas-nagar" },
  { label: "Rajajipuram", href: "/location/rajajipuram" },
  { label: "Chowk", href: "/location/chowk" },
  { label: "Charbagh", href: "/location/charbagh" },
  { label: "Sushant Golf City", href: "/location/sushant-golf-city" },
  { label: "Chinhat", href: "/location/chinhat" },
  { label: "Telibagh", href: "/location/telibagh" },
];

const BRANDS = [
  "Elfbar",
  "iGET",
  "IQOS",
  "VGOD",
  "Nasty",
  "Lost Mary",
  "Uwell Caliburn",
  "Geekvape",
  "Voopoo",
  "Vaporesso",
  "SMOK",
  "Bang Box",
  "Pod Salt",
];

const SEO_KEYWORDS = [
  "#vapeshoplucknow",
  "#vapeshopinlucknow",
  "#vapestoreinlucknow",
  "#bestvapeshoplucknow",
  "#buyvapeonlinelucknow",
  "#disposablevapelucknow",
  "#vapedeliverylucknow",
  "#vapeshopnearmelucknow",
  "#vapeshopgomtinagar",
  "#vapeshophazratganj",
  "#vapeshopindiranagar",
  "#vapeshopaliganj",
  "#vapeshopalambaghlucknow",
  "#vapeshopashiyanalucknow",
  "#vapeshopaminabad",
  "#vapeshopjankipuram",
  "#vapeshopchowklucknow",
  "#vapeshopcharbagh",
  "#vapeshopsushantgolfcity",
  "#iqosilumalucknow",
  "#igetmoveb50000lucknow",
  "#elfbariceking40klucknow",
  "#vgodcubanolucknow",
  "#uwellcaliburng3lucknow",
  "#nastybolt50klucknow",
  "#cashondeliveryvapelucknow",
  "#sameday45minvapedeliverylucknow",
];

export default function Footer() {
  return (
    <footer
      aria-label="Vape Shop Lucknow Footer"
      className="relative overflow-hidden bg-[#05172a] text-white border-t-4 border-[#bb030d]"
    >
      {/* Subtle Ambient Crimson Accent */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#bb030d]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-8">
        {/* Top Express Dispatch & Support Bar */}
        <div className="mb-10 rounded-2xl border border-white/15 bg-[#0a2542] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 shadow-[0_14px_34px_rgba(5,23,42,0.35)]">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#bb030d] text-white text-[10px] font-bold uppercase tracking-wider">
                <FiTruck className="w-3 h-3" aria-hidden="true" />
                <span>30–45 Min Express Dispatch</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-white text-[10px] font-semibold">
                <FiShield className="w-3 h-3 text-[#ff4d58]" aria-hidden="true" />
                <span>100% QR Verified</span>
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
              Need Instant Delivery Anywhere in Lucknow?
            </h2>
            <p className="text-xs sm:text-sm text-white/75">
              Order directly on WhatsApp or call our Lucknow dispatch desk (10:00 AM – 11:30 PM, All 7 Days).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <PhoneLink className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white text-[#05172a] text-xs sm:text-sm font-bold hover:bg-white/90 transition-all shadow-sm">
              <FiPhoneCall className="w-4 h-4 text-[#bb030d]" aria-hidden="true" />
              <span>
                <PhoneText />
              </span>
            </PhoneLink>
            <WhatsAppLink
              message={FOOTER_WHATSAPP_MESSAGE}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#bb030d] text-white text-xs sm:text-sm font-bold hover:bg-[#8f020a] transition-all shadow-md"
            >
              <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Support</span>
            </WhatsAppLink>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/15">
          {/* Col 1: Logo Only + Store Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center focus:outline-none group"
              aria-label="Vape Shop Lucknow Home"
            >
              <div className="px-3.5 py-2 rounded-xl bg-white border border-white/25 shadow-md group-hover:scale-[1.02] transition-transform">
                <Image
                  src={logo}
                  alt="Vape Shop Lucknow Logo — vapeshopinlucknow.com"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-white/80 max-w-sm">
              Lucknow&apos;s trusted destination for 100% authentic disposable
              vapes, pod systems, replacement coils, and imported nic salts on{" "}
              <strong className="text-white font-semibold">{SITE_DOMAIN}</strong>{" "}
              with discreet doorstep delivery.
            </p>

            <ul className="space-y-2.5 text-xs sm:text-[13px] text-white/85 list-none m-0 p-0">
              <li className="flex items-start gap-2.5">
                <FiMapPin
                  className="w-4 h-4 text-[#ff4d58] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Gomti Nagar, Hazratganj, Indira Nagar, Aliganj &amp; All
                  Lucknow
                </span>
              </li>

              <li className="flex items-center gap-2.5">
                <FiClock
                  className="w-4 h-4 text-[#ff4d58] shrink-0"
                  aria-hidden="true"
                />
                <span>10:00 AM – 11:30 PM (Open All 7 Days)</span>
              </li>

              <li className="flex items-center gap-2.5">
                <FiGlobe
                  className="w-4 h-4 text-[#ff4d58] shrink-0"
                  aria-hidden="true"
                />
                <Link
                  href="/"
                  className="text-white/90 hover:text-[#ff4d58] transition-colors font-medium"
                >
                  www.{SITE_DOMAIN}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Vape Categories */}
          <nav
            aria-label="Vape Categories"
            className="lg:col-span-2 space-y-3.5"
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#ff4d58]">
              Shop Categories
            </h3>
            <ul className="space-y-2.5 list-none m-0 p-0">
              {CATEGORIES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-white/80 hover:text-white transition-colors group"
                  >
                    <FiChevronRight
                      className="w-3.5 h-3.5 text-[#bb030d] group-hover:translate-x-0.5 transition-transform shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3: Lucknow Delivery Areas (Compact 2-Col Pills) */}
          <nav
            aria-label="Lucknow Express Areas"
            className="lg:col-span-3 space-y-3.5"
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#ff4d58]">
              Lucknow Delivery Hubs
            </h3>
            <ul className="grid grid-cols-2 gap-2 list-none m-0 p-0">
              {LUCKNOW_AREAS.map((area) => (
                <li key={area.label}>
                  <Link
                    href={area.href}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0a2542] border border-white/10 text-[11.5px] font-medium text-white/85 hover:border-[#bb030d] hover:text-white transition-colors truncate"
                  >
                    <FiMapPin
                      className="w-3 h-3 text-[#ff4d58] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{area.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 4: Official Brands In-Store */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#ff4d58]">
              Official Brands In-Store
            </h3>
            <ul className="flex flex-wrap gap-1.5 list-none m-0 p-0">
              {BRANDS.map((brand) => (
                <li key={brand}>
                  <Link
                    href="/#featured"
                    className="inline-block px-2.5 py-1 rounded-lg bg-[#0a2542] border border-white/15 text-[11px] font-medium text-white/90 hover:border-[#bb030d] hover:bg-[#bb030d] hover:text-white transition-colors"
                  >
                    {brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Popular Searches & Local SEO Keywords in Lucknow */}
        <div className="py-6 border-b border-white/15">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 mb-3">
            Popular Searches &amp; Local Keywords in Lucknow:
          </h3>
          <ul className="flex flex-wrap gap-1.5 list-none m-0 p-0">
            {SEO_KEYWORDS.map((keyword) => (
              <li key={keyword}>
                <Link
                  href="/#featured"
                  className="inline-block px-2.5 py-1 rounded-md bg-[#0a2542]/80 border border-white/10 text-[10.5px] text-white/75 hover:border-[#bb030d] hover:text-white transition-colors"
                >
                  {keyword}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Age Warning Banner */}
        <div className="my-6 rounded-2xl border border-[#bb030d]/60 bg-[#0a2542] p-4 sm:p-5 flex items-start gap-3">
          <FiAlertTriangle
            className="w-5 h-5 text-[#ff4d58] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-[11.5px] sm:text-xs leading-relaxed text-white/85">
            <strong className="text-[#ff4d58] font-bold">
              AGE WARNING (21+ ONLY):
            </strong>{" "}
            Nicotine is an addictive chemical. Electronic cigarettes, pod
            systems, and vape e-liquids are strictly for adult smokers and
            existing vapers aged 21 and older. Not intended for use by
            non-smokers, pregnant or nursing women, or individuals with heart
            conditions. Keep out of reach of children and pets.
          </p>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>
            &copy; 2026 Vape Shop Lucknow ({SITE_DOMAIN}). All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/vaping-awareness-lucknow"
              className="hover:text-[#ff4d58] transition-colors"
            >
              Vaping Awareness &amp; Laws
            </Link>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <Link
              href="/#faqs"
              className="hover:text-[#ff4d58] transition-colors"
            >
              FAQs
            </Link>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <span>Lucknow, Uttar Pradesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
