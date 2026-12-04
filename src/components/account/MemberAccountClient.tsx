"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  HandCoins,
  HeartHandshake,
  ReceiptText,
  Search,
  UserCheck,
} from "lucide-react";
import { useDonationStore } from "@/store/use-donation-store";
import { useUiStore } from "@/store/use-ui-store";
import { formatBdt, formatBengaliDate, normalizeDigits } from "@/lib/utils/format";

export function MemberAccountClient() {
  const receipt = useDonationStore((s) => s.receipt);
  const qardApplications = useUiStore((s) => s.qardApplications);
  const [lookupInput, setLookupInput] = useState("");
  const [lookupResult, setLookupResult] = useState<string | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeDigits(lookupInput).trim();
    if (!cleaned) {
      setLookupResult("অনুগ্রহ করে মোবাইল নম্বর অথবা রেফারেন্স নম্বর লিখুন।");
      return;
    }

    const matchedQard = qardApplications.find(
      (item) =>
        item.referenceCode.toLowerCase() === cleaned.toLowerCase() ||
        item.mobileNumber.includes(cleaned),
    );
    if (matchedQard) {
      setLookupResult(
        `আবেদন পাওয়া গেছে: ${matchedQard.applicantName} (${matchedQard.referenceCode}) — ${formatBdt(
          matchedQard.requestedAmount,
        )} [${matchedQard.status}]`,
      );
      return;
    }

    if (receipt?.referenceCode && receipt.referenceCode.toLowerCase() === cleaned.toLowerCase()) {
      setLookupResult(
        `অনুদান রশিদ পাওয়া গেছে: ${receipt.referenceCode} — ${formatBdt(receipt.amount)} (${receipt.status})`,
      );
      return;
    }

    setLookupResult(
      "নম্বরটি যাচাই করা হয়েছে। সরাসরি অনুদান রশিদ বা কর্জে হাসানা স্ট্যাটাস জানতে কার্যালয়ে যোগাযোগ করুন: +880 1700-000000।",
    );
  };

  return (
    <div className="space-y-8">
      {/* Lookup card */}
      <div className="rounded-[12px] border border-[#E7EBE7] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] text-[#780107]">
            <UserCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-[#1F1F1F]">
              দাতা রশিদ ও কর্জে হাসানা স্ট্যাটাস যাচাই
            </h2>
            <p className="text-xs text-[#333333] sm:text-sm">
              আপনার মোবাইল নম্বর অথবা রেফারেন্স কোড দিয়ে সাম্প্রতিক তথ্য যাচাই করুন
            </p>
          </div>
        </div>

        <form onSubmit={handleLookup} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={lookupInput}
            onChange={(e) => setLookupInput(e.target.value)}
            placeholder="যেমন: 017XXXXXXXX অথবা QH-2026-..."
            aria-label="মোবাইল নম্বর বা রেফারেন্স কোড"
            className="min-h-[48px] flex-1 rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2.5 text-base text-[#1F1F1F] focus-visible:outline-2 focus-visible:outline-[#780107]"
          />
          <button
            type="submit"
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>তথ্য খুঁজুন</span>
          </button>
        </form>

        {lookupResult ? (
          <div
            role="status"
            className="mt-4 flex items-start gap-2.5 rounded-[10px] border border-[#028D47]/25 bg-[#F8F9F7] p-4 text-sm font-medium text-[#1F1F1F]"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#028D47]" aria-hidden="true" />
            <span>{lookupResult}</span>
          </div>
        ) : null}
      </div>

      {/* Session summary cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-[12px] border border-[#E7EBE7] bg-white p-6">
          <div className="flex items-center justify-between gap-2 border-b border-[#E7EBE7] pb-3">
            <div className="flex items-center gap-2 text-[#780107]">
              <ReceiptText className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-[#1F1F1F]">সাম্প্রতিক অনুদান রশিদ</h3>
            </div>
            <Link href="/donate" className="text-xs font-semibold text-[#780107] hover:underline">
              নতুন অনুদান দিন
            </Link>
          </div>

          {receipt ? (
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#333333]">রেফারেন্স নম্বর</span>
                <span className="font-mono font-semibold text-[#780107]">
                  {receipt.referenceCode ?? receipt.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#333333]">তহবিল</span>
                <span className="font-semibold text-[#1F1F1F]">
                  {receipt.donationFundTitle ?? "সাধারণ তহবিল"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#333333]">পরিমাণ</span>
                <span className="font-semibold text-[#028D47]">{formatBdt(receipt.amount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#333333]">তারিখ</span>
                <span className="text-[#1F1F1F]">
                  {formatBengaliDate(receipt.submittedAt) ?? receipt.submittedAt}
                </span>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] p-5 text-center">
              <HeartHandshake className="mx-auto h-8 w-8 text-[#780107]/75" aria-hidden="true" />
              <p className="mt-2 text-sm text-[#333333]">
                এই সেশনে এখনো কোনো অনুদান রশিদ সংরক্ষিত নেই।
              </p>
              <div className="mt-4">
                <Link
                  href="/donate"
                  className="inline-flex min-h-[40px] items-center rounded-[10px] bg-[#780107] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5D0105]"
                >
                  অনুদান প্রদান করুন
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-[12px] border border-[#E7EBE7] bg-white p-6">
          <div className="flex items-center justify-between gap-2 border-b border-[#E7EBE7] pb-3">
            <div className="flex items-center gap-2 text-[#028D47]">
              <HandCoins className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-[#1F1F1F]">কর্জে হাসানা আবেদন তালিকা</h3>
            </div>
            <Link href="/qard-hasana" className="text-xs font-semibold text-[#780107] hover:underline">
              আবেদন করুন
            </Link>
          </div>

          {qardApplications.length > 0 ? (
            <ul className="mt-4 divide-y divide-[#E7EBE7] text-sm">
              {qardApplications.map((app) => (
                <li key={app.referenceCode} className="py-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1F1F1F]">{app.applicantName}</span>
                    <span className="rounded-md border border-[#E7EBE7] bg-[#F8F9F7] px-2 py-0.5 text-xs font-semibold text-[#028D47]">
                      {app.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#333333]">
                    কোড: <span className="font-mono font-semibold">{app.referenceCode}</span> •{" "}
                    {app.purposeCategory} • {formatBdt(app.requestedAmount)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-5 rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] p-5 text-center">
              <HandCoins className="mx-auto h-8 w-8 text-[#028D47]/75" aria-hidden="true" />
              <p className="mt-2 text-sm text-[#333333]">
                এই সেশনে এখনো কোনো কর্জে হাসানা আবেদন জমা দেওয়া হয়নি।
              </p>
              <div className="mt-4">
                <Link
                  href="/qard-hasana"
                  className="inline-flex min-h-[40px] items-center rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2 text-sm font-semibold text-[#780107] hover:border-[#780107]"
                >
                  কর্জে হাসানার আবেদন করুন
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
