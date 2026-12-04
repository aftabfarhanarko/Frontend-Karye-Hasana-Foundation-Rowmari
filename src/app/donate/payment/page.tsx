import type { Metadata } from "next";
import { getDonationFunds } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { PaymentWorkflowClient } from "@/components/donation/PaymentWorkflowClient";

export const metadata: Metadata = {
  title: "পেমেন্ট নির্দেশনা ও তথ্য জমা",
  description:
    "বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারের মাধ্যমে অনুদান নির্দেশনা ও রেফারেন্স যাচাই (ডেমোনস্ট্রেশন মোড)।",
  robots: { index: false, follow: false },
};

export default function DonatePaymentPage() {
  const initialFunds = getDonationFunds();

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[
          { label: "অনুদান প্রদান", href: "/donate" },
          { label: "পেমেন্ট নির্দেশনা" },
        ]}
        eyebrow="STEP 2 OF 3 — PAYMENT INSTRUCTIONS"
        title="পেমেন্ট নির্দেশনা ও অনুদান নিশ্চিতকরণ"
        description="সহজ ২টি ধাপে আপনার অনুদান সম্পন্ন করুন — প্রথমে পেমেন্ট মাধ্যম নির্বাচন করে নির্ধারিত নম্বরে অর্থ পাঠান, এরপর ট্রানজেকশন তথ্য জমা দিন।"
      />

      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <PaymentWorkflowClient initialFunds={initialFunds} />
        </div>
      </section>
    </div>
  );
}
