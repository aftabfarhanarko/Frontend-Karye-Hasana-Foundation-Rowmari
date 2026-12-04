"use client";

import { useState } from "react";
import { CheckCircle2, Search } from "lucide-react";
import {
  DEMO_QARD_TRACKING_SAMPLES,
  type QardTrackingSampleMock,
} from "@/data/internal-pages.mock";
import { useUiStore } from "@/store/use-ui-store";
import { formatBdt } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

const TIMELINE_STEPS = [
  { step: 1, label: "আবেদন গৃহীত" },
  { step: 2, label: "প্রাথমিক পর্যালোচনা" },
  { step: 3, label: "মাঠ পর্যায়ে যাচাই" },
  { step: 4, label: "অনুমোদিত / সিদ্ধান্ত" },
  { step: 5, label: "নিষ্পন্ন ও হস্তান্তর" },
] as const;

export function QardTrackingClient() {
  const localApps = useUiStore((s) => s.qardApplications);
  const [inputCode, setInputCode] = useState("");
  const [result, setResult] = useState<QardTrackingSampleMock | null>(null);
  const [notFoundMsg, setNotFoundMsg] = useState<string | null>(null);

  const handleTrack = (codeOverride?: string) => {
    const query = (codeOverride ?? inputCode).trim().toLowerCase();
    setNotFoundMsg(null);
    if (!query) {
      setResult(null);
      setNotFoundMsg("অনুগ্রহ করে একটি ট্র্যাকিং নম্বর লিখুন (যেমন: QH-2026-101)।");
      return;
    }

    const fromLocal = localApps.find(
      (a) =>
        a.referenceCode.toLowerCase() === query ||
        a.mobileNumber.toLowerCase() === query,
    );
    if (fromLocal) {
      setResult({
        trackingCode: fromLocal.referenceCode,
        applicantName: fromLocal.applicantName,
        purpose: fromLocal.purposeCategory,
        amount: fromLocal.requestedAmount,
        currentStep: 2,
        statusLabel: fromLocal.status,
        updatedAt: fromLocal.submittedAt.slice(0, 10),
        note: "আপনার স্থানীয়ভাবে জমাকৃত নমুনা আবেদনটি প্রাথমিক পর্যালোচনায় রয়েছে।",
      });
      return;
    }

    const matchedSample = DEMO_QARD_TRACKING_SAMPLES.find(
      (s) => s.trackingCode.toLowerCase() === query,
    );
    if (matchedSample) {
      setResult(matchedSample);
      return;
    }

    setResult(null);
    setNotFoundMsg(
      "প্রদত্ত ট্র্যাকিং নম্বরে কোনো নমুনা রেকর্ড পাওয়া যায়নি। নমুনা দেখতে QH-2026-101 বা QH-2026-102 ব্যবহার করুন।",
    );
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleTrack();
        }}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value)}
          placeholder="ট্র্যাকিং নম্বর লিখুন (যেমন: QH-2026-101)"
          aria-label="আবেদন ট্র্যাকিং নম্বর"
          className="min-h-[46px] flex-1 rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2.5 text-sm text-[#1F1F1F] placeholder:text-[#333333]/75 focus-visible:outline-2 focus-visible:outline-[#780107] sm:text-base"
        />
        <button
          type="submit"
          className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>অবস্থা যাচাই করুন</span>
        </button>
      </form>

      {/* Sample Codes */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#333333]">
        <span>নমুনা ট্র্যাকিং কোড:</span>
        {DEMO_QARD_TRACKING_SAMPLES.map((sample) => (
          <button
            key={sample.trackingCode}
            type="button"
            onClick={() => {
              setInputCode(sample.trackingCode);
              handleTrack(sample.trackingCode);
            }}
            className="cursor-pointer rounded-md border border-[#E7EBE7] bg-[#F8F9F7] px-2.5 py-1 font-en font-semibold text-[#780107] hover:border-[#780107]"
          >
            {sample.trackingCode}
          </button>
        ))}
      </div>

      {notFoundMsg ? (
        <div
          role="status"
          className="rounded-[12px] border border-[#780107]/25 bg-[#F8F9F7] p-4 text-sm text-[#1F1F1F]"
        >
          {notFoundMsg}
        </div>
      ) : null}

      {result ? (
        <div className="rounded-[12px] border border-[#E7EBE7] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E7EBE7] pb-4">
            <div>
              <p className="font-en text-xs font-semibold text-[#333333]">
                {result.trackingCode}
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-[#1F1F1F]">
                {result.applicantName}
              </h3>
              <p className="text-xs text-[#333333]">
                খাত: {result.purpose} • পরিমাণ: {formatBdt(result.amount)}
              </p>
            </div>
            <span className="rounded-md border border-[#028D47]/25 bg-[#F8F9F7] px-3 py-1 text-xs font-semibold text-[#028D47]">
              {result.statusLabel}
            </span>
          </div>

          {/* 5-Step Status Timeline */}
          <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-5">
            {TIMELINE_STEPS.map((item) => {
              const done = item.step <= result.currentStep;
              return (
                <li
                  key={item.step}
                  className={cn(
                    "flex items-center gap-2 rounded-[10px] border p-2.5 text-xs sm:flex-col sm:text-center",
                    done
                      ? "border-[#028D47]/35 bg-[#F8F9F7] font-semibold text-[#1F1F1F]"
                      : "border-[#E7EBE7] bg-white text-[#333333]",
                  )}
                >
                  <CheckCircle2
                    className={cn(
                      "h-4 w-4 shrink-0",
                      done ? "text-[#028D47]" : "text-[#E7EBE7]",
                    )}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ol>

          <p className="mt-4 text-xs leading-relaxed text-[#333333]">{result.note}</p>
        </div>
      ) : null}
    </div>
  );
}
