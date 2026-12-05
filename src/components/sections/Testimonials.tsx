"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Quote } from "lucide-react";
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
            align="center"
          />
        </div>

        <div className="mt-8 md:hidden">
          <blockquote
            aria-live="polite"
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#780107] via-[#680006] to-[#3F0004] p-6 text-white shadow-[0_20px_50px_-25px_rgba(120,1,7,0.65)] sm:p-8"
          >
            <Quote
              className="absolute top-5 right-5 h-12 w-12 text-white/10"
              aria-hidden="true"
            />
            <div className="relative">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#F3C969]">
                <Quote className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 text-[16px] leading-[1.85] text-white/95 sm:text-[17px]">
                “{activeMobile.quote}”
              </p>
              <footer className="mt-6 border-t border-white/15 pt-5">
                <p className="text-[15px] font-bold text-white">
                  {activeMobile.authorName}
                </p>
                <p className="mt-1 text-sm font-medium text-[#F3C969]">
                  {activeMobile.roleOrRelationship}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/75">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeMobile.location}
                </p>
              </footer>
            </div>
          </blockquote>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E8ECE8] bg-white px-4 py-3">
            <div className="flex items-center gap-2" aria-label="মতামত নেভিগেশন">
              {DEMO_TESTIMONIALS.map((item, index) => (
                <span
                  key={item.id}
                  aria-current={index === mobileIndex ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all ${
                    index === mobileIndex ? "w-7 bg-[#780107]" : "w-1.5 bg-[#D8DED9]"
                  }`}
                />
              ))}
            </div>
            <span className="mr-auto ml-3 text-xs font-medium text-[#647067]">
              {(mobileIndex % DEMO_TESTIMONIALS.length) + 1} / {DEMO_TESTIMONIALS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="পূর্ববর্তী মতামত"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E8ECE8] bg-white text-[#1F1F1F] transition-colors hover:border-[#780107] hover:bg-[#780107] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="পরবর্তী মতামত"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E8ECE8] bg-white text-[#1F1F1F] transition-colors hover:border-[#780107] hover:bg-[#780107] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="mt-10 hidden md:grid md:grid-cols-12 md:gap-6 lg:gap-8"
        >
          <blockquote className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#780107] via-[#680006] to-[#3F0004] p-7 text-white shadow-[0_20px_50px_-25px_rgba(120,1,7,0.65)] md:col-span-7 lg:p-9">
            <Quote
              className="absolute top-7 right-7 h-16 w-16 text-white/10"
              aria-hidden="true"
            />
            <div className="relative">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#F3C969]">
                <Quote className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-6 max-w-2xl text-[19px] font-medium leading-[1.85] text-white/95 lg:text-[22px]">
                “{featured.quote}”
              </p>
            </div>
            <footer className="relative mt-8 border-t border-white/15 pt-5">
              <p className="text-base font-bold text-white">{featured.authorName}</p>
              <p className="mt-1 text-sm font-medium text-[#F3C969]">
                {featured.roleOrRelationship}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/75">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {featured.location}
              </p>
            </footer>
          </blockquote>

          <div className="flex flex-col gap-5 md:col-span-5">
            {supporting.map((item) => (
              <blockquote
                key={item.id}
                className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#E8ECE8] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#780107]/25 hover:shadow-md lg:p-7"
              >
                <Quote
                  className="absolute top-5 right-5 h-9 w-9 text-[#780107]/10 transition-colors group-hover:text-[#780107]/20"
                  aria-hidden="true"
                />
                <div className="relative">
                  <p className="text-[15px] leading-[1.8] text-[#29332D] lg:text-base">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#E8ECE8] pt-4">
                  <p className="text-sm font-bold text-[#1F1F1F]">{item.authorName}</p>
                  <p className="mt-1 text-xs font-semibold text-[#780107]">
                    {item.roleOrRelationship}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#647067]">
                    <MapPin className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                    {item.location}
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
