import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, ShieldCheck, Target } from "lucide-react";
import { FOUNDATION_MISSION_VISION, SITE_BRAND } from "@/constants/site";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে",
  description: `${SITE_BRAND.fullNameBn} (${SITE_BRAND.shortName})-এর লক্ষ্য, স্বপ্ন, সামাজিক দায়বদ্ধতা এবং মানবিক কার্যক্রম সম্পর্কে জানুন।`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const values = [
    {
      title: "স্বচ্ছতা ও জবাবদিহিতা",
      description: "প্রতিটি অনুদান যাচাই এবং সুনির্দিষ্ট খাতে ব্যয়ের স্বচ্ছ হিসাব সংরক্ষণ।",
    },
    {
      title: "মর্যাদাপূর্ণ মানবিক সহায়তা",
      description: "উপকারভোগীর আত্মমর্যাদা অক্ষুণ্ণ রেখে প্রকৃত প্রয়োজন অনুযায়ী সহায়তা প্রদান।",
    },
    {
      title: "টেকসই স্বনির্ভরতা",
      description: "শুধু তাৎক্ষণিক ত্রাণ নয়, শিক্ষা ও কর্মসংস্থানের মাধ্যমে স্থায়ী পরিবর্তন তৈরি।",
    },
    {
      title: "স্থানীয় জনগোষ্ঠীর অংশগ্রহণ",
      description: "রৌমারী ও চরাঞ্চলের স্থানীয় স্বেচ্ছাসেবক ও শিক্ষাবিদদের সক্রিয় সমন্বয়।",
    },
  ];

  return (
    <>
      <section className="bg-[#58030B] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "আমাদের সম্পর্কে" }]}
            className="[&_a]:text-[#038D48] [&_span]:text-white/90 [&_svg]:text-white/60"
          />
          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
            {SITE_BRAND.fullNameBn} ({SITE_BRAND.shortName})
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            {SITE_BRAND.descriptionBn}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E5DED9] shadow-sm">
                <SafeImage
                  src="/images/about-community.jpg"
                  alt={SITE_BRAND.fullNameBn}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex rounded-full bg-[#038D48]/10 px-3.5 py-1 text-xs font-semibold text-[#790208]">
                পরিচিতি ও প্রেক্ষাপট
              </span>
              <h2 className="text-2xl font-extrabold text-[#58030B] sm:text-3xl">
                {FOUNDATION_MISSION_VISION.introTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#665B5C] sm:text-base">
                {FOUNDATION_MISSION_VISION.introDescription}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="primary" size="md">
                  <Link href="/donate">
                    <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    <span>অনুদান দিন</span>
                  </Link>
                </Button>
                <Button asChild variant="outline" size="md">
                  <Link href="/activities">
                    <span>চলমান কার্যক্রম দেখুন</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Mission, Vision, Commitment */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E5DED9] bg-[#F8F5F2] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#038D48]/12 text-[#790208]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#58030B]">
                {FOUNDATION_MISSION_VISION.missionTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#665B5C]">
                {FOUNDATION_MISSION_VISION.missionText}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5DED9] bg-[#F8F5F2] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#038D48]/25 text-[#790208]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#58030B]">
                {FOUNDATION_MISSION_VISION.visionTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#665B5C]">
                {FOUNDATION_MISSION_VISION.visionText}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5DED9] bg-[#F8F5F2] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#790208]/12 text-[#790208]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#58030B]">
                {FOUNDATION_MISSION_VISION.commitmentTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#665B5C]">
                {FOUNDATION_MISSION_VISION.commitmentText}
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-14 rounded-3xl border border-[#E5DED9] bg-[#F8F5F2] p-6 sm:p-10">
            <h2 className="text-xl font-extrabold text-[#58030B] sm:text-2xl">
              আমাদের মূল মূল্যবোধ
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {values.map((val) => (
                <div key={val.title} className="flex items-start gap-3 rounded-xl bg-white p-4 border border-[#E5DED9]/80">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#038D48]" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-bold text-[#58030B]">{val.title}</h3>
                    <p className="mt-1 text-sm text-[#665B5C]">{val.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
