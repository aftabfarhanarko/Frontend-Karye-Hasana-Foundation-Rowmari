"use client";

import { Building2, Check, Copy, ListChecks, UserCheck } from "lucide-react";
import type { PaymentMethod } from "@/types/api";
import { useUiStore } from "@/store/use-ui-store";
import { toBengaliDigits } from "@/lib/utils/format";

interface PaymentInstructionPanelProps {
  method: PaymentMethod;
}

export function PaymentInstructionPanel({ method }: PaymentInstructionPanelProps) {
  const copiedMethodId = useUiStore((s) => s.copiedMethodId);
  const setCopiedMethodId = useUiStore((s) => s.setCopiedMethodId);
  const copied = copiedMethodId === method.id;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(method.accountNumber);
      setCopiedMethodId(method.id);
      setTimeout(() => {
        if (useUiStore.getState().copiedMethodId === method.id) {
          setCopiedMethodId(null);
        }
      }, 2500);
    } catch {
      setCopiedMethodId(null);
    }
  };

  return (
    <section
      aria-label="পেমেন্ট নির্দেশনা"
      className="rounded-[12px] border border-[#E7EBE7] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7EBE7] pb-4">
        <div>
          <p className="font-en text-[11px] font-semibold uppercase tracking-[0.12em] text-[#028D47]">
            PAYMENT DETAILS
          </p>
          <h3 className="mt-0.5 text-[17px] font-semibold text-[#1F1F1F]">
            {method.displayNameBn ?? method.name}
          </h3>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[10px] border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
            copied
              ? "border-[#028D47] bg-[#028D47] text-white"
              : "border-[#028D47]/30 bg-[#028D47]/[0.07] text-[#027239] hover:bg-[#028D47] hover:text-white"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>কপি হয়েছে</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>নম্বর কপি করুন</span>
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" className="visually-hidden">
        {copied ? "অ্যাকাউন্ট নম্বর ক্লিপবোর্ডে কপি করা হয়েছে।" : ""}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] p-4 sm:grid-cols-2">
        <div>
          <p className="text-[11.5px] font-medium text-[#68736D]">প্রাপক অ্যাকাউন্ট নম্বর</p>
          <p className="mt-1 font-mono text-[19px] font-semibold tracking-wide text-[#780107] sm:text-[21px]">
            {method.accountNumber}
          </p>
          {method.accountType ? (
            <p className="mt-0.5 text-[12px] text-[#68736D]">{method.accountType}</p>
          ) : null}
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#68736D]">
            <UserCheck className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
            <span>অ্যাকাউন্টের নাম</span>
          </p>
          <p className="mt-1 text-[14px] font-semibold text-[#1F1F1F]">
            {method.accountHolder}
          </p>
        </div>

        {method.bankName ? (
          <div className="grid grid-cols-1 gap-2 border-t border-[#E7EBE7] pt-3 text-[12.5px] text-[#333333] sm:col-span-2 sm:grid-cols-3">
            <div className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
              <span>
                <strong>ব্যাংক:</strong> {method.bankName}
              </span>
            </div>
            {method.branchName ? (
              <div>
                <strong>শাখা:</strong> {method.branchName}
              </div>
            ) : null}
            {method.routingNumber ? (
              <div>
                <strong>রাউটিং:</strong> <span className="font-mono">{method.routingNumber}</span>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {method.instructions && method.instructions.length > 0 ? (
        <div className="mt-5">
          <h4 className="flex items-center gap-2 text-[13.5px] font-semibold text-[#1F1F1F]">
            <ListChecks className="h-4 w-4 text-[#780107]" aria-hidden="true" />
            <span>টাকা পাঠানোর সহজ নিয়ম</span>
          </h4>
          <ol className="mt-2.5 space-y-2 text-[13px] leading-relaxed text-[#333333]">
            {method.instructions.map((step, index) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E7EBE7] bg-[#F8F9F7] text-[11px] font-semibold text-[#780107]">
                  {toBengaliDigits(index + 1)}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
