import type { Metadata } from "next";
import { getDonationFunds } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { DonationForm } from "@/components/donation/DonationForm";
import { SafeImage } from "@/components/ui/SafeImage";
import { FaqAccordionClient } from "@/components/shared/FaqAccordionClient";
import { formatBdt } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "অনুদান প্রদান",
  description:
    "কর্যে হাসানা ফাউন্ডেশন রৌমারীর সক্রিয় মানবিক অনুদান তহবিলে (ফান্ড ক) অনুদান প্রদান করুন।",
  alternates: { canonical: "/donate" },
};

const DONATION_PURPOSES = [
  "খাদ্য সহায়তা",
  "চিকিৎসা সহায়তা",
  "শীতবস্ত্র বিতরণ",
  "শিক্ষা সহায়তা ও বৃত্তি",
  "জরুরি দুর্যোগ ত্রাণ",
] as const;

interface DonatePageProps {
  searchParams: Promise<{ fund?: string }>;
}

export default async function DonatePage({ searchParams }: DonatePageProps) {
  const { fund: fundSlug } = await searchParams;
  const funds = getDonationFunds();

  const matchedFund = fundSlug
    ? funds.find((item) => item.slug === fundSlug || item.id === fundSlug)
    : undefined;

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "অনুদান প্রদান" }]}
        eyebrow="PERMANENT HUMANITARIAN DONATION (FUND A)"
        title="অনুদান প্রদান"
        description="ফান্ড ক (স্থায়ী মানবিক অনুদান) থেকে সরাসরি খাদ্য, চিকিৎসা, শীতবস্ত্র, শিক্ষা ও জরুরি ত্রাণ সহায়তা পৌঁছে দেওয়া হয় — এটি ফেরতযোগ্য কর্জ মূলধন থেকে সম্পূর্ণ পৃথক।"
      />

      {/* Donation Form + Active Humanitarian Funds List */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Preserved Donation Form Component */}
            <div className="lg:col-span-6">
              <DonationForm
                initialFunds={funds}
                defaultFundId={matchedFund?.id}
                variant="standalone"
              />
            </div>

            {/* Fund A Explanation & Editorial List */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <p className="font-en text-xs font-semibold uppercase tracking-[0.14em] text-[#780107]">
                  HUMANITARIAN PURPOSES
                </p>
                <h2 className="mt-1.5 text-[22px] font-semibold text-[#1F1F1F] sm:text-[26px]">
                  আপনার স্থায়ী অনুদান কোথায় ব্যয় হয়
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DONATION_PURPOSES.map((purpose) => (
                    <span
                      key={purpose}
                      className="rounded-md border border-[#E7EBE7] bg-[#F8F9F7] px-3 py-1 text-xs font-semibold text-[#1F1F1F]"
                    >
                      {purpose}
                    </span>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[#E7EBE7] border-t border-[#E7EBE7]">
                {funds.map((fund) => (
                  <article
                    key={fund.id}
                    className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] sm:h-22 sm:w-32">
                      <SafeImage
                        src={fund.imageUrl}
                        alt={fund.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 128px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[16px] font-semibold text-[#1F1F1F]">
                        {fund.title}
                      </h3>
                      {fund.shortDescription ? (
                        <p className="mt-1 text-xs leading-relaxed text-[#333333] sm:text-sm">
                          {fund.shortDescription}
                        </p>
                      ) : null}
                      {fund.minAmount ? (
                        <p className="mt-1.5 text-xs font-semibold text-[#780107]">
                          ন্যূনতম প্রদর্শিত অংক: {formatBdt(fund.minAmount)}
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>

              <div className="border-t border-[#E7EBE7] pt-4 text-xs leading-relaxed text-[#333333] sm:text-sm">
                <span className="font-semibold text-[#028D47]">গুরুত্বপূর্ণ তথ্য:</span>{" "}
                স্থায়ী মানবিক অনুদান (ফান্ড ক) কখনো ফেরতযোগ্য কর্জ মূলধনের (ফান্ড খ)
                সাথে মেশানো হয় না। কর্জে হাসানা তহবিল সম্পর্কে জানতে কর্জে হাসানা পাতা দেখুন।
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation FAQ */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="FREQUENTLY ASKED QUESTIONS"
            heading="অনুদান সংক্রান্ত সাধারণ জিজ্ঞাসা"
          />
          <div className="mt-6">
            <FaqAccordionClient />
          </div>
        </div>
      </section>
    </div>
  );
}
