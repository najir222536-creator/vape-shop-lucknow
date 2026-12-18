import Link from "next/link";
import {
  FiInfo,
  FiAlertCircle,
  FiShield,
  FiFileText,
  FiArrowUpRight,
} from "react-icons/fi";

const AWARENESS_CARDS = [
  {
    id: "vaping-ecigarettes",
    step: "01",
    tag: "Guide",
    icon: FiInfo,
    title: "Vaping & E-Cigarettes",
    description: "Understand what e-cigarettes are and how they work.",
    href: "/vaping-awareness-lucknow#vaping-ecigarettes",
  },
  {
    id: "nicotine-awareness",
    step: "02",
    tag: "Risks",
    icon: FiAlertCircle,
    title: "Nicotine Awareness",
    description: "Learn about nicotine dependence and addiction risks.",
    href: "/vaping-awareness-lucknow#nicotine-awareness",
  },
  {
    id: "health-safety",
    step: "03",
    tag: "Safety",
    icon: FiShield,
    title: "Health & Safety",
    description: "Understand the potential health effects of vaping.",
    href: "/vaping-awareness-lucknow#health-safety",
  },
  {
    id: "indian-vape-laws",
    step: "04",
    tag: "Legal",
    icon: FiFileText,
    title: "Indian Vape Laws",
    description: "Read about India's e-cigarette prohibition laws.",
    href: "/vaping-awareness-lucknow#indian-vape-laws",
  },
];

export const awarenessSectionSeo = {
  title: "Vaping Awareness in Lucknow – Health & Legal Information",
  description:
    "Informational resources about vaping, nicotine risks, health awareness and e-cigarette regulations in Lucknow, India.",
};

export default function LucknowAwarenessSection() {
  return (
    <section
      id="awareness"
      aria-labelledby="awareness-heading"
      itemScope
      itemType="https://schema.org/WebPageElement"
      className="bg-white section-padding"
    >
      <meta itemProp="name" content={awarenessSectionSeo.title} />
      <meta itemProp="description" content={awarenessSectionSeo.description} />
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 sm:mb-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-6 h-[2px] bg-[#bb030d]" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#bb030d]">
                LUCKNOW VAPING AWARENESS
              </p>
            </div>

            <h2
              id="awareness-heading"
              className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#05172a]"
            >
              Vaping Awareness &amp; Health Information in{" "}
              <span className="text-[#bb030d]">Lucknow</span>
            </h2>

            <p className="mt-1.5 text-xs sm:text-sm text-[#05172a]/70 leading-relaxed">
              Learn about vaping, nicotine dependence, potential health risks
              and the legal regulations surrounding e-cigarettes in India.
            </p>
          </div>

          <Link
            href="/vaping-awareness-lucknow"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#05172a]/20 text-xs sm:text-sm font-semibold text-[#05172a] hover:border-[#bb030d] hover:text-[#bb030d] transition-all shrink-0 self-start md:self-auto shadow-2xs"
          >
            <span>Explore Full Guide</span>
            <FiArrowUpRight className="w-4 h-4 text-[#bb030d]" aria-hidden="true" />
          </Link>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {AWARENESS_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={card.href}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-3.5 sm:p-5 shadow-2xs hover:border-[#bb030d]/70 hover:shadow-[0_12px_30px_rgba(187,3,13,0.08)] transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#bb030d]/[0.08] text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider text-[#bb030d] border border-[#bb030d]/20">
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{card.tag}</span>
                    </span>
                    <span className="text-[11px] font-bold text-zinc-300 group-hover:text-[#bb030d] transition-colors">
                      {card.step}
                    </span>
                  </div>

                  <h3 className="text-[13px] sm:text-[15.5px] font-bold text-[#05172a] leading-snug group-hover:text-[#bb030d] transition-colors">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[11.5px] sm:text-xs text-[#05172a]/70 leading-relaxed line-clamp-2">
                    {card.description}
                  </p>
                </div>

                <span className="mt-3.5 pt-2.5 border-t border-zinc-100 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#05172a] group-hover:text-[#bb030d] transition-colors">
                  <span>Read More</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
