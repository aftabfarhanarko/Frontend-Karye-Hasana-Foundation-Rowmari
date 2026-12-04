import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { BeneficiaryStory } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { formatBengaliDate } from "@/lib/utils/format";

interface BeneficiaryStoryCardProps {
  story: BeneficiaryStory;
  variant?: "impact" | "fund";
}

export function BeneficiaryStoryCard({
  story,
  variant = "fund",
}: BeneficiaryStoryCardProps) {
  const formattedDate = formatBengaliDate(story.completedAt);

  if (variant === "impact") {
    return (
      <article className="group relative flex flex-col rounded-[12px] border border-[#E7EBE7] bg-white p-5 pt-12 transition-colors hover:border-[#780107]/35">
        <div className="absolute -top-7 left-1/2 h-14 w-14 -translate-x-1/2 overflow-hidden rounded-full border-2 border-[#780107] bg-white">
          <SafeImage
            src={story.beneficiaryAvatarUrl ?? story.imageUrl}
            alt={story.beneficiaryName ?? story.title}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>

        <div className="text-center">
          <p className="text-sm font-semibold text-[#1F1F1F]">
            {story.beneficiaryName ?? story.title}
          </p>
          {story.assistanceAmount ? (
            <p className="mt-1 text-xl font-semibold text-[#780107] tabular-nums">
              <CountUpNumber value={story.assistanceAmount} prefix="৳ " />
            </p>
          ) : null}
          <h3 className="mt-2 line-clamp-2 text-base font-semibold text-[#1F1F1F] group-hover:text-[#780107]">
            <Link href={`/beneficiary-stories/${story.slug}`}>{story.title}</Link>
          </h3>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#333333] sm:text-sm">
            {story.shortDescription}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#E7EBE7] pt-3 text-center text-xs text-[#333333]">
          <div>
            <span className="block font-semibold text-[#1F1F1F]">ধরন</span>
            <span>{story.category ?? "সহায়তা"}</span>
          </div>
          <div>
            <span className="block font-semibold text-[#1F1F1F]">অবস্থান</span>
            <span>{story.location ?? formattedDate ?? "রৌমারী"}</span>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Link
            href={`/beneficiary-stories/${story.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#780107] hover:text-[#028D47]"
          >
            <span>গল্পটি পড়ুন</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/beneficiary-stories/${story.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#E7EBE7] bg-[#F8F9F7]"
      >
        <SafeImage
          src={story.imageUrl}
          alt={story.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#333333]">
          {story.category ? (
            <span className="font-semibold text-[#780107]">{story.category}</span>
          ) : null}
          {story.location ? (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
              {story.location}
            </span>
          ) : null}
        </div>

        <h3 className="mt-2 text-[19px] font-semibold leading-[1.35] text-[#1F1F1F] transition-colors group-hover:text-[#780107]">
          <Link href={`/beneficiary-stories/${story.slug}`}>{story.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-[14.5px] leading-[1.7] text-[#333333]">
          {story.shortDescription}
        </p>

        <div className="mt-4 border-t border-[#E7EBE7] pt-3">
          <Link
            href={`/beneficiary-stories/${story.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#780107] transition-colors hover:text-[#028D47]"
          >
            <span>গল্পটি পড়ুন</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
