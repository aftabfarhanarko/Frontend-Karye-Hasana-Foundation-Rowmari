import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { NewsUpdateItem } from "@/types/api";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { formatBengaliDate } from "@/lib/utils/format";

interface LatestNewsSectionProps {
  news: NewsUpdateItem[];
}

export function LatestNewsSection({ news }: LatestNewsSectionProps) {
  return (
    <section
      aria-label="সর্বশেষ সংবাদ ও আপডেট"
      className="bg-[#F8FAF8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="সংবাদ ও বিজ্ঞপ্তি"
          title="সর্বশেষ সংবাদ ও কার্যক্রম আপডেট"
          subtitle="ফাউন্ডেশনের সাম্প্রতিক ঘোষণা, বিতরণ সময়সূচি এবং মাঠ পর্যায়ের হালনাগাদ তথ্য।"
        />

        <MotionReveal>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {news.map((item) => {
              const dateText = formatBengaliDate(item.publishedAt);
              return (
                <article
                  key={item.id}
                  className="flex h-full flex-col justify-between rounded-xl border border-[#DCE5DF] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-md bg-[#064B36]/8 px-2.5 py-1 font-bold text-[#064B36]">
                        {item.category}
                      </span>
                      {dateText ? (
                        <span className="inline-flex items-center gap-1 text-[#68746C]">
                          <Calendar className="h-3.5 w-3.5 text-[#790208]" aria-hidden="true" />
                          {dateText}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-4 text-lg font-bold leading-snug text-[#032D23]">
                      <Link href={item.href} className="hover:text-[#064B36]">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#68746C]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#DCE5DF] pt-4">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#790208] hover:text-[#064B36]"
                    >
                      <span>বিস্তারিত পড়ুন</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
