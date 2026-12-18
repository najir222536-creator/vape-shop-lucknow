import { FaWhatsapp } from "react-icons/fa";
import { WhatsAppLink } from "@/components/DynamicContact";

const FLOATING_WHATSAPP_MESSAGE =
  "Hi Vape Shop Lucknow (vapeshopinlucknow.com), I would like to place an order.";

export default function FloatingWhatsApp() {
  return (
    <aside
      aria-label="WhatsApp Contact"
      className="fixed bottom-5 right-5 z-50 flex items-center group"
    >
      <span className="hidden md:inline-block mr-3 px-3.5 py-1.5 bg-[#05172a] text-white text-xs font-semibold rounded-full shadow-lg border border-[#bb030d]/60 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 pointer-events-none whitespace-nowrap">
        Order on WhatsApp • +91 88168 38978
      </span>

      <WhatsAppLink
        message={FLOATING_WHATSAPP_MESSAGE}
        aria-label="Chat and Order on WhatsApp at +91 88168 38978"
        className="relative flex items-center justify-center w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-[#bb030d] text-white shadow-[0_10px_28px_rgba(187,3,13,0.42)] hover:bg-[#8f020a] hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#bb030d]/35 border-2 border-white"
      >
        <span
          className="absolute inset-0 rounded-full bg-[#bb030d] animate-ping opacity-25 pointer-events-none"
          aria-hidden="true"
        />
        <FaWhatsapp
          className="w-7 h-7 sm:w-8 sm:h-8 relative z-10 drop-shadow-sm"
          aria-hidden="true"
        />
      </WhatsAppLink>
    </aside>
  );
}
