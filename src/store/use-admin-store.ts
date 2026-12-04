"use client";

import { create } from "zustand";
import {
  adminActivitiesApi,
  adminAdvisorsApi,
  adminAuditLogsApi,
  adminAuthApi,
  adminDashboardApi,
  adminDonationsApi,
  adminFundsApi,
  adminHeroApi,
  adminPaymentMethodsApi,
  adminStoriesApi,
  type AdminActivity,
  type AdminAdvisor,
  type AdminAuditLog,
  type AdminBeneficiaryStory,
  type AdminDonation,
  type AdminDonationFund,
  type AdminHero,
  type AdminPaymentMethod,
  type AdminSession,
  type AdminUser,
  type DashboardSummary,
} from "@/lib/api/admin";
import { setCsrfToken } from "@/lib/api/client";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: "success" | "error" | "info";
}

interface AdminStoreState {
  admin: AdminUser | null;
  isAuthenticated: boolean;
  isCheckingAuth: boolean;
  isHydrating: boolean;

  summary: DashboardSummary | null;
  hero: AdminHero | null;
  funds: AdminDonationFund[];
  paymentMethods: AdminPaymentMethod[];
  donations: AdminDonation[];
  stories: AdminBeneficiaryStory[];
  activities: AdminActivity[];
  advisors: AdminAdvisor[];
  sessions: AdminSession[];
  auditLogs: AdminAuditLog[];

  toasts: ToastItem[];
  pushToast: (toast: Omit<ToastItem, "id">) => void;
  dismissToast: (id: string) => void;

  checkAuth: () => Promise<boolean>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearAuth: () => void;
  hydrateAll: () => Promise<void>;
}

export const useAdminStore = create<AdminStoreState>((set, get) => ({
  admin: null,
  isAuthenticated: false,
  isCheckingAuth: true,
  isHydrating: false,

  summary: null,
  hero: null,
  funds: [],
  paymentMethods: [],
  donations: [],
  stories: [],
  activities: [],
  advisors: [],
  sessions: [],
  auditLogs: [],

  toasts: [],
  pushToast: (toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 4500);
  },
  dismissToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const admin = await adminAuthApi.getMe();
      set({ admin, isAuthenticated: true, isCheckingAuth: false });
      return true;
    } catch {
      set({ admin: null, isAuthenticated: false, isCheckingAuth: false });
      return false;
    }
  },

  login: async (email, password) => {
    const admin = await adminAuthApi.login(email, password);
    set({ admin, isAuthenticated: true, isCheckingAuth: false });
    await get().hydrateAll();
  },

  logout: async () => {
    try {
      await adminAuthApi.logout();
    } finally {
      set({
        admin: null,
        isAuthenticated: false,
        summary: null,
        hero: null,
        funds: [],
        paymentMethods: [],
        donations: [],
        stories: [],
        activities: [],
        advisors: [],
        sessions: [],
        auditLogs: [],
      });
    }
  },

  clearAuth: () => {
    setCsrfToken(null);
    set({ admin: null, isAuthenticated: false });
  },

  hydrateAll: async () => {
    if (get().isHydrating) return;
    set({ isHydrating: true });
    try {
      const [
        summaryRes,
        heroRes,
        fundsRes,
        methodsRes,
        donationsRes,
        storiesRes,
        activitiesRes,
        advisorsRes,
        sessionsRes,
        auditRes,
      ] = await Promise.allSettled([
        adminDashboardApi.getSummary(),
        adminHeroApi.get(),
        adminFundsApi.list(),
        adminPaymentMethodsApi.list(),
        adminDonationsApi.list(),
        adminStoriesApi.list(),
        adminActivitiesApi.list(),
        adminAdvisorsApi.list(),
        adminAuthApi.listSessions(),
        adminAuditLogsApi.list({ limit: 30 }),
      ]);

      set((state) => ({
        summary: summaryRes.status === "fulfilled" ? summaryRes.value : state.summary,
        hero: heroRes.status === "fulfilled" ? heroRes.value : state.hero,
        funds: fundsRes.status === "fulfilled" ? fundsRes.value : state.funds,
        paymentMethods:
          methodsRes.status === "fulfilled" ? methodsRes.value : state.paymentMethods,
        donations: donationsRes.status === "fulfilled" ? donationsRes.value : state.donations,
        stories: storiesRes.status === "fulfilled" ? storiesRes.value : state.stories,
        activities:
          activitiesRes.status === "fulfilled" ? activitiesRes.value : state.activities,
        advisors: advisorsRes.status === "fulfilled" ? advisorsRes.value : state.advisors,
        sessions: sessionsRes.status === "fulfilled" ? sessionsRes.value : state.sessions,
        auditLogs: auditRes.status === "fulfilled" ? auditRes.value.items : state.auditLogs,
      }));
    } finally {
      set({ isHydrating: false });
    }
  },
}));
