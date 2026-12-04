import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import {
  DEMO_ACTIVITIES_HEADER,
  DEMO_ONGOING_ACTIVITIES,
} from "@/data/activities.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { EditorialImage } from "@/components/shared/EditorialImage";

export function OngoingActivities() {
  return (
    <section
      aria-label={DEMO_ACTIVITIES_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeader
            label={DEMO_ACTIVITIES_HEADER.eyebrow}
            heading={DEMO_ACTIVITIES_HEADER.title}
            subtitle={DEMO_ACTIVITIES_HEADER.description}
          />
          <Link
            href={DEMO_ACTIVITIES_HEADER.ctaHref}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_ACTIVITIES_HEADER.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Image-Led Editorial 3-Column Grid (Minimal Text Beneath Large Photos) */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {DEMO_ONGOING_ACTIVITIES.map((activity, idx) => (
            <article
              key={activity.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 70)}
              className="group flex flex-col"
            >
              <Link href={`/activities/${activity.slug}`} className="block">
                <EditorialImage
                  src={activity.imageUrl}
                  alt={activity.imageAlt}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </Link>

              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#780107]">
                    {activity.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#333333]">
                    <Calendar className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                    {activity.dateLabel}
                  </span>
                </div>

                <h3 className="mt-2 text-[19px] font-semibold leading-[1.35] text-[#1F1F1F] transition-colors group-hover:text-[#780107]">
                  <Link href={`/activities/${activity.slug}`}>{activity.title}</Link>
                </h3>

                <p className="mt-2 flex-1 text-[14.5px] leading-[1.7] text-[#333333]">
                  {activity.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8ECE8] pt-3 text-xs text-[#333333]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#780107]" aria-hidden="true" />
                    {activity.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                    {activity.beneficiarySummary}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
