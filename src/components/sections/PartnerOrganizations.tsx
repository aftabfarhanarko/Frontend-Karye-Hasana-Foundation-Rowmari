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
          />
        </div>

        {/* Minimal 1-col mobile | 2-col laptop | 4-col desktop directory */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#E8ECE8] border-y border-[#E8ECE8] sm:grid-cols-2 sm:divide-y-0 sm:gap-6 sm:border-y-0 lg:mt-10 lg:grid-cols-4">
          {DEMO_PARTNERS.map((partner, idx) => (
            <div
              key={partner.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 65)}
              className="flex items-start gap-3.5 py-5 sm:rounded-[12px] sm:border sm:border-[#E8ECE8] sm:bg-white sm:p-5"
            >
              {/* Neutral monogram logo placeholder */}
              <div
                aria-hidden="true"
                className="font-en flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-[#F8F8F6] text-xs font-semibold tracking-wider text-[#780107]"
              >
                {partner.monogram}
              </div>
              <div className="min-w-0">
                <h3 className="text-[16px] font-semibold leading-snug text-[#1F1F1F]">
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
