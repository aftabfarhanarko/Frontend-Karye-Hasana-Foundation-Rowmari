import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { FOUNDATION_MISSION_VISION, SITE_BRAND } from "@/constants/site";
import { DEMO_FOUNDATION_TIMELINE } from "@/data/internal-pages.mock";
import { DEMO_EXECUTIVE_COMMITTEE } from "@/data/committee.mock";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { EditorialImage } from "@/components/shared/EditorialImage";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SafeImage } from "@/components/ui/SafeImage";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "প্রতিষ্ঠান পরিচিতি",
  description: `${SITE_BRAND.fullNameBn} (${SITE_BRAND.shortName})-এর প্রতিষ্ঠার প্রেক্ষাপট, লক্ষ্য, স্বপ্ন, মূল্যবোধ এবং মানবিক কার্যক্রম সম্পর্কে জানুন।`,
  alternates: { canonical: "/about" },
};

const CORE_VALUES = [
  {
    number: "০১",
    title: "স্বচ্ছতা ও জবাবদিহিতা",
    description:
      "প্রতিটি অনুদান যাচাই এবং ফান্ড ক (স্থায়ী দান) ও ফান্ড খ (ফেরতযোগ্য কর্জে হাসানা) পৃথক খতিয়ানে হিসাব সংরক্ষণ।",
  },
  {
    number: "০২",
    title: "মর্যাদাপূর্ণ মানবিক সহায়তা",
    description:
      "উপকারভোগীর আত্মমর্যাদা ও গোপনীয়তা অক্ষুণ্ণ রেখে প্রকৃত প্রয়োজন অনুযায়ী সহায়তা পৌঁছে দেওয়া।",
  },
  {
    number: "০৩",
    title: "টেকসই স্বনির্ভরতা",
    description:
      "শুধু তাৎক্ষণিক ত্রাণ নয়, শিক্ষা বৃত্তি ও সুদমুক্ত কর্মসংস্থানের মাধ্যমে দীর্ঘমেয়াদী পরিবর্তন তৈরি করা।",
  },
  {
    number: "০৪",
    title: "স্থানীয় জনগোষ্ঠীর অংশগ্রহণ",
    description:
      "রৌমারী ও চরাঞ্চলের স্থানীয় স্বেচ্ছাসেবক, শিক্ষক ও সুধীজনের সমন্বয়ে মাঠ পর্যায়ে বাস্তবায়ন।",
  },
] as const;

export default function AboutPage() {
  const founder = DEMO_EXECUTIVE_COMMITTEE[0];

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "প্রতিষ্ঠান পরিচিতি" }]}
        eyebrow="ABOUT OUR FOUNDATION"
        title="প্রতিষ্ঠান পরিচিতি"
        description={SITE_BRAND.descriptionBn}
      />

      {/* Editorial 2-Column Overview */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="font-en text-xs font-semibold uppercase tracking-[0.14em] text-[#780107]">
                BACKGROUND & PURPOSE
              </p>
              <h2 className="text-[24px] font-semibold leading-[1.3] text-[#1F1F1F] sm:text-[32px]">
                {FOUNDATION_MISSION_VISION.introTitle}
              </h2>
              <p className="text-[15.5px] leading-[1.78] text-[#333333]">
                {FOUNDATION_MISSION_VISION.introDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/donate"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
                >
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>অনুদান প্রদান করুন</span>
                </Link>
                <Link
                  href="/activities"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-white px-5 py-2.5 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
                >
                  <span>মানবিক কর্মসূচি দেখুন</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src="/images/about-community.jpg"
                alt={SITE_BRAND.fullNameBn}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clean History Timeline */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="OUR JOURNEY"
            heading="প্রতিষ্ঠানের যাত্রা ও পর্যায়ক্রমিক অগ্রগতি"
            subtitle="মানবকল্যাণ, সুদমুক্ত কর্জে হাসানা ও স্বচ্ছ প্রাতিষ্ঠানিক পরিচালনার ধারাবাহিক ধাপসমূহ।"
          />

          <ol className="mt-8 grid grid-cols-1 divide-y divide-[#E7EBE7] border-y border-[#E7EBE7] md:grid-cols-2 md:divide-y-0 md:gap-8 md:border-y-0 lg:grid-cols-4">
            {DEMO_FOUNDATION_TIMELINE.map((milestone) => (
              <li
                key={milestone.year}
                className="py-6 md:border-t md:border-[#E7EBE7] md:pt-6 md:pb-2"
              >
                <p className="font-en text-sm font-semibold text-[#780107]">
                  {milestone.year}
                </p>
                <h3 className="mt-2 text-[18px] font-semibold leading-snug text-[#1F1F1F]">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[#333333]">
                  {milestone.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Mission, Vision, Commitment (3 Editorial Columns) */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="MISSION & VISION"
            heading="আমাদের লক্ষ্য, রূপকল্প ও অঙ্গীকার"
          />

          <div className="mt-8 grid grid-cols-1 divide-y divide-[#E7EBE7] border-y border-[#E7EBE7] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            <div className="py-7 lg:pr-8">
              <p className="text-[32px] font-semibold leading-none text-[#780107]">০১</p>
              <h3 className="mt-4 text-[20px] font-semibold text-[#1F1F1F]">
                {FOUNDATION_MISSION_VISION.missionTitle}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.78] text-[#333333]">
                {FOUNDATION_MISSION_VISION.missionText}
              </p>
            </div>

            <div className="py-7 lg:px-8">
              <p className="text-[32px] font-semibold leading-none text-[#028D47]">০২</p>
              <h3 className="mt-4 text-[20px] font-semibold text-[#1F1F1F]">
                {FOUNDATION_MISSION_VISION.visionTitle}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.78] text-[#333333]">
                {FOUNDATION_MISSION_VISION.visionText}
              </p>
            </div>

            <div className="py-7 lg:pl-8">
              <p className="text-[32px] font-semibold leading-none text-[#780107]">০৩</p>
              <h3 className="mt-4 text-[20px] font-semibold text-[#1F1F1F]">
                {FOUNDATION_MISSION_VISION.commitmentTitle}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.78] text-[#333333]">
                {FOUNDATION_MISSION_VISION.commitmentText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Numbered List + Leadership Preview */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Numbered Values */}
            <div className="lg:col-span-7">
              <SectionHeader
                label="CORE VALUES"
                heading="আমাদের মূল মূল্যবোধ"
                subtitle="প্রতিটি কর্মসূচি ও সিদ্ধান্ত গ্রহণে আমরা যে নীতিগুলো অনুসরণ করি।"
              />

              <div className="mt-7 divide-y divide-[#E7EBE7] border-t border-[#E7EBE7]">
                {CORE_VALUES.map((val) => (
                  <div key={val.number} className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 text-sm font-semibold text-[#780107]">
                      {val.number}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold text-[#1F1F1F]">
                        {val.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-[1.7] text-[#333333]">
                        {val.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Founder & Leadership Preview */}
            {founder ? (
              <div className="lg:col-span-5">
                <div className="rounded-[14px] border border-[#E7EBE7] bg-[#F8F9F7] p-6 sm:p-7">
                  <p className="font-en text-xs font-semibold uppercase tracking-[0.14em] text-[#780107]">
                    FOUNDER & CHAIRMAN
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-[10px] border border-[#E7EBE7] bg-white">
                      <SafeImage
                        src={founder.portraitUrl}
                        fallbackSrc="/images/avatar-placeholder.svg"
                        alt={founder.fullName}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-semibold text-[#1F1F1F]">
                        {founder.fullName}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#780107]">
                        {founder.role}
                      </p>
                      <p className="mt-0.5 text-xs text-[#333333]">
                        {founder.department}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-[14.5px] leading-[1.75] text-[#333333]">
                    {founder.shortBio}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-[#E7EBE7] pt-4">
                    <Link
                      href="/committee"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#780107] hover:text-[#028D47]"
                    >
                      <span>কার্যনির্বাহী কমিটি ও নেতৃত্ব</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
