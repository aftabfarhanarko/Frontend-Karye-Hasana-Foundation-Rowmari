import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ActivityGalleryItem } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface RecentActivityGallerySectionProps {
  items: ActivityGalleryItem[];
}

export function RecentActivityGallerySection({
  items,
}: RecentActivityGallerySectionProps) {
  return (
    <section
      aria-label="সাম্প্রতিক কার্যক্রমের স্থিরচিত্র"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="মাঠ পর্যায়ের চিত্র"
            title="সাম্প্রতিক কার্যক্রমের গ্যালারি"
            subtitle="শিক্ষা উপকরণ বিতরণ, সুদমুক্ত কর্জে হাসানা সহায়তা এবং স্বেচ্ছাসেবী কার্যক্রমের বাস্তব চিত্র।"
          />
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <Link href="/activities">
              <span>সব কার্যক্রম দেখুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <MotionReveal>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {items.map((item) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-xl border border-[#DCE5DF] bg-[#F8FAF8]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-bold text-[#064B36]">
                    {item.category}
                  </span>
                </div>
                <figcaption className="p-4 sm:p-5">
                  <h3 className="text-base font-bold text-[#032D23]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#68746C] sm:text-sm">
                    {item.caption}
                  </p>
                  <p className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#790208]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.location}</span>
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
