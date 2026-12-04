"use client";

import { RefreshCw } from "lucide-react";

export function OfflineRetryButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#780107] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5D0105] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#780107] cursor-pointer"
    >
      <RefreshCw className="h-4 w-4" aria-hidden="true" />
      <span>Try Again</span>
    </button>
  );
}
