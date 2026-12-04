import Link from "next/link";
import { Award, MapPin, UserPlus } from "lucide-react";
import type { DonorContributor } from "@/types/api";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface DonorRecognitionSectionProps {
  donors: DonorContributor[];
}

export function DonorRecognitionSection({ donors }: DonorRecognitionSectionProps) {
  return (
    <section
      aria-label="দাতা সদস্য ও অবদানকারীদের স্বীকৃতি"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="কৃতজ্ঞতা ও স্বীকৃতি"
          title="সম্মানিত দাতা সদস্য ও পৃষ্ঠপোষকবৃন্দ"
          subtitle="যাঁদের নিয়মিত অবদান ও আন্তরিক সহযোগিতায় কর্জে হাসানা ফাউন্ডেশন রৌমারীর মানবিক কার্যক্রম এগিয়ে চলছে।"
        />

        <MotionReveal>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {donors.map((donor) => (
              <div
                key={donor.id}
                className="flex flex-col justify-between rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] p-5 transition-colors hover:border-[#008046]/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#A50016]/10 px-2.5 py-1 text-xs font-bold text-[#A50016]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {donor.tier}
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">
                      সদস্য: {donor.sinceYear}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#334155]">{donor.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-[#008046]">
                    {donor.contributionType}
                  </p>
                </div>

                <p className="mt-4 flex items-center gap-1 border-t border-[#E8EAE5] pt-3 text-xs text-[#64748B]">
                  <MapPin className="h-3.5 w-3.5 text-[#A50016]" aria-hidden="true" />
                  <span>{donor.location}</span>
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="primary" size="md">
            <Link href="/donors">
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>দাতা সদস্য ও স্বীকৃতি দেখুন</span>
            </Link>
          </Button>
          <Button asChild variant="green" size="md">
            <Link href="/donate">নিয়মিত অনুদান প্রদান করুন</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
