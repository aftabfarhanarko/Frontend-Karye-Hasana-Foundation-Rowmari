import { Quote } from "lucide-react";
import type { CommunityTestimonial } from "@/types/api";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface TestimonialsSectionProps {
  testimonials: CommunityTestimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section
      aria-label="উপকারভোগী ও সুধীজনের মতামত"
      className="border-y border-[#E8EAE5] bg-[#FAFAF7] py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="সমাজের অনুভূতি"
            title="মানুষের আস্থা ও অভিজ্ঞতার কথা"
            subtitle="আমাদের কার্যক্রমের সাথে যুক্ত উপকারভোগী, দাতা এবং স্থানীয় শিক্ষাবিদদের মূল্যবান মতামত।"
          />
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <blockquote
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 80)}
              className="flex h-full flex-col justify-between rounded-2xl border border-[#E8EAE5] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#009B55]/35 hover:shadow-md sm:p-6"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#009B55]/10 text-[#009B55]">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-4 border-t border-[#E8EAE5] pt-3.5">
                <p className="text-sm font-bold text-[#334155]">{item.authorName}</p>
                <p className="text-xs font-semibold text-[#A50016]">{item.authorRole}</p>
                <p className="text-xs text-[#64748B]">{item.location}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
