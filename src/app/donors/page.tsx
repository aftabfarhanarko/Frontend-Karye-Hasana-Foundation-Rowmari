import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle2, HeartHandshake, MapPin, UserPlus } from "lucide-react";
import { getDonorContributors } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "দাতা সদস্য ও অবদানকারীদের স্বীকৃতি",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর সম্মানিত আজীবন ও নিয়মিত দাতা সদস্যদের পরিচিতি এবং দাতা সদস্যপদ গ্রহণের তথ্য।",
  alternates: { canonical: "/donors" },
};

export default function DonorsPage() {
  const donors = getDonorContributors();

  const membershipTiers = [
    {
      title: "আজীবন দাতা সদস্য",
      description:
        "এককালীন বা নির্ধারিত স্থায়ী অবদানের মাধ্যমে কর্জে হাসানা মূলধন ও মানবিক তহবিলে দীর্ঘমেয়াদী অংশীদারিত্ব।",
      benefit: "বার্ষিক অডিট রিপোর্ট ও সাধারণ সভায় আমন্ত্রণ",
    },
    {
      title: "নিয়মিত মাসিক দাতা সদস্য",
      description:
        "প্রতি মাসে সামর্থ্য অনুযায়ী নির্দিষ্ট পরিমাণ অনুদান দিয়ে শিক্ষা বৃত্তি ও চিকিৎসা সহায়তা চালু রাখা।",
      benefit: "প্রকল্প অগ্রগতির নিয়মিত আপডেট ও রশিদ",
    },
    {
      title: "বিশেষ প্রকল্প পৃষ্ঠপোষক",
      description:
        "নলকূপ স্থাপন, শীতবস্ত্র বিতরণ বা একটি পরিবারের সম্পূর্ণ স্বনির্ভরতার দায়িত্ব গ্রহণ।",
      benefit: "সরাসরি প্রকল্প বাস্তবায়নের স্বচ্ছ প্রতিবেদন",
    },
  ];

  return (
    <>
      <section className="bg-[#58030B] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "দাতা সদস্য" }]}
            className="[&_a]:text-white/90 [&_span]:text-white [&_svg]:text-white/60"
          />
          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            দাতা সদস্যপদ ও অবদানকারীদের স্বীকৃতি
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            আপনার নিয়মিত ও আন্তরিক অনুদান রৌমারীর অসহায় মানুষদের স্বনির্ভর ও সম্মানজনক জীবন গড়তে সাহায্য করে।
          </p>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-[#58030B] sm:text-3xl">
              দাতা সদস্য হওয়ার সুযোগসমূহ
            </h2>
            <p className="mt-2 text-sm text-[#665B5C] sm:text-base">
              যেকোনো শ্রেণির দাতা সদস্য হিসেবে যুক্ত হয়ে মানবকল্যাণমূলক কার্যক্রমে স্থায়ী অবদান রাখুন।
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {membershipTiers.map((tier) => (
              <div
                key={tier.title}
                className="flex flex-col justify-between rounded-xl border border-[#E5DED9] bg-[#F8F5F2] p-6"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#790208]/10 px-3 py-1 text-xs font-bold text-[#790208]">
                    <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    সদস্যপদ শ্রেণি
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-[#58030B]">
                    {tier.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#665B5C]">
                    {tier.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#E5DED9] pt-4">
                  <p className="flex items-start gap-2 text-xs font-semibold text-[#038D48]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{tier.benefit}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="green" size="md">
              <Link href="/donate">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>এখনই অনুদান প্রদান করুন</span>
              </Link>
            </Button>
            <Button asChild variant="outline" size="md">
              <Link href="/contact">দাতা সদস্যপদের জন্য যোগাযোগ করুন</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Donor Recognition Grid */}
      <section className="bg-[#F8F5F2] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#58030B] sm:text-3xl">
            সম্মানিত দাতা ও পৃষ্ঠপোষকবৃন্দ
          </h2>
          <p className="mt-2 text-sm text-[#665B5C]">
            ফাউন্ডেশনের মানবিক তহবিলে উল্লেখযোগ্য অবদান রাখা নির্বাচিত দাতা সদস্যদের তালিকা।
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {donors.map((donor) => (
              <div
                key={donor.id}
                className="flex flex-col justify-between rounded-xl border border-[#E5DED9] bg-white p-5 shadow-xs"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#038D48]/10 px-2.5 py-1 text-xs font-bold text-[#038D48]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {donor.tier}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#58030B]">
                    {donor.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#790208]">
                    {donor.contributionType}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E5DED9] pt-3 text-xs text-[#665B5C]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#038D48]" aria-hidden="true" />
                    {donor.location}
                  </span>
                  <span>সদস্য: {donor.sinceYear}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
