import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BeneficiaryStory } from "@/types/api";
import { BeneficiaryStoryCard } from "@/components/stories/BeneficiaryStoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface DonationFundStoriesSectionProps {
  stories: BeneficiaryStory[];
}

export function DonationFundStoriesSection({ stories }: DonationFundStoriesSectionProps) {
  const featured = stories.slice(0, 4);

  return (
    <section
      aria-label="অনুদান তহবিলসমূহ ও প্রভাব"
      className="rjf-pattern-bg bg-[#F8FAF8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="দায়বদ্ধতা ও সফলতা"
          title="অনুদান তহবিলসমূহ"
          subtitle="সমৃদ্ধ সমাজ বিনির্মাণে আমাদের তহবিলগুলো থেকে বাস্তবায়িত অনুপ্রেরণামূলক মানবিক গল্পসমূহ।"
        />

        <div className="mt-10">
          {featured.length === 0 ? (
            <EmptyState title="কোনো গল্প পাওয়া যায়নি" />
          ) : (
            <MotionReveal>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {featured.map((story) => (
                  <BeneficiaryStoryCard key={story.id} story={story} variant="fund" />
                ))}
              </div>
            </MotionReveal>
          )}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="primary" size="md">
            <Link href="/donate">
              <span>তহবিলে অনুদান প্রদান করুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
