import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CommitteeMember } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface CommitteeMembersSectionProps {
  members: CommitteeMember[];
}

export function CommitteeMembersSection({ members }: CommitteeMembersSectionProps) {
  const visibleMembers = members.slice(0, 4);

  return (
    <section
      aria-label="কার্যনির্বাহী কমিটি ও নেতৃত্ব"
      className="bg-[#FAFAF7] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-2.5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="সাংগঠনিক নেতৃত্ব"
          title="কার্যনির্বাহী কমিটি"
          subtitle="ফাউন্ডেশনের নীতিমালা প্রণয়ন, আর্থিক স্বচ্ছতা ও মাঠ পর্যায়ের কার্যক্রম পরিচালনায় নিবেদিত দায়িত্বশীল নেতৃত্ব।"
        />

        <MotionReveal>
          <div className="mt-8 grid grid-cols-4 gap-1.5 sm:mt-10 sm:gap-4 lg:gap-6">
            {visibleMembers.map((member) => (
              <article
                key={member.id}
                className="flex h-full flex-col items-center rounded-lg border border-[#E8EAE5] bg-white p-1.5 text-center shadow-xs transition-shadow hover:shadow-md sm:rounded-xl sm:p-3.5 lg:items-stretch lg:p-5 lg:text-left"
              >
                <div className="flex flex-col items-center gap-1.5 sm:gap-2.5 lg:flex-row lg:items-center lg:gap-4">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#009B55]/30 bg-[#FAFAF7] sm:h-14 sm:w-14 lg:h-16 lg:w-16 lg:border-2">
                    <SafeImage
                      src={member.imageUrl}
                      alt={member.fullName}
                      fill
                      sizes="(max-width: 640px) 44px, 64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-[10px] font-bold leading-tight text-[#334155] sm:text-sm lg:line-clamp-none lg:text-base lg:leading-snug">
                      {member.fullName}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[9px] font-bold leading-tight text-[#009B55] sm:text-xs">
                      {member.role}
                    </p>
                    <p className="mt-0.5 hidden text-xs text-[#A50016] lg:block">
                      {member.department}
                    </p>
                  </div>
                </div>

                <p className="mt-4 hidden flex-1 text-sm leading-relaxed text-[#64748B] lg:block">
                  {member.bio}
                </p>

                {member.tenure ? (
                  <p className="mt-4 hidden border-t border-[#E8EAE5] pt-3 text-xs font-medium text-[#64748B] lg:block">
                    মেয়াদ: {member.tenure}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </MotionReveal>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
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
