import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { NewsUpdateItem } from "@/types/api";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatBengaliDate } from "@/lib/utils/format";

interface LatestNewsSectionProps {
  news: NewsUpdateItem[];
}

export function LatestNewsSection({ news }: LatestNewsSectionProps) {
  return (
    <section
      aria-label="সর্বশেষ সংবাদ ও আপডেট"
      className="bg-white py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="সংবাদ ও বিজ্ঞপ্তি"
            title="সর্বশেষ সংবাদ ও কার্যক্রম আপডেট"
            subtitle="ফাউন্ডেশনের সাম্প্রতিক ঘোষণা, বিতরণ সময়সূচি এবং মাঠ পর্যায়ের হালনাগাদ তথ্য।"
          />
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {news.map((item, idx) => {
            const dateText = formatBengaliDate(item.publishedAt);
            return (
              <article
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={String(idx * 80)}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#E8EAE5] bg-[#FAFAF7] p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A50016]/30 hover:bg-white hover:shadow-md sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-[#009B55]/10 px-2.5 py-1 font-bold text-[#008046]">
                      {item.category}
                    </span>
                    {dateText ? (
                      <span className="inline-flex items-center gap-1 text-[#64748B]">
                        <Calendar className="h-3.5 w-3.5 text-[#A50016]" aria-hidden="true" />
                        {dateText}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3.5 text-lg font-bold leading-snug text-[#334155] group-hover:text-[#A50016]">
                    <Link href={item.href}>{item.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#E8EAE5] pt-3.5">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A50016] transition-colors hover:text-[#009B55]"
                  >
                    <span>বিস্তারিত পড়ুন</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
