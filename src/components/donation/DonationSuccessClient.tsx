"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, HeartHandshake, Home, ShieldAlert } from "lucide-react";
import { readDonationReceipt } from "@/lib/donation-store";
import { formatBdt, formatBengaliDate } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";

const emptySubscribe = () => () => {};

export function DonationSuccessClient() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const receipt = isClient ? readDonationReceipt() : null;

  if (!isClient) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#dce5df] bg-white p-8 text-center">
        <p className="text-sm text-[#68746C]">তথ্য লোড হচ্ছে...</p>
      </div>
    );
  }

  const submittedDate = formatBengaliDate(receipt?.submittedAt);

  return (
    <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#dce5df] bg-white shadow-sm">
      <div className="bg-[#064B36] px-6 py-8 text-center text-white sm:px-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6B85C] text-[#032D23] shadow-md">
          <Clock className="h-8 w-8" aria-hidden="true" />
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-[#E6B85C]">
          প্রশাসনিক যাচাইয়ের জন্য অপেক্ষমাণ (Pending Verification)
        </span>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          আপনার অনুদান তথ্য গৃহীত হয়েছে
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-white/85">
          {receipt?.message ??
            "আপনার প্রদত্ত ট্রানজেকশন তথ্য সফলভাবে জমা হয়েছে। ফাউন্ডেশনের প্রশাসনিক টিম পেমেন্ট যাচাই সম্পন্ন করার পর অনুদানটি চূড়ান্তভাবে অনুমোদিত হবে।"}
        </p>
      </div>

      <div className="p-6 sm:p-8">
        {receipt ? (
          <dl className="divide-y divide-[#dce5df] rounded-2xl border border-[#dce5df] bg-[#F8FAF8] px-5">
            {receipt.referenceCode ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#68746C]">রেফারেন্স নম্বর</dt>
                <dd className="font-mono font-extrabold text-[#032D23]">
                  {receipt.referenceCode}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-medium text-[#68746C]">তহবিল</dt>
              <dd className="text-right font-bold text-[#032D23]">
                {receipt.donationFundTitle ?? "সাধারণ অনুদান তহবিল"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-medium text-[#68746C]">অনুদানের পরিমাণ</dt>
              <dd className="text-lg font-extrabold text-[#078747]">
                {formatBdt(receipt.amount)}
              </dd>
            </div>
            {receipt.paymentMethodName ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#68746C]">পেমেন্ট মাধ্যম</dt>
                <dd className="font-semibold text-[#202923]">
                  {receipt.paymentMethodName}
                </dd>
              </div>
            ) : null}
            {receipt.mobileNumberMasked ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#68746C]">মোবাইল নম্বর</dt>
                <dd className="font-mono font-semibold text-[#202923]">
                  {receipt.mobileNumberMasked}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-medium text-[#68746C]">বর্তমান অবস্থা</dt>
              <dd className="inline-flex items-center gap-1.5 rounded-full bg-[#E6B85C]/30 px-3 py-1 text-xs font-bold text-[#202923]">
                <Clock className="h-3.5 w-3.5 text-[#064B36]" aria-hidden="true" />
                <span>যাচাই অপেক্ষমাণ</span>
              </dd>
            </div>
            {submittedDate ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#68746C]">জমাদানের তারিখ</dt>
                <dd className="font-medium text-[#202923]">{submittedDate}</dd>
              </div>
            ) : null}
          </dl>
        ) : (
          <div className="flex items-start gap-3 rounded-2xl border border-[#E6B85C]/40 bg-[#E6B85C]/15 p-4 text-sm text-[#202923]">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#064B36]" aria-hidden="true" />
            <p>
              সাম্প্রতিক কোনো অনুদান রসিদ পাওয়া যায়নি। নতুন অনুদান প্রদান করতে চাইলে নিচের বাটনে ক্লিক করুন।
            </p>
          </div>
        )}

        <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#078747]/[0.06] p-4 text-xs leading-relaxed text-[#032D23] sm:text-sm">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#078747]" aria-hidden="true" />
          <p>
            নিরাপত্তা ও স্বচ্ছতার স্বার্থে প্রশাসনিক যাচাই সম্পন্ন না হওয়া পর্যন্ত কোনো অনুদান চূড়ান্তভাবে অনুমোদিত হিসেবে প্রদর্শিত হয় না।
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="primary" size="md" className="flex-1">
            <Link href="/">
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>হোমপেজে ফিরুন</span>
            </Link>
          </Button>
          <Button asChild variant="outline" size="md" className="flex-1">
            <Link href="/donate">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>আরেকটি অনুদান দিন</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
