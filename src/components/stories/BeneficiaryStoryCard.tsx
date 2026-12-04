import Link from "next/link";
import { ArrowRight, MapPin, Tag } from "lucide-react";
import type { BeneficiaryStory } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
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
      <article className="group relative flex flex-col rounded-xl border border-[#A50016]/15 bg-white p-5 pt-12 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div className="absolute -top-7 left-1/2 h-14 w-14 -translate-x-1/2 overflow-hidden rounded-full border-2 border-[#A50016] bg-white shadow-sm">
          <SafeImage
            src={story.beneficiaryAvatarUrl ?? story.imageUrl}
            alt={story.beneficiaryName ?? story.title}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>

        <div className="text-center">
          <p className="text-sm font-bold text-[#334155]">
            {story.beneficiaryName ?? story.title}
          </p>
          {story.assistanceAmount ? (
            <p className="mt-1 text-xl font-extrabold text-[#A50016] tabular-nums">
              <CountUpNumber value={story.assistanceAmount} prefix="৳ " />
            </p>
          ) : null}
          <h3 className="mt-2 line-clamp-2 text-base font-bold text-[#334155] group-hover:text-[#008046]">
            <Link href={`/beneficiary-stories/${story.slug}`}>{story.title}</Link>
          </h3>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#64748B] sm:text-sm">
            {story.shortDescription}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#E8EAE5] pt-3 text-center text-xs text-[#64748B]">
          <div>
            <span className="block font-semibold text-[#334155]">ধরন</span>
            <span>{story.category ?? "সহায়তা"}</span>
          </div>
          <div>
            <span className="block font-semibold text-[#334155]">অবস্থান</span>
            <span>{story.location ?? formattedDate ?? "রৌমারী"}</span>
          </div>
        </div>

        <div className="mt-4">
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={`/beneficiary-stories/${story.slug}`}>
              <span>গল্পটি পড়ুন</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E8EAE5] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#008046]/35 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAFAF7]">
        <SafeImage
          src={story.imageUrl}
          alt={story.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
          {story.category ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#009B55]/10 px-2.5 py-0.5 font-semibold text-[#008046]">
              <Tag className="h-3 w-3" aria-hidden="true" />
              {story.category}
            </span>
          ) : null}
          {story.location ? (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-[#A50016]" aria-hidden="true" />
              {story.location}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-base font-bold leading-snug text-[#334155] group-hover:text-[#008046] sm:text-lg">
          <Link href={`/beneficiary-stories/${story.slug}`}>{story.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#64748B]">
          {story.shortDescription}
        </p>

        <div className="mt-5">
          <Button asChild variant="primary" size="sm" className="w-full justify-between">
            <Link href={`/beneficiary-stories/${story.slug}`}>
              <span>বিস্তারিত দেখুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
