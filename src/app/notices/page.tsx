import type { Metadata } from "next";
import { getNotices } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { NoticesBoardClient } from "@/components/notices/NoticesBoardClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "নোটিশ ও প্রাতিষ্ঠানিক বিজ্ঞপ্তি",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর সাম্প্রতিক বিজ্ঞপ্তি, কর্জে হাসানা আবেদন সময়সূচি, ত্রাণ ও বৃত্তি সংক্রান্ত নোটিশ।",
  alternates: { canonical: "/notices" },
};

export default function NoticesPage() {
  const notices = getNotices();

  return (
    <>
      <section className="border-b border-[#E8EAE5] bg-[#FAFAF7] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "নোটিশ" }]} />
          <h1 className="mt-4 text-3xl font-extrabold text-[#009B55] sm:text-4xl">
            নোটিশ ও প্রাতিষ্ঠানিক বিজ্ঞপ্তি
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            ফাউন্ডেশনের চলমান কার্যক্রম, কর্জে হাসানা আবেদন গ্রহণ, শিক্ষা বৃত্তি এবং কার্যনির্বাহী সভার সর্বশেষ আনুষ্ঠানিক বিজ্ঞপ্তিসমূহ।
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <NoticesBoardClient notices={notices} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
