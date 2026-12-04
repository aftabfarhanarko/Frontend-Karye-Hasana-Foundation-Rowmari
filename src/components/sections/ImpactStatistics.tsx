import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpFromLine,
  Scale,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { cn } from "@/lib/utils/cn";

interface FinancialSnapshotProps {
  title?: string;
  subtitle?: string;
  cashIn?: number;
  installmentCollected?: number;
  expenseAndDisbursed?: number;
  ctaHref?: string;
  ctaLabel?: string;
  footnote?: string;
}

const bn = new Intl.NumberFormat("bn-BD");
const taka = (n: number) => `৳ ${bn.format(Math.abs(n))}`;

export function FinancialSnapshot({
  title = "সার্বিক সমন্বিত হিসাব",
  subtitle = "সার্বিক ব্যালেন্স শিট ও মূল ক্যাশ",
  cashIn = 63500,
  installmentCollected = 51998,
  expenseAndDisbursed = 88996,
  ctaHref = "/financial-reports",
  ctaLabel = "পূর্ণ হিসাব",
  footnote = "* ৩টি ফান্ডের সর্বমোট ক্যাশ",
}: FinancialSnapshotProps) {
  const netCash = cashIn + installmentCollected - expenseAndDisbursed;

  const items = [
    {
      id: "cash-in",
      label: "৩ ফান্ডের মোট ক্যাশ ইন",
      value: taka(cashIn),
      icon: Wallet,
      valueClass: "text-[#334155]",
      iconClass: "bg-[#A50016]/10 text-[#A50016]",
    },
    {
      id: "collected",
      label: "মোট কিস্তি আদায়",
      value: `+${taka(installmentCollected)}`,
      icon: ArrowDownToLine,
      valueClass: "text-[#009B55]",
      iconClass: "bg-[#009B55]/10 text-[#009B55]",
    },
    {
      id: "expense",
      label: "মোট খরচ ও ঋণ বিতরণ",
      value: `−${taka(expenseAndDisbursed)}`,
      icon: ArrowUpFromLine,
      valueClass: "text-[#C8102E]",
      iconClass: "bg-[#C8102E]/10 text-[#C8102E]",
    },
  ];

  return (
    <section aria-label="সার্বিক সমন্বিত হিসাব" className="bg-[#FAFAF7] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          {/* Banner */}
          <div className="overflow-hidden rounded-xl bg-[#A50016] px-6 pb-12 pt-8 text-white shadow-sm sm:px-10 sm:pt-10">
            <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">
                  {title}
                </h2>
                <p className="mt-2 text-sm text-white/90 sm:text-base">{subtitle}</p>
              </div>

              <Button
                asChild
                variant="white"
                size="md"
                className="shrink-0 text-[#A50016] hover:bg-[#FAFAF7]"
              >
                <Link href={ctaHref}>
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Cards overlapping banner */}
          <div className="-mt-7 grid grid-cols-2 gap-3.5 px-2 sm:gap-5 sm:px-6 lg:grid-cols-4">
            {items.map(({ id, label, value, icon: Icon, valueClass, iconClass }) => (
              <div
                key={id}
                className="flex flex-col items-center rounded-xl border border-[#E8EAE5] bg-white p-5 text-center shadow-xs transition-shadow hover:shadow-md"
              >
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-lg",
                    iconClass,
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p
                  className={cn(
                    "mt-3 text-xl font-extrabold tracking-tight tabular-nums sm:text-2xl lg:text-[26px]",
                    valueClass,
                  )}
                >
                  {value}
                </p>
                <p className="mt-1 text-xs font-bold text-[#334155] sm:text-sm">{label}</p>
              </div>
            ))}

            {/* Highlighted net cash */}
            <div className="col-span-2 flex flex-col items-center rounded-xl bg-[#0B3D2A] p-5 text-center text-white shadow-md lg:col-span-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-[#E8B95C]">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 text-xl font-extrabold tracking-tight tabular-nums sm:text-2xl lg:text-[26px]">
                {netCash < 0 ? "−" : ""}
                {taka(netCash)}
              </p>
              <p className="mt-1 text-xs font-bold text-white/90 sm:text-sm">
                মোট অবশিষ্ট নেট ক্যাশ
              </p>
            </div>
          </div>

          <p className="mt-4 px-2 text-center text-xs text-[#64748B] sm:px-6 sm:text-right">
            {footnote}
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}