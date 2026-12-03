"use client";

import { ChevronDown } from "lucide-react";
import type { DonationFund } from "@/types/api";
import { cn } from "@/lib/utils/cn";

interface DonationFundSelectorProps {
  id: string;
  name: string;
  funds: DonationFund[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  disabled?: boolean;
  hasError?: boolean;
  describedBy?: string;
}

export function DonationFundSelector({
  id,
  name,
  funds,
  value,
  onChange,
  onBlur,
  disabled,
  hasError,
  describedBy,
}: DonationFundSelectorProps) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        disabled={disabled}
        required
        aria-invalid={hasError ? "true" : undefined}
        aria-describedby={describedBy}
        className={cn(
          "min-h-[48px] w-full appearance-none rounded-lg border bg-white px-4 py-3 pr-11 text-base text-[#202923] shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#078747] disabled:cursor-not-allowed disabled:bg-white/70",
          hasError
            ? "border-[#C62832] ring-1 ring-[#C62832]"
            : "border-[#064B36]/20 hover:border-[#078747]/50",
        )}
      >
        <option value="">অনুদান তহবিল নির্বাচন করুন</option>
        {funds.map((fund) => (
          <option key={fund.id} value={fund.id}>
            {fund.title}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3.5 h-5 w-5 -translate-y-1/2 text-[#064B36]"
        aria-hidden="true"
      />
    </div>
  );
}
