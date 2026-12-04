import type { DonationFund } from "@/types/api";
import { DonationForm } from "@/components/donation/DonationForm";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface HomepageDonationSectionProps {
  initialFunds?: DonationFund[];
}

export function HomepageDonationSection({ initialFunds }: HomepageDonationSectionProps) {
  return (
    <section
      id="quick-donate"
      aria-label="যেকোনো অনুদান প্রদান করুন"
      className="relative z-20 -mt-8 bg-transparent pb-6 pt-0 sm:-mt-12 sm:pb-12 lg:-mt-20 lg:pb-14"
    >
      <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-8">
        <MotionReveal>
          <DonationForm initialFunds={initialFunds} variant="homepage" />
        </MotionReveal>
      </div>
    </section>
  );
}
