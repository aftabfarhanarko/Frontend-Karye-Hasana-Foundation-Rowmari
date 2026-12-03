import Link from "next/link";
import { ArrowRight, Award, GraduationCap, ShieldCheck } from "lucide-react";
import { FOUNDATION_MISSION_VISION } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function MissionVisionSection() {
  const pillars = [
    {
      title: FOUNDATION_MISSION_VISION.missionTitle,
      description: FOUNDATION_MISSION_VISION.missionText,
      icon: GraduationCap,
    },
    {
      title: FOUNDATION_MISSION_VISION.visionTitle,
      description: FOUNDATION_MISSION_VISION.visionText,
      icon: Award,
    },
    {
      title: FOUNDATION_MISSION_VISION.commitmentTitle,
      description: FOUNDATION_MISSION_VISION.commitmentText,
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      aria-label="আমাদের লক্ষ্য ও স্বপ্ন"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="লক্ষ্য ও আদর্শ"
          title="আমাদের লক্ষ্য, আমাদের স্বপ্ন"
          subtitle="মানবকল্যাণ, শিক্ষা বিস্তার ও টেকসই সামাজিক উন্নয়নে রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের মূল স্তম্ভসমূহ।"
        />

        <MotionReveal>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col items-center rounded-2xl border border-[#dce5df] bg-[#F8FAF8] p-7 text-center shadow-xs transition-colors hover:border-[#078747]/35"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6B85C]/25 text-[#064B36]">
                    <Icon className="h-7 w-7 text-[#c58f24]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#032D23]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#68746C]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </MotionReveal>

        <div className="mt-10 text-center">
          <Button asChild variant="primary" size="md">
            <Link href="/about">
              <span>বিস্তারিত জানুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
