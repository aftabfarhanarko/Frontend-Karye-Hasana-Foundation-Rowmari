import type { Metadata } from "next";
import { CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";
import { getDonationFunds } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { DonationForm } from "@/components/donation/DonationForm";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatBdt } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "অনুদান প্রদান করুন",
  description:
    "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের সক্রিয় অনুদান তহবিলে বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারের মাধ্যমে অনুদান প্রদান করুন।",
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
    <>
      <section className="bg-[#032D23] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "অনুদান" }]}
            className="[&_a]:text-[#E6B85C] [&_span]:text-white/90 [&_svg]:text-white/60"
          />
          <div className="mt-4 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6B85C]/40 bg-[#064B36] px-3.5 py-1 text-xs font-semibold text-[#E6B85C]">
              <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
              ধাপ ১ / ৩ — তহবিল ও পরিমাণ নির্বাচন
            </span>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              মানবতার কল্যাণে আপনার অনুদান দিন
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
              নিচের ফর্ম থেকে আপনার পছন্দের অনুদান তহবিল, মোবাইল নম্বর ও পরিমাণ নির্বাচন করে পরবর্তী পেমেন্ট নির্দেশনা ধাপে যান।
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Donation Form Column */}
            <div className="lg:col-span-6">
              <DonationForm
                initialFunds={funds}
                defaultFundId={matchedFund?.id}
                variant="standalone"
              />
            </div>

            {/* Active Funds Overview */}
            <div className="space-y-5 lg:col-span-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#032D23] sm:text-2xl">
                  সক্রিয় অনুদান তহবিলসমূহ
                </h2>
                <p className="mt-1.5 text-sm text-[#68746C]">
                  প্রতিটি তহবিল যাচাইকৃত প্রকল্প ও সরাসরি উপকারভোগী সহায়তায় ব্যয় করা হয়।
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {funds.map((fund) => (
                  <article
                    key={fund.id}
                    className="flex flex-col gap-4 rounded-2xl border border-[#dce5df] bg-white p-4 shadow-xs sm:flex-row sm:items-center"
                  >
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-[#F8FAF8] sm:h-24 sm:w-32">
                      <SafeImage
                        src={fund.imageUrl}
                        alt={fund.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 128px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold text-[#032D23]">{fund.title}</h3>
                      {fund.shortDescription ? (
                        <p className="mt-1 text-xs leading-relaxed text-[#68746C] sm:text-sm">
                          {fund.shortDescription}
                        </p>
                      ) : null}
                      {fund.minAmount ? (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#064B36]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#078747]" aria-hidden="true" />
                          সর্বনিম্ন অনুদান: {formatBdt(fund.minAmount)}
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#078747]/20 bg-[#078747]/[0.06] p-4 text-sm text-[#032D23]">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#078747]" aria-hidden="true" />
                <div>
                  <p className="font-bold">স্বচ্ছ ম্যানুয়াল যাচাইকরণ প্রক্রিয়া</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#68746C] sm:text-sm">
                    কোনো থার্ড-পার্টি পেমেন্ট গেটওয়ে চার্জ ছাড়াই সরাসরি বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারের মাধ্যমে অনুদান পাঠাতে পারবেন। আপনার Transaction ID জমা দেওয়ার পর ফাউন্ডেশনের প্রশাসনিক টিম তা যাচাই করে অনুমোদন করবে।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
