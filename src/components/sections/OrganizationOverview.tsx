import Link from "next/link";
import { ArrowRight, BookHeart, Coins, MapPin, Sprout } from "lucide-react";
import {
  DEMO_FOCUS_AREAS,
  DEMO_ORGANIZATION_OVERVIEW,
} from "@/data/organization.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { EditorialImage } from "@/components/shared/EditorialImage";

const FOCUS_ICONS = {
  "hand-coins": Coins,
  "book-heart": BookHeart,
  sprout: Sprout,
} as const;

export function OrganizationOverview() {
  return (
    <section
      aria-label="প্রতিষ্ঠান পরিচিতি"
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        {/* Balanced 52/48 Two-Column Editorial Intro */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-up" className="space-y-5 lg:col-span-6">
            <SectionHeader
              label={DEMO_ORGANIZATION_OVERVIEW.eyebrow}
              heading={DEMO_ORGANIZATION_OVERVIEW.title}
              subtitle={DEMO_ORGANIZATION_OVERVIEW.description}
            />

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={DEMO_ORGANIZATION_OVERVIEW.learnMoreHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
              >
                <span>{DEMO_ORGANIZATION_OVERVIEW.learnMoreLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#333333] sm:text-sm">
                <MapPin className="h-4 w-4 text-[#028D47]" aria-hidden="true" />
                {DEMO_ORGANIZATION_OVERVIEW.captionLocation}
              </span>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="90" className="lg:col-span-6">
            <EditorialImage
              src={DEMO_ORGANIZATION_OVERVIEW.imageUrl}
              alt={DEMO_ORGANIZATION_OVERVIEW.imageAlt}
              aspectClass="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
        </div>

        {/* Three Minimalist Focus Areas (Icon + Title + Text, Zero Colored Cards) */}
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="mt-10 grid grid-cols-1 divide-y divide-[#E8ECE8] border-t border-[#E8ECE8] pt-2 lg:mt-12 lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:pt-0"
        >
          {DEMO_FOCUS_AREAS.map((area, idx) => {
            const Icon = FOCUS_ICONS[area.icon];
            return (
              <div
                key={area.id}
                className="flex items-start gap-4 py-6 lg:px-7 lg:first:pl-0 lg:last:pr-0 lg:pt-8 lg:pb-2"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-[#F8F8F6] text-[#780107]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-en text-xs font-semibold text-[#028D47]">
                    {idx === 0 ? "01" : idx === 1 ? "02" : "03"}
                  </p>
                  <h3 className="mt-0.5 text-[18px] font-semibold text-[#1F1F1F]">
                    {area.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#333333]">
                    {area.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
