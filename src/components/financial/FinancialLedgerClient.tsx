"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, FileSpreadsheet } from "lucide-react";
import type { FinancialLedgerItem } from "@/types/api";
import { formatBdt, formatBengaliDate } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

interface FinancialLedgerClientProps {
  items: FinancialLedgerItem[];
}

type FilterTab = "all" | "income" | "expense";

export function FinancialLedgerClient({ items }: FinancialLedgerClientProps) {
  const [tab, setTab] = useState<FilterTab>("all");

  const filtered = items.filter((item) => (tab === "all" ? true : item.type === tab));

  return (
    <div className="rounded-[12px] border border-[#E7EBE7] bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7EBE7] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] text-[#780107]">
            <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#1F1F1F] sm:text-xl">
              আয়-ব্যয়ের বিস্তারিত হিসাব তালিকা
            </h3>
            <p className="text-xs text-[#333333]">
              তহবিল ও ভাউচার রেফারেন্স অনুযায়ী প্রদর্শিত লেনদেন (নমুনা)
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="হিসাব ফিল্টার"
          className="inline-flex rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] p-1"
        >
          {[
            { key: "all", label: "সকল হিসাব" },
            { key: "income", label: "আয়ের খাত" },
            { key: "expense", label: "ব্যয়ের খাত" },
          ].map((option) => (
            <button
              key={option.key}
              type="button"
              role="tab"
              aria-selected={tab === option.key}
              onClick={() => setTab(option.key as FilterTab)}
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

      {/* Desktop & Mobile clean responsive ledger */}
      <div className="mt-4 divide-y divide-[#E7EBE7]">
        {filtered.map((item) => {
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
                    <span aria-hidden="true" className="text-[#E7EBE7]">•</span>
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
        })}
      </div>
    </div>
  );
}
