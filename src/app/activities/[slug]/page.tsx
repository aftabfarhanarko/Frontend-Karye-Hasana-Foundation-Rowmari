import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, HeartHandshake, MapPin, Users } from "lucide-react";
import { getActivityBySlug, getAllActivities } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { EditorialImage } from "@/components/shared/EditorialImage";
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
    return { title: "কর্মসূচির বিস্তারিত" };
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
  const allActivities = getAllActivities();
  const activity = getActivityBySlug(slug);

  if (!activity) {
    notFound();
  }

  const formattedDate = formatBengaliDate(activity.startDate);
  const paragraphs = (activity.description ?? activity.shortDescription)
    .split(/\n+/)
    .filter(Boolean);
  const related = allActivities.filter((a) => a.slug !== activity.slug).slice(0, 2);

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[
          { label: "মানবিক কর্মসূচি", href: "/activities" },
          { label: activity.title },
        ]}
        eyebrow={activity.category ?? "PROGRAM DETAILS"}
        title={activity.title}
        description={activity.shortDescription}
        meta={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#333333] sm:text-sm">
            <span className="rounded-md border border-[#028D47]/25 bg-[#F8F9F7] px-2.5 py-0.5 text-xs font-semibold text-[#028D47]">
              {activity.status === "ongoing" ? "চলমান কর্মসূচি" : activity.status}
            </span>
            {activity.location ? (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#780107]" aria-hidden="true" />
                {activity.location}
              </span>
            ) : null}
            {activity.beneficiaryCount ? (
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#028D47]" aria-hidden="true" />
                {toBengaliDigits(activity.beneficiaryCount)}+ উপকারভোগী
              </span>
            ) : null}
            {formattedDate ? (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#028D47]" aria-hidden="true" />
                শুরু: {formattedDate}
              </span>
            ) : null}
          </div>
        }
      />

      <article className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <EditorialImage
            src={activity.coverImageUrl}
            alt={activity.title}
            aspectClass="aspect-[16/9]"
            sizes="(max-width: 1024px) 100vw, 896px"
          />

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-[20px] font-semibold text-[#1F1F1F]">
                কর্মসূচির বিবরণ ও বাস্তবায়ন প্রক্রিয়া
              </h2>
              <div className="mt-3 space-y-4 text-[15.5px] leading-[1.82] text-[#333333]">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 border-y border-[#E7EBE7] py-6 sm:grid-cols-2">
              <div>
                <h3 className="text-base font-semibold text-[#1F1F1F]">
                  কারা উপকৃত হচ্ছেন
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#333333]">
                  রৌমারী ও ব্রহ্মপুত্র চরাঞ্চলের স্থানীয় স্বেচ্ছাসেবকদের মাধ্যমে যাচাইকৃত
                  অসচ্ছল পরিবার ও শিক্ষার্থীবৃন্দ।
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#1F1F1F]">
                  তদারকি ও জবাবদিহিতা
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#333333]">
                  কার্যনির্বাহী পরিষদের প্রত্যক্ষ পর্যবেক্ষণ এবং নির্ধারিত তহবিল খতিয়ানের
                  মাধ্যমে স্বচ্ছ বিতরণ নিশ্চিত করা হয়।
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Link
                href="/activities"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>সকল কর্মসূচিতে ফিরুন</span>
              </Link>

              <Link
                href={activity.fundId ? `/donate?fund=${activity.fundId}` : "/donate"}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
              >
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>এই কর্মসূচিতে অনুদান দিন</span>
              </Link>
            </div>
          </div>

          {related.length > 0 ? (
            <div className="mt-12 border-t border-[#E7EBE7] pt-8">
              <h2 className="text-[19px] font-semibold text-[#1F1F1F]">
                অন্যান্য চলমান কর্মসূচি
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/activities/${item.slug}`}
                    className="rounded-[12px] border border-[#E7EBE7] p-4 transition-colors hover:border-[#780107]/40"
                  >
                    <p className="text-xs font-semibold text-[#780107]">
                      {item.category ?? "কর্মসূচি"}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-[#1F1F1F]">
                      {item.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </article>

      <CTASection />
    </div>
  );
}
