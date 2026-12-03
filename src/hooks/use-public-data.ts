"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getDonationFunds,
  getFeaturedAdvisors,
  getFeaturedStories,
  getHeroData,
  getImpactStatistics,
  getOngoingActivities,
  getPartners,
  getPaymentMethodById,
  getPaymentMethods,
} from "@/lib/data";
import type {
  ContactInquiryPayload,
  ContactInquiryResponse,
  CreateDonationPayload,
  DonationSubmissionResponse,
} from "@/types/api";

export function useHeroContent() {
  return useQuery({
    queryKey: ["mock", "hero"],
    queryFn: () => getHeroData(),
  });
}

export function useDonationFunds() {
  return useQuery({
    queryKey: ["mock", "donation-funds"],
    queryFn: () => getDonationFunds(),
  });
}

export function useFeaturedStories(limit = 4) {
  return useQuery({
    queryKey: ["mock", "beneficiary-stories", "featured", limit],
    queryFn: () => getFeaturedStories(limit),
  });
}

export function useOngoingActivities() {
  return useQuery({
    queryKey: ["mock", "activities", "ongoing"],
    queryFn: () => getOngoingActivities(),
  });
}

export function useFeaturedAdvisors(limit = 4) {
  return useQuery({
    queryKey: ["mock", "advisors", "featured", limit],
    queryFn: () => getFeaturedAdvisors(limit),
  });
}

export function useImpactStatistics() {
  return useQuery({
    queryKey: ["mock", "impact-statistics"],
    queryFn: () => getImpactStatistics(),
  });
}

export function usePartners() {
  return useQuery({
    queryKey: ["mock", "partners"],
    queryFn: () => getPartners(),
  });
}

export function usePaymentMethods() {
  return useQuery({
    queryKey: ["mock", "payment-methods"],
    queryFn: () => getPaymentMethods(),
  });
}

export function usePaymentMethodDetail(id?: string | null) {
  return useQuery({
    queryKey: ["mock", "payment-method", id],
    enabled: Boolean(id),
    queryFn: () => {
      if (!id) return null;
      return getPaymentMethodById(id);
    },
  });
}

export function useSubmitDonation() {
  return useMutation<DonationSubmissionResponse, Error, CreateDonationPayload>({
    mutationFn: async (payload) => {
      const fund = getDonationFunds().find((f) => f.id === payload.donationFundId);
      const method = getPaymentMethodById(payload.paymentMethodId);
      return {
        id: `khfr-${Date.now()}`,
        referenceCode: `KHFR-${String(Date.now()).slice(-6)}`,
        status: "PENDING_VERIFICATION",
        donationFundTitle: fund?.title ?? "সাধারণ অনুদান তহবিল",
        amount: payload.amount,
        paymentMethodName:
          method?.displayNameBn ?? method?.name ?? payload.paymentMethodCode,
        submittedAt: new Date().toISOString(),
        message:
          "আপনার অনুদান তথ্য গ্রহণ করা হয়েছে। প্রশাসনিক যাচাই সম্পন্ন হওয়ার পর তা চূড়ান্তভাবে অনুমোদিত হবে।",
      };
    },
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
