import type { Metadata } from "next";
import { DonationSuccessClient } from "@/components/donation/DonationSuccessClient";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";

export const metadata: Metadata = {
  title: "অনুদান জমা নিশ্চিতকরণ",
  description: "আপনার অনুদান তথ্য প্রশাসনিক যাচাইয়ের জন্য গ্রহণ করা হয়েছে।",
  robots: { index: false, follow: false },
};

export default function DonateSuccessPage() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageBreadcrumb
          items={[
            { label: "অনুদান", href: "/donate" },
            { label: "নিশ্চিতকরণ" },
          ]}
          className="mb-8"
        />
        <DonationSuccessClient />
      </div>
    </section>
  );
}
