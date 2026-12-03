import type { AdminAdvisor } from "@/app/dashboard/_types/advisor.types";
import type { AdminAdvisorFormValues } from "@/app/dashboard/_validations/dashboard";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";

/** Planned endpoint contract: /api/v1/admin/advisors */
export interface IAdminAdvisorService {
  listAdvisors(): Promise<AdminAdvisor[]>;
  saveAdvisor(dto: AdminAdvisorFormValues, existingId?: string): Promise<AdminAdvisor>;
  removeAdvisor(id: string): Promise<void>;
}

export const adminAdvisorService: IAdminAdvisorService = {
  async listAdvisors() {
    return useDashboardDataStore.getState().advisors;
  },
  async saveAdvisor(dto, existingId) {
    const store = useDashboardDataStore.getState();
    const existing = existingId
      ? store.advisors.find((a) => a.id === existingId)
      : undefined;

    const record: AdminAdvisor = {
      id: existing?.id ?? `adv-${Date.now()}`,
      slug: existing?.slug ?? `advisor-${Date.now().toString().slice(-6)}`,
      fullName: dto.fullName,
      designation: dto.designation,
      profileImageUrl: dto.profileImageUrl,
      shortBiography: dto.shortBiography,
      detailedBiography: dto.detailedBiography,
      contactInfo: dto.contactInfo || undefined,
      isActive: dto.isActive,
      isPublished: dto.isPublished,
      isFeatured: dto.isFeatured,
      displayOrder: dto.displayOrder,
      updatedAt: new Date().toISOString(),
    };

    store.upsertAdvisor(record);
    return record;
  },
  async removeAdvisor(id) {
    useDashboardDataStore.getState().deleteAdvisor(id);
  },
};
