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

function getToneStyles(tone: FinancialMetricMock["tone"]) {
  return tone === "primary"
    ? {
        accent: "bg-[#780107]",
        icon: "bg-[#780107]/[0.07] text-[#780107]",
        amount: "text-[#780107]",
      }
    : {
        accent: "bg-[#028D47]",
        icon: "bg-[#028D47]/[0.08] text-[#028D47]",
        amount: "text-[#028D47]",
      };
}

export function FinancialTransparency() {
  return (
    <section
      aria-label={DEMO_FINANCIAL_HEADER.title}
      className="border-b border-[#E8ECE8]  py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left"
        >
          <SectionHeader
            label={DEMO_FINANCIAL_HEADER.eyebrow}
            heading={DEMO_FINANCIAL_HEADER.title}
            subtitle={DEMO_FINANCIAL_HEADER.subtitle}
            align="center"
            className="sm:mx-0 sm:text-left"
          />
          <Link
            href={DEMO_FINANCIAL_HEADER.ctaHref}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 self-center rounded-[10px] border border-transparent bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6] sm:self-auto"
          >
            <span>{DEMO_FINANCIAL_HEADER.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5"
        >
          {DEMO_FINANCIAL_METRICS.map((metric) => {
            const Icon = ICON_MAP[metric.id];
            const tone = getToneStyles(metric.tone);
            return (
              <div
                key={metric.id}
                className="group relative flex min-h-[245px] flex-col overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#CDD6E0] hover:shadow-[0_18px_36px_-22px_rgba(15,23,42,0.35)] sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${tone.accent}`}
                />
                <div className="flex items-center justify-center gap-3 sm:justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone.icon}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[#F4F6F8] px-3 py-1 font-en text-[11px] font-semibold tracking-wide text-[#647067]">
                    {metric.numberBadge}
                  </span>
                </div>
                <div className="mt-5 flex flex-1 flex-col">
                  <h3 className="min-h-12 text-center text-[16px] font-semibold leading-[1.55] text-[#263238] sm:text-left sm:text-[17px]">
                    {metric.label}
                  </h3>
                  <p className={cn("mt-3 text-center text-[25px] font-bold tracking-tight tabular-nums sm:text-left sm:text-[28px]", tone.amount)}>
                    <CountUpNumber
                      value={Math.abs(metric.amountBdt)}
                      prefix={metric.prefix ?? "৳ "}
                    />
                  </p>
                  <p className="mt-auto border-t border-[#EEF1F4] pt-3 text-center text-[13px] leading-[1.65] text-[#647067] sm:text-left">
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
