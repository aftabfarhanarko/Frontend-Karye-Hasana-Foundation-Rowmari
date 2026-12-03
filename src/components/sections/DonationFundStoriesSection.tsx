"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, HeartHandshake } from "lucide-react";
import type { DonationFund } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface DonationFundStoriesSectionProps {
  funds: DonationFund[];
}

export function DonationFundStoriesSection({ funds }: DonationFundStoriesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (funds.length === 0) {
    return (
      <section aria-label="অনুদান তহবিলসমূহ" className="bg-[#F8FAF8] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="অনুদান তহবিলসমূহ" />
          <div className="mt-8">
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
      className="editorial-pattern-bg bg-[#F8FAF8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="সমৃদ্ধ সমাজ বিনির্মাণে"
          title="অনুদান তহবিলসমূহ"
          subtitle="সমৃদ্ধ সমাজ বিনির্মাণে কর্জে হাসানা ও বিভিন্ন মানবিক তহবিলে অংশগ্রহণ করুন।"
        />

        <MotionReveal>
          <div className="mt-10 overflow-hidden rounded-xl border border-[#DCE5DF] bg-white shadow-sm">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F8FAF8] sm:aspect-[21/9]">
              <SafeImage
                src={activeFund.imageUrl ?? "/images/story-growth-fund.jpg"}
                fallbackSrc="/images/story-growth-fund.jpg"
                alt={activeFund.title}
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover"
              />
            </div>

            <div className="relative p-6 text-center sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="পূর্ববর্তী তহবিল"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE5DF] bg-[#F8FAF8] text-[#032D23] transition-colors hover:border-[#064B36] hover:bg-white cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-extrabold text-[#032D23] sm:text-2xl">
                    {activeFund.title}
                  </h3>
                  {activeFund.description ?? activeFund.shortDescription ? (
                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#68746C] sm:text-base">
                      {activeFund.description ?? activeFund.shortDescription}
                    </p>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="পরবর্তী তহবিল"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE5DF] bg-[#F8FAF8] text-[#032D23] transition-colors hover:border-[#064B36] hover:bg-white cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
                <Button asChild variant="green" size="lg" className="w-full sm:w-auto">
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
        </MotionReveal>
      </div>
    </section>
  );
}
