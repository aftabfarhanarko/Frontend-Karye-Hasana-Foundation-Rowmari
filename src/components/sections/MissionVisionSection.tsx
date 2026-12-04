import Link from "next/link";
import { ArrowRight, Award, GraduationCap, ShieldCheck } from "lucide-react";
import { FOUNDATION_MISSION_VISION } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

export function MissionVisionSection() {
  const pillars = [
    {
      title: "শিক্ষা ও দক্ষতা উন্নয়ন",
      description: FOUNDATION_MISSION_VISION.missionText,
      icon: GraduationCap,
      iconStyle: "bg-[#A50016]/10 text-[#A50016]",
      borderHover: "hover:border-[#A50016]/35",
    },
    {
      title: "সেবা ও স্বনির্ভরতা",
      description: FOUNDATION_MISSION_VISION.visionText,
      icon: Award,
      iconStyle: "bg-[#009B55]/10 text-[#009B55]",
      borderHover: "hover:border-[#009B55]/35",
    },
    {
      title: FOUNDATION_MISSION_VISION.commitmentTitle,
      description: FOUNDATION_MISSION_VISION.commitmentText,
      icon: ShieldCheck,
      iconStyle: "bg-[#A50016]/10 text-[#A50016]",
      borderHover: "hover:border-[#A50016]/35",
    },
  ];

  return (
    <section
      aria-label="আমাদের লক্ষ্য, আমাদের স্বপ্ন"
      className="border-y border-[#E8EAE5] bg-[#FAFAF7] py-8 sm:py-11"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="লক্ষ্য ও আদর্শ"
            title="আমাদের লক্ষ্য, আমাদের স্বপ্ন"
            subtitle="মানবকল্যাণ, সুদমুক্ত কর্জে হাসানা ও শিক্ষা বিস্তারে কর্জে হাসানা ফাউন্ডেশন রৌমারীর মূল স্তম্ভসমূহ।"
          />
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                data-aos="fade-up"
                data-aos-delay={String(idx * 80)}
                className={cn(
                  "flex flex-col items-center rounded-2xl border border-[#E8EAE5] bg-white p-6 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
                  pillar.borderHover,
                )}
              >
                <div
                  className={cn(
                    "flex h-13 w-13 items-center justify-center rounded-xl",
                    pillar.iconStyle,
                  )}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#334155]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-7 text-center">
          <Button asChild variant="secondary" size="md">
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
