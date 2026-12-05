import Image from "next/image";
import { DEMO_PARTNERS, DEMO_PARTNERS_HEADER } from "@/data/partners.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function PartnerOrganizations() {
  return (
    <section
      aria-label={DEMO_PARTNERS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeader
            label={DEMO_PARTNERS_HEADER.eyebrow}
            heading={DEMO_PARTNERS_HEADER.title}
            subtitle={DEMO_PARTNERS_HEADER.subtitle}
            align="center"
          />
        </div>

        {/* Minimal 1-col mobile | 2-col laptop | 4-col desktop directory */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#E8ECE8] border-y border-[#E8ECE8] sm:grid-cols-2 sm:divide-y-0 sm:gap-6 sm:border-y-0 lg:mt-10 lg:grid-cols-4">
          {DEMO_PARTNERS.map((partner, idx) => (
            <div
              key={partner.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 65)}
              className="group flex flex-col items-center gap-3.5 py-5 text-center transition-colors sm:flex-row sm:items-start sm:rounded-[12px] sm:border sm:border-[#E8ECE8] sm:bg-white sm:p-5 sm:text-left sm:hover:border-[#780107]/35"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[10px]">
                <Image
                  src={partner.logoUrl}
                  alt={partner.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-[16px] font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#780107]">
                  {partner.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#333333]">
                  {partner.shortDescription}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
