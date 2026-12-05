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

const ABOUT_PAGE_SECTIONS = [
  { label: "পরিচিতি", href: "#overview" },
  { label: "প্রতিষ্ঠানের যাত্রা", href: "#journey" },
  { label: "লক্ষ্য ও অঙ্গীকার", href: "#mission-vision" },
  { label: "মূল্যবোধ ও নেতৃত্ব", href: "#values-leadership" },
] as const;

export default function AboutPage() {
  const founder = DEMO_EXECUTIVE_COMMITTEE[0];
  const missionPillars = [
    {
      number: "০১",
      title: FOUNDATION_MISSION_VISION.missionTitle,
      description: FOUNDATION_MISSION_VISION.missionText,
      tone: "text-[#780107]",
    },
    {
      number: "০২",
      title: FOUNDATION_MISSION_VISION.visionTitle,
      description: FOUNDATION_MISSION_VISION.visionText,
      tone: "text-[#028D47]",
    },
    {
      number: "০৩",
      title: FOUNDATION_MISSION_VISION.commitmentTitle,
      description: FOUNDATION_MISSION_VISION.commitmentText,
      tone: "text-[#780107]",
    },
  ];

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "প্রতিষ্ঠান পরিচিতি" }]}
        eyebrow="ABOUT OUR FOUNDATION"
        title="প্রতিষ্ঠান পরিচিতি"
        description={SITE_BRAND.descriptionBn}
        meta={
          <nav aria-label="প্রতিষ্ঠান পরিচিতি পেজের বিষয়সমূহ" className="flex flex-wrap gap-2">
            {ABOUT_PAGE_SECTIONS.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="inline-flex min-h-9 items-center rounded-full border border-[#E7EBE7] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#475569] transition-colors hover:border-[#780107]/35 hover:bg-[#F8F9F7] hover:text-[#780107]"
              >
                {section.label}
              </Link>
            ))}
          </nav>
        }
      />

      {/* Editorial 2-Column Overview */}
      <section
        id="overview"
        className="scroll-mt-24 border-b border-[#E7EBE7] bg-white py-10 sm:py-14 lg:py-16"
      >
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
      <section
        id="journey"
        className="scroll-mt-24 border-b border-[#E7EBE7] bg-white py-10 sm:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="OUR JOURNEY"
            heading="প্রতিষ্ঠানের যাত্রা ও পর্যায়ক্রমিক অগ্রগতি"
            subtitle="মানবকল্যাণ, সুদমুক্ত কর্জে হাসানা ও স্বচ্ছ প্রাতিষ্ঠানিক পরিচালনার ধারাবাহিক ধাপসমূহ।"
          />

          <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_FOUNDATION_TIMELINE.map((milestone, index) => (
              <li
                key={milestone.year}
                className="rounded-xl border border-[#E7EBE7] bg-white p-5 shadow-[0_8px_24px_-20px_rgba(15,23,42,0.35)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#780107]/[0.07] text-xs font-bold text-[#780107]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="font-en text-sm font-semibold text-[#780107]">
                    {milestone.year}
                  </p>
                </div>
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
      <section
        id="mission-vision"
        className="scroll-mt-24 border-b border-[#E7EBE7] bg-white py-10 sm:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="MISSION & VISION"
            heading="আমাদের লক্ষ্য, রূপকল্প ও অঙ্গীকার"
          />

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {missionPillars.map((pillar) => (
              <article
                key={pillar.number}
                className="rounded-xl border border-[#E7EBE7] bg-white p-5 shadow-[0_8px_24px_-20px_rgba(15,23,42,0.35)] sm:p-6"
              >
                <p className={`text-sm font-bold ${pillar.tone}`}>{pillar.number}</p>
                <h3 className="mt-3 text-[20px] font-semibold text-[#1F1F1F]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.78] text-[#333333]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Numbered List + Leadership Preview */}
      <section
        id="values-leadership"
        className="scroll-mt-24 border-b border-[#E7EBE7] bg-white py-10 sm:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Numbered Values */}
            <div className="lg:col-span-7">
              <SectionHeader
                label="CORE VALUES"
                heading="আমাদের মূল মূল্যবোধ"
                subtitle="প্রতিটি কর্মসূচি ও সিদ্ধান্ত গ্রহণে আমরা যে নীতিগুলো অনুসরণ করি।"
              />

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CORE_VALUES.map((val) => (
                  <article
                    key={val.number}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E7EBE7] bg-white p-4 sm:p-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#780107]/[0.07] text-xs font-bold text-[#780107]">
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
                  </article>
                ))}
              </div>
            </div>

            {/* Founder & Leadership Preview */}
            {founder ? (
              <div className="lg:col-span-5">
                <article className="relative h-full overflow-hidden rounded-2xl border border-[#E7EBE7] bg-gradient-to-br from-[#F8F9F7] via-white to-[#FBEAEA]/45 p-5 shadow-[0_12px_34px_-24px_rgba(120,1,7,0.35)] sm:p-6">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#780107] via-[#A50016] to-[#028D47]"
                  />

                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="relative mx-auto h-36 w-28 shrink-0 overflow-hidden rounded-xl border border-white bg-white shadow-md ring-4 ring-white/80 sm:mx-0">
                      <SafeImage
                        src={founder.portraitUrl}
                        fallbackSrc="/images/avatar-placeholder.svg"
                        alt={founder.fullName}
                        fill
                        sizes="112px"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="min-w-0 flex-1 text-center sm:text-left">
                      <p className="font-en text-[11px] font-bold uppercase tracking-[0.16em] text-[#780107]">
                        Founder & Chairman
                      </p>
                      <h3 className="mt-2 text-[20px] font-bold leading-snug text-[#1F1F1F] sm:text-[22px]">
                        {founder.fullName}
                      </h3>
                      <p className="mt-1.5 inline-flex rounded-full border border-[#780107]/15 bg-[#780107]/[0.05] px-3 py-1 text-xs font-semibold text-[#780107]">
                        {founder.role}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#647067]">
                        {founder.department}
                      </p>
                    </div>
                  </div>

                  <blockquote className="mt-5 border-t border-[#E7EBE7] pt-4 text-center text-[14.5px] leading-[1.8] text-[#333333] sm:text-left">
                    {founder.shortBio}
                  </blockquote>

                  <div className="mt-5">
                    <Link
                      href="/committee"
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7] sm:w-auto"
                    >
                      <span>কার্যনির্বাহী কমিটি ও নেতৃত্ব</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
