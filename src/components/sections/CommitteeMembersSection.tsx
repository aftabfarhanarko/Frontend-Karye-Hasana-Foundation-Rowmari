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
  return (
    <section
      aria-label="কার্যনির্বাহী কমিটি ও নেতৃত্ব"
      className="bg-[#F8FAF8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="সাংগঠনিক নেতৃত্ব"
          title="কার্যনির্বাহী কমিটি"
          subtitle="ফাউন্ডেশনের নীতিমালা প্রণয়ন, আর্থিক স্বচ্ছতা ও মাঠ পর্যায়ের কার্যক্রম পরিচালনায় নিবেদিত দায়িত্বশীল নেতৃত্ব।"
        />

        <MotionReveal>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member) => (
              <article
                key={member.id}
                className="flex h-full flex-col rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#064B36]/30 bg-[#F8FAF8]">
                    <SafeImage
                      src={member.imageUrl}
                      alt={member.fullName}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold leading-snug text-[#032D23]">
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
