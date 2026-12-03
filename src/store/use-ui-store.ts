"use client";

import { create } from "zustand";
import type { QardApplicationRecord } from "@/types/api";

export type AppLocale = "bn" | "en";

interface UiState {
  mobileNavOpen: boolean;
  showBackToTop: boolean;
  copiedMethodId: string | null;
  contactSuccess: string | null;
  contactError: string | null;
  locale: AppLocale;
  qardApplications: QardApplicationRecord[];
  setMobileNavOpen: (open: boolean) => void;
  setShowBackToTop: (visible: boolean) => void;
  setCopiedMethodId: (id: string | null) => void;
  setContactSuccess: (message: string | null) => void;
  setContactError: (message: string | null) => void;
  resetContactStatus: () => void;
  setLocale: (locale: AppLocale) => void;
  addQardApplication: (record: QardApplicationRecord) => void;
}

export const useUiStore = create<UiState>((set) => ({
  mobileNavOpen: false,
  showBackToTop: false,
  copiedMethodId: null,
  contactSuccess: null,
  contactError: null,
  locale: "bn",
  qardApplications: [],
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  setShowBackToTop: (showBackToTop) => set({ showBackToTop }),
  setCopiedMethodId: (copiedMethodId) => set({ copiedMethodId }),
  setContactSuccess: (contactSuccess) =>
    set({ contactSuccess, contactError: null }),
  setContactError: (contactError) =>
    set({ contactError, contactSuccess: null }),
  resetContactStatus: () => set({ contactSuccess: null, contactError: null }),
  setLocale: (locale) => set({ locale }),
  addQardApplication: (record) =>
    set((state) => ({
      qardApplications: [record, ...state.qardApplications],
    })),
}));
