import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DEMO_EXECUTIVE_COMMITTEE } from "@/data/committee.mock";
import { DEMO_ADVISORY_BOARD } from "@/data/advisors.mock";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SafeImage } from "@/components/ui/SafeImage";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "কার্যনির্বাহী কমিটি ও নেতৃত্ব",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর কার্যনির্বাহী পরিষদ ও উপদেষ্টামণ্ডলীর পরিচিতি।",
  alternates: { canonical: "/committee" },
};

export default function CommitteePage() {
  const officers = DEMO_EXECUTIVE_COMMITTEE.filter(
    (member) => !member.isFeaturedFounder,
  );

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "কার্যনির্বাহী কমিটি" }]}
        eyebrow="LEADERSHIP & GOVERNANCE"
        title="কার্যনির্বাহী কমিটি ও সাংগঠনিক নেতৃত্ব"
        description="ফাউন্ডেশনের স্বচ্ছ হিসাবায়ন, নীতিমালা বাস্তবায়ন এবং মানবিক কার্যক্রম পরিচালনায় নিয়োজিত দায়িত্বশীল নেতৃত্ব।"
      />

      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="EXECUTIVE COUNCIL"
            heading="কার্যনির্বাহী পরিষদ"
            subtitle="সকল প্রকল্প অনুমোদন, আর্থিক নিরীক্ষা ও স্বেচ্ছাসেবক সমন্বয় পরিষদ (নমুনা পর্ষদ তালিকা)।"
          />

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {officers.map((member) => (
              <article
                key={member.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7EBE7] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#780107]/30 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F9F7]">
                  <SafeImage
                    src={member.portraitUrl}
                    fallbackSrc="/images/avatar-placeholder.svg"
                    alt={member.fullName}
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
                    {member.fullBio}
                  </p>
                  <p className="mt-5 border-t border-[#E7EBE7] pt-3 text-xs text-[#647067]">
                    {member.tenure}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Board Preview */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              label="ADVISORY BOARD"
              heading="সম্মানিত উপদেষ্টামণ্ডলী"
              subtitle="শিক্ষা, স্বাস্থ্য, আইন ও দুর্যোগ ব্যবস্থাপনায় অভিজ্ঞ উপদেষ্টাবৃন্দ (নমুনা)।"
            />
            <Link
              href="/advisors"
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
            >
              <span>সকল উপদেষ্টা দেখুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_ADVISORY_BOARD.map((advisor) => (
              <div
                key={advisor.id}
                className="flex flex-col justify-between rounded-[12px] border border-[#E7EBE7] bg-white p-5 transition-colors hover:border-[#780107]/35"
              >
                <div>
                  <p className="text-xs font-semibold text-[#780107]">
                    {advisor.designation}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[#1F1F1F]">
                    {advisor.fullName}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#028D47]">{advisor.affiliation}</p>
                </div>
                <Link
                  href={`/advisors/${advisor.slug}`}
                  className="mt-4 inline-flex items-center gap-1 border-t border-[#E7EBE7] pt-3 text-xs font-semibold text-[#780107] hover:text-[#028D47]"
                >
                  <span>পরিচিতি দেখুন</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
