import type { DonationSubmissionResponse } from "@/types/api";

const DRAFT_STORAGE_KEY = "rjf_donation_draft_v1";
const RECEIPT_STORAGE_KEY = "rjf_donation_receipt_v1";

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

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.sessionStorage !== "undefined";
}

export function maskMobileNumber(mobile: string): string {
  if (mobile.length < 7) return mobile;
  return `${mobile.slice(0, 3)}••••${mobile.slice(-3)}`;
}

export function saveDonationDraft(draft: DonationDraft): void {
  if (!isBrowser()) return;
  try {
    window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function readDonationDraft(): DonationDraft | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DonationDraft;
    if (!parsed || typeof parsed.donationFundId !== "string" || typeof parsed.amount !== "number") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearDonationDraft(): void {
  if (!isBrowser()) return;
  try {
    window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function saveDonationReceipt(receipt: StoredDonationReceipt): void {
  if (!isBrowser()) return;
  try {
    window.sessionStorage.setItem(RECEIPT_STORAGE_KEY, JSON.stringify(receipt));
  } catch {
    // Ignore
  }
}

export function readDonationReceipt(): StoredDonationReceipt | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.sessionStorage.getItem(RECEIPT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredDonationReceipt;
  } catch {
    return null;
  }
}
