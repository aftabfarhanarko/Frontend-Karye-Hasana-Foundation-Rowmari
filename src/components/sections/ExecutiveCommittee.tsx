"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, X } from "lucide-react";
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

  const founder =
    DEMO_EXECUTIVE_COMMITTEE.find((m) => m.isFeaturedFounder) ??
    DEMO_EXECUTIVE_COMMITTEE[0];
  const officers = DEMO_EXECUTIVE_COMMITTEE.filter((m) => m.id !== founder?.id);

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
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_COMMITTEE_HEADER.viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Leadership Showcase */}
        <div className="mt-8 grid grid-cols-1 gap-7 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Featured Founder & Chairman Editorial Card */}
          {founder ? (
            <article
              data-aos="fade-up"
              className="group flex flex-col justify-between rounded-[14px] border border-[#E8ECE8] bg-white p-5 transition-colors hover:border-[#780107]/35 sm:p-6 lg:col-span-6"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-5">
                  <div className="relative mx-auto aspect-[4/5] max-w-[230px] overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-[#F8F8F6] sm:max-w-none">
                    <SafeImage
                      src={founder.portraitUrl}
                      fallbackSrc="/images/avatar-placeholder.svg"
                      alt={founder.fullName}
                      fill
                      sizes="(max-width: 640px) 230px, 260px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="space-y-3 sm:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E8ECE8] bg-[#F8F8F6] px-2.5 py-1 font-en text-[11px] font-semibold uppercase tracking-[0.12em] text-[#780107]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                    FOUNDER & CHAIRMAN
                  </span>

                  <div>
                    <h3 className="text-[22px] font-semibold leading-snug text-[#1F1F1F] sm:text-[24px]">
                      {founder.fullName}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#028D47]">
                      {founder.role}
                    </p>
                    <p className="text-xs text-[#333333]">{founder.department}</p>
                  </div>

                  <div aria-hidden="true" className="h-[2px] w-10 bg-[#780107]" />

                  <p className="text-[14.5px] leading-[1.75] text-[#333333]">
                    {founder.shortBio}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8ECE8] pt-4">
                <span className="text-xs font-medium text-[#333333]">
                  মেয়াদ: {founder.tenure}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedMember(founder)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#780107] transition-colors hover:text-[#028D47]"
                >
                  <span>সম্পূর্ণ পরিচিতি দেখুন</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ) : null}

          {/* Right: Stacked Executive Committee Officers Roster */}
          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="flex flex-col justify-between divide-y divide-[#E8ECE8] rounded-[14px] border border-[#E8ECE8] bg-white px-5 sm:px-6 lg:col-span-6"
          >
            {officers.map((member) => (
              <article
                key={member.id}
                className="group flex items-start gap-4 py-5 transition-colors"
              >
                {/* Clean Avatar / Monogram Frame */}
                {member.isPlaceholderPortrait ? (
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] border border-[#E8ECE8] bg-[#F8F8F6] text-sm font-semibold text-[#780107] transition-colors group-hover:border-[#780107]/40 sm:h-16 sm:w-16"
                  >
                    {member.monogram}
                  </div>
                ) : (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-[#F8F8F6] sm:h-16 sm:w-16">
                    <SafeImage
                      src={member.portraitUrl}
                      fallbackSrc="/images/avatar-placeholder.svg"
                      alt={member.fullName}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#780107]">
                      {member.role}
                    </span>
                    <span className="text-[11px] text-[#333333]">{member.tenure}</span>
                  </div>

                  <h3 className="mt-0.5 text-[17px] font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#780107]">
                    {member.fullName}
                  </h3>
                  <p className="text-xs font-medium text-[#028D47]">{member.department}</p>

                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.68] text-[#333333]">
                    {member.shortBio}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#780107] transition-colors hover:text-[#028D47]"
                  >
                    <span>বিস্তারিত দেখুন</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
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
              <div>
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
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-[#E8ECE8] text-[#1F1F1F] hover:border-[#780107] hover:text-[#780107]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <p className="text-[15px] leading-[1.78] text-[#333333]">
                {selectedMember.fullBio}
              </p>
              <p className="text-xs font-medium text-[#333333]">
                দায়িত্বকাল: {selectedMember.tenure}
              </p>
            </div>

            <div className="mt-6 flex justify-end border-t border-[#E8ECE8] pt-4">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="inline-flex min-h-[40px] cursor-pointer items-center rounded-[10px] bg-[#780107] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5D0105]"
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
