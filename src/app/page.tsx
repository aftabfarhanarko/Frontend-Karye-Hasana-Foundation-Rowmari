import type { Metadata } from "next";
import {
  getCommitteeMembers,
  getDonationFunds,
  getDonorContributors,
  getFeaturedAdvisors,
  getFeaturedStories,
  getFundraisingCampaigns,
  getHeroData,
  getImpactStatistics,
  getLatestNews,
  getOngoingActivities,
  getPartners,
  getTestimonials,
} from "@/lib/data";
import { SITE_BRAND } from "@/constants/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomepageDonationSection } from "@/components/sections/HomepageDonationSection";
import { ImpactStatistics } from "@/components/sections/ImpactStatistics";
import { DonationImpactSection } from "@/components/sections/DonationImpactSection";
import { FoundationIntroSection } from "@/components/sections/FoundationIntroSection";
import { OngoingActivitiesSection } from "@/components/sections/OngoingActivitiesSection";
import { DonationFundStoriesSection } from "@/components/sections/DonationFundStoriesSection";
import { FundraisingCampaignsSection } from "@/components/sections/FundraisingCampaignsSection";
import { MissionVisionSection } from "@/components/sections/MissionVisionSection";
import { DonorRecognitionSection } from "@/components/sections/DonorRecognitionSection";
import { CommitteeMembersSection } from "@/components/sections/CommitteeMembersSection";
import { AdvisorsPreviewSection } from "@/components/sections/AdvisorsPreviewSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { LatestNewsSection } from "@/components/sections/LatestNewsSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: `${SITE_BRAND.fullNameBn} | মানবতার সেবায়`,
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
  const campaigns = getFundraisingCampaigns();
  const donors = getDonorContributors();
  const committee = getCommitteeMembers();
  const featuredAdvisors = getFeaturedAdvisors(4);
  const testimonials = getTestimonials();
  const news = getLatestNews();
  const partners = getPartners();

  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection hero={hero} />

      {/* 2. Quick Donation Form Card (Warm Gold, directly matching reference screenshot) */}
      <HomepageDonationSection initialFunds={initialFunds} />

      {/* 3. Organization Impact Statistics (Burgundy Banner + 4 Stat Cards) */}
      <ImpactStatistics stats={stats} />

      {/* 4. Beneficiary Change Cards (Overlapping Avatars + Impact Amounts) */}
      <DonationImpactSection stories={featuredStories} />

      {/* 5. Foundation Overview & Mission/Vision Intro */}
      <FoundationIntroSection />

      {/* 6. Ongoing Activities Collage & Interactive Showcase */}
      <OngoingActivitiesSection activities={ongoingActivities} />

      {/* 7. Donation Funds Showcase (Geometric Pattern + Growth Visual) */}
      <DonationFundStoriesSection funds={initialFunds} />

      {/* 8. Active Fundraising Campaigns */}
      <FundraisingCampaignsSection campaigns={campaigns} />

      {/* 9. Mission, Vision & Pillars ("আমাদের লক্ষ্য, আমাদের স্বপ্ন") */}
      <MissionVisionSection />

      {/* 10. Donor Recognition & Committee Members & Advisors */}
      <DonorRecognitionSection donors={donors} />
      <CommitteeMembersSection members={committee} />
      <AdvisorsPreviewSection advisors={featuredAdvisors} />

      {/* 11. Testimonials & Latest News */}
      <TestimonialsSection testimonials={testimonials} />
      <LatestNewsSection news={news} />

      {/* 12. Partner Organizations */}
      <PartnersSection partners={partners} />

      {/* 13. Floating Green CTA bridging into Dark Burgundy Footer */}
      <CTASection />
    </>
  );
}
