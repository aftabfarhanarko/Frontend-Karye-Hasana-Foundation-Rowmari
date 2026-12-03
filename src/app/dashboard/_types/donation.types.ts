export type DonationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface AdminDonationFund {
  id: string;
  nameBn: string;
  nameEn?: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  coverImageUrl: string;
  donationTarget?: number | null;
  raisedAmount: number;
  isActive: boolean;
  isPublished: boolean;
  isDonationEnabled: boolean;
  isFeatured: boolean;
  displayOrder: number;
  updatedAt: string;
}

export interface AdminDonationRecord {
  id: string;
  referenceCode: string;
  donorName: string;
  mobileNumber: string;
  donationFundId: string;
  donationFundTitle: string;
  amount: number;
  paymentMethodId: string;
  paymentMethodName: string;
  paymentMethodCode: "bkash" | "nagad" | "rocket" | "bank_transfer";
  senderAccount: string;
  transactionId: string;
  status: DonationStatus;
  submittedAt: string;
  screenshotUrl?: string | null;
  donorNote?: string | null;
  internalNotes?: string | null;
  rejectionReason?: string | null;
  reviewedAt?: string | null;
}
