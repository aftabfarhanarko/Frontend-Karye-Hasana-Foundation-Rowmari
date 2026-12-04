import type { Metadata } from "next";
import { getNotices } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { NoticesBoardClient } from "@/components/notices/NoticesBoardClient";
import { FaqAccordionClient } from "@/components/shared/FaqAccordionClient";
import { PoliciesReaderClient } from "@/components/notices/PoliciesReaderClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "নোটিশ, জ্ঞান কেন্দ্র ও নীতিমালা",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর প্রাতিষ্ঠানিক বিজ্ঞপ্তি, সাধারণ জিজ্ঞাসা (FAQ) এবং অনুদান ও কর্জে হাসানা নীতিমালা।",
  alternates: { canonical: "/notices" },
};

export default function NoticesPage() {
  const notices = getNotices();

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "নোটিশ ও নীতিমালা" }]}
        eyebrow="NOTICES, FAQ & POLICIES"
        title="নোটিশ, জিজ্ঞাসা ও নীতিমালা"
        description="ফাউন্ডেশনের সাম্প্রতিক ঘোষণা, কর্জে হাসানা ও অনুদান সম্পর্কিত সাধারণ জিজ্ঞাসা এবং প্রাতিষ্ঠানিক নীতিমালা।"
      />

      {/* Notices Board */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="ANNOUNCEMENTS"
            heading="প্রাতিষ্ঠানিক নোটিশ ও বিজ্ঞপ্তি"
          />
          <div className="mt-7 max-w-4xl">
            <NoticesBoardClient notices={notices} />
          </div>
        </div>
      </section>

      {/* Searchable FAQ */}
      <section id="faq" className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="KNOWLEDGE CENTER & FAQ"
            heading="সাধারণ জিজ্ঞাসা (FAQ)"
            subtitle="অনুদান, কর্জে হাসানা ও আর্থিক স্বচ্ছতা বিষয়ক সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর।"
          />
          <div className="mt-7 max-w-4xl">
            <FaqAccordionClient />
          </div>
        </div>
      </section>

      {/* Policies / Legal Documents */}
      <section id="policies" className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="LEGAL & GOVERNANCE POLICIES"
            heading="আইনি ও প্রাতিষ্ঠানিক নীতিমালা"
          />
          <div className="mt-7">
            <PoliciesReaderClient />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
