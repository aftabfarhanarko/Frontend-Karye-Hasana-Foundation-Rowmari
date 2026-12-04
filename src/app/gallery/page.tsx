import type { Metadata } from "next";
import { getActivityGallery } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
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
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "কার্যক্রমের ছবি" }]}
        eyebrow="PHOTO ARCHIVE"
        title="কার্যক্রমের ছবি ও মাঠ পর্যায়ের গ্যালারি"
        description="রৌমারীর বিভিন্ন ইউনিয়ন ও চরাঞ্চলে পরিচালিত শিক্ষা উপকরণ বিতরণ, সুদমুক্ত কর্জে হাসানা ও জরুরি মানবিক সহায়তার মুহূর্তসমূহ।"
      />

      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <GalleryGridClient items={photos} />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
