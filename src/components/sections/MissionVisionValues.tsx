import { DEMO_ORGANIZATION_OVERVIEW } from "@/data/organization.mock";
import { FOUNDATION_MISSION_VISION } from "@/constants/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { cn } from "@/lib/utils/cn";

export function MissionVisionValues() {
  const pillars = [
    {
      number: "০১",
      title: "আমাদের লক্ষ্য",
      description: FOUNDATION_MISSION_VISION.missionText,
      accent: "text-[#780107]",
    },
    {
      number: "০২",
      title: "আমাদের স্বপ্ন",
      description: FOUNDATION_MISSION_VISION.visionText,
      accent: "text-[#028D47]",
    },
    {
      number: "০৩",
      title: FOUNDATION_MISSION_VISION.commitmentTitle,
      description: FOUNDATION_MISSION_VISION.commitmentText,
      accent: "text-[#780107]",
    },
  ];

  return (
    <section
      aria-label="আমাদের লক্ষ্য, আমাদের স্বপ্ন ও অঙ্গীকার"
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeader
            label="OUR PURPOSE"
            heading="আমাদের লক্ষ্য, আমাদের স্বপ্ন ও অঙ্গীকার"
            subtitle={DEMO_ORGANIZATION_OVERVIEW.captionLocation}
          />
        </div>

        {/* Three Editorial Columns Separated by Thin Dividers (Zero Colored Cards) */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#E8ECE8] border-t border-[#E8ECE8] lg:mt-10 lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:border-b">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.number}
              data-aos="fade-up"
              data-aos-delay={String(idx * 80)}
              className="py-7 lg:px-8 lg:py-9 lg:first:pl-0 lg:last:pr-0"
            >
              <p
                className={cn(
                  "text-[34px] font-semibold leading-none tracking-tight sm:text-[42px]",
                  pillar.accent,
                )}
              >
                {pillar.number}
              </p>
              <h3 className="mt-4 text-[20px] font-semibold text-[#202923]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.78] text-[#6B756F]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
