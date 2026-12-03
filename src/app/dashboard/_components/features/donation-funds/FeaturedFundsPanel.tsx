"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import type { AdminDonationFund } from "@/app/dashboard/_types";
import { toBengaliDigits } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

interface FeaturedFundsPanelProps {
  featuredFunds: AdminDonationFund[];
  onMove: (id: string, direction: "up" | "down") => void;
}

export function FeaturedFundsPanel({ featuredFunds, onMove }: FeaturedFundsPanelProps) {
  const used = featuredFunds.length;

  return (
    <div className="rounded-xl border border-[#DCE5DF] bg-white p-4 shadow-2xs sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0F4F1] pb-3">
        <div>
          <h2 className="text-sm font-extrabold text-[#202923]">
            হোমপেজ ফিচার্ড তহবিল স্লট ও ক্রম ({toBengaliDigits(used)} / ৪ ব্যবহৃত)
          </h2>
          <p className="text-xs text-[#68746C]">
            হোমপেজে প্রদর্শিত ৪টি ফিচার্ড তহবিলের ক্রম এখান থেকে সহজেই পরিবর্তন করুন।
          </p>
        </div>
        <span
          className={cn(
            "rounded-md px-2.5 py-1 text-xs font-bold",
            used >= 4 ? "bg-[#FBF1D4] text-[#7A5400]" : "bg-[#DCF2E4] text-[#056B38]",
          )}
        >
          {used >= 4 ? "স্লট পূর্ণ (৪/৪)" : `${4 - used} টি স্লট খালি আছে`}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {featuredFunds.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#078747]">
                স্লট #{toBengaliDigits(idx + 1)}
              </p>
              <p className="truncate text-xs font-bold text-[#202923]">{item.nameBn}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => onMove(item.id, "up")}
                aria-label="উপরে নিন"
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#DCE5DF] bg-white text-[#202923] disabled:opacity-40 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={idx === featuredFunds.length - 1}
                onClick={() => onMove(item.id, "down")}
                aria-label="নিচে নিন"
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#DCE5DF] bg-white text-[#202923] disabled:opacity-40 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
