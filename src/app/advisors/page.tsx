import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DEMO_ADVISORY_BOARD } from "@/data/advisors.mock";
import { getAllAdvisors } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { AdvisorCard } from "@/components/advisors/AdvisorCard";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "সম্মানিত উপদেষ্টামণ্ডলী",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর অভিজ্ঞ শিক্ষাবিদ, চিকিৎসক, আইনজীবী ও সমাজসেবক উপদেষ্টামণ্ডলী।",
  alternates: { canonical: "/advisors" },
};

export default function AdvisorsPage() {
  const existing = getAllAdvisors();
  const advisors = existing.map((item, idx) => {
    const sample = DEMO_ADVISORY_BOARD[idx];
    return {
      ...item,
      profileImageUrl: sample?.portraitUrl ?? "/images/avatar-placeholder.svg",
    };
  });

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "উপদেষ্টামণ্ডলী" }]}
        eyebrow="ADVISORY BOARD"
        title="সম্মানিত উপদেষ্টামণ্ডলী"
        description="আমাদের মানবিক প্রকল্প ও প্রাতিষ্ঠানিক স্বচ্ছতা পরিচালনায় সুচিন্তিত দিকনির্দেশনা প্রদানকারী সম্মানিত উপদেষ্টাবৃন্দ।"
        action={
          <Link
            href="/committee"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>কার্যনির্বাহী কমিটি</span>
          </Link>
        }
      />

      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {advisors.map((advisor) => (
              <AdvisorCard key={advisor.id} advisor={advisor} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
