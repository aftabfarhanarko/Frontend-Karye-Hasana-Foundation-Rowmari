import type { Metadata } from "next";
import {
  getDonationFunds,
  getFeaturedAdvisors,
  getFeaturedStories,
  getHeroData,
  getImpactStatistics,
  getOngoingActivities,
  getPartners,
} from "@/lib/data";
import { SITE_BRAND } from "@/constants/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomepageDonationSection } from "@/components/sections/HomepageDonationSection";
import { ImpactStatistics } from "@/components/sections/ImpactStatistics";
import { DonationImpactSection } from "@/components/sections/DonationImpactSection";
import { FoundationIntroSection } from "@/components/sections/FoundationIntroSection";
import { OngoingActivitiesSection } from "@/components/sections/OngoingActivitiesSection";
import { DonationFundStoriesSection } from "@/components/sections/DonationFundStoriesSection";
import { MissionVisionSection } from "@/components/sections/MissionVisionSection";
import { AdvisorsPreviewSection } from "@/components/sections/AdvisorsPreviewSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: `${SITE_BRAND.fullNameBn} (${SITE_BRAND.shortName}) | মানবতার সেবায়`,
  description: SITE_BRAND.descriptionBn,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const hero = getHeroData();
  const initialFunds = getDonationFunds();
  const stats = getImpactStatistics();
  const featuredStories = getFeaturedStories(4);
  const ongoingActivities = getOngoingActivities();
  const featuredAdvisors = getFeaturedAdvisors(4);
  const partners = getPartners();

  return (
    <>
      {/* 2. Hero Section */}
      <HeroSection hero={hero} />

      {/* 3. Donation Form / অনুদান গ্রহণ করুন */}
      <HomepageDonationSection initialFunds={initialFunds} />

      {/* 4. Organization Impact Statistics */}
      <ImpactStatistics stats={stats} />

      {/* 5. Donation Impact / আমাদের কার্যক্রমের মাধ্যমে পরিবর্তন */}
      <DonationImpactSection stories={featuredStories} />

      {/* 6. Foundation Introduction */}
      <FoundationIntroSection />

      {/* 7. Ongoing Activities / চলমান কার্যক্রম */}
      <OngoingActivitiesSection activities={ongoingActivities} />

      {/* 8. Donation Impact Stories / অনুদান তহবিলসমূহ */}
      <DonationFundStoriesSection stories={featuredStories} />

      {/* 9. Mission and Vision */}
      <MissionVisionSection />

      {/* 10. Advisors Preview */}
      <AdvisorsPreviewSection advisors={featuredAdvisors} />

      {/* 11. Partner Organizations */}
      <PartnersSection partners={partners} />

      {/* 12. Contact CTA */}
      <CTASection />
    </>
  );
}
