import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import type { Activity } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";

interface ActivityCardProps {
  activity: Activity;
}

const STATUS_LABELS: Record<string, { label: string; className: string }> = {
  ongoing: {
    label: "চলমান কার্যক্রম",
    className: "bg-[#038D48]/12 text-[#038D48] border-[#038D48]/25",
  },
  upcoming: {
    label: "আসন্ন কার্যক্রম",
    className: "bg-[#790208]/10 text-[#790208] border-[#790208]/25",
  },
  completed: {
    label: "সম্পন্ন",
    className: "bg-[#665B5C]/15 text-[#1F1718] border-[#665B5C]/30",
  },
};

export function ActivityCard({ activity }: ActivityCardProps) {
  const statusInfo = STATUS_LABELS[activity.status] ?? {
    label: activity.status || "চলমান",
    className: "bg-[#038D48]/12 text-[#038D48] border-[#038D48]/25",
  };
  const formattedDate = formatBengaliDate(activity.startDate);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5DED9] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#790208]/35 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F5F2]">
        <SafeImage
          src={activity.coverImageUrl}
          alt={activity.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center rounded-md border bg-white/95 px-3 py-1 text-xs font-semibold backdrop-blur-xs ${statusInfo.className}`}
          >
            {statusInfo.label}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {activity.category ? (
          <p className="text-xs font-bold text-[#790208]">{activity.category}</p>
        ) : null}

        <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#58030B] transition-colors group-hover:text-[#790208]">
          <Link href={`/activities/${activity.slug}`} className="focus:outline-none">
            {activity.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#665B5C]">
          {activity.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#E5DED9] pt-3.5 text-xs text-[#665B5C]">
          {activity.location ? (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#790208]" aria-hidden="true" />
              {activity.location}
            </span>
          ) : null}
          {activity.beneficiaryCount ? (
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-[#038D48]" aria-hidden="true" />
              {toBengaliDigits(activity.beneficiaryCount)}+ উপকারভোগী
            </span>
          ) : null}
          {formattedDate ? (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-[#790208]" aria-hidden="true" />
              {formattedDate}
            </span>
          ) : null}
        </div>

        <div className="mt-5">
          <Button asChild variant="softBurgundy" size="sm" className="w-full justify-between">
            <Link href={`/activities/${activity.slug}`}>
              <span>বিস্তারিত দেখুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
