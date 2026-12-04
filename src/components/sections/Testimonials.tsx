"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  DEMO_TESTIMONIALS,
  DEMO_TESTIMONIALS_HEADER,
} from "@/data/testimonials.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Testimonials() {
  const [mobileIndex, setMobileIndex] = useState(0);
  const [featured, ...supporting] = DEMO_TESTIMONIALS;

  if (!featured) return null;

  const activeMobile = DEMO_TESTIMONIALS[mobileIndex % DEMO_TESTIMONIALS.length];

  const handlePrev = () => {
    setMobileIndex(
      (prev) => (prev - 1 + DEMO_TESTIMONIALS.length) % DEMO_TESTIMONIALS.length,
    );
  };

  const handleNext = () => {
    setMobileIndex((prev) => (prev + 1) % DEMO_TESTIMONIALS.length);
  };

  return (
    <section
      aria-label={DEMO_TESTIMONIALS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeader
            label={DEMO_TESTIMONIALS_HEADER.eyebrow}
            heading={DEMO_TESTIMONIALS_HEADER.title}
            subtitle={DEMO_TESTIMONIALS_HEADER.subtitle}
          />
        </div>

        {/* Mobile: One Testimonial at a Time with Manual Prev/Next */}
        <div className="mt-8 md:hidden">
          <blockquote className="rounded-[14px] border border-[#E8ECE8] bg-white p-6">
            <p className="text-[16px] leading-[1.8] text-[#202923]">
              “{activeMobile.quote}”
            </p>
            <footer className="mt-5 border-t border-[#E8ECE8] pt-4">
              <p className="text-sm font-semibold text-[#202923]">
                {activeMobile.authorName}
              </p>
              <p className="text-xs font-medium text-[#028D47]">
                {activeMobile.roleOrRelationship}
              </p>
              <p className="text-xs text-[#6B756F]">{activeMobile.location}</p>
            </footer>
          </blockquote>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-[#6B756F]">
              উদ্ধৃতি {(mobileIndex % DEMO_TESTIMONIALS.length) + 1} /{" "}
              {DEMO_TESTIMONIALS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="পূর্ববর্তী মতামত"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-white text-[#202923] hover:border-[#028D47] hover:text-[#028D47]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="পরবর্তী মতামত"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-white text-[#202923] hover:border-[#028D47] hover:text-[#028D47]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Laptop / Desktop: Editorial Featured Left + Compact Supporting Right */}
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="mt-10 hidden md:grid md:grid-cols-12 md:gap-10"
        >
          <blockquote className="flex flex-col justify-between rounded-[14px] border border-[#E8ECE8] bg-[#F8F8F6] p-8 md:col-span-7">
            <p className="text-[19px] font-medium leading-[1.78] text-[#202923] lg:text-[21px]">
              “{featured.quote}”
            </p>
            <footer className="mt-7 border-t border-[#E8ECE8] pt-4">
              <p className="text-base font-semibold text-[#202923]">
                {featured.authorName}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#028D47]">
                {featured.roleOrRelationship}
              </p>
              <p className="mt-0.5 text-xs text-[#6B756F]">{featured.location}</p>
            </footer>
          </blockquote>

          <div className="flex flex-col justify-between divide-y divide-[#E8ECE8] border-y border-[#E8ECE8] md:col-span-5">
            {supporting.map((item) => (
              <blockquote key={item.id} className="py-6">
                <p className="text-[15px] leading-[1.75] text-[#202923]">
                  “{item.quote}”
                </p>
                <footer className="mt-3.5">
                  <p className="text-sm font-semibold text-[#202923]">
                    {item.authorName}
                  </p>
                  <p className="text-xs text-[#6B756F]">
                    <span className="font-medium text-[#780107]">
                      {item.roleOrRelationship}
                    </span>{" "}
                    • {item.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
