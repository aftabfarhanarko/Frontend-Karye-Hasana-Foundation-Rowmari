import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { DonorsDirectoryClient } from "@/components/donors/DonorsDirectoryClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "সম্মানিত দাতাবৃন্দ ও পৃষ্ঠপোষকবৃন্দ",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর সম্মানিত আজীবন ও নিয়মিত দাতা সদস্যদের পরিচিতি এবং দাতা সদস্যপদ গ্রহণের তথ্য।",
  alternates: { canonical: "/donors" },
};

const MEMBERSHIP_TIERS = [
  {
    number: "০১",
    title: "আজীবন দাতা সদস্য",
    description:
      "এককালীন বা নির্ধারিত স্থায়ী অবদানের মাধ্যমে মানবিক তহবিল ও কর্জে হাসানা কার্যক্রমে দীর্ঘমেয়াদী অংশীদারিত্ব।",
    benefit: "বার্ষিক অডিট সারসংক্ষেপ ও সাধারণ সভায় আমন্ত্রণ",
  },
  {
    number: "০২",
    title: "নিয়মিত মাসিক দাতা সদস্য",
    description:
      "প্রতি মাসে সামর্থ্য অনুযায়ী নির্দিষ্ট পরিমাণ অনুদান দিয়ে শিক্ষা বৃত্তি ও চিকিৎসা সহায়তা চালু রাখা।",
    benefit: "প্রকল্প অগ্রগতির নিয়মিত আপডেট ও রশিদ",
  },
  {
    number: "০৩",
    title: "বিশেষ প্রকল্প পৃষ্ঠপোষক",
    description:
      "নলকূপ স্থাপন, শীতবস্ত্র বিতরণ বা একটি অসচ্ছল পরিবারের সম্পূর্ণ স্বনির্ভরতার দায়িত্ব গ্রহণ।",
    benefit: "সরাসরি প্রকল্প বাস্তবায়নের স্বচ্ছ প্রতিবেদন",
  },
] as const;

export default function DonorsPage() {
  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "সম্মানিত দাতাবৃন্দ" }]}
        eyebrow="DONOR RECOGNITION"
        title="সম্মানিত দাতাবৃন্দ"
        description="আপনার নিয়মিত ও আন্তরিক অনুদান রৌমারীর অসহায় মানুষদের স্বনির্ভর ও সম্মানজনক জীবন গড়তে সাহায্য করে।"
      />

      {/* Membership Tiers */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="PARTICIPATION"
            heading="দাতা সদস্য হওয়ার সুযোগসমূহ"
            subtitle="যেকোনো শ্রেণির দাতা সদস্য হিসেবে যুক্ত হয়ে মানবকল্যাণমূলক কার্যক্রমে স্থায়ী অবদান রাখুন।"
          />

          <div className="mt-8 grid grid-cols-1 divide-y divide-[#E7EBE7] border-y border-[#E7EBE7] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {MEMBERSHIP_TIERS.map((tier) => (
              <div key={tier.number} className="py-7 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <p className="text-[28px] font-semibold leading-none text-[#780107]">
                  {tier.number}
                </p>
                <h3 className="mt-3 text-[19px] font-semibold text-[#1F1F1F]">
                  {tier.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[#333333]">
                  {tier.description}
                </p>
                <p className="mt-3 text-xs font-semibold text-[#028D47]">{tier.benefit}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/donate"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>এখনই অনুদান প্রদান করুন</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-white px-5 py-2.5 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
            >
              <span>দাতা সদস্যপদের জন্য যোগাযোগ</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Donors Directory */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="DONOR DIRECTORY"
            heading="সম্মানিত দাতা ও পৃষ্ঠপোষক তালিকা"
            subtitle="অনুসন্ধান ও শ্রেণি অনুযায়ী দাতা তালিকা ফিল্টার করুন।"
          />

          <div className="mt-7">
            <DonorsDirectoryClient />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
