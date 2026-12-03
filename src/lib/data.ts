import {
  SHOWCASE_ACTIVITIES,
  SHOWCASE_ADVISORS,
  SHOWCASE_BENEFICIARY_STORIES,
  SHOWCASE_CAMPAIGNS,
  SHOWCASE_COMMITTEE,
  SHOWCASE_DONATION_FUNDS,
  SHOWCASE_DONORS,
  SHOWCASE_FINANCIAL_LEDGER,
  SHOWCASE_FINANCIAL_SUMMARY,
  SHOWCASE_GALLERY,
  SHOWCASE_HERO,
  SHOWCASE_IMPACT_STATS,
  SHOWCASE_NEWS,
  SHOWCASE_NOTICES,
  SHOWCASE_PARTNERS,
  SHOWCASE_PAYMENT_METHODS,
  SHOWCASE_TESTIMONIALS,
} from "@/constants/showcase-data";
import type {
  Activity,
  ActivityGalleryItem,
  Advisor,
  BeneficiaryStory,
  CommitteeMember,
  CommunityTestimonial,
  DonationFund,
  DonorContributor,
  FinancialAuditSummary,
  FinancialLedgerItem,
  FundraisingCampaign,
  HeroContent,
  ImpactStatisticsResponse,
  NewsUpdateItem,
  NoticeItem,
  PartnerOrganization,
  PaymentMethod,
} from "@/types/api";

export function getHeroData(): HeroContent {
  return SHOWCASE_HERO;
}

export function getDonationFunds(): DonationFund[] {
  return SHOWCASE_DONATION_FUNDS.filter(
    (fund) => fund.isActive && fund.isPublished && fund.isDonationEnabled,
  ).sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
}

export function getFundraisingCampaigns(): FundraisingCampaign[] {
  return SHOWCASE_CAMPAIGNS;
}

export function getActivityGallery(): ActivityGalleryItem[] {
  return SHOWCASE_GALLERY;
}

export function getImpactStatistics(): ImpactStatisticsResponse {
  return SHOWCASE_IMPACT_STATS;
}

export function getFeaturedStories(limit = 4): BeneficiaryStory[] {
  return SHOWCASE_BENEFICIARY_STORIES.slice(0, limit);
}

export function getAllStories(): BeneficiaryStory[] {
  return SHOWCASE_BENEFICIARY_STORIES;
}

export function getStoryBySlug(slug: string): BeneficiaryStory | null {
  return SHOWCASE_BENEFICIARY_STORIES.find((item) => item.slug === slug) ?? null;
}

export function getOngoingActivities(): Activity[] {
  return SHOWCASE_ACTIVITIES.filter((item) => item.status === "ongoing");
}

export function getAllActivities(): Activity[] {
  return SHOWCASE_ACTIVITIES;
}

export function getActivityBySlug(slug: string): Activity | null {
  return SHOWCASE_ACTIVITIES.find((item) => item.slug === slug) ?? null;
}

export function getDonorContributors(): DonorContributor[] {
  return SHOWCASE_DONORS;
}

export function getCommitteeMembers(): CommitteeMember[] {
  return SHOWCASE_COMMITTEE;
}

export function getFeaturedAdvisors(limit = 4): Advisor[] {
  return SHOWCASE_ADVISORS.slice(0, limit);
}

export function getAllAdvisors(): Advisor[] {
  return SHOWCASE_ADVISORS;
}

export function getAdvisorBySlug(slug: string): Advisor | null {
  return SHOWCASE_ADVISORS.find((item) => item.slug === slug) ?? null;
}

export function getTestimonials(): CommunityTestimonial[] {
  return SHOWCASE_TESTIMONIALS;
}

export function getLatestNews(): NewsUpdateItem[] {
  return SHOWCASE_NEWS;
}

export function getPartners(): PartnerOrganization[] {
  return SHOWCASE_PARTNERS;
}

export function getPaymentMethods(): PaymentMethod[] {
  return SHOWCASE_PAYMENT_METHODS.filter((method) => method.isActive);
}

export function getPaymentMethodById(id: string): PaymentMethod | null {
  return SHOWCASE_PAYMENT_METHODS.find((method) => method.id === id) ?? null;
}

export function getFinancialSummary(): FinancialAuditSummary {
  return SHOWCASE_FINANCIAL_SUMMARY;
}

export function getFinancialLedger(): FinancialLedgerItem[] {
  return SHOWCASE_FINANCIAL_LEDGER;
}

export function getNotices(): NoticeItem[] {
  return SHOWCASE_NOTICES;
}
