import type { AdminHeroRecord } from "@/app/dashboard/_types/dashboard.types";
import type { AdminHeroFormValues } from "@/app/dashboard/_validations/dashboard";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";

/** Planned endpoint contract: GET /api/v1/admin/hero & PATCH /api/v1/admin/hero */
export interface IAdminHeroService {
  getHero(): Promise<AdminHeroRecord>;
  updateHero(dto: AdminHeroFormValues): Promise<AdminHeroRecord>;
}

export const adminHeroService: IAdminHeroService = {
  async getHero() {
    return useDashboardDataStore.getState().hero;
  },
  async updateHero(dto) {
    const current = useDashboardDataStore.getState().hero;
    const updated: AdminHeroRecord = {
      ...current,
      ...dto,
      secondaryButtonText: dto.secondaryButtonText ?? "",
      secondaryButtonUrl: dto.secondaryButtonUrl ?? "",
      updatedAt: new Date().toISOString(),
    };
    useDashboardDataStore.getState().updateHero(updated);
    return updated;
  },
};
