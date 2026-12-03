export type AdminActivityStatus = "ONGOING" | "UPCOMING" | "COMPLETED" | "ARCHIVED";

export interface AdminActivity {
  id: string;
  slug: string;
  titleBn: string;
  titleEn?: string;
  shortDescription: string;
  fullDescription: string;
  coverImageUrl: string;
  galleryImages: string[];
  startDate: string;
  endDate?: string;
  location?: string;
  activityStatus: AdminActivityStatus;
  isPublished: boolean;
  displayOrder: number;
  updatedAt: string;
}
