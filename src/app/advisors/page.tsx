import type { Metadata } from "next";
import { getAllAdvisors } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { AdvisorCard } from "@/components/advisors/AdvisorCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "উপদেষ্টামণ্ডলী",
  description:
    "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের অভিজ্ঞ শিক্ষাবিদ, চিকিৎসক, আইনজীবী ও সমাজসেবক উপদেষ্টামণ্ডলী।",
  alternates: { canonical: "/advisors" },
};

export default function AdvisorsPage() {
  const advisors = getAllAdvisors();

  return (
    <>
      <section className="bg-[#032D23] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "উপদেষ্টামণ্ডলী" }]}
            className="[&_a]:text-[#E6B85C] [&_span]:text-white/90 [&_svg]:text-white/60"
          />
          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            সম্মানিত উপদেষ্টামণ্ডলী
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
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
