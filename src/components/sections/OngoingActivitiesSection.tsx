import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Activity } from "@/types/api";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface OngoingActivitiesSectionProps {
  activities: Activity[];
}

export function OngoingActivitiesSection({ activities }: OngoingActivitiesSectionProps) {
  return (
    <section
      aria-label="আমাদের কার্যক্রম"
      className="bg-[#F8F5F2] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="মানবিক উদ্যোগ"
          title="আমাদের চলমান কার্যক্রম"
          subtitle="সুদমুক্ত কর্জে হাসানা, শিক্ষা বৃত্তি, স্বাস্থ্যসেবা এবং জরুরি ত্রাণ নিয়ে রৌমারী ও চরাঞ্চলে পরিচালিত সামাজিক কল্যাণমূলক কর্মসূচি।"
        />

        <div className="mt-10">
          {activities.length === 0 ? (
            <EmptyState title="বর্তমানে কোনো চলমান কার্যক্রম প্রকাশিত নেই" />
          ) : (
            <MotionReveal>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {activities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))}
              </div>
            </MotionReveal>
          )}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="md">
            <Link href="/activities">
              <span>সকল কার্যক্রম দেখুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
