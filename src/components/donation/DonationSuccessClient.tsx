"use client";

import Link from "next/link";
import { CheckCircle2, Clock, HeartHandshake, Home, ShieldAlert } from "lucide-react";
import { useHasMounted } from "@/hooks/use-has-mounted";
import { useDonationStore } from "@/store/use-donation-store";
import { formatBdt, formatBengaliDate } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";

export function DonationSuccessClient() {
  const hasMounted = useHasMounted();
  const storedReceipt = useDonationStore((s) => s.receipt);
  const receipt = hasMounted ? storedReceipt : null;

  if (!hasMounted) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-[#E8EAE5] bg-white p-8 text-center">
        <p className="text-sm text-[#64748B]">তথ্য লোড হচ্ছে...</p>
      </div>
    );
  }

  const submittedDate = formatBengaliDate(receipt?.submittedAt);

  return (
    <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-[#E8EAE5] bg-white shadow-sm">
      <div className="bg-[#009B55] px-6 py-8 text-center text-white sm:px-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#A50016] shadow-md">
          <Clock className="h-8 w-8" aria-hidden="true" />
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-white/15 px-3.5 py-1 text-xs font-bold text-white">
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
          <dl className="divide-y divide-[#E8EAE5] rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] px-5">
            {receipt.referenceCode ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#64748B]">রেফারেন্স নম্বর</dt>
                <dd className="font-mono font-extrabold text-[#334155]">
                  {receipt.referenceCode}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-medium text-[#64748B]">তহবিল</dt>
              <dd className="text-right font-bold text-[#334155]">
                {receipt.donationFundTitle ?? "সাধারণ অনুদান তহবিল"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-medium text-[#64748B]">অনুদানের পরিমাণ</dt>
              <dd className="text-lg font-extrabold text-[#A50016]">
                {formatBdt(receipt.amount)}
              </dd>
            </div>
            {receipt.paymentMethodName ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#64748B]">পেমেন্ট মাধ্যম</dt>
                <dd className="font-semibold text-[#334155]">
                  {receipt.paymentMethodName}
                </dd>
              </div>
            ) : null}
            {receipt.mobileNumberMasked ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#64748B]">মোবাইল নম্বর</dt>
                <dd className="font-mono font-semibold text-[#334155]">
                  {receipt.mobileNumberMasked}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <dt className="font-medium text-[#64748B]">বর্তমান অবস্থা</dt>
              <dd className="inline-flex items-center gap-1.5 rounded-md bg-[#008046]/10 px-3 py-1 text-xs font-bold text-[#008046]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>যাচাই অপেক্ষমাণ</span>
              </dd>
            </div>
            {submittedDate ? (
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="font-medium text-[#64748B]">জমাদানের তারিখ</dt>
                <dd className="font-medium text-[#334155]">{submittedDate}</dd>
              </div>
            ) : null}
          </dl>
        ) : (
          <div className="flex items-start gap-3 rounded-xl border border-[#008046]/25 bg-[#008046]/6 p-4 text-sm text-[#334155]">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#008046]" aria-hidden="true" />
            <p>
              সাম্প্রতিক কোনো অনুদান রসিদ পাওয়া যায়নি। নতুন অনুদান প্রদান করতে চাইলে নিচের বাটনে ক্লিক করুন।
            </p>
          </div>
        )}

        <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#A50016]/8 p-4 text-xs leading-relaxed text-[#334155] sm:text-sm">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A50016]" aria-hidden="true" />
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
          <Button asChild variant="green" size="md" className="flex-1">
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
