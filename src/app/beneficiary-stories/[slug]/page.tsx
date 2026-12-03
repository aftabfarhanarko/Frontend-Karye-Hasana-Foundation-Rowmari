import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, HeartHandshake, MapPin, Tag } from "lucide-react";
import { getAllStories, getStoryBySlug } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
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
    <>
      <section className="bg-[#58030B] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[
              { label: "উপকারভোগী গল্প", href: "/beneficiary-stories" },
              { label: story.title },
            ]}
            className="[&_a]:text-[#038D48] [&_span]:text-white/90 [&_svg]:text-white/60"
          />
          <h1 className="mt-4 text-2xl font-extrabold leading-snug sm:text-4xl">
            {story.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/85 sm:text-sm">
            {story.category ? (
              <span className="inline-flex items-center gap-1.5">
                <Tag className="h-4 w-4 text-[#038D48]" aria-hidden="true" />
                {story.category}
              </span>
            ) : null}
            {story.location ? (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#038D48]" aria-hidden="true" />
                {story.location}
              </span>
            ) : null}
            {formattedDate ? (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#038D48]" aria-hidden="true" />
                {formattedDate}
              </span>
            ) : null}
          </div>
        </div>
      </section>

      <article className="py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#E5DED9] bg-white shadow-sm">
            <div className="relative aspect-[16/9] w-full bg-[#F8F5F2]">
              <SafeImage
                src={story.imageUrl}
                alt={story.title}
                fill
                preload
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-10">
              {(story.beneficiaryName || story.assistanceAmount || story.fundTitle) ? (
                <div className="mb-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#790208]/15 bg-[#F8F5F2] p-4 sm:grid-cols-3">
                  {story.beneficiaryName ? (
                    <div>
                      <p className="text-xs font-semibold text-[#665B5C]">উপকারভোগী</p>
                      <p className="mt-0.5 text-base font-bold text-[#58030B]">
                        {story.beneficiaryName}
                      </p>
                    </div>
                  ) : null}
                  {story.assistanceAmount ? (
                    <div>
                      <p className="text-xs font-semibold text-[#665B5C]">
                        {story.assistanceLabel ?? "সহায়তার পরিমাণ"}
                      </p>
                      <p className="mt-0.5 text-lg font-extrabold text-[#790208]">
                        {formatBdt(story.assistanceAmount)}
                      </p>
                    </div>
                  ) : null}
                  {story.fundTitle ? (
                    <div>
                      <p className="text-xs font-semibold text-[#665B5C]">সংশ্লিষ্ট তহবিল</p>
                      <p className="mt-0.5 text-sm font-bold text-[#790208]">
                        {story.fundTitle}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <p className="text-base font-semibold leading-relaxed text-[#58030B] sm:text-lg">
                {story.shortDescription}
              </p>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#1F1718] sm:text-base">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DED9] pt-6">
                <Button asChild variant="outline" size="md">
                  <Link href="/beneficiary-stories">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>সকল গল্পে ফিরুন</span>
                  </Link>
                </Button>

                <Button asChild variant="primary" size="md">
                  <Link href="/donate">
                    <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    <span>একই ধরনের সহায়তায় অনুদান দিন</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>

      <CTASection />
    </>
  );
}
