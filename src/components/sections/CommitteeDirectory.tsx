"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  DEMO_EXECUTIVE_COMMITTEE,
  type EditorialCommitteeMemberMock,
} from "@/data/committee.mock";
import { SafeImage } from "@/components/ui/SafeImage";

export function CommitteeDirectory() {
  const [selectedMember, setSelectedMember] =
    useState<EditorialCommitteeMemberMock | null>(null);
  const officers = DEMO_EXECUTIVE_COMMITTEE.filter(
    (member) => !member.isFeaturedFounder,
  );

  useEffect(() => {
    if (!selectedMember) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMember(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMember]);

  return (
    <>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {officers.map((member, idx) => (
          <button
            key={member.id}
            type="button"
            aria-label={`${member.fullName}, ${member.role} — বিস্তারিত দেখুন`}
            onClick={() => setSelectedMember(member)}
            data-aos="fade-up"
            data-aos-delay={String(idx * 60)}
            className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E7EBE7] bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#780107]/30 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#780107]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F9F7]">
              <SafeImage
                src={member.portraitUrl}
                fallbackSrc="/images/avatar-placeholder.svg"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-[18px] font-bold leading-snug text-[#1F1F1F]">
                {member.fullName}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-[#028D47]">
                {member.department}
              </p>
              <p className="mt-3 flex-1 text-[14.5px] leading-[1.75] text-[#333333]">
                {member.shortBio}
              </p>
              <p className="mt-5 border-t border-[#E7EBE7] pt-3 text-xs text-[#647067]">
                {member.tenure}
              </p>
            </div>
          </button>
        ))}
      </div>

      {selectedMember ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="committee-member-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1F1F]/50 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="w-full max-w-lg rounded-[16px] border border-[#E7EBE7] bg-white p-6 shadow-xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E7EBE7] pb-4">
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E7EBE7] bg-[#F8F9F7]">
                  <SafeImage
                    src={selectedMember.portraitUrl}
                    fallbackSrc="/images/avatar-placeholder.svg"
                    alt={selectedMember.fullName}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#780107]">
                    {selectedMember.role}
                  </p>
                  <h2
                    id="committee-member-dialog-title"
                    className="mt-1 text-[22px] font-semibold text-[#1F1F1F]"
                  >
                    {selectedMember.fullName}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[#028D47]">
                    {selectedMember.department}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="বন্ধ করুন"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[#E7EBE7] text-[#1F1F1F] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7] hover:text-[#780107] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#780107]"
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

            <div className="mt-6 flex justify-end border-t border-[#E7EBE7] pt-4">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="inline-flex min-h-[40px] cursor-pointer items-center rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#780107]"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
