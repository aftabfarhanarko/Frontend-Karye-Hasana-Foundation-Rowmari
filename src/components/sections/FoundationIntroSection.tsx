import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Target } from "lucide-react";
import { FOUNDATION_MISSION_VISION, SITE_BRAND } from "@/constants/site";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function FoundationIntroSection() {
  return (
    <section
      aria-label="ফাউন্ডেশন পরিচিতি"
      className="bg-[#F8FAF8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Visual */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#dce5df] bg-white p-2.5 shadow-sm">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <SafeImage
                    src="/images/about-community.jpg"
                    alt="রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের শিক্ষা সহায়তা কার্যক্রম"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs font-semibold text-[#064B36]">
                  <span>{SITE_BRAND.fullNameBn}</span>
                  <span className="rounded-full bg-[#078747]/10 px-3 py-1 text-[#078747]">
                    {SITE_BRAND.addressBn}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-[#078747]/20 bg-[#078747]/10 px-3.5 py-1 text-xs font-semibold text-[#064B36]">
                আমাদের সম্পর্কে
              </span>
              <h2 className="text-2xl font-extrabold leading-snug text-[#032D23] sm:text-3xl">
                {FOUNDATION_MISSION_VISION.introTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#68746C] sm:text-base">
                {FOUNDATION_MISSION_VISION.introDescription}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#dce5df] bg-white p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#064B36]">
                    <Target className="h-4 w-4 text-[#078747]" aria-hidden="true" />
                    <span>{FOUNDATION_MISSION_VISION.missionTitle}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#68746C] sm:text-sm">
                    {FOUNDATION_MISSION_VISION.missionText}
                  </p>
                </div>

                <div className="rounded-xl border border-[#dce5df] bg-white p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#064B36]">
                    <Compass className="h-4 w-4 text-[#E6B85C]" aria-hidden="true" />
                    <span>{FOUNDATION_MISSION_VISION.visionTitle}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#68746C] sm:text-sm">
                    {FOUNDATION_MISSION_VISION.visionText}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[#202923] sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#078747]" aria-hidden="true" />
                <span>{FOUNDATION_MISSION_VISION.commitmentText}</span>
              </div>

              <div>
                <Button asChild variant="primary" size="md">
                  <Link href="/about">
                    <span>আমাদের সম্পর্কে আরও জানুন</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
