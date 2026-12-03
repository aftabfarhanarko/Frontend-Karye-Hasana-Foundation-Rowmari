import type { AdminDonationRecord, DonationStatus } from "@/app/dashboard/_types/donation.types";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";

/** Planned endpoint contract: GET /api/v1/admin/donations & PATCH /api/v1/admin/donations/:id/status */
export interface IAdminDonationService {
  listDonations(): Promise<AdminDonationRecord[]>;
  updateStatus(params: {
    id: string;
    status: DonationStatus;
    internalNotes?: string;
    rejectionReason?: string;
  }): Promise<void>;
}

export const adminDonationService: IAdminDonationService = {
  async listDonations() {
    return useDashboardDataStore.getState().donations;
  },
  async updateStatus(params) {
    useDashboardDataStore.getState().updateDonationStatus(params);
  },
};
