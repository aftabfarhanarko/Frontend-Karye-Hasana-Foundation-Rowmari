import type { Metadata } from "next";
import {
  getActivityGallery,
  getCommitteeMembers,
  getDonationFunds,
  getDonorContributors,
  getFundraisingCampaigns,
  getHeroData,
  getImpactStatistics,
  getLatestNews,
  getOngoingActivities,
  getTestimonials,
} from "@/lib/data";
import { SITE_BRAND } from "@/constants/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { FoundationIntroSection } from "@/components/sections/FoundationIntroSection";
import { OngoingActivitiesSection } from "@/components/sections/OngoingActivitiesSection";
import { HomepageDonationSection } from "@/components/sections/HomepageDonationSection";
import { FundraisingCampaignsSection } from "@/components/sections/FundraisingCampaignsSection";
import { RecentActivityGallerySection } from "@/components/sections/RecentActivityGallerySection";
import { ImpactStatistics } from "@/components/sections/ImpactStatistics";
import { DonorRecognitionSection } from "@/components/sections/DonorRecognitionSection";
import { CommitteeMembersSection } from "@/components/sections/CommitteeMembersSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { LatestNewsSection } from "@/components/sections/LatestNewsSection";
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
  const ongoingActivities = getOngoingActivities();
  const initialFunds = getDonationFunds();
  const campaigns = getFundraisingCampaigns();
  const galleryItems = getActivityGallery();
  const stats = getImpactStatistics();
  const donors = getDonorContributors();
  const committee = getCommitteeMembers();
  const testimonials = getTestimonials();
  const news = getLatestNews();

  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection hero={hero} />

      {/* 2. Organization Overview */}
      <FoundationIntroSection />

      {/* 3. Our Activities */}
      <OngoingActivitiesSection activities={ongoingActivities} />

      {/* 4. Donation Section */}
      <HomepageDonationSection initialFunds={initialFunds} />

      {/* 5. Fundraising Campaigns */}
      <FundraisingCampaignsSection campaigns={campaigns} />

      {/* 6. Recent Activities (Image-focused Activity Gallery) */}
      <RecentActivityGallerySection items={galleryItems} />

      {/* 7. Impact Statistics */}
      <ImpactStatistics stats={stats} />

      {/* 8. Donor Recognition */}
      <DonorRecognitionSection donors={donors} />

      {/* 9. Committee Members */}
      <CommitteeMembersSection members={committee} />

      {/* 10. Testimonials */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 11. Latest News & Updates */}
      <LatestNewsSection news={news} />

      {/* 12. Call to Action & Footer */}
      <CTASection />
    </>
  );
}
