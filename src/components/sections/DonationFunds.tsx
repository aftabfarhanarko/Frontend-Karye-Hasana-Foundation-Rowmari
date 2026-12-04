import Link from "next/link";
import { ArrowRight, Coins, GraduationCap, HeartPulse, Umbrella } from "lucide-react";
import { DEMO_DONATION_FUNDS, DEMO_FUNDS_HEADER } from "@/data/funds.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";

const FUND_ICONS = {
  "hand-coins": Coins,
  "graduation-cap": GraduationCap,
  umbrella: Umbrella,
  "heart-pulse": HeartPulse,
} as const;

export function DonationFunds() {
  return (
    <section
      aria-label={DEMO_FUNDS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeader
            label={DEMO_FUNDS_HEADER.eyebrow}
            heading={DEMO_FUNDS_HEADER.title}
            subtitle={DEMO_FUNDS_HEADER.subtitle}
          />
          <Link
            href={DEMO_FUNDS_HEADER.allFundsHref}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>সকল তহবিল দেখুন</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Two-Column Editorial List (Clean Separation, Not an E-commerce Grid) */}
        <div className="mt-8 grid grid-cols-1 gap-x-10 border-t border-[#E8ECE8] lg:mt-10 lg:grid-cols-2">
          {DEMO_DONATION_FUNDS.map((fund, idx) => {
            const Icon = FUND_ICONS[fund.icon];
            return (
              <div
                key={fund.id}
                data-aos="fade-up"
                data-aos-delay={String(idx * 65)}
                className="group flex flex-col justify-between gap-4 border-b border-[#E8ECE8] py-6 sm:flex-row sm:items-center sm:gap-5"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-[#F8F8F6] text-[#780107] transition-colors group-hover:border-[#780107]/40">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[18px] font-semibold leading-snug text-[#1F1F1F]">
                        {fund.title}
                      </h3>
                      <span className="rounded-md border border-[#E8ECE8] bg-[#F8F8F6] px-2 py-0.5 text-[11px] font-semibold text-[#028D47]">
                        {fund.statusLabel}
                      </span>
                    </div>
                    <p className="text-[14.5px] leading-[1.7] text-[#333333]">
                      {fund.shortDescription}
                    </p>
                  </div>
                </div>

                <Link
                  href={fund.donateHref}
                  className="inline-flex min-h-[42px] w-fit shrink-0 items-center gap-1.5 rounded-[10px] bg-[#780107] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
                >
                  <span>অনুদান দিন</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
