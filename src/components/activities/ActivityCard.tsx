import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";
import type { Activity } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";

interface ActivityCardProps {
  activity: Activity;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <Link
      href={`/activities/${activity.slug}`}
      aria-label={`${activity.title} — বিস্তারিত দেখুন`}
      className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E8ECE8] bg-white transition-colors duration-200 hover:border-[#028D47]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#028D47]"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F9F7]">
          <SafeImage
            src={activity.coverImageUrl}
            alt={activity.title}
            fill
            sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 300px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        <div className="px-4 pt-4 pb-3 sm:px-5">
          {activity.category ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C88A1E]">
              <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activity.category}</span>
            </span>
          ) : null}

          <h2 className="mt-1.5 line-clamp-1 text-[17.5px] font-bold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#028D47] sm:text-[18.5px]">
            {activity.title}
          </h2>

          <p className="mt-2 line-clamp-3 text-[13px] leading-[1.7] text-[#69736D] sm:text-[13.5px]">
            {activity.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-4 pt-1 pb-4 sm:px-5 sm:pb-5">
        <span className="inline-flex min-h-[42px] w-full items-center justify-center rounded-[10px] border border-[#028D47]/45 bg-[#F2FBF6] px-4 py-2 text-sm font-semibold text-[#028D47] transition-colors group-hover:border-[#028D47] group-hover:bg-[#028D47] group-hover:text-white">
          <span>বিস্তারিত দেখুন</span>
          <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
