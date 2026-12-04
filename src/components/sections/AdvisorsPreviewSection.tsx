import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Advisor } from "@/types/api";
import { AdvisorCard } from "@/components/advisors/AdvisorCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface AdvisorsPreviewSectionProps {
  advisors: Advisor[];
}

export function AdvisorsPreviewSection({ advisors }: AdvisorsPreviewSectionProps) {
  const featured = advisors.slice(0, 4);

  return (
    <section
      aria-label="উপদেষ্টামণ্ডলী"
      className="bg-[#FAFAF7] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="দিকনির্দেশনা"
          title="আমাদের সম্মানিত উপদেষ্টামণ্ডলী"
          subtitle="ফাউন্ডেশনের নীতিমালা, স্বচ্ছতা ও সামাজিক কার্যক্রম পরিচালনায় অভিজ্ঞ উপদেষ্টাদের সুচিন্তিত পরামর্শ।"
        />

        <div className="mt-10">
          {featured.length === 0 ? (
            <EmptyState title="উপদেষ্টামণ্ডলীর তথ্য এখনো যুক্ত করা হয়নি" />
          ) : (
            <MotionReveal>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featured.map((advisor) => (
                  <AdvisorCard key={advisor.id} advisor={advisor} />
                ))}
              </div>
            </MotionReveal>
          )}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="md">
            <Link href="/advisors">
              <span>সকল উপদেষ্টা দেখুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
