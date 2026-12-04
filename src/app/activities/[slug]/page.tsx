import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, HeartHandshake, MapPin, Users } from "lucide-react";
import { getActivityBySlug, getAllActivities } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";
import { CTASection } from "@/components/sections/CTASection";

interface ActivityDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllActivities().map((activity) => ({ slug: activity.slug }));
}

export async function generateMetadata({
  params,
}: ActivityDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) {
    return { title: "কার্যক্রম বিস্তারিত" };
  }
  return {
    title: activity.title,
    description: activity.shortDescription,
    alternates: { canonical: `/activities/${activity.slug}` },
    openGraph: {
      title: activity.title,
      description: activity.shortDescription,
      images: activity.coverImageUrl ? [{ url: activity.coverImageUrl }] : undefined,
    },
  };
}

export default async function ActivityDetailPage({ params }: ActivityDetailPageProps) {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);

  if (!activity) {
    notFound();
  }

  const formattedDate = formatBengaliDate(activity.startDate);
  const paragraphs = (activity.description ?? activity.shortDescription)
    .split(/\n+/)
    .filter(Boolean);

  return (
    <>
      <section className="border-b border-[#E8EAE5] bg-[#FAFAF7] py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[
              { label: "চলমান কার্যক্রম", href: "/activities" },
              { label: activity.title },
            ]}
          />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {activity.category ? (
              <span className="rounded-md bg-[#A50016] px-3 py-1 text-xs font-bold text-white">
                {activity.category}
              </span>
            ) : null}
            <span className="rounded-md bg-[#009B55] px-3 py-1 text-xs font-bold text-white">
              {activity.status === "ongoing" ? "চলমান" : activity.status}
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold leading-snug text-[#334155] sm:text-4xl">
            {activity.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-5 text-xs text-[#64748B] sm:text-sm">
            {activity.location ? (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#A50016]" aria-hidden="true" />
                {activity.location}
              </span>
            ) : null}
            {activity.beneficiaryCount ? (
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#009B55]" aria-hidden="true" />
                {toBengaliDigits(activity.beneficiaryCount)}+ উপকারভোগী
              </span>
            ) : null}
            {formattedDate ? (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#009B55]" aria-hidden="true" />
                শুরু: {formattedDate}
              </span>
            ) : null}
          </div>
        </div>
      </section>

      <article className="py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#E8EAE5] bg-white shadow-sm">
            <div className="relative aspect-[16/9] w-full bg-[#FAFAF7]">
              <SafeImage
                src={activity.coverImageUrl}
                alt={activity.title}
                fill
                preload
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-10">
              <p className="text-base font-semibold leading-relaxed text-[#334155] sm:text-lg">
                {activity.shortDescription}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EAE5] pt-6">
                <Button asChild variant="outline" size="md">
                  <Link href="/activities">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>সকল কার্যক্রমে ফিরুন</span>
                  </Link>
                </Button>

                <Button asChild variant="primary" size="md">
                  <Link href={activity.fundId ? `/donate?fund=${activity.fundId}` : "/donate"}>
                    <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    <span>এই কার্যক্রমে অনুদান দিন</span>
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
