import Link from "next/link";
import { ArrowRight, Coins, HeartHandshake, Umbrella, Wallet } from "lucide-react";
import {
  DEMO_FINANCIAL_HEADER,
  DEMO_FINANCIAL_METRICS,
  type FinancialMetricMock,
} from "@/data/financial.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { cn } from "@/lib/utils/cn";

const ICON_MAP = {
  "permanent-balance": Wallet,
  "qard-capital": Coins,
  "humanitarian-disbursed": HeartHandshake,
  "disaster-relief": Umbrella,
} as const;

function getToneText(tone: FinancialMetricMock["tone"]) {
  return tone === "primary" ? "text-[#780107]" : "text-[#028D47]";
}

export function FinancialTransparency() {
  return (
    <section
      aria-label={DEMO_FINANCIAL_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeader
            label={DEMO_FINANCIAL_HEADER.eyebrow}
            heading={DEMO_FINANCIAL_HEADER.title}
            subtitle={DEMO_FINANCIAL_HEADER.subtitle}
          />
          <Link
            href={DEMO_FINANCIAL_HEADER.ctaHref}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_FINANCIAL_HEADER.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Open 4-column editorial layout matching the pillars divider design (no boxed cards) */}
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="mt-10 grid grid-cols-1 divide-y divide-[#E8ECE8] border-t border-[#E8ECE8] pt-2 lg:mt-12 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:pt-0"
        >
          {DEMO_FINANCIAL_METRICS.map((metric, idx) => {
            const Icon = ICON_MAP[metric.id];
            const indexLabel = `0${idx + 1}`;
            return (
              <div
                key={metric.id}
                className="flex items-start gap-4 py-6 lg:px-6 lg:first:pl-0 lg:last:pr-0 lg:pt-8 lg:pb-2"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-[#F8F8F6] text-[#780107]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-en text-xs font-semibold text-[#028D47]">
                    {indexLabel}
                  </p>
                  <h3 className="mt-0.5 text-[16px] font-semibold leading-snug text-[#1F1F1F]">
                    {metric.label}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-[22px] font-semibold tracking-tight tabular-nums sm:text-[24px]",
                      getToneText(metric.tone),
                    )}
                  >
                    <CountUpNumber
                      value={Math.abs(metric.amountBdt)}
                      prefix={metric.prefix ?? "৳ "}
                    />
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-[#333333]">
                    {metric.supportingText}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
