import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DEMO_ADVISORS_HEADER,
  DEMO_ADVISORY_BOARD,
} from "@/data/advisors.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SafeImage } from "@/components/ui/SafeImage";

export function AdvisoryBoard() {
  return (
    <section
      aria-label={DEMO_ADVISORS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left"
        >
          <SectionHeader
            label={DEMO_ADVISORS_HEADER.eyebrow}
            heading={DEMO_ADVISORS_HEADER.title}
            subtitle={DEMO_ADVISORS_HEADER.subtitle}
            align="center"
            className="sm:mx-0 sm:text-left"
          />
          <Link
            href={DEMO_ADVISORS_HEADER.viewAllHref}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-transparent bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
          >
            <span>{DEMO_ADVISORS_HEADER.viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {DEMO_ADVISORY_BOARD.map((advisor, idx) => (
            <article
              key={advisor.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8ECE8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#780107]/30 hover:shadow-lg"
              data-aos="fade-up"
              data-aos-delay={String(idx * 60)}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F8F6]">
                <SafeImage
                  src={advisor.portraitUrl}
                  fallbackSrc="/images/avatar-placeholder.svg"
                  alt={advisor.fullName}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/35 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#780107] backdrop-blur-sm">
                  উপদেষ্টা
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 text-center sm:text-left">
                <p className="text-xs font-semibold leading-relaxed text-[#780107]">
                  {advisor.designation}
                </p>
                <h3 className="mt-1.5 text-[17px] font-bold leading-snug text-[#1F1F1F]">
                  {advisor.fullName}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#028D47]">
                  {advisor.affiliation}
                </p>
                <p className="mt-3 line-clamp-3 flex-1 text-[14px] leading-[1.7] text-[#333333]">
                  {advisor.shortDescription}
                </p>

                <Link
                  href={`/advisors/${advisor.slug}`}
                  className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 border-t border-[#E8ECE8] pt-3 text-sm font-semibold text-[#780107] transition-colors hover:text-[#028D47] sm:justify-between"
                >
                  <span>পরিচিতি দেখুন</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
