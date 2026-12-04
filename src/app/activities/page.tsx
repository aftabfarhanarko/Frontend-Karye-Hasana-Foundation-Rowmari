import type { Metadata } from "next";
import { getAllActivities } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { ActivitiesDirectoryClient } from "@/components/activities/ActivitiesDirectoryClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "আমাদের মানবিক কর্মসূচি",
  description:
    "কর্যে হাসানা ফাউন্ডেশন রৌমারীর চলমান ও বাস্তবায়িত শিক্ষা, ত্রাণ, চিকিৎসা ও জীবিকায়ন প্রকল্পসমূহ।",
  alternates: { canonical: "/activities" },
};

export default function ActivitiesPage() {
  const activities = getAllActivities();

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "মানবিক কর্মসূচি" }]}
        eyebrow="HUMANITARIAN PROGRAMS"
        title="আমাদের মানবিক কর্মসূচি"
        description="রৌমারী ও কুড়িগ্রাম অঞ্চলের মানুষের জীবনমান উন্নয়নে পরিচালিত শিক্ষা, সুদমুক্ত কর্জে হাসানা, স্বাস্থ্য ও জরুরি ত্রাণ কার্যক্রম।"
      />

      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <ActivitiesDirectoryClient activities={activities} />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
