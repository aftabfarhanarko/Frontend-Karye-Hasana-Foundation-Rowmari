import type { Metadata } from "next";
import { getAllActivities } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "চলমান কার্যক্রম",
  description:
    "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের চলমান ও বাস্তবায়িত শিক্ষা, ত্রাণ, চিকিৎসা ও জীবিকায়ন প্রকল্পসমূহ।",
  alternates: { canonical: "/activities" },
};

export default function ActivitiesPage() {
  const activities = getAllActivities();

  return (
    <>
      <section className="bg-[#032D23] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "চলমান কার্যক্রম" }]}
            className="[&_a]:text-[#E6B85C] [&_span]:text-white/90 [&_svg]:text-white/60"
          />
          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            আমাদের চলমান কার্যক্রম
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            রৌমারী ও কুড়িগ্রাম অঞ্চলের মানুষের জীবনমান উন্নয়নে পরিচালিত শিক্ষা, স্বাস্থ্য, পরিবেশ ও জরুরি ত্রাণ কার্যক্রম।
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {activities.length === 0 ? (
            <EmptyState title="বর্তমানে কোনো কার্যক্রম প্রকাশিত নেই" />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
