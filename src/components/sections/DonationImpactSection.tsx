import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BeneficiaryStory } from "@/types/api";
import { BeneficiaryStoryCard } from "@/components/stories/BeneficiaryStoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

interface DonationImpactSectionProps {
  stories: BeneficiaryStory[];
}

export function DonationImpactSection({ stories }: DonationImpactSectionProps) {
  const featured = stories.slice(0, 4);

  return (
    <section
      aria-label="আমাদের কার্যক্রমের মাধ্যমে পরিবর্তন"
      className="bg-white py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="relative overflow-hidden rounded-2xl border border-[#A50016]/15 bg-[#FDF6F6] px-4 py-8 sm:px-8 sm:py-10"
        >
          <SectionHeading
            eyebrow="বাস্তব পরিবর্তন"
            title="আমাদের কার্যক্রমের মাধ্যমে পরিবর্তন"
            subtitle="আপনার অনুদান ও ভালোবাসায় কীভাবে অসহায় পরিবারগুলো নতুন জীবনের পথে এগিয়ে যাচ্ছে তার নির্বাচিত কিছু উদাহরণ।"
            tone="secondary"
          />

          <div className="mt-10">
            {featured.length === 0 ? (
              <EmptyState title="এখনো কোনো উপকারভোগীর গল্প যুক্ত করা হয়নি" />
            ) : (
              <div className="grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
                {featured.map((story, idx) => (
                  <div
                    key={story.id}
                    data-aos="fade-up"
                    data-aos-delay={String(idx * 80)}
                  >
                    <BeneficiaryStoryCard story={story} variant="impact" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 text-center">
            <Button asChild variant="outline" size="md">
              <Link href="/beneficiary-stories">
                <span>সকল পরিবর্তনের গল্প দেখুন</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
