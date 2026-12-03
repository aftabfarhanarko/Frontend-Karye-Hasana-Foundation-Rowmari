"use client";

import { create } from "zustand";
import type { AdminNotificationItem, DashboardToast } from "@/app/dashboard/_types/dashboard.types";
import { MOCK_ADMIN_NOTIFICATIONS } from "@/app/dashboard/_mock-data/dashboard.mock";

interface DashboardUiState {
  toasts: DashboardToast[];
  notifications: AdminNotificationItem[];
  pushToast: (toast: Omit<DashboardToast, "id">) => void;
  dismissToast: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetNotifications: () => void;
}

export const useDashboardUiStore = create<DashboardUiState>((set) => ({
  toasts: [],
  notifications: MOCK_ADMIN_NOTIFICATIONS,
  pushToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }));
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((item) => item.id !== id),
        }));
      }, 4200);
    }
  },
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((item) => item.id !== id),
    })),
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n,
      ),
    })),
  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
    })),
  resetNotifications: () => set({ notifications: MOCK_ADMIN_NOTIFICATIONS }),
}));
