"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "অনুসন্ধান করুন...",
  className,
  ariaLabel = "অনুসন্ধান",
}: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#68746C]"
        aria-hidden="true"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-white pr-9 pl-10 text-sm text-[#202923] placeholder:text-[#68746C] focus:border-[#078747] focus:outline-none"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="অনুসন্ধান মুছুন"
          className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#68746C] hover:bg-[#F3F6F4] hover:text-[#202923] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
