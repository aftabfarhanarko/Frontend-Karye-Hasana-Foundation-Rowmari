import { Building2 } from "lucide-react";
import type { PartnerOrganization } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";

interface PartnersSectionProps {
  partners: PartnerOrganization[];
}

export function PartnersSection({ partners }: PartnersSectionProps) {
  return (
    <section
      aria-label="সহযোগী প্রতিষ্ঠান"
      className="border-y border-[#E8EAE5] bg-[#FAFAF7] py-7 sm:py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            title="সহযোগী প্রতিষ্ঠান"
            subtitle="মাঠ পর্যায়ের মানবিক কার্যক্রম বাস্তবায়নে আমাদের সাথে সম্মিলিতভাবে কাজ করা উদ্যোগ ও সহযোগী নেটওয়ার্ক।"
          />
        </div>

        <div className="mt-6">
          {partners.length === 0 ? (
            <EmptyState title="সহযোগী প্রতিষ্ঠানের তালিকা শীঘ্রই হালনাগাদ হবে" />
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {partners.map((partner, idx) => (
                <div
                  key={partner.id}
                  data-aos="fade-up"
                  data-aos-delay={String(idx * 60)}
                  className="flex items-center gap-3.5 rounded-xl border border-[#E8EAE5] bg-white px-4 py-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A50016]/35 hover:shadow-sm"
                >
                  {partner.logoUrl ? (
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white p-1">
                      <SafeImage
                        src={partner.logoUrl}
                        alt={partner.name}
                        fill
                        sizes="44px"
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#A50016]/10 text-[#008046]">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#334155] leading-snug">
                      {partner.name}
                    </p>
                    {partner.description ? (
                      <p className="mt-0.5 text-xs text-[#64748B] line-clamp-2">
                        {partner.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
