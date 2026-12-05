"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";
import {
  DEMO_ACTIVITIES_HEADER,
  DEMO_ONGOING_ACTIVITIES,
} from "@/data/activities.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SafeImage } from "@/components/ui/SafeImage";

const AUTO_SLIDE_MS = 5000;

export function OngoingActivities() {
  const total = DEMO_ONGOING_ACTIVITIES.length;
  const [visibleCount, setVisibleCount] = useState(4);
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
        setVisibleCount(4);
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
      aria-label={DEMO_ACTIVITIES_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left"
        >
          <SectionHeader
            label={DEMO_ACTIVITIES_HEADER.eyebrow}
            heading={DEMO_ACTIVITIES_HEADER.title}
            subtitle={DEMO_ACTIVITIES_HEADER.description}
            align="center"
            className="sm:mx-0 sm:text-left"
          />
          <Link
            href={DEMO_ACTIVITIES_HEADER.ctaHref}
            className="inline-flex min-h-[42px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-transparent bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_ACTIVITIES_HEADER.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Auto-sliding Carousel: 4 on desktop/laptop, 2 on tablet, 1 on mobile */}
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
            aria-label="পূর্ববর্তী কার্যক্রম"
            className="absolute top-[40%] left-2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-transparent bg-transparent text-[#028D47] transition-colors hover:border-[#028D47] hover:bg-[#F8F8F6] sm:-left-4 sm:h-10 sm:w-10"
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
              {DEMO_ONGOING_ACTIVITIES.map((activity) => {
                const detailHref = activity.detailHref ?? `/activities/${activity.slug}`;
                return (
                  <div
                    key={activity.id}
                    style={{ width: `${100 / total}%` }}
                    className="shrink-0 px-1 sm:px-2"
                  >
                    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E8ECE8] bg-white transition-colors duration-200 hover:border-[#028D47]/45">
                      <div>
                        <Link href={detailHref} className="block">
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F9F7]">
                            <SafeImage
                              src={activity.imageUrl}
                              fallbackSrc="/images/fallback-card.svg"
                              alt={activity.imageAlt}
                              fill
                              sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 300px"
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                        </Link>

                        <div className="px-4 pt-4 pb-3 text-center sm:px-5 sm:text-left">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C88A1E]">
                            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{activity.category}</span>
                          </span>

                          <h3 className="mt-1.5 line-clamp-1 text-[17.5px] font-bold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#028D47] sm:text-[18.5px]">
                            <Link href={detailHref}>{activity.title}</Link>
                          </h3>

                          <p className="mt-2 line-clamp-3 text-[13px] leading-[1.7] text-[#69736D] sm:text-[13.5px]">
                            {activity.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 pt-1 pb-4 sm:px-5 sm:pb-5">
                        <Link
                          href={detailHref}
                          className="inline-flex min-h-[42px] w-full items-center justify-center rounded-[10px] border border-transparent bg-transparent px-4 py-2 text-sm font-semibold text-[#028D47] transition-colors hover:border-[#028D47] hover:bg-[#F2FBF6]"
                        >
                          বিস্তারিত দেখুন
                        </Link>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="পরবর্তী কার্যক্রম"
            className="absolute top-[40%] right-2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-transparent bg-transparent text-[#028D47] transition-colors hover:border-[#028D47] hover:bg-[#F8F8F6] sm:-right-4 sm:h-10 sm:w-10"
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
        </div>
      </div>
    </section>
  );
}
