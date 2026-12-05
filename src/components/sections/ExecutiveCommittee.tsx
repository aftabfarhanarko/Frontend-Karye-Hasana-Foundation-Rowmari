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

export function ExecutiveCommittee() {
  const [selectedMember, setSelectedMember] =
    useState<EditorialCommitteeMemberMock | null>(null);

  const officers = DEMO_EXECUTIVE_COMMITTEE.filter(
    (member) => !member.isFeaturedFounder,
  );

  return (
    <section
      aria-label={DEMO_COMMITTEE_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left"
        >
          <SectionHeader
            label={DEMO_COMMITTEE_HEADER.eyebrow}
            heading={DEMO_COMMITTEE_HEADER.title}
            subtitle={DEMO_COMMITTEE_HEADER.subtitle}
            align="center"
            className="sm:mx-0 sm:text-left"
          />
          <Link
            href={DEMO_COMMITTEE_HEADER.viewAllHref}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-transparent bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_COMMITTEE_HEADER.viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {officers.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 70)}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8ECE8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#780107]/30 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F8F6]">
                <SafeImage
                  src={member.portraitUrl}
                  fallbackSrc="/images/avatar-placeholder.svg"
                  alt={member.fullName}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/35 bg-white/90 px-3 py-1 text-xs font-semibold text-[#780107] backdrop-blur-sm">
                  {member.role}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 text-center sm:text-left">
                <h3 className="text-[18px] font-bold leading-snug text-[#1F1F1F]">
                  {member.fullName}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#028D47]">
                  {member.department}
                </p>
                <p className="mt-3 line-clamp-3 flex-1 text-[14px] leading-[1.7] text-[#333333]">
                  {member.shortBio}
                </p>
                <div className="mt-4 flex flex-col items-center gap-2 border-t border-[#E8ECE8] pt-3 sm:flex-row sm:justify-between sm:gap-3">
                  <span className="text-xs text-[#647067]">{member.tenure}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-[8px] border border-transparent bg-transparent px-2 text-xs font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6] hover:text-[#780107]"
                  >
                    <span>বিস্তারিত</span>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1F1F]/40 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="w-full max-w-lg rounded-[16px] border border-[#E8ECE8] bg-white p-6 shadow-lg sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E8ECE8] pb-4">
              <div className="text-center sm:text-left">
                <p className="text-xs font-semibold text-[#780107]">
                  {selectedMember.role}
                </p>
                <h3
                  id="committee-dialog-title"
                  className="mt-1 text-[22px] font-semibold text-[#1F1F1F]"
                >
                  {selectedMember.fullName}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#028D47]">
                  {selectedMember.department}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="বন্ধ করুন"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-transparent bg-transparent text-[#1F1F1F] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6] hover:text-[#780107]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-center sm:text-left">
              <p className="text-[15px] leading-[1.78] text-[#333333]">
                {selectedMember.fullBio}
              </p>
              <p className="text-xs font-medium text-[#333333]">
                দায়িত্বকাল: {selectedMember.tenure}
              </p>
            </div>

            <div className="mt-6 flex justify-center border-t border-[#E8ECE8] pt-4 sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="inline-flex min-h-[40px] cursor-pointer items-center rounded-[10px] border border-transparent bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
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
