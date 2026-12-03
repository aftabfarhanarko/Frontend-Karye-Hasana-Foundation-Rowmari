import type { Metadata } from "next";
import { getAllAdvisors } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { AdvisorCard } from "@/components/advisors/AdvisorCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "উপদেষ্টামণ্ডলী",
  description:
    "কর্যে হাসানা ফাউন্ডেশন রৌমারীর অভিজ্ঞ শিক্ষাবিদ, চিকিৎসক, আইনজীবী ও সমাজসেবক উপদেষ্টামণ্ডলী।",
  alternates: { canonical: "/advisors" },
};

export default function AdvisorsPage() {
  const advisors = getAllAdvisors();

  return (
    <>
      <section className="border-b border-[#DCE5DF] bg-[#F8FAF8] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "উপদেষ্টামণ্ডলী" }]} />
          <h1 className="mt-4 text-3xl font-extrabold text-[#078747] sm:text-4xl">
            সম্মানিত উপদেষ্টামণ্ডলী
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#68746C] sm:text-base">
            আমাদের মানবিক প্রকল্প ও প্রাতিষ্ঠানিক স্বচ্ছতা পরিচালনায় সুচিন্তিত দিকনির্দেশনা প্রদানকারী সম্মানিত উপদেষ্টাবৃন্দ।
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {advisors.length === 0 ? (
            <EmptyState title="উপদেষ্টাদের তথ্য এখনো যুক্ত করা হয়নি" />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {advisors.map((advisor) => (
                <AdvisorCard key={advisor.id} advisor={advisor} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
