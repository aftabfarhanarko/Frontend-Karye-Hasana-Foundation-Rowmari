import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function dashboardInputClass(hasError = false) {
  return cn(
    "h-10 w-full rounded-lg border bg-[#F8FAF8] px-3 text-sm text-[#202923] transition-colors focus:border-[#078747] focus:bg-white focus:outline-none",
    hasError ? "border-[#B91C1C]" : "border-[#DCE5DF]",
  );
}

export function dashboardTextareaClass(hasError = false) {
  return cn(
    "w-full rounded-lg border bg-[#F8FAF8] p-3 text-sm text-[#202923] transition-colors focus:border-[#078747] focus:bg-white focus:outline-none",
    hasError ? "border-[#B91C1C]" : "border-[#DCE5DF]",
  );
}

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  label,
  required = false,
  error,
  hint,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-bold text-[#202923]">
        {label} {required ? <span className="text-[#B91C1C]">*</span> : null}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1 text-xs font-semibold text-[#B91C1C]">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1 text-[11px] text-[#68746C]">{hint}</p>
      ) : null}
    </div>
  );
}
