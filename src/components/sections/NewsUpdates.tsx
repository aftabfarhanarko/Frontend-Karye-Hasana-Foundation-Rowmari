"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AOS from "aos";
import { ArrowRight, Calendar } from "lucide-react";
import { DEMO_NEWS_HEADER, DEMO_NEWS_UPDATES } from "@/data/news.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { EditorialImage } from "@/components/shared/EditorialImage";
import { cn } from "@/lib/utils/cn";

const CATEGORIES = ["সকল", "বিজ্ঞপ্তি", "কার্যক্রম আপডেট", "শিক্ষা"] as const;

export function NewsUpdates() {
  const [selectedCategory, setSelectedCategory] = useState<string>("সকল");

  const filtered =
    selectedCategory === "সকল"
      ? DEMO_NEWS_UPDATES
      : DEMO_NEWS_UPDATES.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    AOS.refresh();
  }, [selectedCategory]);

  const [featured, ...supporting] = filtered;

  return (
    <section
      aria-label={DEMO_NEWS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <SectionHeader
            label={DEMO_NEWS_HEADER.eyebrow}
            heading={DEMO_NEWS_HEADER.title}
            subtitle={DEMO_NEWS_HEADER.subtitle}
          />

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "min-h-[38px] cursor-pointer rounded-[10px] border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                    isActive
                      ? "border-[#780107] bg-[#780107] text-white"
                      : "border-[#E8ECE8] bg-white text-[#6B756F] hover:border-[#780107]/50 hover:text-[#202923]",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Magazine Two-Column Composition */}
        {featured ? (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
            {/* Featured Article */}
            <article data-aos="fade-up" className="group lg:col-span-7">
              <Link href={featured.href} className="block">
                <EditorialImage
                  src={featured.imageUrl}
                  alt={featured.imageAlt}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  imgClassName="group-hover:scale-[1.02]"
                />
              </Link>

              <div className="mt-5 space-y-2.5">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-semibold text-[#780107]">
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#6B756F]">
                    <Calendar className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                    {featured.dateLabel}
                  </span>
                </div>

                <h3 className="text-[20px] font-semibold leading-[1.35] text-[#202923] transition-colors group-hover:text-[#780107] sm:text-[24px]">
                  <Link href={featured.href}>{featured.headline}</Link>
                </h3>

                <p className="text-[15px] leading-[1.75] text-[#6B756F]">
                  {featured.summary}
                </p>

                <div className="pt-1">
                  <Link
                    href={featured.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#780107] hover:text-[#028D47]"
                  >
                    <span>বিস্তারিত পড়ুন</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Supporting Articles */}
            <div
              data-aos="fade-up"
              data-aos-delay="80"
              className="flex flex-col justify-between divide-y divide-[#E8ECE8] border-t border-[#E8ECE8] lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10"
            >
              {(supporting.length > 0 ? supporting : []).map((article, idx) => (
                <article
                  key={article.id}
                  className={idx === 0 ? "py-6 first:pt-6 lg:first:pt-0" : "py-6"}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#780107]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#6B756F]">
                      <Calendar className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                      {article.dateLabel}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[18px] font-semibold leading-[1.38] text-[#202923] hover:text-[#780107]">
                    <Link href={article.href}>{article.headline}</Link>
                  </h3>

                  <p className="mt-2 text-[14.5px] leading-[1.7] text-[#6B756F]">
                    {article.summary}
                  </p>

                  <Link
                    href={article.href}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#780107] hover:text-[#028D47]"
                  >
                    <span>বিস্তারিত পড়ুন</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}

              <div className="pt-5">
                <Link
                  href={DEMO_NEWS_HEADER.viewAllHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
                >
                  <span>{DEMO_NEWS_HEADER.viewAllLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
