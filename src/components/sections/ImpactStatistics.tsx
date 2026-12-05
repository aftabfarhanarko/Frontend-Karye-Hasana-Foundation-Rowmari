import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpFromLine,
  Scale,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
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

export function FinancialSnapshot({
  title = "আমাদের আর্থিক স্বচ্ছতা ও মানবিক কার্যক্রম",
  subtitle = "কর্জে হাসানা ফাউন্ডেশন রৌমারীর তহবিলের বর্তমান স্থিতি, মানবিক সহায়তা, দুর্যোগকালীন সহযোগিতা ও সুদমুক্ত ঋণ কার্যক্রমের আর্থিক হিসাব। স্বচ্ছতা, জবাবদিহিতা ও আমানতদারিতার সঙ্গে প্রতিটি অর্থের সঠিক ব্যবস্থাপনায় আমরা অঙ্গীকারবদ্ধ।",
  cashIn = 63500,
  installmentCollected = 51998,
  expenseAndDisbursed = 88996,
  ctaHref = "/financial-reports",
  ctaLabel = "পূর্ণ হিসাব দেখুন",
  footnote = "* ৩টি ফান্ডের সর্বমোট যাচাইকৃত ক্যাশ হিসাব",
}: FinancialSnapshotProps) {
  const netCash = cashIn + installmentCollected - expenseAndDisbursed;

  const items = [
    {
      id: "cash-in",
      label: "৩ ফান্ডের মোট ক্যাশ ইন",
      value: cashIn,
      prefix: "৳ ",
      icon: Wallet,
      accentBar: "bg-[#A50016]",
      valueClass: "text-[#1E293B]",
      iconClass: "bg-[#A50016]/10 text-[#A50016]",
    },
    {
      id: "collected",
      label: "মোট কিস্তি আদায়",
      value: installmentCollected,
      prefix: "+৳ ",
      icon: ArrowDownToLine,
      accentBar: "bg-[#009B55]",
      valueClass: "text-[#009B55]",
      iconClass: "bg-[#009B55]/10 text-[#009B55]",
    },
    {
      id: "expense",
      label: "মোট খরচ ও ঋণ বিতরণ",
      value: expenseAndDisbursed,
      prefix: "−৳ ",
      icon: ArrowUpFromLine,
      accentBar: "bg-[#A50016]/75",
      valueClass: "text-[#A50016]",
      iconClass: "bg-[#A50016]/10 text-[#A50016]",
    },
  ];

  return (
    <section aria-label={title} className="bg-[#FAFAF7] py-8 sm:py-11">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Premium Burgundy Banner with subtle geometric texture */}
        <div
          data-aos="fade-up"
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#A50016] via-[#940014] to-[#7D0011] px-5 pb-11 pt-7 text-white shadow-md sm:px-9 sm:pt-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "url('/images/islamic-pattern-tile.jpg')",
              backgroundRepeat: "repeat",
              backgroundSize: "300px 300px",
            }}
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-0.5 text-[11px] font-semibold text-white/95">
                <ShieldCheck className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                স্বচ্ছ আর্থিক প্রতিবেদন
              </span>
              <h2 className="mt-2 text-xl font-extrabold leading-snug sm:text-2xl lg:text-3xl">
                {title}
              </h2>
              <p className="mt-1 text-xs text-white/85 sm:text-sm">{subtitle}</p>
            </div>

            <Button
              asChild
              variant="white"
              size="md"
              className="shrink-0 text-[#A50016] shadow-xs hover:bg-[#FAFAF7]"
            >
              <Link href={ctaHref}>
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        {/* 4 Overlapping Animated Stat Cards */}
        <div className="-mt-7 grid grid-cols-2 gap-3 px-1.5 sm:gap-4 sm:px-5 lg:grid-cols-4">
          {items.map(({ id, label, value, prefix, icon: Icon, accentBar, valueClass, iconClass }, idx) => (
            <div
              key={id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 70)}
              className="relative flex flex-col items-center overflow-hidden rounded-xl border border-[#E8EAE5] bg-white p-4 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5"
            >
              <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-1", accentBar)} />
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl sm:h-11 sm:w-11",
                  iconClass,
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <p
                className={cn(
                  "mt-2.5 text-lg font-extrabold tracking-tight tabular-nums sm:text-2xl lg:text-[26px]",
                  valueClass,
                )}
              >
                <CountUpNumber value={Math.abs(value)} prefix={prefix} />
              </p>
              <p className="mt-1 text-[11px] font-bold text-[#64748B] sm:text-xs">{label}</p>
            </div>
          ))}

          {/* Highlighted Net Cash Card */}
          <div
            data-aos="fade-up"
            data-aos-delay="210"
            className="relative col-span-2 flex flex-col items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#009B55] to-[#00743F] p-4 text-center text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:p-5 lg:col-span-1"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white sm:h-11 sm:w-11">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-2.5 text-xl font-extrabold tracking-tight tabular-nums sm:text-2xl lg:text-[26px]">
              <CountUpNumber
                value={Math.abs(netCash)}
                prefix={netCash < 0 ? "−৳ " : "৳ "}
              />
            </p>
            <p className="mt-1 text-xs font-bold text-white/95">মোট অবশিষ্ট নেট ক্যাশ</p>
          </div>
        </div>

        <p className="mt-3 px-2 text-center text-xs font-medium text-[#64748B] sm:px-5 sm:text-right">
          {footnote}
        </p>
      </div>
    </section>
  );
}