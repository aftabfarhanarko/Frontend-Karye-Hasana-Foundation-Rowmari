import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Building2 } from "lucide-react";
import { getAdvisorBySlug, getAllAdvisors } from "@/lib/data";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { SafeImage } from "@/components/ui/SafeImage";
import { CTASection } from "@/components/sections/CTASection";

interface AdvisorDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllAdvisors().map((advisor) => ({ slug: advisor.slug }));
}

export async function generateMetadata({
  params,
}: AdvisorDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const advisor = getAdvisorBySlug(slug);
  if (!advisor) {
    return { title: "উপদেষ্টা পরিচিতি" };
  }
  return {
    title: `${advisor.fullName} — ${advisor.designation}`,
    description: advisor.shortBio,
    alternates: { canonical: `/advisors/${advisor.slug}` },
  };
}

export default async function AdvisorDetailPage({ params }: AdvisorDetailPageProps) {
  const { slug } = await params;
  const advisor = getAdvisorBySlug(slug);

  if (!advisor) {
    notFound();
  }

  const paragraphs = (advisor.fullBio ?? advisor.shortBio).split(/\n+/).filter(Boolean);

  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[
          { label: "উপদেষ্টামণ্ডলী", href: "/advisors" },
          { label: advisor.fullName },
        ]}
        eyebrow="ADVISOR PROFILE"
        title={advisor.fullName}
        description={advisor.designation}
      />

      <section className="border-b border-[#E7EBE7] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            <div className="relative h-44 w-36 shrink-0 overflow-hidden rounded-[12px] border border-[#E7EBE7] bg-[#F8F9F7]">
              <SafeImage
                src="/images/avatar-placeholder.svg"
                alt={advisor.fullName}
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>

            <div className="flex-1 space-y-5">
              {advisor.organization ? (
                <p className="inline-flex items-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] px-3.5 py-2 text-sm font-semibold text-[#028D47]">
                  <Building2 className="h-4 w-4 text-[#780107]" aria-hidden="true" />
                  <span>{advisor.organization}</span>
                </p>
              ) : null}

              <p className="text-[16px] font-medium leading-[1.75] text-[#1F1F1F]">
                {advisor.shortBio}
              </p>

              <div className="space-y-3 text-[15px] leading-[1.8] text-[#333333]">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {advisor.expertise && advisor.expertise.length > 0 ? (
                <div className="border-t border-[#E7EBE7] pt-5">
                  <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#1F1F1F]">
                    <Award className="h-4 w-4 text-[#780107]" aria-hidden="true" />
                    <span>বিশেষজ্ঞতার ক্ষেত্র</span>
                  </h2>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {advisor.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#E7EBE7] bg-[#F8F9F7] px-3 py-1 text-xs font-semibold text-[#1F1F1F]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-10 border-t border-[#E7EBE7] pt-6">
            <Link
              href="/advisors"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>সকল উপদেষ্টার তালিকায় ফিরুন</span>
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
