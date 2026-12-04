import type { Metadata } from "next";
import { getActivityGallery } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { GalleryGridClient } from "@/components/gallery/GalleryGridClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "কার্যক্রমের ছবি ও গ্যালারি",
  description:
    "রৌমারী ও পার্শ্ববর্তী চর অঞ্চলে কর্জে হাসানা ফাউন্ডেশনের মানবিক সহায়তা, শিক্ষা বৃত্তি ও ত্রাণ কার্যক্রমের স্থিরচিত্র।",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const photos = getActivityGallery();

  return (
    <>
      <section className="border-b border-[#E8EAE5] bg-[#FAFAF7] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "কার্যক্রমের ছবি" }]} />
          <h1 className="mt-4 text-3xl font-extrabold text-[#009B55] sm:text-4xl">
            কার্যক্রমের ছবি ও মাঠ পর্যায়ের গ্যালারি
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            রৌমারীর বিভিন্ন ইউনিয়ন ও চরাঞ্চলে পরিচালিত শিক্ষা উপকরণ বিতরণ, সুদমুক্ত কর্জে হাসানা ও জরুরি মানবিক সহায়তার মুহূর্তসমূহ।
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGridClient items={photos} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
