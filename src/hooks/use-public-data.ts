"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { publicApi } from "@/lib/api/public";
import {
  getHeroData,
  getImpactStatistics,
  getPartners,
} from "@/lib/data";
import type {
  ContactInquiryPayload,
  ContactInquiryResponse,
  CreateDonationPayload,
  DonationSubmissionResponse,
} from "@/types/api";

export function useHeroContent() {
  return useQuery({
    queryKey: ["public", "hero"],
    queryFn: async () => (await publicApi.getHero()) ?? getHeroData(),
  });
}

export function useDonationFunds() {
  return useQuery({
    queryKey: ["public", "donation-funds"],
    queryFn: () => publicApi.getDonationFunds(true),
  });
}

export function useFeaturedStories(limit = 4) {
  return useQuery({
    queryKey: ["public", "beneficiary-stories", "featured", limit],
    queryFn: () => publicApi.getFeaturedStories(limit),
  });
}

export function useOngoingActivities() {
  return useQuery({
    queryKey: ["public", "activities", "ongoing"],
    queryFn: () => publicApi.getOngoingActivities(),
  });
}

export function useFeaturedAdvisors(limit = 4) {
  return useQuery({
    queryKey: ["public", "advisors", "featured", limit],
    queryFn: () => publicApi.getFeaturedAdvisors(limit),
  });
}

export function useImpactStatistics() {
  return useQuery({
    queryKey: ["public", "impact-statistics"],
    queryFn: () => getImpactStatistics(),
  });
}

export function usePartners() {
  return useQuery({
    queryKey: ["public", "partners"],
    queryFn: () => getPartners(),
  });
}

export function usePaymentMethods() {
  return useQuery({
    queryKey: ["public", "payment-methods"],
    queryFn: () => publicApi.getPaymentMethods(),
  });
}

export function usePaymentMethodDetail(id?: string | null) {
  return useQuery({
    queryKey: ["public", "payment-method", id],
    enabled: Boolean(id),
    queryFn: () => {
      if (!id) return null;
      return publicApi.getPaymentMethodById(id);
    },
  });
}

export function useSubmitDonation() {
  return useMutation<DonationSubmissionResponse, Error, CreateDonationPayload>({
    mutationFn: (payload) => publicApi.submitDonation(payload),
  });
}

export function useSubmitContactInquiry() {
  return useMutation<ContactInquiryResponse, Error, ContactInquiryPayload>({
    mutationFn: async () => ({
      id: `inq-${Date.now()}`,
      message:
        "আপনার বার্তাটি সাদরে গৃহীত হয়েছে। আমাদের প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন।",
    }),
  });
}
