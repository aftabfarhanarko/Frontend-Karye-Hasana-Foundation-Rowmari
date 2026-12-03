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
      className="bg-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <DonationForm initialFunds={initialFunds} variant="homepage" />
        </MotionReveal>
      </div>
    </section>
  );
}
