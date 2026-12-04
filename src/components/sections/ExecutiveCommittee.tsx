"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import {
  DEMO_COMMITTEE_HEADER,
  DEMO_EXECUTIVE_COMMITTEE,
  type EditorialCommitteeMemberMock,
} from "@/data/committee.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils/cn";

export function ExecutiveCommittee() {
  const [selectedMember, setSelectedMember] =
    useState<EditorialCommitteeMemberMock | null>(null);

  return (
    <section
      aria-label={DEMO_COMMITTEE_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeader
            label={DEMO_COMMITTEE_HEADER.eyebrow}
            heading={DEMO_COMMITTEE_HEADER.title}
            subtitle={DEMO_COMMITTEE_HEADER.subtitle}
          />
          <Link
            href={DEMO_COMMITTEE_HEADER.viewAllHref}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#028D47] transition-colors hover:border-[#028D47] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_COMMITTEE_HEADER.viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile: 1-col | Laptop: 2-col | Desktop: 3-col (Consistent 4:5 Portraits) */}
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-8">
          {DEMO_EXECUTIVE_COMMITTEE.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 70)}
              className={cn(
                "group flex flex-col rounded-[14px] border bg-white p-5 transition-colors",
                member.isFeaturedFounder
                  ? "border-[#028D47]/35"
                  : "border-[#E8ECE8] hover:border-[#028D47]/30",
              )}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-[#F8F8F6]">
                <SafeImage
                  src={member.portraitUrl}
                  fallbackSrc="/images/avatar-placeholder.svg"
                  alt={member.fullName}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={cn(
                    "object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]",
                  )}
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col">
                <span
                  className={cn(
                    "text-xs font-semibold",
                    member.isFeaturedFounder ? "text-[#780107]" : "text-[#028D47]",
                  )}
                >
                  {member.role}
                </span>
                <h3 className="mt-1 text-[20px] font-semibold leading-snug text-[#202923]">
                  {member.fullName}
                </h3>
                <p className="mt-0.5 text-xs text-[#6B756F]">{member.department}</p>

                <p className="mt-3 flex-1 text-[14.5px] leading-[1.7] text-[#6B756F]">
                  {member.shortBio}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-[#E8ECE8] pt-3">
                  <span className="text-xs text-[#6B756F]">{member.tenure}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#028D47] transition-colors hover:text-[#780107]"
                  >
                    <span>বিস্তারিত দেখুন</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Local Profile Detail Dialog */}
      {selectedMember ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="committee-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202923]/40 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="w-full max-w-lg rounded-[16px] border border-[#E8ECE8] bg-white p-6 shadow-lg sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E8ECE8] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#028D47]">
                  {selectedMember.role}
                </p>
                <h3
                  id="committee-dialog-title"
                  className="mt-1 text-[22px] font-semibold text-[#202923]"
                >
                  {selectedMember.fullName}
                </h3>
                <p className="mt-0.5 text-xs text-[#6B756F]">
                  {selectedMember.department}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="বন্ধ করুন"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-[#E8ECE8] text-[#202923] hover:border-[#028D47] hover:text-[#028D47]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <p className="text-[15px] leading-[1.78] text-[#6B756F]">
                {selectedMember.fullBio}
              </p>
              <p className="text-xs font-medium text-[#6B756F]">
                দায়িত্বকাল: {selectedMember.tenure}
              </p>
            </div>

            <div className="mt-6 flex justify-end border-t border-[#E8ECE8] pt-4">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="inline-flex min-h-[40px] cursor-pointer items-center rounded-[10px] bg-[#028D47] px-4 py-2 text-sm font-semibold text-white hover:bg-[#027239]"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
