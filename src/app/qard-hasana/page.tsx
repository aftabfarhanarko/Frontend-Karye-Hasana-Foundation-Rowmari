import type { Metadata } from "next";
import Link from "next/link";
import { DEMO_FUND_COMPARISON } from "@/data/internal-pages.mock";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { QardApplicationFormClient } from "@/components/qard/QardApplicationFormClient";
import { QardTrackingClient } from "@/components/qard/QardTrackingClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "কর্জে হাসানা সেবা, আবেদন ও অবস্থা যাচাই",
  description:
    "রৌমারী ও পার্শ্ববর্তী চর অঞ্চলের অসহায় ও স্বনির্ভর হতে আগ্রহী পরিবারের জন্য ০% সুদে কর্জে হাসানা (সুদমুক্ত ঋণ) সেবা, আবেদন ও ট্র্যাকিং।",
  alternates: { canonical: "/qard-hasana" },
};

const QARD_PRINCIPLES = [
  {
    number: "০১",
    title: "০% সুদ (সম্পূর্ণ সুদমুক্ত)",
    description:
      "কোনো ধরনের সুদ, মুনাফা বা অতিরিক্ত চার্জ ছাড়াই কেবল মূল অর্থ সহায়তা।",
  },
  {
    number: "০২",
    title: "কোনো গোপন প্রসেসিং ফি নেই",
    description:
      "আবেদন গ্রহণ, যাচাই বা মূলধন হস্তান্তরে এক টাকাও প্রক্রিয়াকরণ ফি নেওয়া হয় না।",
  },
  {
    number: "০৩",
    title: "শুধু আসল অর্থ সহজ পরিশোধ",
    description:
      "গৃহীত মূলধন নির্ধারিত সহজ মাসিক কিস্তিতে ফেরত দিয়ে পুনরায় অন্য পরিবারকে সহায়তা।",
  },
  {
    number: "০৪",
    title: "দায়িত্বশীল মাঠ পর্যায়ে যাচাই",
    description:
      "রৌমারী এলাকার প্রকৃত প্রয়োজন ও স্থানীয় জামিনদার যাচাই সাপেক্ষে অনুমোদন প্রদান।",
  },
] as const;

export default function QardHasanaPage() {
  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "কর্জে হাসানা সেবা ও আবেদন" }]}
        eyebrow="QARD HASANAH SERVICES & FUND B"
        title="কর্জে হাসানা (সুদমুক্ত সহায়তা) সেবা"
        description="সুদের অভিশাপ থেকে মুক্ত হয়ে সম্মানজনক কর্মসংস্থান ও জরুরি প্রয়োজনে পাশে দাঁড়াতে কর্জে হাসানা ফাউন্ডেশন রৌমারী ০% সুদে ফেরতযোগ্য মূলধন সহায়তা পরিচালনা করে।"
      />

      {/* PAGE 11 — 4 Numbered Principles */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            label="KEY PRINCIPLES"
            heading="কর্জে হাসানা মডেলের মূল নীতিমালা"
            subtitle="এটি কোনো বাণিজ্যিক ঋণ নয়; বরং পারস্পরিক সহযোগিতার ভিত্তিতে পরিচালিত আবর্তনশীল কল্যাণ তহবিল।"
          />

          <div className="mt-8 grid grid-cols-1 divide-y divide-[#E7EBE7] border-y border-[#E7EBE7] sm:grid-cols-2 sm:divide-y-0 sm:gap-8 sm:border-y-0 lg:grid-cols-4">
            {QARD_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="py-6 sm:border-t sm:border-[#E7EBE7] sm:pt-6"
              >
                <p className="text-[26px] font-semibold leading-none text-[#780107]">
                  {item.number}
                </p>
                <h3 className="mt-3 text-[17px] font-semibold text-[#1F1F1F]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.7] text-[#333333]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 14 — Fund A vs Fund B Comparison */}
      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              label="FUND PROVISION (FUND B)"
              heading="স্থায়ী অনুদান (ফান্ড ক) বনাম কর্জে হাসানা মূলধন (ফান্ড খ)"
              subtitle="দুটি তহবিলের উদ্দেশ্য, হিসাবায়ন ও ফেরতযোগ্যতা নীতি সম্পূর্ণ পৃথক রাখা হয়।"
            />
            <Link
              href="/financial-reports"
              className="text-sm font-semibold text-[#780107] hover:text-[#028D47]"
            >
              আর্থিক স্বচ্ছতা প্রতিবেদন →
            </Link>
          </div>

          <div className="mt-7 overflow-hidden rounded-[12px] border border-[#E7EBE7]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E7EBE7] bg-[#F8F9F7] text-xs font-semibold text-[#1F1F1F]">
                  <th scope="col" className="px-4 py-3.5 sm:px-6">
                    বিষয়
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-[#780107] sm:px-6">
                    ফান্ড ক — স্থায়ী মানবিক অনুদান
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-[#028D47] sm:px-6">
                    ফান্ড খ — ফেরতযোগ্য কর্জে হাসানা মূলধন
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EBE7] bg-white text-xs sm:text-sm">
                {DEMO_FUND_COMPARISON.map((row) => (
                  <tr key={row.label}>
                    <td className="px-4 py-3.5 font-semibold text-[#1F1F1F] sm:px-6">
                      {row.label}
                    </td>
                    <td className="px-4 py-3.5 text-[#333333] sm:px-6">{row.fundA}</td>
                    <td className="px-4 py-3.5 text-[#333333] sm:px-6">{row.fundB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PAGE 12 — Qard Application Form */}
      <section id="apply-qard" className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <SectionHeader
                label="APPLICATION"
                heading="সুদমুক্ত কর্জের আবেদন"
                subtitle="যোগ্য আবেদনকারীরা সঠিক তথ্য দিয়ে আবেদন ফরম পূরণ করুন (লোকাল ডেমোনস্ট্রেশন মোড)।"
              />

              <div className="border-t border-[#E7EBE7] pt-5">
                <h3 className="text-base font-semibold text-[#1F1F1F]">
                  প্রয়োজনীয় নথিপত্র ও শর্তাবলি
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-[#333333]">
                  <li>• জাতীয় পরিচয়পত্র (NID) নম্বর ও সচল মোবাইল নম্বর।</li>
                  <li>• রৌমারী বা পার্শ্ববর্তী চরাঞ্চলের স্থায়ী ঠিকানা।</li>
                  <li>• স্থানীয় একজন পরিচিত জামিনদারের নাম ও মোবাইল নম্বর।</li>
                  <li>• তহবিল ব্যবহারের সুস্পষ্ট উদ্দেশ্য ও প্রয়োজনীয়তার বিবরণ।</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QardApplicationFormClient />
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 13 — Application Tracking */}
      <section id="track-qard" className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            label="APPLICATION TRACKING"
            heading="আবেদনপত্রের অবস্থা যাচাই"
            subtitle="আপনার আবেদনের ট্র্যাকিং নম্বর দিয়ে বর্তমান যাচাই ধাপ দেখুন (নমুনা ও লোকাল রেকর্ড)।"
          />
          <div className="mt-7">
            <QardTrackingClient />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
