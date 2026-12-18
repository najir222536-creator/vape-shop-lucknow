import Link from "next/link";
import { WhatsAppLink, PhoneLink, PhoneText } from "@/components/DynamicContact";

const ANNOUNCEMENTS = [
  {
    text: "VapeShopInLucknow.com — #1 Vape Shop Lucknow for 100% Authentic Vapes",
    highlight: "VapeShopInLucknow.com",
  },
  {
    text: "Express 30–45 Min Free Delivery Across All Lucknow Sectors",
    highlight: "30–45 Min Free Delivery",
  },
  {
    text: "100% Genuine Scratch QR Verified Elfbar, Lost Mary, Nasty & Caliburn",
    highlight: "100% Genuine Scratch QR",
  },
  {
    text: "Cash on Delivery (COD) & Instant UPI Available Across Lucknow",
    highlight: "Cash on Delivery (COD)",
  },
  {
    text: "21+ Adults Only • Call / WhatsApp",
    showPhone: true,
    suffix: "for Express Order",
    whatsappMessage:
      "Hi Vape Shop Lucknow (vapeshopinlucknow.com), I need help with an order.",
  },
];

function renderHighlightedText(text, highlight) {
  if (!highlight || !text.includes(highlight)) return text;
  const parts = text.split(highlight);
  return (
    <>
      {parts[0]}
      <strong className="font-bold text-white underline decoration-white/40 underline-offset-2">
        {highlight}
      </strong>
      {parts[1]}
    </>
  );
}

function AnnouncementTrack({ isDuplicate = false }) {
  return (
    <ul
      className="flex items-center shrink-0 gap-6 sm:gap-10 pr-6 sm:pr-10 list-none m-0 p-0"
      aria-hidden={isDuplicate ? "true" : undefined}
    >
      {ANNOUNCEMENTS.map((item, idx) => (
        <li
          key={`${isDuplicate ? "dup" : "main"}-${idx}`}
          className="flex items-center gap-2.5 whitespace-nowrap text-[11.5px] sm:text-xs tracking-wide text-white/95"
        >
          <span
            className="inline-block w-1.5 h-1.5 rounded-full bg-white shrink-0"
            aria-hidden="true"
          />
          {item.whatsappMessage ? (
            <WhatsAppLink
              message={item.whatsappMessage}
              tabIndex={isDuplicate ? -1 : undefined}
              className="hover:text-white font-semibold transition-colors underline-offset-2 hover:underline"
            >
              {item.text}
              {item.showPhone && (
                <>
                  {" "}
                  <PhoneText /> {item.suffix}
                </>
              )}
            </WhatsAppLink>
          ) : item.href ? (
            <Link
              href={item.href}
              tabIndex={isDuplicate ? -1 : undefined}
              className="hover:text-white transition-colors underline-offset-2 hover:underline"
            >
              {item.text}
              {item.showPhone && (
                <>
                  {" "}
                  <PhoneText /> {item.suffix}
                </>
              )}
            </Link>
          ) : (
            <span>{renderHighlightedText(item.text, item.highlight)}</span>
          )}
          <span className="text-white/45 ml-3 sm:ml-5" aria-hidden="true">
            •
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function AnnouncementBar() {
  return (
    <aside
      aria-label="Vape Shop Lucknow Store Announcements"
      className="announcement-wrapper relative w-full overflow-hidden bg-[#bb030d] text-white py-2 border-b border-[#8f020a] select-none"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 z-10 bg-gradient-to-r from-[#bb030d] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 z-10 bg-gradient-to-l from-[#bb030d] to-transparent"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between">
        <div className="animate-announcement-marquee">
          <AnnouncementTrack />
          <AnnouncementTrack isDuplicate />
        </div>
        <span className="sr-only">
          Call us at <PhoneLink usePhoneAsText />
        </span>
      </div>
    </aside>
  );
}
