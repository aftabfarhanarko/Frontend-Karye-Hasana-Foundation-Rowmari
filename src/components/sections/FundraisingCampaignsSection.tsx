import Link from "next/link";
import { HeartHandshake, Users } from "lucide-react";
import type { FundraisingCampaign } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { formatBdt, toBengaliDigits } from "@/lib/utils/format";

interface FundraisingCampaignsSectionProps {
  campaigns: FundraisingCampaign[];
}

export function FundraisingCampaignsSection({
  campaigns,
}: FundraisingCampaignsSectionProps) {
  return (
    <section
      aria-label="সক্রিয় তহবিল সংগ্রহ ক্যাম্পেইন"
      className="bg-[#F8FAF8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="তহবিল সংগ্রহ"
          title="সক্রিয় মানবিক ক্যাম্পেইনসমূহ"
          subtitle="অসহায় পরিবার, শিক্ষার্থী ও দুর্যোগকবলিত মানুষের জরুরি প্রয়োজনে চলমান বিশেষ তহবিল সংগ্রহ উদ্যোগে শরিক হোন।"
        />

        <MotionReveal>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((campaign) => {
              const progress = Math.min(
                100,
                Math.round((campaign.raisedAmount / campaign.targetAmount) * 100),
              );

              return (
                <article
                  key={campaign.id}
                  className="flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE5DF] bg-white shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8FAF8]">
                    <SafeImage
                      src={campaign.imageUrl}
                      alt={campaign.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-md bg-[#790208] px-3 py-1 text-xs font-semibold text-white">
                      {campaign.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-bold leading-snug text-[#032D23]">
                      {campaign.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#68746C]">
                      {campaign.summary}
                    </p>

                    <div className="mt-5 space-y-2 border-t border-[#DCE5DF] pt-4">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#078747]">
                          সংগৃহীত: {formatBdt(campaign.raisedAmount)}
                        </span>
                        <span className="text-[#68746C]">
                          লক্ষ্য: {formatBdt(campaign.targetAmount)}
                        </span>
                      </div>

                      <div
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${campaign.title} অগ্রগতি`}
                        className="h-2.5 w-full overflow-hidden rounded-full bg-[#F8FAF8]"
                      >
                        <div
                          className="h-full rounded-full bg-[#078747]"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#68746C]">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-[#790208]" aria-hidden="true" />
                          {toBengaliDigits(campaign.supporterCount)} জন দাতা
                        </span>
                        <span className="font-bold text-[#078747]">
                          {toBengaliDigits(progress)}% সম্পন্ন
                        </span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <Button asChild variant="primary" size="sm" className="w-full">
                        <Link href={`/donate?fund=${campaign.fundId}`}>
                          <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                          <span>এই ক্যাম্পেইনে অনুদান দিন</span>
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
