import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, CheckCircle2, HeartHandshake, ShieldCheck, Wallet } from "lucide-react";
import { getFinancialLedger, getFinancialSummary } from "@/lib/data";
import { formatBdt } from "@/lib/utils/format";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { FinancialLedgerClient } from "@/components/financial/FinancialLedgerClient";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "আর্থিক প্রতিবেদন ও আয়-ব্যয়ের হিসাব",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর স্বচ্ছ আয়-ব্যয়ের হিসাব, কর্জে হাসানা তহবিল ফেরত হার ও নিরীক্ষিত আর্থিক প্রতিবেদন।",
  alternates: { canonical: "/financial-reports" },
};

export default function FinancialReportsPage() {
  const summary = getFinancialSummary();
  const ledger = getFinancialLedger();

  const summaryCards = [
    {
      label: "মোট প্রাপ্ত আয় ও অনুদান",
      value: formatBdt(summary.totalIncome),
      accent: "text-[#078747]",
      bg: "bg-[#078747]/10",
      icon: Wallet,
    },
    {
      label: "মোট মানবিক বিতরণ ও ব্যয়",
      value: formatBdt(summary.totalDisbursed),
      accent: "text-[#790208]",
      bg: "bg-[#790208]/10",
      icon: HeartHandshake,
    },
    {
      label: "বর্তমান তহবিল স্থিতি",
      value: formatBdt(summary.closingBalance),
      accent: "text-[#078747]",
      bg: "bg-[#E6B85C]/25",
      icon: BarChart3,
    },
    {
      label: "কিস্তি আদায় ও প্রশাসনিক ব্যয়",
      value: `${summary.qardRecoveryRate} / ${summary.adminExpenseRatio}`,
      accent: "text-[#202923]",
      bg: "bg-[#F8FAF8]",
      icon: ShieldCheck,
    },
  ];

  return (
    <>
      <section className="border-b border-[#DCE5DF] bg-[#F8FAF8] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "আর্থিক প্রতিবেদন ও আয়-ব্যয়ের হিসাব" }]} />
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-[#078747] sm:text-4xl">
                আর্থিক প্রতিবেদন ও আয়-ব্যয়ের হিসাব
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#68746C] sm:text-base">
                হিসাবকাল: {summary.period}। প্রতিটি অনুদান ও আবর্তনশীল কর্জে হাসানা তহবিলের স্বচ্ছ হিসাব সর্বসাধারণের জন্য উন্মুক্ত।
              </p>
            </div>
            <Button asChild variant="primary" size="md">
              <Link href="/donate">অনুদান প্রদান করুন</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {summaryCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="rounded-2xl border border-[#DCE5DF] bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#68746C]">{card.label}</span>
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.bg} ${card.accent}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <p className={`mt-3 text-xl font-extrabold tabular-nums sm:text-2xl ${card.accent}`}>
                    {card.value}
                  </p>
                </div>
              );
            })}
          </div>

          <FinancialLedgerClient items={ledger} />

          <div className="flex items-start gap-3 rounded-2xl border border-[#078747]/25 bg-[#F8FAF8] p-5 text-sm text-[#202923]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#078747]" aria-hidden="true" />
            <div>
              <p className="font-bold">অভ্যন্তরীণ নিরীক্ষা ও স্বচ্ছতা মন্তব্য</p>
              <p className="mt-1 text-[#68746C]">{summary.auditorNote}</p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
