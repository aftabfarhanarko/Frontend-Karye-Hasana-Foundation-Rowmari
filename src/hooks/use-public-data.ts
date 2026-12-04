"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getAllAdvisors,
  getAllStories,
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
import { maskMobileNumber } from "@/store/use-donation-store";
import type {
  ContactInquiryPayload,
  ContactInquiryResponse,
  CreateDonationPayload,
  DonationSubmissionResponse,
} from "@/types/api";

export function useHeroContent() {
  return useQuery({
    queryKey: ["public", "hero"],
    queryFn: () => getHeroData(),
  });
}

export function useDonationFunds() {
  return useQuery({
    queryKey: ["public", "donation-funds"],
    queryFn: () => getDonationFunds(),
  });
}

export function useFeaturedStories(limit = 4) {
  return useQuery({
    queryKey: ["public", "beneficiary-stories", "featured", limit],
    queryFn: () => getFeaturedStories(limit),
  });
}

export function useOngoingActivities() {
  return useQuery({
    queryKey: ["public", "activities", "ongoing"],
    queryFn: () => getOngoingActivities(),
  });
}

export function useFeaturedAdvisors(limit = 4) {
  return useQuery({
    queryKey: ["public", "advisors", "featured", limit],
    queryFn: () => getFeaturedAdvisors(limit),
  });
}

export function useAllStories() {
  return useQuery({
    queryKey: ["public", "beneficiary-stories", "all"],
    queryFn: () => getAllStories(),
  });
}

export function useAllAdvisors() {
  return useQuery({
    queryKey: ["public", "advisors", "all"],
    queryFn: () => getAllAdvisors(),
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
    queryFn: () => getPaymentMethods(),
  });
}

export function usePaymentMethodDetail(id?: string | null) {
  return useQuery({
    queryKey: ["public", "payment-method", id],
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
      const funds = getDonationFunds();
      const methods = getPaymentMethods();
      const matchedFund = funds.find((f) => f.id === payload.donationFundId);
      const matchedMethod = methods.find((m) => m.id === payload.paymentMethodId);
      const randomSuffix = String(1000 + (Date.now() % 9000));

      return {
        id: `demo-don-${Date.now()}`,
        referenceCode: `KJFR-${new Date().getFullYear()}-${randomSuffix}`,
        status: "pending_verification",
        donationFundId: payload.donationFundId,
        donationFundTitle: matchedFund?.title ?? "সাধারণ অনুদান তহবিল",
        amount: payload.amount,
        paymentMethodId: payload.paymentMethodId,
        paymentMethodName: matchedMethod?.displayNameBn ?? matchedMethod?.name,
        mobileNumberMasked: maskMobileNumber(payload.mobileNumber),
        submittedAt: new Date().toISOString(),
        message:
          "ডেমোনস্ট্রেশন অনুদান তথ্য স্থানীয়ভাবে সংরক্ষিত হয়েছে (কোনো বাস্তব পেমেন্ট প্রেরিত হয়নি)।",
      };
    },
  });
}

export function useSubmitContactInquiry() {
  return useMutation<ContactInquiryResponse, Error, ContactInquiryPayload>({
    mutationFn: async () => ({
      id: `demo-inq-${Date.now()}`,
      message:
        "আপনার বার্তাটি স্থানীয় ডেমোনস্ট্রেশন মোডে গ্রহণ করা হয়েছে। সরাসরি যোগাযোগের জন্য অফিসে কল করুন।",
    }),
  });
}
