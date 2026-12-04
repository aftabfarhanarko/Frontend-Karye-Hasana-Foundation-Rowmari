import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import {
  DEMO_IMPACT_STORIES,
  DEMO_IMPACT_STORIES_HEADER,
} from "@/data/stories.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { EditorialImage } from "@/components/shared/EditorialImage";

export function ImpactStories() {
  const [featured, ...supporting] = DEMO_IMPACT_STORIES;
  if (!featured) return null;

  return (
    <section
      aria-label={DEMO_IMPACT_STORIES_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeader
            label={DEMO_IMPACT_STORIES_HEADER.eyebrow}
            heading={DEMO_IMPACT_STORIES_HEADER.title}
            subtitle={DEMO_IMPACT_STORIES_HEADER.description}
          />
          <Link
            href={DEMO_IMPACT_STORIES_HEADER.ctaHref}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_IMPACT_STORIES_HEADER.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Magazine Editorial 60/40 Layout: Large Featured Left + 2 Supporting Stacked Right */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Featured Story */}
          <article
            data-aos="fade-up"
            className="group flex flex-col lg:col-span-7"
          >
            <Link href={`/beneficiary-stories/${featured.slug}`} className="block">
              <EditorialImage
                src={featured.imageUrl}
                alt={featured.imageAlt}
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 60vw"
                imgClassName="group-hover:scale-[1.02]"
              />
            </Link>

            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold sm:text-[13px]">
                <span className="text-[#780107]">{featured.category}</span>
                <span aria-hidden="true" className="text-[#E8ECE8]">•</span>
                <span className="text-[#028D47]">{featured.beneficiaryLabel}</span>
                <span aria-hidden="true" className="text-[#E8ECE8]">•</span>
                <span className="inline-flex items-center gap-1 font-normal text-[#333333]">
                  <MapPin className="h-3.5 w-3.5 text-[#333333]" aria-hidden="true" />
                  {featured.location}
                </span>
              </div>

              <h3 className="text-[20px] font-semibold leading-[1.35] text-[#1F1F1F] transition-colors group-hover:text-[#780107] sm:text-[24px]">
                <Link href={`/beneficiary-stories/${featured.slug}`}>
                  {featured.title}
                </Link>
              </h3>

              <p className="text-[15px] leading-[1.75] text-[#333333] sm:text-[16px]">
                {featured.shortDescription}
              </p>

              <div className="pt-1">
                <Link
                  href={`/beneficiary-stories/${featured.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#780107] transition-colors hover:text-[#028D47]"
                >
                  <span>গল্পটি পড়ুন</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          {/* Supporting Stories Stacked Right */}
          <div
            data-aos="fade-up"
            data-aos-delay="90"
            className="flex flex-col justify-between divide-y divide-[#E8ECE8] border-t border-[#E8ECE8] lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10"
          >
            {supporting.slice(0, 2).map((story, idx) => (
              <article
                key={story.id}
                className={
                  idx === 0
                    ? "group py-6 first:pt-6 lg:first:pt-0"
                    : "group pt-6"
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start">
                  <Link
                    href={`/beneficiary-stories/${story.slug}`}
                    className="block sm:col-span-5"
                  >
                    <EditorialImage
                      src={story.imageUrl}
                      alt={story.imageAlt}
                      aspectClass="aspect-[16/10]"
                      sizes="(max-width: 640px) 100vw, 240px"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="space-y-2 sm:col-span-7">
                    <span className="inline-block text-xs font-semibold text-[#780107]">
                      {story.category}
                    </span>
                    <h3 className="text-[17px] font-semibold leading-[1.38] text-[#1F1F1F] transition-colors group-hover:text-[#780107]">
                      <Link href={`/beneficiary-stories/${story.slug}`}>
                        {story.title}
                      </Link>
                    </h3>
                    <p className="line-clamp-3 text-[14px] leading-[1.7] text-[#333333]">
                      {story.shortDescription}
                    </p>
                    <Link
                      href={`/beneficiary-stories/${story.slug}`}
                      className="inline-flex items-center gap-1 pt-0.5 text-xs font-semibold text-[#780107] hover:text-[#028D47]"
                    >
                      <span>আরও পড়ুন</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
