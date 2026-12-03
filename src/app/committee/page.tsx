import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { getCommitteeMembers, getAllAdvisors } from "@/lib/data";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { SafeImage } from "@/components/ui/SafeImage";
import { AdvisorCard } from "@/components/advisors/AdvisorCard";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "কার্যনির্বাহী কমিটি ও নেতৃত্ব",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর কার্যনির্বাহী পরিষদ ও উপদেষ্টামণ্ডলীর পরিচিতি।",
  alternates: { canonical: "/committee" },
};

export default function CommitteePage() {
  const members = getCommitteeMembers();
  const advisors = getAllAdvisors();

  return (
    <>
      <section className="border-b border-[#DCE5DF] bg-[#F8FAF8] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "কার্যনির্বাহী কমিটি" }]} />
          <h1 className="mt-4 text-3xl font-extrabold text-[#078747] sm:text-4xl">
            কার্যনির্বাহী কমিটি ও সাংগঠনিক নেতৃত্ব
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#68746C] sm:text-base">
            ফাউন্ডেশনের স্বচ্ছ হিসাবায়ন, নীতিমালা বাস্তবায়ন এবং মানবিক কার্যক্রম পরিচালনায় নিয়োজিত দায়িত্বশীল নেতৃত্ব।
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE5DF] pb-4">
            <div>
              <h2 className="text-2xl font-extrabold text-[#032D23]">
                কার্যনির্বাহী পরিষদ
              </h2>
              <p className="mt-1 text-sm text-[#68746C]">
                সকল প্রকল্প অনুমোদন, আর্থিক নিরীক্ষা ও স্বেচ্ছাসেবক সমন্বয় পরিষদ
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#790208]/10 px-3 py-1.5 text-xs font-bold text-[#790208]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              স্বচ্ছ পরিচালন পর্ষদ
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member) => (
              <article
                key={member.id}
                className="flex h-full flex-col rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-5 shadow-xs"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#064B36]/35 bg-white">
                    <SafeImage
                      src={member.imageUrl}
                      alt={member.fullName}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#032D23]">
                      {member.fullName}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold text-[#064B36]">
                      {member.role}
                    </p>
                    <p className="mt-0.5 text-xs text-[#790208]">{member.department}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#68746C]">
                  {member.bio}
                </p>
                {member.tenure ? (
                  <p className="mt-4 border-t border-[#DCE5DF] pt-3 text-xs font-medium text-[#68746C]">
                    মেয়াদ: {member.tenure}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAF8] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-[#032D23]">
                সম্মানিত উপদেষ্টামণ্ডলী
              </h2>
              <p className="mt-1 text-sm text-[#68746C]">
                শিক্ষা, স্বাস্থ্য, আইন ও দুর্যোগ ব্যবস্থাপনায় অভিজ্ঞ উপদেষ্টাবৃন্দ
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/advisors">
                <span>বিস্তারিত তালিকা</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advisors.map((advisor) => (
              <AdvisorCard key={advisor.id} advisor={advisor} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
