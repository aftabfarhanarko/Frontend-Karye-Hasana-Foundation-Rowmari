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
    <div className="rounded-2xl border border-[#DCE5DF] bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE5DF] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#078747]/12 text-[#078747]">
            <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#202923] sm:text-xl">
              আয়-ব্যয়ের বিস্তারিত হিসাব তালিকা
            </h2>
            <p className="text-xs text-[#68746C]">
              তহবিল ও ভাউচার রেফারেন্স অনুযায়ী সাম্প্রতিক অনুমোদিত লেনদেন
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="হিসাব ফিল্টার"
          className="inline-flex rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-1"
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
                "rounded-md px-3 py-1.5 text-xs font-bold transition-colors sm:text-sm cursor-pointer",
                tab === option.key
                  ? "bg-[#078747] text-white shadow-2xs"
                  : "text-[#68746C] hover:text-[#202923]",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop & Mobile clean responsive cards/list */}
      <div className="mt-5 divide-y divide-[#DCE5DF]">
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
                    "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                    isIncome
                      ? "bg-[#078747]/12 text-[#078747]"
                      : "bg-[#790208]/10 text-[#790208]",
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
                        "rounded px-2 py-0.5 text-[11px] font-bold",
                        isIncome
                          ? "bg-[#078747]/12 text-[#078747]"
                          : "bg-[#790208]/10 text-[#790208]",
                      )}
                    >
                      {item.category}
                    </span>
                    <span className="text-xs text-[#68746C]">
                      {formatBengaliDate(item.date) ?? item.date}
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-[#202923] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#68746C]">
                    তহবিল: {item.fundName} • ভাউচার: {item.reference}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-dashed border-[#DCE5DF] pt-2 sm:block sm:border-0 sm:pt-0 sm:text-right">
                <span className="text-xs text-[#68746C] sm:hidden">
                  {isIncome ? "জমা" : "ব্যয়"}
                </span>
                <p
                  className={cn(
                    "text-base font-extrabold tabular-nums sm:text-lg",
                    isIncome ? "text-[#078747]" : "text-[#790208]",
                  )}
                >
                  {isIncome ? "+" : "-"} {formatBdt(item.amount)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
