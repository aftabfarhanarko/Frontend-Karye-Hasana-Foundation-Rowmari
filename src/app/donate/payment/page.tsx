import type { Metadata } from "next";
import { getDonationFunds } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { PaymentWorkflowClient } from "@/components/donation/PaymentWorkflowClient";

export const metadata: Metadata = {
  title: "পেমেন্ট নির্দেশনা ও তথ্য জমা",
  description:
    "বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারের মাধ্যমে ম্যানুয়াল অনুদান পাঠান এবং ট্রানজেকশন আইডি জমা দিন।",
  robots: { index: false, follow: false },
};

export default function DonatePaymentPage() {
  const initialFunds = getDonationFunds();

  return (
    <>
      <section className="border-b border-[#DCE5DF] bg-[#F8FAF8] py-9 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[
              { label: "অনুদান", href: "/donate" },
              { label: "পেমেন্ট নির্দেশনা" },
            ]}
          />
          <h1 className="mt-4 text-2xl font-extrabold text-[#078747] sm:text-3xl">
            পেমেন্ট নির্দেশনা ও অনুদান নিশ্চিতকরণ
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#68746C] sm:text-base">
            আপনার পছন্দের পেমেন্ট মাধ্যম নির্বাচন করে নির্ধারিত নম্বরে টাকা পাঠান এবং নিচের ফর্মে ট্রানজেকশন আইডি জমা দিন।
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PaymentWorkflowClient initialFunds={initialFunds} />
        </div>
      </section>
    </>
  );
}
