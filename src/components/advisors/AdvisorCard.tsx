import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Advisor } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";

interface AdvisorCardProps {
  advisor: Advisor;
}

export function AdvisorCard({ advisor }: AdvisorCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5DED9] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#790208]/35 hover:shadow-md">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#790208]/30 bg-[#F8F5F2]">
          <SafeImage
            src={advisor.profileImageUrl}
            alt={advisor.fullName}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold leading-snug text-[#58030B] group-hover:text-[#790208]">
            <Link href={`/advisors/${advisor.slug}`}>{advisor.fullName}</Link>
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-[#038D48]">{advisor.designation}</p>
          {advisor.organization ? (
            <p className="mt-0.5 truncate text-xs text-[#665B5C]">{advisor.organization}</p>
          ) : null}
        </div>
      </div>

      <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-[#665B5C]">
        {advisor.shortBio}
      </p>

      <div className="mt-4 border-t border-[#E5DED9] pt-3">
        <Link
          href={`/advisors/${advisor.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#790208] transition-colors hover:text-[#58030B]"
        >
          <span>সম্পূর্ণ পরিচিতি</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
