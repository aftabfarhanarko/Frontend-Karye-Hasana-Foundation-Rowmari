"use client";

import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import { cn } from "@/lib/utils/cn";

export function ToastContainer() {
  const toasts = useDashboardUiStore((s) => s.toasts);
  const dismissToast = useDashboardUiStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-[min(92vw,24rem)] flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex items-start gap-3 rounded-xl border bg-white p-3.5 shadow-lg",
            toast.variant === "success" && "border-[#078747]/35",
            toast.variant === "error" && "border-[#B91C1C]/35",
            toast.variant === "info" && "border-[#DCE5DF]",
          )}
        >
          {toast.variant === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#078747]" aria-hidden="true" />
          ) : toast.variant === "error" ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#078747]" aria-hidden="true" />
          )}

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#202923]">{toast.title}</p>
            {toast.description ? (
              <p className="mt-0.5 text-xs text-[#68746C]">{toast.description}</p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="নোটিফিকেশন বন্ধ করুন"
            className="rounded p-1 text-[#68746C] hover:bg-[#F3F6F4] hover:text-[#202923] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
