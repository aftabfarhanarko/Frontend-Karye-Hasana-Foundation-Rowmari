"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import {
  DEMO_KARJE_HASANA_CONTRIBUTORS,
  DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER,
} from "@/data/donors.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatBdt } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

const INITIAL_VISIBLE_CONTRIBUTORS = 4;

export function KarjeHasanaContributors() {
  const [showAll, setShowAll] = useState(false);
  const contributors = showAll
    ? DEMO_KARJE_HASANA_CONTRIBUTORS
    : DEMO_KARJE_HASANA_CONTRIBUTORS.slice(0, INITIAL_VISIBLE_CONTRIBUTORS);

  return (
    <section
      aria-label={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeader
            label={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.eyebrow}
            heading={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.title}
            subtitle={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.subtitle}
            align="center"
          />
        </div>

        <p className="mt-6 text-center text-sm font-medium text-[#647067] sm:mt-8">
          মোট {DEMO_KARJE_HASANA_CONTRIBUTORS.length.toLocaleString("bn-BD")} জন অবদানকারী
        </p>

        {/* 2 columns on mobile, 4 columns on desktop */}
        <div
          id="karje-hasana-contributors"
          className="mt-3 grid grid-cols-2 gap-x-3 gap-y-4 sm:mt-4 sm:gap-x-5 sm:gap-y-6 lg:grid-cols-4"
        >
          {contributors.map((contributor, idx) => {
            const isEmerald = idx % 2 === 1;

            return (
              <div
                key={contributor.id}
                data-aos="fade-up"
                data-aos-delay={String(idx * 45)}
                className="pt-8 sm:pt-10"
              >
                <article
                  className={cn(
                    "group relative flex h-full flex-col items-center overflow-visible rounded-2xl border-2 px-3 pb-4 text-center transition-all duration-300 hover:-translate-y-1 sm:px-4 sm:pb-5",
                    isEmerald
                      ? "border-[#028D47]/45 bg-gradient-to-b from-[#D9F1E3] via-[#EAF8F0] to-white shadow-[0_10px_30px_rgba(2,141,71,0.14)] hover:border-[#028D47] hover:shadow-[0_16px_38px_rgba(2,141,71,0.24)]"
                      : "border-[#780107]/40 bg-gradient-to-b from-[#F6D9DA] via-[#FBEAEA] to-white shadow-[0_10px_30px_rgba(120,1,7,0.13)] hover:border-[#780107] hover:shadow-[0_16px_38px_rgba(120,1,7,0.24)]",
                  )}
                >
                  {/* Brand accent bar on top edge */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-6 top-0 h-1 rounded-b-full",
                      isEmerald ? "bg-[#028D47]" : "bg-[#780107]",
                    )}
                  />

                  {/* Watermark: soft brand shape at bottom-right */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    className={cn(
                      "pointer-events-none absolute -bottom-4 -right-4 h-28 w-28 opacity-[0.07] transition-opacity duration-300 group-hover:opacity-[0.12]",
                      isEmerald ? "text-[#028D47]" : "text-[#780107]",
                    )}
                    fill="currentColor"
                  >
                    <path d="M62 8a42 42 0 1 0 30 70A34 34 0 0 1 62 8Z" />
                    <path d="m78 22 3.6 7.8 8.4 1-6.2 5.8 1.7 8.4-7.5-4.2-7.5 4.2 1.7-8.4-6.2-5.8 8.4-1Z" />
                  </svg>

                  {/* Overlapping Circular Portrait */}
                  <div
                    className={cn(
                      "relative z-10 -mt-8 mb-3 h-16 w-16 shrink-0 overflow-hidden rounded-full border-[3px] bg-white ring-4 ring-white transition-transform duration-300 group-hover:scale-105 sm:-mt-10 sm:mb-3.5 sm:h-[76px] sm:w-[76px]",
                      isEmerald
                        ? "border-[#028D47] shadow-[0_6px_18px_rgba(2,141,71,0.35)]"
                        : "border-[#780107] shadow-[0_6px_18px_rgba(120,1,7,0.35)]",
                    )}
                  >
                    <SafeImage
                      src={contributor.imageUrl}
                      fallbackSrc="/images/avatar-placeholder.svg"
                      alt={contributor.name}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>

                  <h3 className="relative z-10 line-clamp-1 text-[13.5px] font-bold leading-snug text-[#1F1F1F] sm:text-[15.5px]">
                    {contributor.name}
                  </h3>

                  {/* Amount pill: solid brand color for strong highlight */}
                  <span
                    className={cn(
                      "relative z-10 mt-2 inline-flex items-center rounded-full px-3.5 py-1 text-[14px] font-extrabold tracking-tight text-white shadow-sm sm:px-4 sm:py-1 sm:text-[17px]",
                      isEmerald ? "bg-[#028D47]" : "bg-[#780107]",
                    )}
                  >
                    {formatBdt(contributor.amountBdt)}
                  </span>

                  {/* Metadata strip */}
                  <div
                    className={cn(
                      "relative z-10 mt-3.5 grid w-full grid-cols-2 divide-x rounded-xl border bg-white/95 px-1 py-2 text-[10px] shadow-sm backdrop-blur-sm sm:grid-cols-3 sm:py-2.5 sm:text-[11px]",
                      isEmerald
                        ? "divide-[#028D47]/25 border-[#028D47]/25"
                        : "divide-[#780107]/25 border-[#780107]/25",
                    )}
                  >
                    <div className="px-1">
                      <p className="text-[#69736D]">পেমেন্ট মাধ্যম:</p>
                      <p className="mt-0.5 font-semibold text-[#1F1F1F]">
                        {contributor.paymentMethod}
                      </p>
                    </div>

                    <div className="hidden px-1 sm:block">
                      <p className="text-[#69736D]">ট্রানজেকশন:</p>
                      <p className="font-en mt-0.5 truncate font-semibold text-[#1F1F1F]">
                        {contributor.transactionId}
                      </p>
                    </div>

                    <div className="px-1">
                      <p className="text-[#69736D]">তারিখ:</p>
                      <p className="mt-0.5 truncate font-semibold text-[#1F1F1F]">
                        {contributor.contributedAt}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {DEMO_KARJE_HASANA_CONTRIBUTORS.length > INITIAL_VISIBLE_CONTRIBUTORS ? (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="karje-hasana-contributors"
              onClick={() => setShowAll((previous) => !previous)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
            >
              <span>{showAll ? "কম দেখুন" : "সব দেখুন"}</span>
              <ArrowRight
                className={cn("h-4 w-4 transition-transform", showAll && "rotate-[-90deg]")}
                aria-hidden="true"
              />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}