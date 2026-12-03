import type { Metadata } from "next";
import { getAllStories } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { BeneficiaryStoryCard } from "@/components/stories/BeneficiaryStoryCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "উপকারভোগী ও পরিবর্তনের গল্প",
  description:
    "আপনাদের অনুদান কীভাবে মানুষের জীবনে বাস্তব পরিবর্তন এনেছে — রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের উপকারভোগীদের গল্প।",
  alternates: { canonical: "/beneficiary-stories" },
};

export default function BeneficiaryStoriesPage() {
  const stories = getAllStories();

  return (
    <>
      <section className="bg-[#032D23] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "উপকারভোগী গল্প" }]}
            className="[&_a]:text-[#E6B85C] [&_span]:text-white/90 [&_svg]:text-white/60"
          />
          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            আমাদের কার্যক্রমের মাধ্যমে পরিবর্তন
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            যাচাইকৃত উপকারভোগী পরিবারগুলোর বাস্তব অভিজ্ঞতা ও স্বাবলম্বী হয়ে ওঠার গল্পসমূহ।
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {stories.length === 0 ? (
            <EmptyState title="কোনো উপকারভোগী গল্প প্রকাশিত নেই" />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {stories.map((story) => (
                <BeneficiaryStoryCard key={story.id} story={story} variant="fund" />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
