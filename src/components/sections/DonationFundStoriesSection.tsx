"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, HeartHandshake } from "lucide-react";
import type { DonationFund } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

interface DonationFundStoriesSectionProps {
  funds: DonationFund[];
}

export function DonationFundStoriesSection({ funds }: DonationFundStoriesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (funds.length === 0) {
    return (
      <section aria-label="অনুদান তহবিলসমূহ" className="bg-[#FAFAF7] py-8 sm:py-11">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="অনুদান তহবিলসমূহ" />
          <div className="mt-6">
            <EmptyState title="কোনো সক্রিয় অনুদান তহবিল পাওয়া যায়নি" />
          </div>
        </div>
      </section>
    );
  }

  const safeIndex = activeIndex % funds.length;
  const activeFund = funds[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + funds.length) % funds.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % funds.length);
  };

  return (
    <section
      aria-label="অনুদান তহবিলসমূহ"
      className="editorial-pattern-bg border-y border-[#E8EAE5] bg-[#FAFAF7] py-8 sm:py-11"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="সমৃদ্ধ সমাজ বিনির্মাণে"
            title="অনুদান তহবিলসমূহ"
            subtitle="সমৃদ্ধ সমাজ বিনির্মাণে কর্জে হাসানা ও বিভিন্ন মানবিক তহবিলে অংশগ্রহণ করুন।"
          />
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="mt-7 overflow-hidden rounded-2xl border border-[#E8EAE5] bg-white shadow-sm"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#FAFAF7] sm:aspect-[21/9]">
            <SafeImage
              src={activeFund.imageUrl ?? "/images/story-growth-fund.jpg"}
              fallbackSrc="/images/story-growth-fund.jpg"
              alt={activeFund.title}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 via-transparent to-transparent"
            />
            <span className="absolute bottom-3 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#008046] shadow-xs">
              সক্রিয় তহবিল
            </span>
          </div>

          <div className="relative p-5 text-center sm:p-8">
            <div className="flex items-center justify-between gap-3 sm:gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="পূর্ববর্তী তহবিল"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E8EAE5] bg-[#FAFAF7] text-[#334155] transition-colors hover:border-[#A50016] hover:bg-white hover:text-[#A50016]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-extrabold text-[#334155] sm:text-2xl">
                  {activeFund.title}
                </h3>
                {activeFund.description ?? activeFund.shortDescription ? (
                  <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
                    {activeFund.description ?? activeFund.shortDescription}
                  </p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="পরবর্তী তহবিল"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E8EAE5] bg-[#FAFAF7] text-[#334155] transition-colors hover:border-[#A50016] hover:bg-white hover:text-[#A50016]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                <Link href={`/donate?fund=${activeFund.id}`}>
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  <span>এই তহবিলে অনুদান দিন</span>
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="/donate">
                  <span>সকল তহবিল দেখুন</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
