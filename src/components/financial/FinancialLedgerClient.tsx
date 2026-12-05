"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import type { FinancialLedgerItem } from "@/types/api";
import {
  formatBdt,
  formatBengaliDate,
  toBengaliDigits,
} from "@/lib/utils/format";
import { calculateFinancialTotals } from "@/lib/financial-calculations";
import { cn } from "@/lib/utils/cn";

interface FinancialLedgerClientProps {
  items: FinancialLedgerItem[];
}

type FilterTab = "all" | "income" | "expense";

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: "all", label: "সকল হিসাব" },
  { key: "income", label: "আয়ের খাত" },
  { key: "expense", label: "ব্যয়ের খাত" },
];

export function FinancialLedgerClient({ items }: FinancialLedgerClientProps) {
  const [tab, setTab] = useState<FilterTab>("all");

  const filtered = items.filter((item) => (tab === "all" ? true : item.type === tab));
  const totals = calculateFinancialTotals(filtered);
  const netBalance = totals.income - totals.expense;

  return (
    <div className="border-y border-[#E7EBE7] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7EBE7] pb-4">
        <div>
          <h3 className="text-base font-semibold text-[#1F1F1F] sm:text-lg">
            আয়-ব্যয়ের বিস্তারিত খতিয়ান
          </h3>
          <p className="mt-0.5 text-xs text-[#647067]">
            তহবিল ও ভাউচার রেফারেন্স অনুযায়ী প্রদর্শিত নমুনা লেনদেন
          </p>
        </div>

        <div
          role="tablist"
          aria-label="হিসাব ফিল্টার"
          className="inline-flex rounded-[10px] border border-[#E7EBE7] p-1"
        >
          {FILTER_TABS.map((option) => (
            <button
              key={option.key}
              type="button"
              role="tab"
              aria-selected={tab === option.key}
              onClick={() => setTab(option.key)}
              className={cn(
                "cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                tab === option.key
                  ? "bg-[#780107] text-white"
                  : "text-[#333333] hover:text-[#1F1F1F]",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-y divide-[#E7EBE7] border-b border-[#E7EBE7] sm:grid-cols-4 sm:divide-y-0">
        <div className="py-3 pr-3 sm:px-4">
          <p className="text-[11px] text-[#647067]">ফিল্টারকৃত আয়</p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#028D47]">
            {formatBdt(totals.income)}
          </p>
        </div>
        <div className="py-3 pl-3 sm:px-4">
          <p className="text-[11px] text-[#647067]">ফিল্টারকৃত ব্যয়</p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#780107]">
            {formatBdt(totals.expense)}
          </p>
        </div>
        <div className="py-3 pr-3 sm:px-4">
          <p className="text-[11px] text-[#647067]">নিট পরিবর্তন</p>
          <p
            className={cn(
              "mt-0.5 text-sm font-semibold tabular-nums",
              netBalance >= 0 ? "text-[#028D47]" : "text-[#780107]",
            )}
          >
            {netBalance >= 0 ? "+" : "−"} {formatBdt(Math.abs(netBalance))}
          </p>
        </div>
        <div className="py-3 pl-3 sm:px-4">
          <p className="text-[11px] text-[#647067]">লেনদেনের সংখ্যা</p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#1F1F1F]">
            {toBengaliDigits(filtered.length)}
          </p>
        </div>
      </div>

      <div className="divide-y divide-[#E7EBE7]">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#647067]">
            এই ফিল্টারে কোনো লেনদেন পাওয়া যায়নি।
          </p>
        ) : (
          filtered.map((item) => {
            const isIncome = item.type === "income";
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7EBE7] bg-[#F8F9F7]",
                      isIncome ? "text-[#028D47]" : "text-[#780107]",
                    )}
                  >
                    {isIncome ? (
                      <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "text-xs font-semibold",
                          isIncome ? "text-[#028D47]" : "text-[#780107]",
                        )}
                      >
                        {item.category}
                      </span>
                      <span aria-hidden="true" className="text-[#E7EBE7]">
                        •
                      </span>
                      <span className="text-xs text-[#333333]">
                        {formatBengaliDate(item.date) ?? item.date}
                      </span>
                    </div>
                    <h4 className="mt-1 text-sm font-semibold text-[#1F1F1F] sm:text-base">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#333333]">
                      তহবিল: {item.fundName} • ভাউচার: {item.reference}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-dashed border-[#E7EBE7] pt-2 sm:block sm:border-0 sm:pt-0 sm:text-right">
                  <span className="text-xs text-[#333333] sm:hidden">
                    {isIncome ? "জমা" : "ব্যয়"}
                  </span>
                  <p
                    className={cn(
                      "text-base font-semibold tabular-nums sm:text-lg",
                      isIncome ? "text-[#028D47]" : "text-[#780107]",
                    )}
                  >
                    {isIncome ? "+" : "−"} {formatBdt(item.amount)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
