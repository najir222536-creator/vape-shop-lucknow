"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiMapPin,
  FiCheckCircle,
  FiShield,
  FiInfo,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { WhatsAppLink } from "@/components/DynamicContact";

const LOCATION_TABS = [
  {
    id: "all-areas",
    label: "Lucknow – All Areas",
    heading: "Express Vape Delivery & Information Across Lucknow",
    subheading: "30–45 Min Rider Dispatch Hub",
    areas: [
      "Gomti Nagar",
      "Hazratganj",
      "Indira Nagar",
      "Aliganj",
      "Alambagh",
      "Ashiyana",
      "Aminabad",
      "Rajajipuram",
      "Mahanagar",
      "Jankipuram",
      "Vikas Nagar",
      "Chowk",
      "Charbagh",
      "Sushant Golf City",
      "Chinhat",
      "Telibagh",
    ],
  },
  {
    id: "gomti-nagar",
    label: "Gomti Nagar & Golf City",
    heading: "Vape Delivery & Awareness – Gomti Nagar & Shaheed Path",
    subheading: "30 Min Express Hub • Vibhuti Khand, Patrakar Puram & Lulu Mall",
    areas: [
      "Gomti Nagar",
      "Vibhuti Khand",
      "Patrakar Puram",
      "Sushant Golf City",
      "Chinhat",
    ],
  },
  {
    id: "hazratganj-aliganj",
    label: "Central & Old Lucknow",
    heading: "Vape Store Coverage – Hazratganj, Charbagh, Chowk & Aliganj",
    subheading: "30–40 Min Express Delivery • COD & UPI",
    areas: ["Hazratganj", "Charbagh", "Aminabad", "Chowk", "Aliganj", "Mahanagar"],
  },
  {
    id: "indira-nagar-jankipuram",
    label: "South & Ring Road",
    heading: "Vape Delivery – Alambagh, Ashiyana, Indira Nagar & Jankipuram",
    subheading: "30–45 Min Express Delivery • Discreet Packing",
    areas: [
      "Alambagh",
      "Ashiyana",
      "Telibagh",
      "Indira Nagar",
      "Jankipuram",
      "Vikas Nagar",
      "Rajajipuram",
    ],
  },
];

const BOTTOM_HIGHLIGHTS = [
  "30–45 Min Express Delivery",
  "Scratch-QR Authentic Stock",
  "21+ Public Awareness & Laws",
];

const AREA_LINK_MAP = {
  "Gomti Nagar": "/location/gomti-nagar",
  Hazratganj: "/location/hazratganj",
  "Indira Nagar": "/location/indira-nagar",
  Aliganj: "/location/aliganj",
  Alambagh: "/location/alambagh",
  Ashiyana: "/location/ashiyana",
  Jankipuram: "/location/jankipuram",
  Mahanagar: "/location/mahanagar",
  Aminabad: "/location/aminabad",
  "Vikas Nagar": "/location/vikas-nagar",
  Rajajipuram: "/location/rajajipuram",
  Chowk: "/location/chowk",
  Charbagh: "/location/charbagh",
  "Sushant Golf City": "/location/sushant-golf-city",
  Chinhat: "/location/chinhat",
  Telibagh: "/location/telibagh",
};

export const locationInfoSeo = {
  title:
    "Vape Delivery & E-Cigarette Information in Lucknow | VapeShopInLucknow.com",
  description:
    "Get fast 30–45 min vape delivery and reliable information about e-cigarettes, nicotine awareness, and regulations across Gomti Nagar, Hazratganj, Indira Nagar & Lucknow.",
};

export default function LucknowLocationInfo() {
  const [activeId, setActiveId] = useState(LOCATION_TABS[0].id);
  const activeTab =
    LOCATION_TABS.find((t) => t.id === activeId) || LOCATION_TABS[0];

  return (
    <section
      id="lucknow-info"
      aria-labelledby="lucknow-info-heading"
      itemScope
      itemType="https://schema.org/WebPageElement"
      className="bg-white section-padding"
    >
      <meta itemProp="name" content={locationInfoSeo.title} />
      <meta itemProp="description" content={locationInfoSeo.description} />
      <div className="max-w-5xl mx-auto">
        <header className="text-center max-w-2xl mx-auto mb-7 sm:mb-8">
          <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#bb030d]/[0.08] text-[#bb030d] border border-[#bb030d]/25 mb-3.5">
            <FiInfo className="w-3.5 h-3.5 text-[#bb030d]" aria-hidden="true" />
            <span>LUCKNOW EXPRESS COVERAGE &amp; INFO</span>
          </p>

          <h2
            id="lucknow-info-heading"
            className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#05172a]"
          >
            Vape Shop Lucknow Delivery Hubs &amp;{" "}
            <span className="text-[#bb030d]">Local Guide</span>
          </h2>

          <p className="mt-2.5 text-xs sm:text-sm text-[#05172a]/70 leading-relaxed">
            Explore fast doorstep vape delivery zones, scratch-QR authenticity
            standards, and e-cigarette regulations across Lucknow.
          </p>
        </header>

        {/* Responsive Location Tabs */}
        <div
          role="tablist"
          aria-label="Lucknow Areas Vaping Information"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-5"
        >
          {LOCATION_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                className={`px-3 py-2.5 sm:py-3 rounded-xl text-xs sm:text-[13px] font-semibold border transition-all duration-200 cursor-pointer text-center truncate ${
                  isActive
                    ? "bg-[#05172a] text-white border-[#05172a] shadow-[0_8px_22px_rgba(5,23,42,0.22)]"
                    : "bg-white text-[#05172a] border-[#05172a]/15 hover:border-[#bb030d]/60 hover:text-[#bb030d]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Panel Card */}
        <div
          role="tabpanel"
          id={`panel-${activeTab.id}`}
          aria-labelledby={`tab-${activeTab.id}`}
          className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-[0_12px_36px_rgba(17,19,21,0.05)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-zinc-100">
            <div className="flex items-start gap-3">
              <span
                className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#bb030d] text-white shrink-0 mt-0.5 shadow-xs"
                aria-hidden="true"
              >
                <FiMapPin className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#05172a]">
                  {activeTab.heading}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {activeTab.subheading}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full text-[11px] font-bold bg-[#bb030d]/[0.08] text-[#bb030d] border border-[#bb030d]/25">
              <FiShield className="w-3.5 h-3.5 text-[#bb030d]" aria-hidden="true" />
              <span>21+ Adults Only</span>
            </span>
          </div>

          <div className="py-4 sm:py-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-3">
              Lucknow Localities Covered (Click area for local delivery page):
            </p>
            <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
              {activeTab.areas.map((area) => {
                const link = AREA_LINK_MAP[area];
                return (
                  <li key={area}>
                    {link ? (
                      <Link
                        href={link}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#05172a]/[0.03] border border-[#05172a]/12 text-xs font-semibold text-[#05172a] hover:border-[#bb030d] hover:bg-[#bb030d]/[0.05] hover:text-[#bb030d] transition-colors"
                      >
                        <FiCheckCircle
                          className="w-3.5 h-3.5 text-[#bb030d] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#05172a]/[0.03] border border-[#05172a]/12 text-xs font-semibold text-[#05172a]">
                        <FiCheckCircle
                          className="w-3.5 h-3.5 text-[#bb030d] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-4 border-t border-zinc-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 list-none m-0 p-0">
              {BOTTOM_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600"
                >
                  <FiShield
                    className="w-3.5 h-3.5 text-[#bb030d] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <WhatsAppLink
                message={`Hi Vape Shop Lucknow (vapeshopinlucknow.com), I want express delivery in ${activeTab.label}.`}
                className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full bg-[#bb030d] text-white text-xs sm:text-sm font-bold shadow-sm hover:bg-[#8f020a] transition-all"
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                <span>Order Now</span>
              </WhatsAppLink>
              <Link
                href="/vaping-awareness-lucknow"
                className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full bg-[#05172a] text-white text-xs sm:text-sm font-semibold hover:bg-[#0a2542] transition-all"
              >
                <span>Awareness Guide</span>
                <FiArrowUpRight className="w-4 h-4 text-[#ff4d58]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
