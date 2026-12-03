import {
  SHOWCASE_ACTIVITIES,
  SHOWCASE_ADVISORS,
  SHOWCASE_BENEFICIARY_STORIES,
  SHOWCASE_DONATION_FUNDS,
  SHOWCASE_HERO,
  SHOWCASE_IMPACT_STATS,
  SHOWCASE_PARTNERS,
  SHOWCASE_PAYMENT_METHODS,
} from "@/constants/showcase-data";
import type {
  Activity,
  Advisor,
  BeneficiaryStory,
  DonationFund,
  HeroContent,
  ImpactStatisticsResponse,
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

export function getFeaturedAdvisors(limit = 4): Advisor[] {
  return SHOWCASE_ADVISORS.slice(0, limit);
}

export function getAllAdvisors(): Advisor[] {
  return SHOWCASE_ADVISORS;
}

export function getAdvisorBySlug(slug: string): Advisor | null {
  return SHOWCASE_ADVISORS.find((item) => item.slug === slug) ?? null;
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
