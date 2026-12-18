import { FiExternalLink, FiBox, FiPhoneCall } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { WhatsAppLink, PhoneLink } from "@/components/DynamicContact";

const CUSTOM_ORDER_WHATSAPP_MESSAGE =
  "Hi Vape Shop Lucknow (vapeshopinlucknow.com), I am looking for a specific device, pod cartridge, or coil.";

export const customOrderSeo = {
  title: "Custom Vape Devices, Pod Cartridges & Coils | VapeShopInLucknow.com",
  description:
    "Request custom vape devices, replacement pod cartridges, and coils for major international brands at Vape Shop Lucknow (vapeshopinlucknow.com).",
};

export default function CustomOrderBanner() {
  return (
    <section
      aria-labelledby="custom-order-heading"
      itemScope
      itemType="https://schema.org/WebPageElement"
      className="bg-white section-padding"
    >
      <meta itemProp="name" content={customOrderSeo.title} />
      <meta itemProp="description" content={customOrderSeo.description} />
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 rounded-3xl border border-[#05172a]/15 border-l-4 border-l-[#bb030d] bg-gradient-to-r from-[#fff5f5] via-white to-[#05172a]/[0.03] p-6 sm:p-8 shadow-[0_14px_40px_rgba(5,23,42,0.07)]">
          <div className="relative z-10 flex items-start sm:items-center gap-4 max-w-2xl">
            <span
              className="hidden sm:flex items-center justify-center w-13 h-13 rounded-2xl bg-[#bb030d] text-white shrink-0 shadow-md"
              aria-hidden="true"
            >
              <FiBox className="w-6 h-6" />
            </span>

            <div className="space-y-1">
              <h2
                id="custom-order-heading"
                className="text-lg sm:text-2xl font-extrabold text-[#05172a]"
              >
                Looking for a specific device, pod cartridge, or coil?
              </h2>
              <p className="text-xs sm:text-sm text-[#05172a]/75 leading-relaxed">
                We arrange custom orders and hard-to-find replacement pods
                &amp; coils for all major international brands at{" "}
                <strong className="font-bold text-[#bb030d]">
                  Vape Shop Lucknow
                </strong>
                .
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <PhoneLink className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#05172a] text-white text-xs sm:text-sm font-bold hover:bg-[#0a2542] transition-all">
              <FiPhoneCall className="w-4 h-4 text-[#ff4d58]" aria-hidden="true" />
              <span>+91 88168 38978</span>
            </PhoneLink>

            <WhatsAppLink
              message={CUSTOM_ORDER_WHATSAPP_MESSAGE}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#bb030d] text-white text-xs sm:text-sm font-bold shadow-[0_8px_24px_rgba(187,3,13,0.28)] hover:bg-[#8f020a] transition-all"
            >
              <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ask on WhatsApp</span>
              <FiExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
