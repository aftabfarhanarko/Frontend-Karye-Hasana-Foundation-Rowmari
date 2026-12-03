import type { AdminActivity } from "@/app/dashboard/_types/activity.types";
import type { AdminActivityFormValues } from "@/app/dashboard/_validations/dashboard";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";

/** Planned endpoint contract: /api/v1/admin/activities */
export interface IAdminActivityService {
  listActivities(): Promise<AdminActivity[]>;
  saveActivity(dto: AdminActivityFormValues, existingId?: string): Promise<AdminActivity>;
  removeActivity(id: string): Promise<void>;
}

export const adminActivityService: IAdminActivityService = {
  async listActivities() {
    return useDashboardDataStore.getState().activities;
  },
  async saveActivity(dto, existingId) {
    const store = useDashboardDataStore.getState();
    const existing = existingId
      ? store.activities.find((a) => a.id === existingId)
      : undefined;
    const galleryImages = (dto.galleryImagesText ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const record: AdminActivity = {
      id: existing?.id ?? `act-${Date.now()}`,
      slug: existing?.slug ?? `activity-${Date.now().toString().slice(-6)}`,
      titleBn: dto.titleBn,
      titleEn: dto.titleEn || undefined,
      shortDescription: dto.shortDescription,
      fullDescription: dto.fullDescription,
      coverImageUrl: dto.coverImageUrl,
      galleryImages,
      startDate: dto.startDate,
      endDate: dto.endDate || undefined,
      location: dto.location || undefined,
      activityStatus: dto.activityStatus,
      isPublished: dto.isPublished,
      displayOrder: dto.displayOrder,
      updatedAt: new Date().toISOString(),
    };

    store.upsertActivity(record);
    return record;
  },
  async removeActivity(id) {
    useDashboardDataStore.getState().deleteActivity(id);
  },
};
