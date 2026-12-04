import type { Metadata } from "next";
import { getDonationFunds, getHeroData } from "@/lib/data";
import { SITE_BRAND } from "@/constants/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomepageDonationSection } from "@/components/sections/HomepageDonationSection";
import { FinancialTransparency } from "@/components/sections/FinancialTransparency";
import { ImpactStories } from "@/components/sections/ImpactStories";
import { OrganizationOverview } from "@/components/sections/OrganizationOverview";
import { OngoingActivities } from "@/components/sections/OngoingActivities";
import { DonationFunds } from "@/components/sections/DonationFunds";
import { ActiveCampaigns } from "@/components/sections/ActiveCampaigns";
import { MissionVisionValues } from "@/components/sections/MissionVisionValues";
import { DonorsRecognition } from "@/components/sections/DonorsRecognition";
import { ExecutiveCommittee } from "@/components/sections/ExecutiveCommittee";
import { AdvisoryBoard } from "@/components/sections/AdvisoryBoard";
import { Testimonials } from "@/components/sections/Testimonials";
import { NewsUpdates } from "@/components/sections/NewsUpdates";
import { PartnerOrganizations } from "@/components/sections/PartnerOrganizations";
import { CommunityCTA } from "@/components/sections/CommunityCTA";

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

  return (
    <div className="bg-white text-[#1F1F1F]">
      {/* Preserved Section 1: Hero Section */}
      <HeroSection hero={hero} />

      {/* Preserved Section 2: Quick Donation Form Card immediately below Hero */}
      <HomepageDonationSection initialFunds={initialFunds} />

      {/* 01. Financial Transparency */}
      <FinancialTransparency />

      {/* 02. Real Impact Stories */}
      <ImpactStories />

      {/* 03. Organization Overview & Core Focus Areas */}
      <OrganizationOverview />

      {/* 04. Ongoing Activities */}
      <OngoingActivities />

      {/* 05. Donation Funds Directory */}
      <DonationFunds />

      {/* 06. Active Campaigns */}
      <ActiveCampaigns />

      {/* 07. Mission, Vision & Values */}
      <MissionVisionValues />

      {/* 08. Donors & Recognition */}
      <DonorsRecognition />

      {/* 09. Executive Committee */}
      <ExecutiveCommittee />

      {/* 10. Advisory Board */}
      <AdvisoryBoard />

      {/* 11. Testimonials */}
      <Testimonials />

      {/* 12. News & Updates */}
      <NewsUpdates />

      {/* 13. Partner Organizations */}
      <PartnerOrganizations />

      {/* 14. Contact / Community CTA */}
      <CommunityCTA />
    </div>
  );
}
