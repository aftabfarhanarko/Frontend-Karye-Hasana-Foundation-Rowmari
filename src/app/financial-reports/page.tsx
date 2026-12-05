import type { Metadata } from "next";
import Link from "next/link";
import { getFinancialLedger, getFinancialSummary } from "@/lib/data";
import {
  calculateFinancialTotals,
  calculateFinancialTotalsByFund,
} from "@/lib/financial-calculations";
import { formatBdt, toBengaliDigits } from "@/lib/utils/format";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { FinancialLedgerClient } from "@/components/financial/FinancialLedgerClient";

export const metadata: Metadata = {
  title: "আর্থিক স্বচ্ছতা ও জবাবদিহিতা",
  description:
    "নমুনা খতিয়ানের মোট আয়, ব্যয়, নিট পরিবর্তন ও তহবিলভিত্তিক হিসাবের স্বয়ংক্রিয় সারাংশ।",
  alternates: { canonical: "/financial-reports" },
};

export default function FinancialReportsPage() {
  const summary = getFinancialSummary();
  const ledger = getFinancialLedger();
  const totals = calculateFinancialTotals(ledger);
  const fundTotals = calculateFinancialTotalsByFund(ledger);
  const netBalance = totals.income - totals.expense;
  const adminExpenses = ledger.reduce(
    (amount, item) =>
      item.type === "expense" && item.category === "প্রাতিষ্ঠানিক ও মাঠ সমন্বয় ব্যয়"
        ? amount + item.amount
        : amount,
    0,
  );
  const adminExpenseRate =
    totals.expense > 0 ? (adminExpenses / totals.expense) * 100 : 0;

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "আর্থিক স্বচ্ছতা ও জবাবদিহিতা" }]}
        eyebrow="FINANCIAL TRANSPARENCY"
        title="আর্থিক স্বচ্ছতা ও জবাবদিহিতা"
        description={`নমুনা হিসাবকাল: ${summary.period}। নিচের আয়-ব্যয় ও তহবিলভিত্তিক সারাংশ প্রদর্শিত খতিয়ান থেকে স্বয়ংক্রিয়ভাবে গণনা করা হয়েছে।`}
        compactMobile
        action={
          <Link
            href="/donate"
            className="inline-flex min-h-[42px] items-center rounded-[10px] border border-[#E7EBE7] bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
          >
            অনুদান প্রদান করুন
          </Link>
        }
      />

      <section className="border-b border-[#E7EBE7] bg-white py-6 sm:py-10">
        <div className="mx-auto max-w-[1240px] space-y-5 px-4 sm:space-y-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 border-y border-[#E7EBE7] py-1 lg:grid-cols-4">
            <div className="min-w-0 py-3 sm:px-2 sm:py-4">
              <p className="text-xs font-semibold text-[#647067]">নমুনা খতিয়ানের মোট আয়</p>
              <p className="mt-1 text-lg font-semibold tabular-nums text-[#028D47] sm:text-xl">
                {formatBdt(totals.income)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#647067] sm:text-xs">
                {toBengaliDigits(totals.incomeCount)}টি আয় লেনদেন
              </p>
            </div>
            <div className="min-w-0 py-3 sm:px-2 sm:py-4">
              <p className="text-xs font-semibold text-[#647067]">নমুনা খতিয়ানের মোট ব্যয়</p>
              <p className="mt-1 text-lg font-semibold tabular-nums text-[#780107] sm:text-xl">
                {formatBdt(totals.expense)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#647067] sm:text-xs">
                {toBengaliDigits(totals.expenseCount)}টি ব্যয় লেনদেন
              </p>
            </div>
            <div className="min-w-0 py-3 sm:px-2 sm:py-4">
              <p className="text-xs font-semibold text-[#647067]">নিট পরিবর্তন (আয় − ব্যয়)</p>
              <p
                className={`mt-1 text-lg font-semibold tabular-nums sm:text-xl ${
                  netBalance >= 0 ? "text-[#028D47]" : "text-[#780107]"
                }`}
              >
                {netBalance >= 0 ? "+" : "−"} {formatBdt(Math.abs(netBalance))}
              </p>
              <p className="mt-0.5 text-[11px] text-[#647067] sm:text-xs">প্রদর্শিত লেনদেন অনুযায়ী</p>
            </div>
            <div className="min-w-0 py-3 sm:px-2 sm:py-4">
              <p className="text-xs font-semibold text-[#647067]">পরিচালন ব্যয়ের হার</p>
              <p className="mt-1 text-lg font-semibold tabular-nums text-[#1F1F1F] sm:text-xl">
                {toBengaliDigits(adminExpenseRate.toFixed(1))}%
              </p>
              <p className="mt-0.5 text-[11px] text-[#647067] sm:text-xs">মোট ব্যয়ের তুলনায়</p>
            </div>
          </div>

          <div>
            <SectionHeader
              label="FUND CALCULATIONS"
              heading="তহবিলভিত্তিক আয়-ব্যয়"
              subtitle="প্রতিটি তহবিলের মোট আয়, ব্যয় ও খতিয়ানের নিট পরিবর্তন একই লেনদেন থেকে হিসাব করা হয়েছে।"
            />
            <div className="mt-3 divide-y divide-[#E7EBE7] border-y border-[#E7EBE7] sm:mt-4">
              {fundTotals.map((fund) => {
                const fundNet = fund.income - fund.expense;
                return (
                  <div
                    key={fund.fundName}
                    className="grid grid-cols-2 gap-x-3 gap-y-2 py-3 sm:grid-cols-4 sm:items-center sm:gap-4 sm:py-4"
                  >
                    <h3 className="col-span-2 min-w-0 text-sm font-semibold text-[#1F1F1F] sm:col-span-1">
                      {fund.fundName}
                    </h3>
                    <div>
                      <p className="text-[11px] text-[#647067]">আয়</p>
                      <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#028D47]">
                        {formatBdt(fund.income)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#647067]">ব্যয়</p>
                      <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#780107]">
                        {formatBdt(fund.expense)}
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <p className="text-[11px] text-[#647067]">নিট পরিবর্তন</p>
                      <p
                        className={`mt-0.5 text-sm font-semibold tabular-nums sm:whitespace-nowrap ${
                          fundNet >= 0 ? "text-[#028D47]" : "text-[#780107]"
                        }`}
                      >
                        {fundNet >= 0 ? "+" : "−"} {formatBdt(Math.abs(fundNet))}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <FinancialLedgerClient items={ledger} />

          <div className="border-t border-[#E7EBE7] pt-4 text-xs leading-relaxed text-[#333333] sm:text-sm">
            <span className="font-semibold text-[#1F1F1F]">তথ্য-নোট:</span>{" "}
            প্রদর্শিত লেনদেন ও হিসাবগুলো নমুনা; এগুলো বাস্তব নিরীক্ষিত হিসাব বা বর্তমান তহবিলের স্থিতি নয়।
            কর্জে হাসানা কিস্তি আদায়ের হার দেখানো হয়নি, কারণ বকেয়া/প্রাপ্য কিস্তির তথ্য এই খতিয়ানে নেই।
          </div>
        </div>
      </section>
    </div>
  );
}
