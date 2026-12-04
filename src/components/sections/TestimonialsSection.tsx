import { Quote } from "lucide-react";
import type { CommunityTestimonial } from "@/types/api";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface TestimonialsSectionProps {
  testimonials: CommunityTestimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section
      aria-label="উপকারভোগী ও সুধীজনের মতামত"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="সমাজের অনুভূতি"
          title="মানুষের আস্থা ও অভিজ্ঞতার কথা"
          subtitle="আমাদের কার্যক্রমের সাথে যুক্ত উপকারভোগী, দাতা এবং স্থানীয় শিক্ষাবিদদের মূল্যবান মতামত।"
        />

        <MotionReveal>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="flex h-full flex-col justify-between rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] p-6"
              >
                <div>
                  <Quote
                    className="h-7 w-7 text-[#008046]/35"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="mt-5 border-t border-[#E8EAE5] pt-4">
                  <p className="text-sm font-bold text-[#334155]">{item.authorName}</p>
                  <p className="text-xs font-medium text-[#A50016]">{item.authorRole}</p>
                  <p className="text-xs text-[#64748B]">{item.location}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
