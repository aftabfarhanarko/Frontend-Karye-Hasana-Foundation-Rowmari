"use client";

import { Building2, Check, Copy, ListChecks, UserCheck } from "lucide-react";
import type { PaymentMethod } from "@/types/api";
import { useUiStore } from "@/store/use-ui-store";
import { Button } from "@/components/ui/Button";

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
      className="rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE5DF] pb-4">
        <div>
          <span className="inline-flex items-center rounded-md bg-[#790208]/10 px-3 py-1 text-xs font-semibold text-[#790208]">
            নির্বাচিত পেমেন্ট মাধ্যম
          </span>
          <h3 className="mt-2 text-lg font-extrabold text-[#032D23] sm:text-xl">
            {method.displayNameBn ?? method.name}
          </h3>
        </div>

        <Button
          type="button"
          variant={copied ? "green" : "softGreen"}
          size="sm"
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>কপি হয়েছে</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>নম্বর কপি করুন</span>
            </>
          )}
        </Button>
      </div>

      <div aria-live="polite" className="visually-hidden">
        {copied ? "অ্যাকাউন্ট নম্বর ক্লিপবোর্ডে কপি করা হয়েছে।" : ""}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[#790208]/25 bg-[#F8FAF8] p-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold text-[#68746C]">প্রাপক অ্যাকাউন্ট নম্বর</p>
          <p className="mt-1 font-mono text-lg font-extrabold tracking-wide text-[#032D23] sm:text-xl">
            {method.accountNumber}
          </p>
          {method.accountType ? (
            <p className="mt-0.5 text-xs text-[#68746C]">{method.accountType}</p>
          ) : null}
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#68746C]">
            <UserCheck className="h-3.5 w-3.5 text-[#790208]" aria-hidden="true" />
            <span>অ্যাকাউন্টের নাম</span>
          </p>
          <p className="mt-1 text-sm font-bold text-[#202923] sm:text-base">
            {method.accountHolder}
          </p>
        </div>

        {method.bankName ? (
          <div className="sm:col-span-2 grid grid-cols-1 gap-2 border-t border-[#DCE5DF] pt-3 text-xs text-[#202923] sm:grid-cols-3 sm:text-sm">
            <div className="flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-[#064B36]" aria-hidden="true" />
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
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#032D23]">
            <ListChecks className="h-4 w-4 text-[#790208]" aria-hidden="true" />
            <span>পেমেন্ট সম্পন্ন করার নির্দেশনা</span>
          </h4>
          <ol className="mt-3 space-y-2.5 text-sm text-[#202923]">
            {method.instructions.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#064B36]/10 text-xs font-bold text-[#064B36]">
                  {index + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
