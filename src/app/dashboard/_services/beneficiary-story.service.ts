import type { AdminBeneficiaryStory } from "@/app/dashboard/_types/story.types";
import type { AdminBeneficiaryStoryFormValues } from "@/app/dashboard/_validations/dashboard";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";

/** Planned endpoint contract: /api/v1/admin/beneficiary-stories */
export interface IAdminBeneficiaryStoryService {
  listStories(): Promise<AdminBeneficiaryStory[]>;
  saveStory(
    dto: AdminBeneficiaryStoryFormValues,
    existingId?: string,
  ): Promise<AdminBeneficiaryStory>;
  removeStory(id: string): Promise<void>;
}

export const adminBeneficiaryStoryService: IAdminBeneficiaryStoryService = {
  async listStories() {
    return useDashboardDataStore.getState().stories;
  },
  async saveStory(dto, existingId) {
    const store = useDashboardDataStore.getState();
    const existing = existingId ? store.stories.find((s) => s.id === existingId) : undefined;
    const additionalImages = (dto.additionalImagesText ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const record: AdminBeneficiaryStory = {
      id: existing?.id ?? `story-${Date.now()}`,
      slug:
        existing?.slug ??
        `story-${Date.now().toString().slice(-6)}`,
      titleBn: dto.titleBn,
      titleEn: dto.titleEn || undefined,
      beneficiaryName: dto.beneficiaryName || undefined,
      shortDescription: dto.shortDescription,
      fullDescription: dto.fullDescription,
      coverImageUrl: dto.coverImageUrl,
      additionalImages,
      assistanceInfo: dto.assistanceInfo,
      isPublished: dto.isPublished,
      isFeatured: dto.isFeatured,
      displayOrder: dto.displayOrder,
      consentConfirmed: dto.consentConfirmed,
      updatedAt: new Date().toISOString(),
    };

    store.upsertStory(record);
    return record;
  },
  async removeStory(id) {
    useDashboardDataStore.getState().deleteStory(id);
  },
};
