"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DEMO_DONATION_FUNDS, DEMO_FUNDS_HEADER } from "@/data/funds.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils/cn";

const AUTO_SLIDE_MS = 5000;

export function DonationFunds() {
  const total = DEMO_DONATION_FUNDS.length;
  const [visibleCount, setVisibleCount] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, total - visibleCount);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped >= maxIndex ? 0 : clamped + 1;
    });
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped <= 0 ? maxIndex : clamped - 1;
    });
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const timer = window.setInterval(goNext, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused, maxIndex]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    setIsPaused(false);
    if (startX === null || endX === null) return;
    const diff = startX - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const translatePercent = (100 / total) * safeIndex;

  return (
    <section
      aria-label={DEMO_FUNDS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeader
            label={DEMO_FUNDS_HEADER.eyebrow}
            heading={DEMO_FUNDS_HEADER.title}
            subtitle={DEMO_FUNDS_HEADER.subtitle}
          />
          <Link
            href={DEMO_FUNDS_HEADER.allFundsHref}
            className="inline-flex min-h-[42px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>সকল তহবিল দেখুন</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Scrollbar-free Auto-Sliding Carousel (5s interval) */}
        <div
          dir="ltr"
          className="relative mt-7 sm:mt-9"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="পূর্ববর্তী তহবিল"
            className="absolute top-[38%] left-2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E8ECE8] bg-white/95 text-[#028D47] shadow-md backdrop-blur-xs transition-colors hover:border-[#028D47] hover:bg-white sm:-left-4 sm:h-10 sm:w-10"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="overflow-hidden py-1">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                width: `${(total / visibleCount) * 100}%`,
                transform: `translateX(-${translatePercent}%)`,
              }}
            >
              {DEMO_DONATION_FUNDS.map((fund) => (
                <div
                  key={fund.id}
                  style={{ width: `${100 / total}%` }}
                  className="shrink-0 px-1 sm:px-2.5"
                >
                  <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E8ECE8] bg-white shadow-[0_6px_24px_rgba(32,41,35,0.06)] transition-all duration-200 hover:border-[#028D47]/40 hover:shadow-[0_12px_30px_rgba(32,41,35,0.09)]">
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F9F7]">
                        <SafeImage
                          src={fund.imageUrl}
                          fallbackSrc="/images/fallback-card.svg"
                          alt={fund.title}
                          fill
                          sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 390px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="px-4 pt-4 pb-3 text-center sm:px-5 sm:pt-5 sm:pb-4">
                        <h3 className="line-clamp-1 text-[17px] font-bold leading-snug text-[#1F1F1F] sm:text-[20px]">
                          {fund.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.7] text-[#69736D] sm:text-sm">
                          {fund.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                      <Link
                        href={fund.donateHref}
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[10px] bg-[#028D47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#027239]"
                      >
                        দান করুন
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="পরবর্তী তহবিল"
            className="absolute top-[38%] right-2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E8ECE8] bg-white/95 text-[#028D47] shadow-md backdrop-blur-xs transition-colors hover:border-[#028D47] hover:bg-white sm:-right-4 sm:h-10 sm:w-10"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Subtle Slide Indicators */}
          {maxIndex > 0 ? (
            <div className="mt-4 flex items-center justify-center gap-1.5">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`স্লাইড ${idx + 1}`}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full transition-all",
                    safeIndex === idx
                      ? "w-6 bg-[#028D47]"
                      : "w-1.5 bg-[#D5DDD5] hover:bg-[#929A94]",
                  )}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
