import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getDonationFunds } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { DonationForm } from "@/components/donation/DonationForm";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatBdt } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "অনুদান প্রদান",
  description:
    "কর্যে হাসানা ফাউন্ডেশন রৌমারীর সক্রিয় মানবিক অনুদান তহবিলে অনুদান প্রদান করুন।",
  alternates: { canonical: "/donate" },
};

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
        breadcrumbs={
          matchedFund
            ? [{ label: "অনুদান প্রদান", href: "/donate" }, { label: matchedFund.title }]
            : [{ label: "অনুদান প্রদান" }]
        }
        eyebrow="DONATION FUNDS"
        title={matchedFund ? matchedFund.title : "অনুদান প্রদান"}
        description={
          matchedFund?.shortDescription ||
          "আপনার পছন্দের মানবিক তহবিলে সরাসরি ও স্বচ্ছভাবে অনুদান প্রদান করুন।"
        }
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Donation Form */}
            <div className="lg:col-span-6">
              <DonationForm
                initialFunds={funds}
                defaultFundId={matchedFund?.id}
                variant="standalone"
              />
            </div>

            {/* Minimal Selected Fund Summary OR Clean Fund Directory */}
            <div className="lg:col-span-6">
              {matchedFund ? (
                <div className="overflow-hidden rounded-2xl border border-[#E8ECE8] bg-white">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F9F7]">
                    <SafeImage
                      src={matchedFund.imageUrl}
                      fallbackSrc="/images/fallback-card.svg"
                      alt={matchedFund.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-3 p-5 sm:p-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#028D47]/10 px-3 py-1 text-xs font-semibold text-[#028D47]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      নির্বাচিত তহবিল
                    </span>
                    <h2 className="text-[20px] font-bold leading-snug text-[#1F1F1F]">
                      {matchedFund.title}
                    </h2>
                    {matchedFund.shortDescription ? (
                      <p className="text-sm leading-relaxed text-[#69736D]">
                        {matchedFund.shortDescription}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8ECE8] pt-4 text-xs">
                      {matchedFund.minAmount ? (
                        <span className="font-semibold text-[#780107]">
                          ন্যূনতম অনুদান: {formatBdt(matchedFund.minAmount)}
                        </span>
                      ) : (
                        <span className="text-[#69736D]">সক্রিয় মানবিক তহবিল</span>
                      )}
                      <Link
                        href="/donate"
                        className="inline-flex items-center gap-1 font-semibold text-[#028D47] hover:underline"
                      >
                        <span>সব তহবিল দেখুন</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#E8ECE8] bg-white p-5 sm:p-6">
                  <h2 className="text-[18px] font-bold text-[#1F1F1F]">
                    সক্রিয় অনুদান তহবিলসমূহ
                  </h2>
                  <p className="mt-1 text-xs text-[#69736D]">
                    যেকোনো একটি তহবিল নির্বাচন করে অনুদান প্রদান করতে পারেন।
                  </p>

                  <div className="mt-4 divide-y divide-[#E8ECE8] border-t border-[#E8ECE8]">
                    {funds.map((fund) => (
                      <Link
                        key={fund.id}
                        href={`/donate?fund=${fund.slug}`}
                        className="group flex items-center gap-3.5 py-4 transition-colors"
                      >
                        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#E8ECE8] bg-[#F8F9F7]">
                          <SafeImage
                            src={fund.imageUrl}
                            fallbackSrc="/images/fallback-card.svg"
                            alt={fund.title}
                            fill
                            sizes="80px"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="line-clamp-1 text-sm font-semibold text-[#1F1F1F] transition-colors group-hover:text-[#028D47]">
                            {fund.title}
                          </h3>
                          {fund.shortDescription ? (
                            <p className="mt-0.5 line-clamp-1 text-xs text-[#69736D]">
                              {fund.shortDescription}
                            </p>
                          ) : null}
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[#929A94] transition-transform group-hover:translate-x-0.5 group-hover:text-[#028D47]"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-4 text-xs leading-relaxed text-[#69736D]">
                <span className="font-semibold text-[#028D47]">স্বচ্ছতা:</span> প্রতিটি অনুদান
                নির্ধারিত মানবিক তহবিলেই সংরক্ষিত ও ব্যয় করা হয়।
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
