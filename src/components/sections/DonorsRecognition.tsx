import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { DEMO_DONORS_HEADER, DEMO_DONOR_RECOGNITION } from "@/data/donors.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function DonorsRecognition() {
  return (
    <section
      aria-label={DEMO_DONORS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeader
            label={DEMO_DONORS_HEADER.eyebrow}
            heading={DEMO_DONORS_HEADER.title}
            subtitle={DEMO_DONORS_HEADER.subtitle}
          />
          <Link
            href={DEMO_DONORS_HEADER.ctaHref}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_DONORS_HEADER.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Compact Editorial 3-Column Donor Directory */}
        <div className="mt-8 grid grid-cols-1 gap-x-8 border-t border-[#E8ECE8] md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {DEMO_DONOR_RECOGNITION.map((donor, idx) => (
            <div
              key={donor.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 55)}
              className="flex flex-col justify-between gap-2.5 border-b border-[#E8ECE8] py-5"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#780107]">{donor.category}</span>
                <span className="text-[#333333]">সদস্য: {donor.year}</span>
              </div>

              <div>
                <h3 className="text-[17px] font-semibold text-[#1F1F1F]">{donor.name}</h3>
                <p className="mt-0.5 text-xs font-medium text-[#028D47]">
                  {donor.supportedActivity}
                </p>
              </div>

              <p className="inline-flex items-center gap-1 text-xs text-[#333333]">
                <MapPin className="h-3.5 w-3.5 text-[#333333]" aria-hidden="true" />
                <span>{donor.location}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
