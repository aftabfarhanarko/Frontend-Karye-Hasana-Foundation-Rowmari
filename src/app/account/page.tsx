import type { Metadata } from "next";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { MemberAccountClient } from "@/components/account/MemberAccountClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "আমার অ্যাকাউন্ট ও ট্র্যাকিং",
  description:
    "দাতা সদস্য তথ্য, অনুদান রশিদ যাচাই এবং কর্জে হাসানা আবেদনের অবস্থা পর্যবেক্ষণ পাতা।",
  alternates: { canonical: "/account" },
};

export default function AccountPage() {
  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "আমার অ্যাকাউন্ট" }]}
        eyebrow="MEMBER & STATUS LOOKUP"
        title="আমার অ্যাকাউন্ট ও ট্র্যাকিং"
        description="আপনার সাম্প্রতিক অনুদান রশিদ, কর্জে হাসানা আবেদনের অবস্থা এবং রেফারেন্স নম্বর যাচাই করুন (লোকাল ডেমোনস্ট্রেশন)।"
      />

      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <MemberAccountClient />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
