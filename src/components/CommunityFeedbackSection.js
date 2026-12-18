import { FiMessageSquare, FiCheckCircle } from "react-icons/fi";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

export const communityFeedbackSeo = {
  title:
    "Customer Reviews & Community Feedback | VapeShopInLucknow.com",
  description:
    "Feedback from Lucknow buyers and readers on our 100% genuine QR-verified vapes, 30–45 minute delivery, and educational vaping resources.",
};

const FEEDBACK_CARDS = [
  {
    id: "express-delivery-gomti-nagar",
    category: "35-Min Delivery",
    quote:
      "Ordered Elfbar Ice King in Gomti Nagar and got it delivered within 35 minutes in discreet plain packaging with an unscratched QR seal.",
    location: "Gomti Nagar, Lucknow",
  },
  {
    id: "authentic-qr-verified",
    category: "100% Genuine QR",
    quote:
      "Scanned the official manufacturer QR code on my Uwell Caliburn G3 Pro right at delivery. Super reliable store in Lucknow.",
    location: "Hazratganj, Lucknow",
  },
  {
    id: "awareness-clarity",
    category: "Clear Guidance",
    quote:
      "Helpful educational content explaining nicotine strengths, pod coil care, and Indian e-cigarette regulations clearly.",
    location: "Indira Nagar, Lucknow",
  },
  {
    id: "seamless-cod-upi",
    category: "Easy UPI & COD",
    quote:
      "Smooth WhatsApp ordering on 8816838978 with instant UPI confirmation and polite rider delivery in Aliganj.",
    location: "Aliganj, Lucknow",
  },
];

export default function CommunityFeedbackSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="community-feedback-heading"
      itemScope
      itemType="https://schema.org/WebPageElement"
      className="bg-white section-padding"
    >
      <meta itemProp="name" content={communityFeedbackSeo.title} />
      <meta itemProp="description" content={communityFeedbackSeo.description} />

      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-7 sm:mb-9">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#bb030d] text-white mb-3 shadow-xs">
              <FiMessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LUCKNOW REVIEWS &amp; FEEDBACK</span>
            </p>

            <h2
              id="community-feedback-heading"
              className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#05172a]"
            >
              What Lucknow Customers Say About{" "}
              <span className="text-[#bb030d]">Vape Shop Lucknow</span>
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-[#05172a]/70 leading-relaxed">
              Verified feedback covering fast doorstep delivery, scratch-QR
              authenticity, and clear product guidance across Lucknow.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 self-start lg:self-auto px-4 py-2.5 rounded-2xl bg-[#05172a] text-white border border-[#bb030d]/60 shadow-[0_10px_28px_rgba(5,23,42,0.16)] shrink-0">
            <span className="text-xl sm:text-2xl font-extrabold text-[#ff4d58]">
              4.9
            </span>
            <div>
              <div
                className="flex items-center gap-0.5 text-[#bb030d]"
                aria-label="Rated 4.9 out of 5 stars"
              >
                <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
                <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
                <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
                <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
                <FaStar className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <p className="text-[11px] text-zinc-300 mt-0.5">
                500+ Lucknow Orders Rated
              </p>
            </div>
          </div>
        </header>

        <ul
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 list-none m-0 p-0"
          aria-label="Customer Reviews in Lucknow"
        >
          {FEEDBACK_CARDS.map((card) => (
            <li key={card.id} className="flex">
              <article className="group flex flex-col justify-between w-full rounded-2xl border border-zinc-200 bg-white p-3.5 sm:p-5 shadow-2xs hover:border-[#bb030d]/70 hover:shadow-[0_12px_30px_rgba(187,3,13,0.08)] transition-all duration-200">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className="flex items-center gap-0.5 text-[#bb030d]"
                      aria-label="5 out of 5 stars"
                    >
                      <FaStar className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      <FaStar className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      <FaStar className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      <FaStar className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      <FaStar className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                    </div>
                    <FaQuoteLeft
                      className="w-3.5 h-3.5 text-[#bb030d]/30 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-[13px] sm:text-[15px] font-bold text-[#05172a] mb-2 group-hover:text-[#bb030d] transition-colors">
                    {card.category}
                  </h3>

                  <blockquote className="m-0 text-[11.5px] sm:text-[13.5px] text-[#05172a]/75 leading-relaxed">
                    &ldquo;{card.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-4 pt-2.5 border-t border-zinc-100 flex items-center gap-1.5 text-[10.5px] sm:text-xs font-semibold text-zinc-500">
                  <FiCheckCircle
                    className="w-3.5 h-3.5 text-[#bb030d] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{card.location}</span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
