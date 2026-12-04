import type { Metadata } from "next";
import Link from "next/link";
import { getFinancialLedger, getFinancialSummary } from "@/lib/data";
import { formatBdt } from "@/lib/utils/format";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { FinancialLedgerClient } from "@/components/financial/FinancialLedgerClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "আর্থিক স্বচ্ছতা ও জবাবদিহিতা",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর স্বচ্ছ আয়-ব্যয়ের হিসাব, ফান্ড ক ও ফান্ড খ পৃথক খতিয়ান এবং নিরীক্ষিত প্রতিবেদন।",
  alternates: { canonical: "/financial-reports" },
};

export default function FinancialReportsPage() {
  const summary = getFinancialSummary();
  const ledger = getFinancialLedger();

  const metrics = [
    {
      label: "মোট প্রাপ্ত আয় ও অনুদান (নমুনা)",
      value: formatBdt(summary.totalIncome),
      tone: "text-[#028D47]",
    },
    {
      label: "মোট মানবিক বিতরণ ও ব্যয় (নমুনা)",
      value: formatBdt(summary.totalDisbursed),
      tone: "text-[#780107]",
    },
    {
      label: "বর্তমান তহবিল স্থিতি (নমুনা)",
      value: formatBdt(summary.closingBalance),
      tone: "text-[#1F1F1F]",
    },
    {
      label: "কিস্তি ফেরত হার / পরিচালনা ব্যয়",
      value: `${summary.qardRecoveryRate} / ${summary.adminExpenseRatio}`,
      tone: "text-[#028D47]",
    },
  ];

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "আর্থিক স্বচ্ছতা ও জবাবদিহিতা" }]}
        eyebrow="FINANCIAL TRANSPARENCY"
        title="আর্থিক স্বচ্ছতা ও জবাবদিহিতা"
        description={`নমুনা হিসাবকাল: ${summary.period}। প্রতিটি অনুদান ও আবর্তনশীল কর্জে হাসানা তহবিলের পৃথক হিসাব সর্বসাধারণের জন্য উন্মুক্ত।`}
        action={
          <Link
            href="/donate"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
          >
            অনুদান প্রদান করুন
          </Link>
        }
      />

      {/* Financial Summary + Separate Fund A / Fund B */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] space-y-10 px-5 sm:px-6 lg:px-8">
          {/* 4-Column Horizontal Metrics */}
          <div className="grid grid-cols-2 border-y border-[#E7EBE7] lg:grid-cols-4">
            {metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`px-3 py-6 sm:px-6 ${
                  idx % 2 === 0 ? "border-r border-[#E7EBE7]" : "lg:border-r lg:last:border-r-0"
                } ${idx >= 2 ? "border-t border-[#E7EBE7] lg:border-t-0" : ""}`}
              >
                <p className="text-xs font-semibold text-[#333333]">{metric.label}</p>
                <p
                  className={`mt-2.5 text-[22px] font-semibold tracking-tight tabular-nums sm:text-[28px] ${metric.tone}`}
                >
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Fund A vs Fund B Separate Accounting */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-[12px] border border-[#E7EBE7] bg-white p-6">
              <p className="font-en text-xs font-semibold uppercase tracking-[0.12em] text-[#780107]">
                FUND A — PERMANENT HUMANITARIAN DONATIONS
              </p>
              <h2 className="mt-1.5 text-[19px] font-semibold text-[#1F1F1F]">
                ফান্ড ক: স্থায়ী মানবিক ও ত্রাণ তহবিল
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]">
                খাদ্য, চিকিৎসা, শীতবস্ত্র, শিক্ষা বৃত্তি ও জরুরি ত্রাণ খাতের প্রাপ্ত অনুদান ও সরাসরি ব্যয় এই পৃথক খতিয়ানে হিসাব করা হয়।
              </p>
            </div>

            <div className="rounded-[12px] border border-[#E7EBE7] bg-white p-6">
              <p className="font-en text-xs font-semibold uppercase tracking-[0.12em] text-[#028D47]">
                FUND B — REVOLVING QARD HASANAH CAPITAL
              </p>
              <h2 className="mt-1.5 text-[19px] font-semibold text-[#1F1F1F]">
                ফান্ড খ: আবর্তনশীল কর্জে হাসানা মূলধন
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]">
                ক্ষুদ্র উদ্যোক্তা ও কর্মসংস্থানের জন্য প্রদত্ত ০% সুদমুক্ত পুঁজি এবং কিস্তি ফেরত অর্থ সম্পূর্ণ আলাদা খতিয়ানে সংরক্ষণ করা হয়।
              </p>
            </div>
          </div>

          {/* Financial Ledger */}
          <div>
            <SectionHeader
              label="ACCOUNTING LEDGER (SAMPLE)"
              heading="আয়-ব্যয়ের বিস্তারিত খতিয়ান"
              subtitle="তহবিল ও ভাউচার রেফারেন্স অনুযায়ী প্রদর্শিত নমুনা লেনদেন।"
            />
            <div className="mt-6">
              <FinancialLedgerClient items={ledger} />
            </div>
          </div>

          <div className="border-t border-[#E7EBE7] pt-5 text-xs leading-relaxed text-[#333333] sm:text-sm">
            <span className="font-semibold text-[#1F1F1F]">
              নিরীক্ষা ও স্বচ্ছতা মন্তব্য:
            </span>{" "}
            {summary.auditorNote} (এখানে প্রদর্শিত সংখ্যাগুলো ডেমোনস্ট্রেশন/নমুনা হিসেবে উপস্থাপিত।)
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
