import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Advisor } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";

interface AdvisorCardProps {
  advisor: Advisor;
}

export function AdvisorCard({ advisor }: AdvisorCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-[12px] border border-[#E7EBE7] bg-white p-5 transition-colors hover:border-[#780107]/35">
      <div className="flex items-center gap-3.5">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#E7EBE7] bg-[#F8F9F7]">
          <SafeImage
            src={advisor.profileImageUrl}
            fallbackSrc="/images/avatar-placeholder.svg"
            alt={advisor.fullName}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3 className="text-[16px] font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#780107]">
            <Link href={`/advisors/${advisor.slug}`}>{advisor.fullName}</Link>
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-[#780107]">{advisor.designation}</p>
          {advisor.organization ? (
            <p className="mt-0.5 text-xs text-[#028D47]">{advisor.organization}</p>
          ) : null}
        </div>
      </div>

      <p className="mt-3.5 line-clamp-3 flex-1 text-[14px] leading-[1.7] text-[#333333]">
        {advisor.shortBio}
      </p>

      <div className="mt-4 border-t border-[#E7EBE7] pt-3">
        <Link
          href={`/advisors/${advisor.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#780107] transition-colors hover:text-[#028D47]"
        >
          <span>সম্পূর্ণ পরিচিতি</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
