import Link from "next/link";
import { HeartHandshake, Users } from "lucide-react";
import type { FundraisingCampaign } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { formatBdt } from "@/lib/utils/format";

interface FundraisingCampaignsSectionProps {
  campaigns: FundraisingCampaign[];
}

export function FundraisingCampaignsSection({
  campaigns,
}: FundraisingCampaignsSectionProps) {
  return (
    <section
      aria-label="সক্রিয় তহবিল সংগ্রহ ক্যাম্পেইন"
      className="bg-white py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="তহবিল সংগ্রহ"
            title="সক্রিয় মানবিক ক্যাম্পেইনসমূহ"
            subtitle="অসহায় পরিবার, শিক্ষার্থী ও দুর্যোগকবলিত মানুষের জরুরি প্রয়োজনে চলমান বিশেষ তহবিল সংগ্রহ উদ্যোগে শরিক হোন।"
          />
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign, idx) => {
            const progress = Math.min(
              100,
              Math.round((campaign.raisedAmount / campaign.targetAmount) * 100),
            );

            return (
              <article
                key={campaign.id}
                data-aos="fade-up"
                data-aos-delay={String(idx * 80)}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8EAE5] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A50016]/30 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAFAF7]">
                  <SafeImage
                    src={campaign.imageUrl}
                    alt={campaign.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-[#A50016] px-2.5 py-1 text-xs font-semibold text-white shadow-xs">
                    {campaign.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold leading-snug text-[#334155] group-hover:text-[#A50016]">
                    {campaign.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {campaign.summary}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-[#E8EAE5] pt-3.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#009B55] tabular-nums">
                        সংগৃহীত: <CountUpNumber value={campaign.raisedAmount} prefix="৳ " />
                      </span>
                      <span className="text-[#64748B] tabular-nums">
                        লক্ষ্য: {formatBdt(campaign.targetAmount)}
                      </span>
                    </div>

                    <div
                      role="progressbar"
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${campaign.title} অগ্রগতি`}
                      className="h-2.5 w-full overflow-hidden rounded-full bg-[#FAFAF7]"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#009B55] to-[#00B865] transition-all duration-700"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#64748B]">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Users className="h-3.5 w-3.5 text-[#A50016]" aria-hidden="true" />
                        <CountUpNumber value={campaign.supporterCount} suffix=" জন দাতা" />
                      </span>
                      <span className="font-bold text-[#009B55] tabular-nums">
                        <CountUpNumber value={progress} suffix="% সম্পন্ন" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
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
      </div>
    </section>
  );
}
