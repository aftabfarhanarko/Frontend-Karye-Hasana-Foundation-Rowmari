"use client";

import { create } from "zustand";

interface UiState {
  mobileNavOpen: boolean;
  showBackToTop: boolean;
  copiedMethodId: string | null;
  contactSuccess: string | null;
  contactError: string | null;
  setMobileNavOpen: (open: boolean) => void;
  setShowBackToTop: (visible: boolean) => void;
  setCopiedMethodId: (id: string | null) => void;
  setContactSuccess: (message: string | null) => void;
  setContactError: (message: string | null) => void;
  resetContactStatus: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  mobileNavOpen: false,
  showBackToTop: false,
  copiedMethodId: null,
  contactSuccess: null,
  contactError: null,
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  setShowBackToTop: (showBackToTop) => set({ showBackToTop }),
  setCopiedMethodId: (copiedMethodId) => set({ copiedMethodId }),
  setContactSuccess: (contactSuccess) =>
    set({ contactSuccess, contactError: null }),
  setContactError: (contactError) =>
    set({ contactError, contactSuccess: null }),
  resetContactStatus: () => set({ contactSuccess: null, contactError: null }),
}));
