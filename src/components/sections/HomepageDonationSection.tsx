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
      aria-label="অনুদান প্রদান"
      className="editorial-pattern-bg bg-white py-14 sm:py-18"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <DonationForm initialFunds={initialFunds} variant="homepage" />
        </MotionReveal>
      </div>
    </section>
  );
}
