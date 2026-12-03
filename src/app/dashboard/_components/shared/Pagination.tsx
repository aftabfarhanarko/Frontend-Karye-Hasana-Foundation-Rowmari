"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { toBengaliDigits } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE5DF] px-4 py-3 text-xs text-[#68746C]">
      <p>
        মোট <span className="font-bold text-[#202923]">{toBengaliDigits(totalItems)}</span> টি আইটেমের মধ্যে পৃষ্ঠা{" "}
        <span className="font-bold text-[#202923]">{toBengaliDigits(currentPage)}</span> /{" "}
        {toBengaliDigits(totalPages)}
      </p>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          aria-label="পূর্ববর্তী পৃষ্ঠা"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#202923] hover:bg-[#F8FAF8] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={cn(
              "inline-flex h-8 min-w-[32px] items-center justify-center rounded-md border px-2 text-xs font-bold transition-colors cursor-pointer",
              page === currentPage
                ? "border-[#078747] bg-[#078747] text-white"
                : "border-[#DCE5DF] bg-white text-[#202923] hover:bg-[#F8FAF8]",
            )}
          >
            {toBengaliDigits(page)}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          aria-label="পরবর্তী পৃষ্ঠা"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#202923] hover:bg-[#F8FAF8] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
