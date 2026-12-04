import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Advisor } from "@/types/api";
import { AdvisorCard } from "@/components/advisors/AdvisorCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

interface AdvisorsPreviewSectionProps {
  advisors: Advisor[];
}

export function AdvisorsPreviewSection({ advisors }: AdvisorsPreviewSectionProps) {
  const featured = advisors.slice(0, 4);

  return (
    <section
      aria-label="উপদেষ্টামণ্ডলী"
      className="bg-white py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="দিকনির্দেশনা"
            title="আমাদের সম্মানিত উপদেষ্টামণ্ডলী"
            subtitle="ফাউন্ডেশনের নীতিমালা, স্বচ্ছতা ও সামাজিক কার্যক্রম পরিচালনায় অভিজ্ঞ উপদেষ্টাদের সুচিন্তিত পরামর্শ।"
          />
        </div>

        <div className="mt-7">
          {featured.length === 0 ? (
            <EmptyState title="উপদেষ্টামণ্ডলীর তথ্য এখনো যুক্ত করা হয়নি" />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((advisor, idx) => (
                <div
                  key={advisor.id}
                  data-aos="fade-up"
                  data-aos-delay={String(idx * 70)}
                >
                  <AdvisorCard advisor={advisor} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-7 text-center">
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
