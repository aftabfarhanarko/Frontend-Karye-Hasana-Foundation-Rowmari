import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, HeartHandshake, MapPin } from "lucide-react";
import { getAllStories, getStoryBySlug } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { EditorialImage } from "@/components/shared/EditorialImage";
import { formatBdt, formatBengaliDate } from "@/lib/utils/format";
import { CTASection } from "@/components/sections/CTASection";

interface BeneficiaryStoryDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllStories().map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: BeneficiaryStoryDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) {
    return { title: "উপকারভোগীর গল্প" };
  }
  return {
    title: story.title,
    description: story.shortDescription,
    alternates: { canonical: `/beneficiary-stories/${story.slug}` },
    openGraph: {
      title: story.title,
      description: story.shortDescription,
      images: story.imageUrl ? [{ url: story.imageUrl }] : undefined,
    },
  };
}

export default async function BeneficiaryStoryDetailPage({
  params,
}: BeneficiaryStoryDetailProps) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  const formattedDate = formatBengaliDate(story.completedAt);
  const paragraphs = (story.fullStory ?? story.shortDescription)
    .split(/\n+/)
    .filter(Boolean);

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[
          { label: "পরিবর্তনের গল্প", href: "/beneficiary-stories" },
          { label: story.title },
        ]}
        eyebrow={story.category ?? "IMPACT STORY"}
        title={story.title}
        description={story.shortDescription}
        meta={
          <div className="flex flex-wrap gap-4 text-xs text-[#333333] sm:text-sm">
            {story.location ? (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#780107]" aria-hidden="true" />
                {story.location}
              </span>
            ) : null}
            {formattedDate ? (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#028D47]" aria-hidden="true" />
                {formattedDate}
              </span>
            ) : null}
          </div>
        }
      />

      <article className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <EditorialImage
            src={story.imageUrl}
            alt={story.title}
            aspectClass="aspect-[16/9]"
            sizes="(max-width: 1024px) 100vw, 896px"
          />

          {(story.beneficiaryName || story.assistanceAmount || story.fundTitle) ? (
            <div className="mt-7 grid grid-cols-1 divide-y divide-[#E7EBE7] border-y border-[#E7EBE7] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {story.beneficiaryName ? (
                <div className="py-4 sm:pr-5">
                  <p className="text-xs font-medium text-[#333333]">উপকারভোগী</p>
                  <p className="mt-1 text-base font-semibold text-[#1F1F1F]">
                    {story.beneficiaryName}
                  </p>
                </div>
              ) : null}
              {story.assistanceAmount ? (
                <div className="py-4 sm:px-5">
                  <p className="text-xs font-medium text-[#333333]">
                    {story.assistanceLabel ?? "সহায়তার পরিমাণ"}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#780107] tabular-nums">
                    {formatBdt(story.assistanceAmount)}
                  </p>
                </div>
              ) : null}
              {story.fundTitle ? (
                <div className="py-4 sm:pl-5">
                  <p className="text-xs font-medium text-[#333333]">সংশ্লিষ্ট তহবিল</p>
                  <p className="mt-1 text-sm font-semibold text-[#028D47]">
                    {story.fundTitle}
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="mt-7 space-y-4 text-[15.5px] leading-[1.82] text-[#333333]">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7EBE7] pt-6">
            <Link
              href="/beneficiary-stories"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>সকল গল্পে ফিরুন</span>
            </Link>

            <Link
              href="/donate"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>একই ধরনের সহায়তায় অনুদান দিন</span>
            </Link>
          </div>
        </div>
      </article>

      <CTASection />
    </div>
  );
}
