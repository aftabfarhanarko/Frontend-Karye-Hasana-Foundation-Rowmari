import type { AdminPaymentMethod } from "@/app/dashboard/_types/payment-method.types";
import type { AdminPaymentMethodFormValues } from "@/app/dashboard/_validations/dashboard";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";

/** Planned endpoint contract: /api/v1/admin/payment-methods */
export interface IAdminPaymentMethodService {
  listMethods(): Promise<AdminPaymentMethod[]>;
  saveMethod(dto: AdminPaymentMethodFormValues, existingId?: string): Promise<AdminPaymentMethod>;
  removeMethod(id: string): Promise<void>;
}

export function maskAccountNumber(accountNumber: string): string {
  const clean = accountNumber.trim();
  if (clean.length <= 6) return clean;
  return `${clean.slice(0, 3)}••••${clean.slice(-4)}`;
}

export const adminPaymentMethodService: IAdminPaymentMethodService = {
  async listMethods() {
    return useDashboardDataStore.getState().paymentMethods;
  },
  async saveMethod(dto, existingId) {
    const store = useDashboardDataStore.getState();
    const existing = existingId
      ? store.paymentMethods.find((m) => m.id === existingId)
      : undefined;

    const record: AdminPaymentMethod = {
      id: existing?.id ?? `pm-${Date.now()}`,
      code: dto.code,
      name: dto.name,
      paymentType: dto.paymentType,
      accountNumber: dto.accountNumber,
      accountHolderName: dto.accountHolderName,
      bankName: dto.code === "bank_transfer" ? dto.bankName || undefined : undefined,
      branchName: dto.code === "bank_transfer" ? dto.branchName || undefined : undefined,
      routingNumber: dto.code === "bank_transfer" ? dto.routingNumber || undefined : undefined,
      instructions: dto.instructions,
      additionalNotes: dto.additionalNotes || undefined,
      isActive: dto.isActive,
      displayOrder: dto.displayOrder,
      updatedAt: new Date().toISOString(),
    };

    store.upsertPaymentMethod(record);
    return record;
  },
  async removeMethod(id) {
    useDashboardDataStore.getState().deletePaymentMethod(id);
  },
};
