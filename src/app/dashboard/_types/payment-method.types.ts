export type AdminPaymentMethodCode = "bkash" | "nagad" | "rocket" | "bank_transfer";

export interface AdminPaymentMethod {
  id: string;
  code: AdminPaymentMethodCode;
  name: string;
  paymentType: string;
  accountNumber: string;
  accountHolderName: string;
  bankName?: string;
  branchName?: string;
  routingNumber?: string;
  instructions: string;
  additionalNotes?: string;
  isActive: boolean;
  displayOrder: number;
  updatedAt: string;
}
