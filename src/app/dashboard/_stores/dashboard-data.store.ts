"use client";

import { create } from "zustand";
import type { AdminActivity } from "@/app/dashboard/_types/activity.types";
import type { AdminAdvisor } from "@/app/dashboard/_types/advisor.types";
import type {
  AdminHeroRecord,
  AdminProfile,
  AdminSessionRecord,
} from "@/app/dashboard/_types/dashboard.types";
import type {
  AdminDonationFund,
  AdminDonationRecord,
  DonationStatus,
} from "@/app/dashboard/_types/donation.types";
import type { AdminPaymentMethod } from "@/app/dashboard/_types/payment-method.types";
import type { AdminBeneficiaryStory } from "@/app/dashboard/_types/story.types";
import {
  MOCK_ADMIN_ACTIVITIES,
  MOCK_ADMIN_ADVISORS,
  MOCK_ADMIN_DONATION_FUNDS,
  MOCK_ADMIN_DONATIONS,
  MOCK_ADMIN_HERO,
  MOCK_ADMIN_PAYMENT_METHODS,
  MOCK_ADMIN_PROFILE,
  MOCK_ADMIN_SESSIONS,
  MOCK_ADMIN_STORIES,
} from "@/app/dashboard/_mock-data/dashboard.mock";

interface DashboardDataState {
  hero: AdminHeroRecord;
  funds: AdminDonationFund[];
  paymentMethods: AdminPaymentMethod[];
  donations: AdminDonationRecord[];
  stories: AdminBeneficiaryStory[];
  activities: AdminActivity[];
  advisors: AdminAdvisor[];
  profile: AdminProfile;
  sessions: AdminSessionRecord[];

  // Hero
  updateHero: (next: AdminHeroRecord) => void;

  // Funds
  upsertFund: (fund: AdminDonationFund) => void;
  deleteFund: (id: string) => void;
  moveFeaturedFund: (id: string, direction: "up" | "down") => void;

  // Payment methods
  upsertPaymentMethod: (method: AdminPaymentMethod) => void;
  deletePaymentMethod: (id: string) => void;

  // Donations
  updateDonationStatus: (params: {
    id: string;
    status: DonationStatus;
    internalNotes?: string;
    rejectionReason?: string;
  }) => void;
  updateDonationNotes: (id: string, internalNotes: string) => void;

  // Beneficiary stories
  upsertStory: (story: AdminBeneficiaryStory) => void;
  deleteStory: (id: string) => void;

  // Activities
  upsertActivity: (activity: AdminActivity) => void;
  deleteActivity: (id: string) => void;

  // Advisors
  upsertAdvisor: (advisor: AdminAdvisor) => void;
  deleteAdvisor: (id: string) => void;

  // Profile & Security
  updateProfile: (profile: AdminProfile) => void;
  revokeSession: (id: string) => void;

  // Demo reset
  resetAllDemoData: () => void;
}

function getInitialData() {
  return {
    hero: { ...MOCK_ADMIN_HERO },
    funds: MOCK_ADMIN_DONATION_FUNDS.map((f) => ({ ...f })),
    paymentMethods: MOCK_ADMIN_PAYMENT_METHODS.map((p) => ({ ...p })),
    donations: MOCK_ADMIN_DONATIONS.map((d) => ({ ...d })),
    stories: MOCK_ADMIN_STORIES.map((s) => ({ ...s, additionalImages: [...s.additionalImages] })),
    activities: MOCK_ADMIN_ACTIVITIES.map((a) => ({ ...a, galleryImages: [...a.galleryImages] })),
    advisors: MOCK_ADMIN_ADVISORS.map((a) => ({ ...a })),
    profile: { ...MOCK_ADMIN_PROFILE },
    sessions: MOCK_ADMIN_SESSIONS.map((s) => ({ ...s })),
  };
}

export const useDashboardDataStore = create<DashboardDataState>((set) => ({
  ...getInitialData(),

  updateHero: (next) => set({ hero: { ...next, updatedAt: new Date().toISOString() } }),

  upsertFund: (fund) =>
    set((state) => {
      const exists = state.funds.some((item) => item.id === fund.id);
      const nextFunds = exists
        ? state.funds.map((item) => (item.id === fund.id ? fund : item))
        : [...state.funds, fund];
      return { funds: nextFunds };
    }),

  deleteFund: (id) =>
    set((state) => ({
      funds: state.funds.filter((item) => item.id !== id),
    })),

  moveFeaturedFund: (id, direction) =>
    set((state) => {
      const featured = state.funds
        .filter((f) => f.isFeatured)
        .sort((a, b) => a.displayOrder - b.displayOrder);
      const idx = featured.findIndex((f) => f.id === id);
      if (idx === -1) return state;
      const swapIdx = direction === "up" ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= featured.length) return state;

      const current = featured[idx];
      const target = featured[swapIdx];
      const currentOrder = current.displayOrder;
      const targetOrder = target.displayOrder;

      return {
        funds: state.funds.map((f) => {
          if (f.id === current.id) return { ...f, displayOrder: targetOrder };
          if (f.id === target.id) return { ...f, displayOrder: currentOrder };
          return f;
        }),
      };
    }),

  upsertPaymentMethod: (method) =>
    set((state) => {
      const exists = state.paymentMethods.some((item) => item.id === method.id);
      return {
        paymentMethods: exists
          ? state.paymentMethods.map((item) => (item.id === method.id ? method : item))
          : [...state.paymentMethods, method],
      };
    }),

  deletePaymentMethod: (id) =>
    set((state) => ({
      paymentMethods: state.paymentMethods.filter((item) => item.id !== id),
    })),

  updateDonationStatus: ({ id, status, internalNotes, rejectionReason }) =>
    set((state) => ({
      donations: state.donations.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          status,
          internalNotes: internalNotes !== undefined ? internalNotes : item.internalNotes,
          rejectionReason:
            status === "REJECTED"
              ? (rejectionReason ?? item.rejectionReason ?? "প্রশাসনিক যাচাইয়ে বাতিল")
              : null,
          reviewedAt: new Date().toISOString(),
        };
      }),
    })),

  updateDonationNotes: (id, internalNotes) =>
    set((state) => ({
      donations: state.donations.map((item) =>
        item.id === id ? { ...item, internalNotes } : item,
      ),
    })),

  upsertStory: (story) =>
    set((state) => {
      const exists = state.stories.some((item) => item.id === story.id);
      return {
        stories: exists
          ? state.stories.map((item) => (item.id === story.id ? story : item))
          : [...state.stories, story],
      };
    }),

  deleteStory: (id) =>
    set((state) => ({
      stories: state.stories.filter((item) => item.id !== id),
    })),

  upsertActivity: (activity) =>
    set((state) => {
      const exists = state.activities.some((item) => item.id === activity.id);
      return {
        activities: exists
          ? state.activities.map((item) => (item.id === activity.id ? activity : item))
          : [...state.activities, activity],
      };
    }),

  deleteActivity: (id) =>
    set((state) => ({
      activities: state.activities.filter((item) => item.id !== id),
    })),

  upsertAdvisor: (advisor) =>
    set((state) => {
      const exists = state.advisors.some((item) => item.id === advisor.id);
      return {
        advisors: exists
          ? state.advisors.map((item) => (item.id === advisor.id ? advisor : item))
          : [...state.advisors, advisor],
      };
    }),

  deleteAdvisor: (id) =>
    set((state) => ({
      advisors: state.advisors.filter((item) => item.id !== id),
    })),

  updateProfile: (profile) => set({ profile }),

  revokeSession: (id) =>
    set((state) => ({
      sessions: state.sessions.filter((s) => s.id !== id || s.isCurrent),
    })),

  resetAllDemoData: () => set(getInitialData()),
}));
