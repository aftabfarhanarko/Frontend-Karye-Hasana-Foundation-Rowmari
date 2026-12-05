import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DEMO_ADVISORS_HEADER,
} from "@/data/advisors.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { getFeaturedAdvisors } from "@/lib/data";
import { AdvisoryMemberCards } from "@/components/advisors/AdvisoryMemberCards";

export function AdvisoryBoard() {
  const advisors = getFeaturedAdvisors();

  return (
    <section
      aria-label={DEMO_ADVISORS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-6 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeader
            label={DEMO_ADVISORS_HEADER.eyebrow}
            heading={DEMO_ADVISORS_HEADER.title}
            subtitle={DEMO_ADVISORS_HEADER.subtitle}
            align="center"
            className="sm:mx-0 sm:text-left"
          />
        </div>

        <div className="mt-8 lg:mt-10">
          <AdvisoryMemberCards advisors={advisors} />
        </div>

        <div className="mt-7 flex justify-center">
          <Link
            href={DEMO_ADVISORS_HEADER.viewAllHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_ADVISORS_HEADER.viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
