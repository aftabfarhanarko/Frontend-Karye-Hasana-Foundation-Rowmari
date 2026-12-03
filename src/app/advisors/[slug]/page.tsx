import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Building2 } from "lucide-react";
import { getAdvisorBySlug, getAllAdvisors } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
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
    openGraph: {
      title: `${advisor.fullName} — ${advisor.designation}`,
      description: advisor.shortBio,
      images: advisor.profileImageUrl ? [{ url: advisor.profileImageUrl }] : undefined,
    },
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
    <>
      <section className="bg-[#032D23] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[
              { label: "উপদেষ্টামণ্ডলী", href: "/advisors" },
              { label: advisor.fullName },
            ]}
            className="[&_a]:text-[#E6B85C] [&_span]:text-white/90 [&_svg]:text-white/60"
          />
          <h1 className="mt-4 text-2xl font-extrabold sm:text-4xl">
            {advisor.fullName}
          </h1>
          <p className="mt-2 text-base font-semibold text-[#E6B85C]">
            {advisor.designation}
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#dce5df] bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-start">
              <div className="relative h-44 w-44 shrink-0 overflow-hidden rounded-2xl border-2 border-[#078747]/25 bg-[#F8FAF8]">
                <SafeImage
                  src={advisor.profileImageUrl}
                  alt={advisor.fullName}
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 space-y-5">
                {advisor.organization ? (
                  <p className="inline-flex items-center gap-2 rounded-lg bg-[#F8FAF8] px-3.5 py-2 text-sm font-semibold text-[#064B36]">
                    <Building2 className="h-4 w-4 text-[#078747]" aria-hidden="true" />
                    <span>{advisor.organization}</span>
                  </p>
                ) : null}

                <p className="text-base font-semibold leading-relaxed text-[#032D23]">
                  {advisor.shortBio}
                </p>

                <div className="space-y-3 text-sm leading-relaxed text-[#202923] sm:text-base">
                  {paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {advisor.expertise && advisor.expertise.length > 0 ? (
                  <div className="pt-2">
                    <h2 className="flex items-center gap-1.5 text-sm font-bold text-[#032D23]">
                      <Award className="h-4 w-4 text-[#E6B85C]" aria-hidden="true" />
                      <span>বিশেষজ্ঞতার ক্ষেত্র</span>
                    </h2>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {advisor.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#078747]/20 bg-[#078747]/10 px-3 py-1 text-xs font-semibold text-[#064B36]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-8 border-t border-[#dce5df] pt-6">
              <Button asChild variant="outline" size="md">
                <Link href="/advisors">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>সকল উপদেষ্টার তালিকায় ফিরুন</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
