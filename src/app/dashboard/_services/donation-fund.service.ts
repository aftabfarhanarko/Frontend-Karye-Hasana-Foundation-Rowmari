import type { AdminDonationFund } from "@/app/dashboard/_types/donation.types";
import type { AdminDonationFundFormValues } from "@/app/dashboard/_validations/dashboard";
import { normalizeDigits } from "@/lib/utils/format";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";

/** Planned endpoint contract: /api/v1/admin/donation-funds */
export interface IAdminDonationFundService {
  listFunds(): Promise<AdminDonationFund[]>;
  saveFund(dto: AdminDonationFundFormValues, existingId?: string): Promise<AdminDonationFund>;
  removeFund(id: string): Promise<void>;
}

export const adminDonationFundService: IAdminDonationFundService = {
  async listFunds() {
    return useDashboardDataStore.getState().funds;
  },
  async saveFund(dto, existingId) {
    const store = useDashboardDataStore.getState();
    const existing = existingId ? store.funds.find((f) => f.id === existingId) : undefined;
    const parsedTarget = dto.donationTarget?.trim()
      ? Number(normalizeDigits(dto.donationTarget).replace(/,/g, ""))
      : null;

    const record: AdminDonationFund = {
      id: existing?.id ?? `fund-${Date.now()}`,
      nameBn: dto.nameBn,
      nameEn: dto.nameEn || undefined,
      slug: dto.slug,
      shortDescription: dto.shortDescription,
      fullDescription: dto.fullDescription,
      coverImageUrl: dto.coverImageUrl,
      donationTarget: parsedTarget,
      raisedAmount: existing?.raisedAmount ?? 0,
      isActive: dto.isActive,
      isPublished: dto.isPublished,
      isDonationEnabled: dto.isDonationEnabled,
      isFeatured: dto.isFeatured,
      displayOrder: dto.displayOrder,
      updatedAt: new Date().toISOString(),
    };

    store.upsertFund(record);
    return record;
  },
  async removeFund(id) {
    useDashboardDataStore.getState().deleteFund(id);
  },
};
