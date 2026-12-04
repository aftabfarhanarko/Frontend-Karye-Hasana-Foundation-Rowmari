"use client";

import Link from "next/link";
import { Clock, HeartHandshake, Home, ShieldAlert } from "lucide-react";
import { useHasMounted } from "@/hooks/use-has-mounted";
import { useDonationStore } from "@/store/use-donation-store";
import { formatBdt, formatBengaliDate } from "@/lib/utils/format";

export function DonationSuccessClient() {
  const hasMounted = useHasMounted();
  const storedReceipt = useDonationStore((s) => s.receipt);
  const receipt = hasMounted ? storedReceipt : null;

  if (!hasMounted) {
    return (
      <div className="mx-auto max-w-2xl rounded-[12px] border border-[#E7EBE7] bg-white p-8 text-center">
        <p className="text-sm text-[#333333]">তথ্য লোড হচ্ছে...</p>
      </div>
    );
  }

  const submittedDate = formatBengaliDate(receipt?.submittedAt);

  return (
    <div className="mx-auto max-w-2xl rounded-[14px] border border-[#E7EBE7] bg-white p-6 sm:p-10">
      <div className="border-b border-[#E7EBE7] pb-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E7EBE7] bg-[#F8F9F7] text-[#780107]">
          <Clock className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-semibold text-[#028D47]">
          প্রশাসনিক যাচাইয়ের জন্য অপেক্ষমাণ (Demo Confirmation)
        </p>
        <h1 className="mt-1.5 text-[24px] font-semibold text-[#1F1F1F] sm:text-[28px]">
          আপনার অনুদান তথ্য গৃহীত হয়েছে
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#333333]">
          {receipt?.message ??
            "আপনার প্রদত্ত ট্রানজেকশন তথ্য স্থানীয় ডেমোনস্ট্রেশন মোডে সংরক্ষিত হয়েছে।"}
        </p>
      </div>

      <div className="mt-6">
        {receipt ? (
          <dl className="divide-y divide-[#E7EBE7] border-y border-[#E7EBE7]">
            {receipt.referenceCode ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#333333]">রেফারেন্স নম্বর</dt>
                <dd className="font-mono font-semibold text-[#1F1F1F]">
                  {receipt.referenceCode}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-medium text-[#333333]">তহবিল</dt>
              <dd className="text-right font-semibold text-[#1F1F1F]">
                {receipt.donationFundTitle ?? "সাধারণ অনুদান তহবিল"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-medium text-[#333333]">অনুদানের পরিমাণ</dt>
              <dd className="text-lg font-semibold text-[#780107] tabular-nums">
                {formatBdt(receipt.amount)}
              </dd>
            </div>
            {receipt.paymentMethodName ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#333333]">পেমেন্ট মাধ্যম</dt>
                <dd className="font-semibold text-[#1F1F1F]">
                  {receipt.paymentMethodName}
                </dd>
              </div>
            ) : null}
            {receipt.mobileNumberMasked ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#333333]">মোবাইল নম্বর</dt>
                <dd className="font-mono font-semibold text-[#1F1F1F]">
                  {receipt.mobileNumberMasked}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-medium text-[#333333]">বর্তমান অবস্থা</dt>
              <dd className="inline-flex items-center gap-1.5 rounded-md border border-[#028D47]/25 bg-[#F8F9F7] px-3 py-1 text-xs font-semibold text-[#028D47]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>যাচাই অপেক্ষমাণ</span>
              </dd>
            </div>
            {submittedDate ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#333333]">জমাদানের তারিখ</dt>
                <dd className="font-medium text-[#1F1F1F]">{submittedDate}</dd>
              </div>
            ) : null}
          </dl>
        ) : (
          <div className="flex items-start gap-3 rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] p-4 text-sm text-[#1F1F1F]">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#780107]" aria-hidden="true" />
            <p>
              সাম্প্রতিক কোনো অনুদান রশিদ পাওয়া যায়নি। নতুন অনুদান প্রদান করতে নিচের বাটনে ক্লিক করুন।
            </p>
          </div>
        )}

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-white px-5 py-2.5 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>হোমপেজে ফিরুন</span>
          </Link>
          <Link
            href="/donate"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
          >
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            <span>আরেকটি অনুদান দিন</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
