import type { Metadata } from "next";
import { getAllStories } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { BeneficiaryStoryCard } from "@/components/stories/BeneficiaryStoryCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "মানুষের জীবনে পরিবর্তনের গল্প",
  description:
    "আপনাদের অনুদান কীভাবে মানুষের জীবনে বাস্তব পরিবর্তন এনেছে — কর্জে হাসানা ফাউন্ডেশন রৌমারীর উপকারভোগীদের গল্প।",
  alternates: { canonical: "/beneficiary-stories" },
};

export default function BeneficiaryStoriesPage() {
  const stories = getAllStories();

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "পরিবর্তনের গল্প" }]}
        eyebrow="REAL IMPACT STORIES"
        title="মানুষের জীবনে পরিবর্তনের গল্প"
        description="যাচাইকৃত উপকারভোগী পরিবারগুলোর বাস্তব অভিজ্ঞতা ও স্বাবলম্বী হয়ে ওঠার নির্বাচিত উদাহরণ।"
      />

      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          {stories.length === 0 ? (
            <EmptyState title="কোনো উপকারভোগী গল্প প্রকাশিত নেই" />
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {stories.map((story) => (
                <BeneficiaryStoryCard key={story.id} story={story} variant="fund" />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
