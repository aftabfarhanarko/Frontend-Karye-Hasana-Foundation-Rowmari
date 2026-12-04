import Link from "next/link";
import { Award, MapPin, UserPlus } from "lucide-react";
import type { DonorContributor } from "@/types/api";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

interface DonorRecognitionSectionProps {
  donors: DonorContributor[];
}

export function DonorRecognitionSection({ donors }: DonorRecognitionSectionProps) {
  return (
    <section
      aria-label="দাতা সদস্য ও অবদানকারীদের স্বীকৃতি"
      className="bg-white py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="কৃতজ্ঞতা ও স্বীকৃতি"
            title="সম্মানিত দাতা সদস্য ও পৃষ্ঠপোষকবৃন্দ"
            subtitle="যাঁদের নিয়মিত অবদান ও আন্তরিক সহযোগিতায় কর্জে হাসানা ফাউন্ডেশন রৌমারীর মানবিক কার্যক্রম এগিয়ে চলছে।"
          />
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {donors.map((donor, idx) => (
            <div
              key={donor.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 60)}
              className="flex flex-col justify-between rounded-2xl border border-[#E8EAE5] bg-[#FAFAF7] p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A50016]/30 hover:bg-white hover:shadow-md"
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
                <h3 className="mt-3.5 text-base font-bold text-[#334155]">{donor.name}</h3>
                <p className="mt-1 text-xs font-semibold text-[#008046]">
                  {donor.contributionType}
                </p>
              </div>

              <p className="mt-3.5 flex items-center gap-1 border-t border-[#E8EAE5] pt-3 text-xs text-[#64748B]">
                <MapPin className="h-3.5 w-3.5 text-[#A50016]" aria-hidden="true" />
                <span>{donor.location}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="primary" size="md">
            <Link href="/donors">
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>দাতা সদস্য ও স্বীকৃতি দেখুন</span>
            </Link>
          </Button>
          <Button asChild variant="secondary" size="md">
            <Link href="/donate">নিয়মিত অনুদান প্রদান করুন</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
