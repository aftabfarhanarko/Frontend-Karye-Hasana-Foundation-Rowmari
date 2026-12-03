"use client";

import { useState } from "react";
import { Building2, Check, Copy, ListChecks, UserCheck } from "lucide-react";
import type { PaymentMethod } from "@/types/api";
import { Button } from "@/components/ui/Button";

interface PaymentInstructionPanelProps {
  method: PaymentMethod;
}

export function PaymentInstructionPanel({ method }: PaymentInstructionPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(method.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="পেমেন্ট নির্দেশনা"
      className="rounded-2xl border border-[#078747]/25 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#dce5df] pb-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#078747]/10 px-3 py-1 text-xs font-semibold text-[#064B36]">
            নির্বাচিত পেমেন্ট মাধ্যম
          </span>
          <h3 className="mt-2 text-lg font-extrabold text-[#032D23] sm:text-xl">
            {method.displayNameBn ?? method.name}
          </h3>
        </div>

        <Button
          type="button"
          variant={copied ? "primary" : "softGreen"}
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

      {/* Live region announcing copy success to assistive tech */}
      <div aria-live="polite" className="visually-hidden">
        {copied ? "অ্যাকাউন্ট নম্বর ক্লিপবোর্ডে কপি করা হয়েছে।" : ""}
      </div>

      {/* Recipient Account Card */}
      <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[#E6B85C]/50 bg-[#E6B85C]/12 p-4 sm:grid-cols-2">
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
            <UserCheck className="h-3.5 w-3.5 text-[#078747]" aria-hidden="true" />
            <span>অ্যাকাউন্টের নাম</span>
          </p>
          <p className="mt-1 text-sm font-bold text-[#202923] sm:text-base">
            {method.accountHolder}
          </p>
        </div>

        {method.bankName ? (
          <div className="sm:col-span-2 border-t border-[#E6B85C]/40 pt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 text-[#202923]">
              <Building2 className="h-4 w-4 text-[#078747]" aria-hidden="true" />
              <span>
                <strong>ব্যাংক:</strong> {method.bankName}
              </span>
            </div>
            {method.branchName ? (
              <div className="text-[#202923]">
                <strong>শাখা:</strong> {method.branchName}
              </div>
            ) : null}
            {method.routingNumber ? (
              <div className="text-[#202923]">
                <strong>রাউটিং:</strong> <span className="font-mono">{method.routingNumber}</span>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Step-by-step Instructions */}
      {method.instructions && method.instructions.length > 0 ? (
        <div className="mt-5">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#032D23]">
            <ListChecks className="h-4 w-4 text-[#078747]" aria-hidden="true" />
            <span>পেমেন্ট সম্পন্ন করার নির্দেশনা</span>
          </h4>
          <ol className="mt-3 space-y-2.5 text-sm text-[#202923]">
            {method.instructions.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#078747]/12 text-xs font-bold text-[#064B36]">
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
