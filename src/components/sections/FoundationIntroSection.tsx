import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Target } from "lucide-react";
import { FOUNDATION_MISSION_VISION, SITE_BRAND } from "@/constants/site";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function FoundationIntroSection() {
  return (
    <section
      aria-label="প্রতিষ্ঠান পরিচিতি"
      className="islamic-pattern-bg border-y border-[#E8EAE5] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] p-2.5 shadow-xs">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                  <SafeImage
                    src="/images/about-community.jpg"
                    alt="কর্জে হাসানা ফাউন্ডেশন রৌমারীর শিক্ষা ও মানবিক সহায়তা কার্যক্রম"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs font-semibold text-[#334155]">
                  <span>{SITE_BRAND.fullNameBn}</span>
                  <span className="rounded-md bg-[#A50016]/10 px-3 py-1 text-[#A50016]">
                    {SITE_BRAND.addressBn}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <span className="inline-flex items-center rounded-md border border-[#008046]/20 bg-[#008046]/8 px-3 py-1 text-xs font-semibold text-[#008046]">
                প্রতিষ্ঠান পরিচিতি
              </span>
              <h2 className="text-2xl font-extrabold leading-snug text-[#334155] sm:text-3xl">
                {FOUNDATION_MISSION_VISION.introTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#64748B] sm:text-base">
                {FOUNDATION_MISSION_VISION.introDescription}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#334155]">
                    <Target className="h-4 w-4 text-[#008046]" aria-hidden="true" />
                    <span>{FOUNDATION_MISSION_VISION.missionTitle}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                    {FOUNDATION_MISSION_VISION.missionText}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#334155]">
                    <Compass className="h-4 w-4 text-[#A50016]" aria-hidden="true" />
                    <span>{FOUNDATION_MISSION_VISION.visionTitle}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                    {FOUNDATION_MISSION_VISION.visionText}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[#334155] sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A50016]" aria-hidden="true" />
                <span>{FOUNDATION_MISSION_VISION.commitmentText}</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild variant="primary" size="md">
                  <Link href="/about">
                    <span>আমাদের সম্পর্কে আরও জানুন</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outlineGreen" size="md">
                  <Link href="/committee">কার্যনির্বাহী কমিটি দেখুন</Link>
                </Button>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
