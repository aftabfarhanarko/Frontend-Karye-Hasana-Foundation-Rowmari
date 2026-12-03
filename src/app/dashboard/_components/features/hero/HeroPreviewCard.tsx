"use client";

import { Eye } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import type { AdminHeroFormValues } from "@/app/dashboard/_validations/dashboard";

interface HeroPreviewCardProps {
  values: Partial<AdminHeroFormValues>;
  isDirty: boolean;
}

export function HeroPreviewCard({ values, isDirty }: HeroPreviewCardProps) {
  return (
    <div className="rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-2xs">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#202923]">
          <Eye className="h-4 w-4 text-[#078747]" aria-hidden="true" />
          <span>Live Frontend Hero Preview</span>
        </div>
        {isDirty ? (
          <span className="rounded bg-[#FBF1D4] px-2 py-0.5 text-[11px] font-bold text-[#7A5400]">
            অসংরক্ষিত পরিবর্তন
          </span>
        ) : null}
      </div>

      {values.isActive ? (
        <div className="relative overflow-hidden rounded-xl border border-[#DCE5DF] bg-gradient-to-r from-[#044F2E] via-[#066B3B] to-[#087E45] text-white shadow-md">
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[45%]">
            <div className="relative h-full w-full [mask-image:linear-gradient(to_right,transparent_0%,black_25%)]">
              <SafeImage
                src={values.imageUrl || "/images/founder-portrait.jpg"}
                alt={values.imageAlt || "Hero preview"}
                fill
                sizes="320px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="relative z-10 flex min-h-[290px] flex-col justify-between p-5">
            <div className="max-w-[62%]">
              <p className="text-[11px] font-semibold text-white/80">{values.subtitle}</p>
              <h3 className="mt-1 text-lg font-extrabold leading-snug text-white">
                {values.headlineBn}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/95">{values.description}</p>
              <div className="my-3 h-px w-full max-w-[200px] bg-white/30" />
              <p className="text-sm font-bold text-white">{values.founderName}</p>
              <p className="text-xs text-white/90">{values.founderTitle}</p>
              <p className="text-xs text-white/80">{values.founderOrganization}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex h-9 items-center rounded-lg border border-white/25 bg-[#078747] px-4 text-xs font-bold text-white">
                {values.primaryButtonText || "আরও জানুন"}
              </span>
              {values.secondaryButtonText ? (
                <span className="inline-flex h-9 items-center rounded-lg bg-white/15 px-3 text-xs font-semibold text-white">
                  {values.secondaryButtonText}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[#DCE5DF] bg-[#F8FAF8] p-8 text-center text-sm text-[#68746C]">
          হিরো সেকশনটি বর্তমানে নিষ্ক্রিয় (Inactive) অবস্থায় আছে।
        </div>
      )}

      <p className="mt-3 text-xs text-[#68746C]">
        English Heading:{" "}
        <span className="font-semibold text-[#202923]">{values.headlineEn}</span>
      </p>
    </div>
  );
}
