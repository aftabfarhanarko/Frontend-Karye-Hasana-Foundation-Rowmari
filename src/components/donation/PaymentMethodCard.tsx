"use client";

import { Building2, CheckCircle2, Smartphone } from "lucide-react";
import type { PaymentMethod } from "@/types/api";
import { cn } from "@/lib/utils/cn";

interface PaymentMethodCardProps {
  method: PaymentMethod;
  selected: boolean;
  onSelect: (method: PaymentMethod) => void;
}

const METHOD_ACCENTS: Record<string, { badge: string; ring: string }> = {
  bkash: {
    badge: "bg-[#E2136E]/10 text-[#E2136E] border-[#E2136E]/30",
    ring: "border-[#078747] bg-[#078747]/[0.06] ring-2 ring-[#078747]/30",
  },
  nagad: {
    badge: "bg-[#F15A22]/10 text-[#d84a16] border-[#F15A22]/30",
    ring: "border-[#078747] bg-[#078747]/[0.06] ring-2 ring-[#078747]/30",
  },
  rocket: {
    badge: "bg-[#8C3494]/10 text-[#8C3494] border-[#8C3494]/30",
    ring: "border-[#078747] bg-[#078747]/[0.06] ring-2 ring-[#078747]/30",
  },
  bank_transfer: {
    badge: "bg-[#064B36]/10 text-[#064B36] border-[#064B36]/30",
    ring: "border-[#078747] bg-[#078747]/[0.06] ring-2 ring-[#078747]/30",
  },
};

export function PaymentMethodCard({
  method,
  selected,
  onSelect,
}: PaymentMethodCardProps) {
  const accent = METHOD_ACCENTS[method.code] ?? {
    badge: "bg-[#078747]/10 text-[#064B36] border-[#078747]/25",
    ring: "border-[#078747] bg-[#078747]/[0.06] ring-2 ring-[#078747]/30",
  };
  const isBank = method.code === "bank_transfer";

  return (
    <button
      type="button"
      onClick={() => onSelect(method)}
      aria-pressed={selected}
      className={cn(
        "flex min-h-[72px] w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all cursor-pointer",
        selected
          ? accent.ring
          : "border-[#dce5df] bg-white hover:border-[#078747]/45 hover:bg-[#F8FAF8]",
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
            accent.badge,
          )}
        >
          {isBank ? (
            <Building2 className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#032D23] sm:text-base">
            {method.displayNameBn ?? method.name}
          </p>
          {method.accountType ? (
            <p className="truncate text-xs text-[#68746C]">{method.accountType}</p>
          ) : null}
        </div>
      </div>

      {selected ? (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#078747]" aria-hidden="true" />
      ) : (
        <span
          aria-hidden="true"
          className="h-5 w-5 shrink-0 rounded-full border-2 border-[#dce5df]"
        />
      )}
    </button>
  );
}
