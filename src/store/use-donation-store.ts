"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { donationDraftSchema } from "@/lib/validations/donation";
import type { DonationSubmissionResponse } from "@/types/api";

export interface DonationDraft {
  donationFundId: string;
  donationFundTitle: string;
  donationFundSlug?: string;
  mobileNumber: string;
  amount: number;
  createdAt: string;
}

export type StoredDonationReceipt = DonationSubmissionResponse & {
  donorName?: string;
  mobileNumberMasked?: string;
};

export function maskMobileNumber(mobile: string): string {
  if (mobile.length < 7) return mobile;
  return `${mobile.slice(0, 3)}••••${mobile.slice(-3)}`;
}

interface DonationState {
  draft: DonationDraft | null;
  receipt: StoredDonationReceipt | null;
  selectedMethodId: string | null;
  submitError: string | null;
  setDraft: (draft: DonationDraft) => void;
  clearDraft: () => void;
  setReceipt: (receipt: StoredDonationReceipt) => void;
  clearReceipt: () => void;
  setSelectedMethodId: (id: string | null) => void;
  setSubmitError: (error: string | null) => void;
  resetFlow: () => void;
}

const noopStorage: Storage = {
  length: 0,
  clear: () => {},
  getItem: () => null,
  key: () => null,
  removeItem: () => {},
  setItem: () => {},
};

export const useDonationStore = create<DonationState>()(
  persist(
    (set) => ({
      draft: null,
      receipt: null,
      selectedMethodId: null,
      submitError: null,
      setDraft: (draft) => {
        const parsed = donationDraftSchema.safeParse(draft);
        if (parsed.success) {
          set({ draft: parsed.data });
        }
      },
      clearDraft: () => set({ draft: null }),
      setReceipt: (receipt) => set({ receipt }),
      clearReceipt: () => set({ receipt: null }),
      setSelectedMethodId: (selectedMethodId) => set({ selectedMethodId }),
      setSubmitError: (submitError) => set({ submitError }),
      resetFlow: () =>
        set({
          draft: null,
          selectedMethodId: null,
          submitError: null,
        }),
    }),
    {
      name: "kjfr_donation_store_v1",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? window.sessionStorage : noopStorage,
      ),
      partialize: (state) => ({
        draft: state.draft,
        receipt: state.receipt,
        selectedMethodId: state.selectedMethodId,
      }),
    },
  ),
);
