import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpFromLine, Scale, Wallet } from "lucide-react";
import {
  DEMO_FINANCIAL_HEADER,
  DEMO_FINANCIAL_METRICS,
  type FinancialMetricMock,
} from "@/data/financial.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { cn } from "@/lib/utils/cn";

const ICON_MAP = {
  "cash-in": Wallet,
  "installment-collected": ArrowDownToLine,
  "expense-disbursed": ArrowUpFromLine,
  "net-cash": Scale,
} as const;

function getToneClasses(tone: FinancialMetricMock["tone"]) {
  if (tone === "primary") return "text-[#780107]";
  if (tone === "accent") return "text-[#028D47]";
  return "text-[#202923]";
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

        {/* Clean 2x2 Mobile -> 4 Horizontal Desktop Metric Row with Thin Dividers */}
        <div className="mt-8 grid grid-cols-2 border-y border-[#E8ECE8] lg:mt-10 lg:grid-cols-4">
          {DEMO_FINANCIAL_METRICS.map((metric, idx) => {
            const Icon = ICON_MAP[metric.id];
            const isLeftColMobile = idx % 2 === 0;
            const isBottomRowMobile = idx >= 2;
            return (
              <div
                key={metric.id}
                data-aos="fade-up"
                data-aos-delay={String(idx * 70)}
                className={cn(
                  "flex flex-col justify-between px-3 py-6 sm:px-6 sm:py-7 lg:px-7",
                  isLeftColMobile ? "border-r border-[#E8ECE8] lg:border-r" : "lg:border-r lg:last:border-r-0",
                  isBottomRowMobile ? "border-t border-[#E8ECE8] lg:border-t-0" : "",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold leading-snug text-[#6B756F] sm:text-[13.5px]">
                    {metric.label}
                  </span>
                  <Icon
                    className={cn("h-4 w-4 shrink-0", getToneClasses(metric.tone))}
                    aria-hidden="true"
                  />
                </div>

                <p
                  className={cn(
                    "mt-3 text-[22px] font-semibold tracking-tight tabular-nums sm:text-[30px] lg:text-[32px]",
                    getToneClasses(metric.tone),
                  )}
                >
                  <CountUpNumber
                    value={Math.abs(metric.amountBdt)}
                    prefix={metric.prefix ?? "৳ "}
                  />
                </p>

                <p className="mt-1.5 text-xs text-[#6B756F]">{metric.supportingText}</p>
              </div>
            );
          })}
        </div>

        <p className="mt-3.5 text-xs text-[#6B756F]">{DEMO_FINANCIAL_HEADER.footnote}</p>
      </div>
    </section>
  );
}
