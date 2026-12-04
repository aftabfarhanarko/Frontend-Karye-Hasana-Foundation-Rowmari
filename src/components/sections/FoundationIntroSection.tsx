import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Target } from "lucide-react";
import { FOUNDATION_MISSION_VISION, SITE_BRAND } from "@/constants/site";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { CountUpNumber } from "@/components/ui/CountUpNumber";

export function FoundationIntroSection() {
  return (
    <section
      aria-label="প্রতিষ্ঠান পরিচিতি"
      className="islamic-pattern-bg border-y border-[#E8EAE5] py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-11">
          <div data-aos="fade-up" className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#E8EAE5] bg-white p-2.5 shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <SafeImage
                  src="/images/about-community.jpg"
                  alt="কর্জে হাসানা ফাউন্ডেশন রৌমারীর শিক্ষা ও মানবিক সহায়তা কার্যক্রম"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {/* Floating mini highlight badge */}
                <div className="absolute bottom-3 left-3 rounded-xl border border-white/25 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-xs">
                  <p className="text-[11px] font-semibold text-[#64748B]">উপকারভোগী পরিবার</p>
                  <p className="text-lg font-extrabold text-[#A50016] tabular-nums">
                    <CountUpNumber value={1250} suffix="+" />
                  </p>
                </div>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs font-semibold text-[#334155]">
                <span>{SITE_BRAND.fullNameBn}</span>
                <span className="rounded-md bg-[#A50016]/10 px-2.5 py-1 text-[#A50016]">
                  {SITE_BRAND.addressBn}
                </span>
              </div>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="space-y-4 lg:col-span-6">
            <span className="inline-flex items-center rounded-md border border-[#009B55]/25 bg-white px-3 py-1 text-xs font-semibold text-[#008046] shadow-2xs">
              প্রতিষ্ঠান পরিচিতি
            </span>
            <h2 className="text-2xl font-extrabold leading-snug text-[#334155] sm:text-3xl">
              {FOUNDATION_MISSION_VISION.introTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#64748B] sm:text-base">
              {FOUNDATION_MISSION_VISION.introDescription}
            </p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E8EAE5] bg-white p-4 shadow-2xs transition-colors hover:border-[#009B55]/35">
                <div className="flex items-center gap-2 text-sm font-bold text-[#334155]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#009B55]/10 text-[#009B55]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{FOUNDATION_MISSION_VISION.missionTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                  {FOUNDATION_MISSION_VISION.missionText}
                </p>
              </div>

              <div className="rounded-xl border border-[#E8EAE5] bg-white p-4 shadow-2xs transition-colors hover:border-[#A50016]/35">
                <div className="flex items-center gap-2 text-sm font-bold text-[#334155]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#A50016]/10 text-[#A50016]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{FOUNDATION_MISSION_VISION.visionTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                  {FOUNDATION_MISSION_VISION.visionText}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-[#E8EAE5] bg-white/90 px-3.5 py-2.5 text-xs font-medium text-[#334155] sm:text-sm">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#009B55]" aria-hidden="true" />
              <span>{FOUNDATION_MISSION_VISION.commitmentText}</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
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
      </div>
    </section>
  );
}
