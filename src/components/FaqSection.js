"use client";

import { useState } from "react";
import { FiHelpCircle, FiChevronDown } from "react-icons/fi";
import { FAQ_ITEMS, faqSeo } from "@/data/faqs";
import { PhoneText } from "@/components/DynamicContact";

export { faqSeo, FAQ_ITEMS };

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="bg-white section-padding"
    >
      <div className="max-w-4xl mx-auto">
        <header className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
          <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#bb030d]/[0.08] text-[#bb030d] border border-[#bb030d]/25 mb-3.5">
            <FiHelpCircle
              className="w-3.5 h-3.5 text-[#bb030d]"
              aria-hidden="true"
            />
            <span>GOT QUESTIONS? WE HAVE ANSWERS</span>
          </p>

          <h2
            id="faq-heading"
            className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#05172a]"
          >
            Frequently Asked Questions About{" "}
            <span className="text-[#bb030d]">Vape Shop Lucknow</span>
          </h2>

          <p className="mt-2.5 text-xs sm:text-sm text-[#05172a]/70 leading-relaxed">
            Answers about express Lucknow delivery, QR authenticity checks,
            payments (<PhoneText />), and vaping regulations in India.
          </p>
        </header>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.id}`;
            const btnId = `faq-btn-${item.id}`;

            return (
              <article
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-[#bb030d]/70 bg-white shadow-[0_12px_32px_rgba(187,3,13,0.08)]"
                    : "border-zinc-200 bg-white hover:border-[#bb030d]/45"
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`hidden sm:inline-flex items-center justify-center w-7 h-7 rounded-lg text-[11px] font-bold shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#bb030d] text-white"
                            : "bg-[#05172a]/[0.06] text-[#05172a]"
                        }`}
                        aria-hidden="true"
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-[15.5px] font-bold text-[#05172a]">
                        {item.question}
                      </span>
                    </span>

                    <span
                      className={`flex items-center justify-center w-8 h-8 rounded-full border shrink-0 transition-all duration-200 ${
                        isOpen
                          ? "bg-[#bb030d] border-[#bb030d] text-white rotate-180"
                          : "bg-zinc-50 border-zinc-200 text-[#05172a]"
                      }`}
                      aria-hidden="true"
                    >
                      <FiChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0"
                >
                  <div className="pt-3 border-t border-zinc-100 sm:pl-10">
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      {item.answer}
                    </p>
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
