import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import type { Activity } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";

interface ActivityCardProps {
  activity: Activity;
}

const STATUS_LABELS: Record<string, { label: string; className: string }> = {
  ongoing: {
    label: "চলমান কার্যক্রম",
    className: "border-[#028D47]/25 text-[#028D47]",
  },
  upcoming: {
    label: "আসন্ন কার্যক্রম",
    className: "border-[#780107]/25 text-[#780107]",
  },
  completed: {
    label: "সম্পন্ন",
    className: "border-[#E7EBE7] text-[#333333]",
  },
};

export function ActivityCard({ activity }: ActivityCardProps) {
  const statusInfo = STATUS_LABELS[activity.status] ?? {
    label: activity.status || "চলমান",
    className: "border-[#028D47]/25 text-[#028D47]",
  };
  const formattedDate = formatBengaliDate(activity.startDate);

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/activities/${activity.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#E7EBE7] bg-[#F8F9F7]"
      >
        <SafeImage
          src={activity.coverImageUrl}
          alt={activity.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span
          className={`absolute top-3 left-3 inline-flex items-center rounded-md border bg-white/95 px-2.5 py-1 text-xs font-semibold ${statusInfo.className}`}
        >
          {statusInfo.label}
        </span>
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        {activity.category ? (
          <p className="text-xs font-semibold text-[#780107]">{activity.category}</p>
        ) : null}

        <h3 className="mt-1.5 text-[19px] font-semibold leading-[1.35] text-[#1F1F1F] transition-colors group-hover:text-[#780107]">
          <Link href={`/activities/${activity.slug}`} className="focus:outline-none">
            {activity.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-[14.5px] leading-[1.7] text-[#333333]">
          {activity.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#E7EBE7] pt-3 text-xs text-[#333333]">
          {activity.location ? (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#780107]" aria-hidden="true" />
              {activity.location}
            </span>
          ) : null}
          {activity.beneficiaryCount ? (
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
              {toBengaliDigits(activity.beneficiaryCount)}+ উপকারভোগী
            </span>
          ) : null}
          {formattedDate ? (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
              {formattedDate}
            </span>
          ) : null}
        </div>

        <div className="mt-3.5">
          <Link
            href={`/activities/${activity.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#780107] transition-colors hover:text-[#028D47]"
          >
            <span>বিস্তারিত দেখুন</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
