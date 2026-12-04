"use client";

import { io, type Socket } from "socket.io-client";
import { API_ENDPOINTS, UPSTREAM_API_BASE } from "@/services/api";

export type PublicContentSection =
  | "hero"
  | "donation-funds"
  | "payment-methods"
  | "beneficiary-stories"
  | "activities"
  | "advisors";

export interface PublicContentEventPayload {
  section: PublicContentSection;
  id?: string;
  slug?: string;
  timestamp: string;
}

export interface AdminDonationCreatedPayload {
  id: string;
  fundId: string;
  amount: string | number;
  status: string;
  createdAt: string;
}

export interface AdminDonationStatusChangedPayload {
  id: string;
  status: string;
  reviewedAt: string;
}

let socketInstance: Socket | null = null;

function resolveSocketOrigin(): string {
  try {
    return new URL(UPSTREAM_API_BASE).origin;
  } catch {
    return "https://kjfr-api.onrender.com";
  }
}

export function getRealtimeSocket(): Socket {
  if (!socketInstance) {
    const origin = resolveSocketOrigin();
    socketInstance = io(`${origin}${API_ENDPOINTS.realtimeNamespace}`, {
      withCredentials: true,
      transports: ["websocket", "polling"],
      autoConnect: true,
    });
  }
  return socketInstance;
}

export function subscribePublicRealtimeEvents(handlers: {
  onContentUpdated?: (payload: PublicContentEventPayload) => void;
  onContentDeleted?: (payload: PublicContentEventPayload) => void;
}): () => void {
  const socket = getRealtimeSocket();
  if (handlers.onContentUpdated) {
    socket.on("public:content-updated", handlers.onContentUpdated);
  }
  if (handlers.onContentDeleted) {
    socket.on("public:content-deleted", handlers.onContentDeleted);
  }
  return () => {
    if (handlers.onContentUpdated) {
      socket.off("public:content-updated", handlers.onContentUpdated);
    }
    if (handlers.onContentDeleted) {
      socket.off("public:content-deleted", handlers.onContentDeleted);
    }
  };
}

export function subscribeAdminRealtimeEvents(handlers: {
  onDonationCreated?: (payload: AdminDonationCreatedPayload) => void;
  onDonationStatusChanged?: (payload: AdminDonationStatusChangedPayload) => void;
}): () => void {
  const socket = getRealtimeSocket();
  if (handlers.onDonationCreated) {
    socket.on("admin:donation-created", handlers.onDonationCreated);
  }
  if (handlers.onDonationStatusChanged) {
    socket.on("admin:donation-status-changed", handlers.onDonationStatusChanged);
  }
  return () => {
    if (handlers.onDonationCreated) {
      socket.off("admin:donation-created", handlers.onDonationCreated);
    }
    if (handlers.onDonationStatusChanged) {
      socket.off("admin:donation-status-changed", handlers.onDonationStatusChanged);
    }
  };
}

export function disconnectRealtimeSocket(): void {
  if (socketInstance) {
    socketInstance.disconnect();
    socketInstance = null;
  }
}
