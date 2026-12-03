import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ClipboardCheck, ShieldCheck } from "lucide-react";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { QardApplicationFormClient } from "@/components/qard/QardApplicationFormClient";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "কর্জে হাসানার জন্য আবেদন",
  description:
    "রৌমারী ও পার্শ্ববর্তী চর অঞ্চলের অসহায় ও স্বনির্ভর হতে আগ্রহী পরিবারের জন্য ০% সুদে কর্জে হাসানা (সুদমুক্ত ঋণ) অনলাইন আবেদন।",
  alternates: { canonical: "/qard-hasana" },
};

const ELIGIBILITY_STEPS = [
  "রৌমারী উপজেলা বা পার্শ্ববর্তী চরাঞ্চলের স্থায়ী বাসিন্দা হতে হবে।",
  "তহবিলটি শুধুমাত্র ক্ষুদ্র ব্যবসা, কৃষি/গবাদিপশু, সেলাই কর্মসংস্থান বা জরুরি চিকিৎসা প্রয়োজনে ব্যবহৃত হবে।",
  "সম্পূর্ণ ০% সুদ — কেবল গৃহীত মূলধন সহজ মাসিক কিস্তিতে ফেরত দিতে হবে।",
  "স্থানীয় একজন দায়িত্বশীল ব্যক্তির জামানত ও জাতীয় পরিচয়পত্র যাচাই সাপেক্ষে অনুমোদন প্রদান।",
] as const;

export default function QardHasanaPage() {
  return (
    <>
      <section className="border-b border-[#DCE5DF] bg-[#F8FAF8] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "কর্জে হাসানার জন্য আবেদন" }]} />
          <h1 className="mt-4 text-3xl font-extrabold text-[#078747] sm:text-4xl">
            কর্জে হাসানা (সুদমুক্ত সহায়তা) আবেদন
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#68746C] sm:text-base">
            সুদের অভিশাপ থেকে মুক্ত হয়ে সম্মানজনক কর্মসংস্থান ও জরুরি প্রয়োজনে পাশে দাঁড়াতে কর্জে হাসানা ফাউন্ডেশন রৌমারী ০% সুদে তহবিল সহায়তা প্রদান করে।
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-[#DCE5DF] bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2.5 text-[#078747]">
                  <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  <h2 className="text-lg font-extrabold text-[#202923]">
                    আবেদনের শর্তাবলী ও নীতিমালা
                  </h2>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#202923]">
                  {ELIGIBILITY_STEPS.map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#078747]"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#790208]/20 bg-[#FBF4F4] p-6">
                <div className="flex items-center gap-2 text-[#790208]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <h3 className="text-base font-extrabold">আবর্তনশীল স্বচ্ছ তহবিল</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#68746C]">
                  আপনার ফেরত দেওয়া প্রতিটি কিস্তি পুনরায় অন্য একটি অসহায় পরিবারকে স্বাবলম্বী করতে ব্যবহার করা হয়।
                </p>
                <div className="mt-4">
                  <Button asChild variant="outlineSecondary" size="sm">
                    <Link href="/financial-reports">আর্থিক প্রতিবেদন দেখুন</Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QardApplicationFormClient />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
