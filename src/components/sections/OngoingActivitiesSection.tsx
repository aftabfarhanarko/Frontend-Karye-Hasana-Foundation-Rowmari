"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Users } from "lucide-react";
import type { Activity } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { CountUpNumber } from "@/components/ui/CountUpNumber";

interface OngoingActivitiesSectionProps {
  activities: Activity[];
}

export function OngoingActivitiesSection({ activities }: OngoingActivitiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (activities.length === 0) {
    return (
      <section aria-label="চলমান কার্যক্রম" className="bg-white py-8 sm:py-11">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="চলমান কার্যক্রম" />
          <div className="mt-6">
            <EmptyState title="বর্তমানে কোনো চলমান কার্যক্রম প্রকাশিত নেই" />
          </div>
        </div>
      </section>
    );
  }

  const safeIndex = activeIndex % activities.length;
  const active = activities[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + activities.length) % activities.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % activities.length);
  };

  return (
    <section aria-label="চলমান কার্যক্রম" className="bg-white py-8 sm:py-11">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="মাঠ পর্যায়ের উদ্যোগ"
            title="চলমান কার্যক্রম"
            subtitle="শিক্ষা, সুদমুক্ত কর্জে হাসানা ও জরুরি ত্রাণ নিয়ে রৌমারী ও চরাঞ্চলে পরিচালিত চলমান মানবিক কার্যক্রম।"
          />
        </div>

        {/* Editorial Collage + Interactive Activity Showcase Card */}
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          className="mt-7 overflow-hidden rounded-2xl border border-[#E8EAE5] bg-[#FAFAF7] shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Visual Collage / Featured Image */}
            <div className="relative p-3.5 sm:p-5 lg:col-span-6">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-xl bg-white shadow-xs">
                  <SafeImage
                    src={active.coverImageUrl}
                    alt={active.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white shadow-xs">
                  <SafeImage
                    src="/images/about-community.jpg"
                    alt="শিক্ষা সহায়তা কার্যক্রম"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white shadow-xs">
                  <SafeImage
                    src="/images/story-growth-fund.jpg"
                    alt="কর্জে হাসানা জীবিকায়ন"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Active Activity Details + Prev/Next Controls */}
            <div className="flex flex-col justify-between bg-white p-5 sm:p-7 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-md bg-[#009B55]/10 px-3 py-1 text-xs font-bold text-[#008046]">
                    {active.category ?? "চলমান কার্যক্রম"}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="পূর্ববর্তী কার্যক্রম"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E8EAE5] bg-white text-[#334155] transition-colors hover:border-[#A50016] hover:text-[#A50016]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="পরবর্তী কার্যক্রম"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E8EAE5] bg-white text-[#334155] transition-colors hover:border-[#A50016] hover:text-[#A50016]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-3.5 text-xl font-extrabold leading-snug text-[#334155] sm:text-2xl">
                  {active.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
                  {active.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-4 border-t border-[#E8EAE5] pt-3.5 text-xs font-medium text-[#64748B]">
                  {active.location ? (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#009B55]" aria-hidden="true" />
                      {active.location}
                    </span>
                  ) : null}
                  {active.beneficiaryCount ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#334155]">
                      <Users className="h-4 w-4 text-[#A50016]" aria-hidden="true" />
                      <CountUpNumber value={active.beneficiaryCount} suffix="+ উপকারভোগী" />
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <Button asChild variant="secondary" size="md" className="w-full justify-between">
                  <Link href={`/activities/${active.slug}`}>
                    <span>বিস্তারিত দেখুন</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>

                <div className="flex items-center justify-center gap-2 pt-0.5">
                  {activities.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`কার্যক্রম ${idx + 1}: ${item.title}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        idx === safeIndex
                          ? "w-6 bg-[#A50016]"
                          : "w-2 bg-[#E8EAE5] hover:bg-[#009B55]/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Button asChild variant="outline" size="md">
            <Link href="/activities">
              <span>সকল কার্যক্রম দেখুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
