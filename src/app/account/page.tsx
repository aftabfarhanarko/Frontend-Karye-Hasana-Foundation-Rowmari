import type { Metadata } from "next";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { MemberAccountClient } from "@/components/account/MemberAccountClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "আমার অ্যাকাউন্ট",
  description:
    "দাতা সদস্য তথ্য, অনুদান রশিদ যাচাই এবং কর্জে হাসানা আবেদনের অবস্থা পর্যবেক্ষণ পাতা।",
  alternates: { canonical: "/account" },
};

export default function AccountPage() {
  return (
    <>
      <section className="border-b border-[#E8EAE5] bg-[#FAFAF7] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "আমার অ্যাকাউন্ট" }]} />
          <h1 className="mt-4 text-3xl font-extrabold text-[#009B55] sm:text-4xl">
            আমার অ্যাকাউন্ট ও ট্র্যাকিং
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            আপনার সাম্প্রতিক অনুদান রশিদ, কর্জে হাসানা আবেদনের অবস্থা এবং রেফারেন্স নম্বর যাচাই করুন।
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <MemberAccountClient />
        </div>
      </section>

      <CTASection />
    </>
  );
}
