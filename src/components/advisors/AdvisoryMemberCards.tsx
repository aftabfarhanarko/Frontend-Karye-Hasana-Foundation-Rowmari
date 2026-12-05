"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { DEMO_ADVISORY_BOARD } from "@/data/advisors.mock";
import { SafeImage } from "@/components/ui/SafeImage";
import type { Advisor } from "@/types/api";

interface AdvisoryMemberCardsProps {
  advisors: Advisor[];
}

const PORTRAITS_BY_SLUG = new Map(
  DEMO_ADVISORY_BOARD.map((advisor) => [advisor.slug, advisor.portraitUrl]),
);

function getPortraitUrl(advisor: Advisor) {
  return (
    PORTRAITS_BY_SLUG.get(advisor.slug) ??
    advisor.profileImageUrl ??
    "/images/avatar-placeholder.svg"
  );
}

export function AdvisoryMemberCards({ advisors }: AdvisoryMemberCardsProps) {
  const [selectedAdvisor, setSelectedAdvisor] = useState<Advisor | null>(null);

  useEffect(() => {
    if (!selectedAdvisor) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedAdvisor(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedAdvisor]);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {advisors.map((advisor, idx) => {
          const portraitUrl = getPortraitUrl(advisor);

          return (
            <button
              key={advisor.id}
              type="button"
              aria-label={`${advisor.fullName}, ${advisor.designation} — বিস্তারিত দেখুন`}
              onClick={() => setSelectedAdvisor(advisor)}
              data-aos="fade-up"
              data-aos-delay={String(idx * 60)}
              className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E8ECE8] bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#780107]/30 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#780107]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F8F6]">
                <SafeImage
                  src={portraitUrl}
                  fallbackSrc="/images/avatar-placeholder.svg"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-white/35 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#780107] backdrop-blur-sm">
                  {advisor.designation}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[17px] font-bold leading-snug text-[#1F1F1F]">
                  {advisor.fullName}
                </h3>
                {advisor.organization ? (
                  <p className="mt-1.5 text-xs font-medium text-[#028D47]">
                    {advisor.organization}
                  </p>
                ) : null}
                <p className="mt-3 flex-1 text-[14px] leading-[1.7] text-[#333333]">
                  {advisor.shortBio}
                </p>
                <p className="mt-4 border-t border-[#E8ECE8] pt-3 text-xs font-semibold text-[#780107]">
                  বিস্তারিত দেখতে কার্ডে ক্লিক করুন
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {selectedAdvisor ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="advisor-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1F1F]/50 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedAdvisor(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[16px] border border-[#E8ECE8] bg-white p-6 shadow-xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E8ECE8] pb-4">
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E8ECE8] bg-[#F8F8F6]">
                  <SafeImage
                    src={getPortraitUrl(selectedAdvisor)}
                    fallbackSrc="/images/avatar-placeholder.svg"
                    alt={selectedAdvisor.fullName}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#780107]">
                    {selectedAdvisor.designation}
                  </p>
                  <h2
                    id="advisor-dialog-title"
                    className="mt-1 text-[20px] font-semibold text-[#1F1F1F]"
                  >
                    {selectedAdvisor.fullName}
                  </h2>
                  {selectedAdvisor.organization ? (
                    <p className="mt-0.5 text-xs font-medium text-[#028D47]">
                      {selectedAdvisor.organization}
                    </p>
                  ) : null}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAdvisor(null)}
                aria-label="বন্ধ করুন"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[#E8ECE8] text-[#1F1F1F] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6] hover:text-[#780107] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#780107]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <p className="text-[15px] leading-[1.78] text-[#333333]">
                {selectedAdvisor.fullBio || selectedAdvisor.shortBio}
              </p>
              {selectedAdvisor.expertise?.length ? (
                <div className="border-t border-[#E8ECE8] pt-4">
                  <h3 className="text-sm font-semibold text-[#1F1F1F]">
                    বিশেষজ্ঞতার ক্ষেত্র
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedAdvisor.expertise.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-[#E8ECE8] bg-[#F8F8F6] px-3 py-1 text-xs font-semibold text-[#1F1F1F]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-6 flex flex-col-reverse justify-between gap-3 border-t border-[#E8ECE8] pt-4 sm:flex-row">
              <button
                type="button"
                onClick={() => setSelectedAdvisor(null)}
                className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#780107]"
              >
                বন্ধ করুন
              </button>
              <Link
                href={`/advisors/${selectedAdvisor.slug}`}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] border border-transparent bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
              >
                <span>সম্পূর্ণ পরিচিতি</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
