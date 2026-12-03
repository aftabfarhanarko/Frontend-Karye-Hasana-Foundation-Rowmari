"use client";

import { Calendar, X } from "lucide-react";

interface DateRangePickerProps {
  fromDate: string;
  toDate: string;
  onFromDateChange: (val: string) => void;
  onToDateChange: (val: string) => void;
}

export function DateRangePicker({
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
}: DateRangePickerProps) {
  const hasValue = Boolean(fromDate || toDate);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative flex items-center">
        <Calendar
          className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#68746C]"
          aria-hidden="true"
        />
        <input
          type="date"
          value={fromDate}
          onChange={(e) => onFromDateChange(e.target.value)}
          aria-label="শুরুর তারিখ"
          className="h-10 rounded-lg border border-[#DCE5DF] bg-white pr-2.5 pl-8 text-xs text-[#202923] focus:border-[#078747] focus:outline-none sm:text-sm"
        />
      </div>
      <span className="text-xs font-medium text-[#68746C]">থেকে</span>
      <input
        type="date"
        value={toDate}
        onChange={(e) => onToDateChange(e.target.value)}
        aria-label="শেষ তারিখ"
        className="h-10 rounded-lg border border-[#DCE5DF] bg-white px-2.5 text-xs text-[#202923] focus:border-[#078747] focus:outline-none sm:text-sm"
      />
      {hasValue ? (
        <button
          type="button"
          onClick={() => {
            onFromDateChange("");
            onToDateChange("");
          }}
          aria-label="তারিখ ফিল্টার মুছুন"
          className="inline-flex h-10 items-center gap-1 rounded-lg border border-[#DCE5DF] bg-white px-2.5 text-xs font-semibold text-[#68746C] hover:bg-[#F8FAF8] hover:text-[#202923] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          <span>মুছুন</span>
        </button>
      ) : null}
    </div>
  );
}
