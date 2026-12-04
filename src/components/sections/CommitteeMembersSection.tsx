import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CommitteeMember } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

interface CommitteeMembersSectionProps {
  members: CommitteeMember[];
}

export function CommitteeMembersSection({ members }: CommitteeMembersSectionProps) {
  const visibleMembers = members.slice(0, 4);

  return (
    <section
      aria-label="কার্যনির্বাহী কমিটি ও নেতৃত্ব"
      className="border-y border-[#E8EAE5] bg-[#FAFAF7] py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="সাংগঠনিক নেতৃত্ব"
            title="কার্যনির্বাহী কমিটি"
            subtitle="ফাউন্ডেশনের নীতিমালা প্রণয়ন, আর্থিক স্বচ্ছতা ও মাঠ পর্যায়ের কার্যক্রম পরিচালনায় নিবেদিত দায়িত্বশীল নেতৃত্ব।"
          />
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {visibleMembers.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 70)}
              className="flex h-full flex-col items-center rounded-2xl border border-[#E8EAE5] bg-white p-3.5 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#009B55]/35 hover:shadow-md sm:p-5 lg:items-stretch lg:text-left"
            >
              <div className="flex flex-col items-center gap-2.5 lg:flex-row lg:items-center lg:gap-3.5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#009B55]/30 bg-[#FAFAF7] sm:h-16 sm:w-16">
                  <SafeImage
                    src={member.imageUrl}
                    alt={member.fullName}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-xs font-bold leading-snug text-[#334155] sm:text-sm lg:line-clamp-none lg:text-base">
                    {member.fullName}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-bold text-[#009B55] sm:text-xs">
                    {member.role}
                  </p>
                  <p className="mt-0.5 hidden text-xs text-[#A50016] lg:block">
                    {member.department}
                  </p>
                </div>
              </div>

              <p className="mt-3.5 hidden flex-1 text-sm leading-relaxed text-[#64748B] lg:block">
                {member.bio}
              </p>

              {member.tenure ? (
                <p className="mt-3.5 hidden border-t border-[#E8EAE5] pt-3 text-xs font-medium text-[#64748B] lg:block">
                  মেয়াদ: {member.tenure}
                </p>
              ) : null}
            </article>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline" size="md">
            <Link href="/committee">
              <span>সম্পূর্ণ কমিটি দেখুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outlineGreen" size="md">
            <Link href="/advisors">সম্মানিত উপদেষ্টামণ্ডলী</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
