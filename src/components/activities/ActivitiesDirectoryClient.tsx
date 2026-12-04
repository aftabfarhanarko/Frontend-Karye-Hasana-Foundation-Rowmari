"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import type { Activity } from "@/types/api";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { EditorialImage } from "@/components/shared/EditorialImage";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

interface ActivitiesDirectoryClientProps {
  activities: Activity[];
}

export function ActivitiesDirectoryClient({
  activities,
}: ActivitiesDirectoryClientProps) {
  const categories = [
    "সকল কর্মসূচি",
    ...Array.from(
      new Set(activities.map((item) => item.category).filter((c): c is string => Boolean(c))),
    ),
  ];
  const [selectedCategory, setSelectedCategory] = useState("সকল কর্মসূচি");

  const filtered =
    selectedCategory === "সকল কর্মসূচি"
      ? activities
      : activities.filter((item) => item.category === selectedCategory);

  if (activities.length === 0) {
    return <EmptyState title="বর্তমানে কোনো কার্যক্রম প্রকাশিত নেই" />;
  }

  const [featured, ...rest] = filtered;

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "min-h-[40px] cursor-pointer rounded-[10px] border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                isActive
                  ? "border-[#780107] bg-[#780107] text-white"
                  : "border-[#E7EBE7] bg-white text-[#333333] hover:border-[#780107]/40 hover:text-[#1F1F1F]",
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured Program 60/40 Editorial Lead */}
      {featured ? (
        <article className="group grid grid-cols-1 items-center gap-7 border-b border-[#E7EBE7] pb-10 lg:grid-cols-12 lg:gap-10">
          <Link href={`/activities/${featured.slug}`} className="block lg:col-span-7">
            <EditorialImage
              src={featured.coverImageUrl}
              alt={featured.title}
              aspectClass="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 58vw"
              imgClassName="group-hover:scale-[1.02]"
            />
          </Link>

          <div className="space-y-3.5 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              {featured.category ? (
                <span className="text-[#780107]">{featured.category}</span>
              ) : null}
              <span className="rounded-md border border-[#028D47]/25 bg-[#F8F9F7] px-2.5 py-0.5 text-[#028D47]">
                {featured.status === "ongoing" ? "চলমান কর্মসূচি" : featured.status}
              </span>
            </div>

            <h2 className="text-[22px] font-semibold leading-[1.3] text-[#1F1F1F] transition-colors group-hover:text-[#780107] sm:text-[26px]">
              <Link href={`/activities/${featured.slug}`}>{featured.title}</Link>
            </h2>

            <p className="text-[15px] leading-[1.75] text-[#333333]">
              {featured.shortDescription}
            </p>

            <div className="flex flex-wrap gap-4 border-t border-[#E7EBE7] pt-3 text-xs text-[#333333]">
              {featured.location ? (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#780107]" aria-hidden="true" />
                  {featured.location}
                </span>
              ) : null}
              {featured.beneficiaryCount ? (
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                  {toBengaliDigits(featured.beneficiaryCount)}+ উপকারভোগী
                </span>
              ) : null}
              {formatBengaliDate(featured.startDate) ? (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                  {formatBengaliDate(featured.startDate)}
                </span>
              ) : null}
            </div>

            <div className="pt-1">
              <Link
                href={`/activities/${featured.slug}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
              >
                <span>বিস্তারিত দেখুন</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      ) : null}

      {/* Remaining Programs Image-Led Editorial Grid */}
      {rest.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
