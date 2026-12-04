"use client";

import { Building2, CheckCircle2, Smartphone } from "lucide-react";
import type { PaymentMethod } from "@/types/api";
import { cn } from "@/lib/utils/cn";

interface PaymentMethodCardProps {
  method: PaymentMethod;
  selected: boolean;
  onSelect: (method: PaymentMethod) => void;
}

const METHOD_BADGES: Record<string, string> = {
  bkash: "bg-[#E2136E]/[0.08] text-[#C2105D] border-[#E2136E]/20",
  nagad: "bg-[#F15A22]/[0.08] text-[#C94312] border-[#F15A22]/20",
  rocket: "bg-[#8C3494]/[0.08] text-[#7A2B82] border-[#8C3494]/20",
  bank_transfer: "bg-[#028D47]/[0.08] text-[#027239] border-[#028D47]/20",
};

export function PaymentMethodCard({
  method,
  selected,
  onSelect,
}: PaymentMethodCardProps) {
  const badgeClass =
    METHOD_BADGES[method.code] ?? "bg-[#028D47]/[0.08] text-[#027239] border-[#028D47]/20";
  const isBank = method.code === "bank_transfer";

  return (
    <button
      type="button"
      onClick={() => onSelect(method)}
      aria-pressed={selected}
      className={cn(
        "flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-3 rounded-[12px] border p-3.5 text-left transition-colors",
        selected
          ? "border-[#780107] bg-[#780107]/[0.03]"
          : "border-[#E7EBE7] bg-white hover:border-[#780107]/40 hover:bg-[#F8F9F7]",
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border",
            badgeClass,
          )}
        >
          {isBank ? (
            <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
          ) : (
            <Smartphone className="h-4.5 w-4.5" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate text-[14.5px] font-semibold text-[#1F1F1F]">
            {method.displayNameBn ?? method.name}
          </p>
          {method.accountType ? (
            <p className="truncate text-[12px] text-[#68736D]">{method.accountType}</p>
          ) : null}
        </div>
      </div>

      {selected ? (
        <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#780107]" aria-hidden="true" />
      ) : (
        <span
          aria-hidden="true"
          className="h-4.5 w-4.5 shrink-0 rounded-full border border-[#D4DCD4]"
        />
      )}
    </button>
  );
}
