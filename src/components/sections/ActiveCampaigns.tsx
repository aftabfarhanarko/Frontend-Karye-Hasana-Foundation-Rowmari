import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DEMO_ACTIVE_CAMPAIGNS,
  DEMO_CAMPAIGNS_HEADER,
} from "@/data/campaigns.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { EditorialImage } from "@/components/shared/EditorialImage";
import { CampaignProgress } from "@/components/shared/CampaignProgress";

export function ActiveCampaigns() {
  const [featured, ...supporting] = DEMO_ACTIVE_CAMPAIGNS;
  if (!featured) return null;

  return (
    <section
      aria-label={DEMO_CAMPAIGNS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeader
            label={DEMO_CAMPAIGNS_HEADER.eyebrow}
            heading={DEMO_CAMPAIGNS_HEADER.title}
            subtitle={DEMO_CAMPAIGNS_HEADER.subtitle}
          />
        </div>

        {/* 1 Large Featured Campaign Left + 2 Supporting Campaigns Right */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Featured Campaign */}
          <article
            data-aos="fade-up"
            className="group flex flex-col justify-between rounded-[14px] border border-[#E8ECE8] bg-white p-5 sm:p-7 lg:col-span-7"
          >
            <div>
              <EditorialImage
                src={featured.imageUrl}
                alt={featured.imageAlt}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 58vw"
                imgClassName="group-hover:scale-[1.02]"
              />

              <div className="mt-5 space-y-2.5">
                <span className="inline-block text-xs font-semibold text-[#780107]">
                  {featured.category}
                </span>
                <h3 className="text-[20px] font-semibold leading-[1.35] text-[#1F1F1F] sm:text-[24px]">
                  {featured.title}
                </h3>
                <p className="text-[15px] leading-[1.75] text-[#333333]">
                  {featured.summary}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5 border-t border-[#E8ECE8] pt-5">
              <CampaignProgress
                raisedAmount={featured.raisedAmount}
                targetAmount={featured.targetAmount}
                label={featured.title}
                supporterCount={featured.supporterCount}
              />

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/donate?fund=${featured.fundId}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
                >
                  <span>এই ক্যাম্পেইনে অনুদান দিন</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          {/* 2 Smaller Supporting Campaign Entries */}
          <div
            data-aos="fade-up"
            data-aos-delay="90"
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {supporting.slice(0, 2).map((campaign) => (
              <article
                key={campaign.id}
                className="group flex flex-1 flex-col justify-between rounded-[14px] border border-[#E8ECE8] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="sm:w-36 sm:shrink-0">
                    <EditorialImage
                      src={campaign.imageUrl}
                      alt={campaign.imageAlt}
                      aspectClass="aspect-[16/10]"
                      sizes="(max-width: 640px) 100vw, 150px"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="inline-block text-xs font-semibold text-[#780107]">
                      {campaign.category}
                    </span>
                    <h3 className="text-[17px] font-semibold leading-[1.35] text-[#1F1F1F]">
                      {campaign.title}
                    </h3>
                    <p className="line-clamp-2 text-[14px] leading-[1.65] text-[#333333]">
                      {campaign.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 border-t border-[#E8ECE8] pt-4">
                  <CampaignProgress
                    raisedAmount={campaign.raisedAmount}
                    targetAmount={campaign.targetAmount}
                    label={campaign.title}
                    supporterCount={campaign.supporterCount}
                  />

                  <Link
                    href={`/donate?fund=${campaign.fundId}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#780107] transition-colors hover:text-[#028D47]"
                  >
                    <span>অনুদান দিন</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
