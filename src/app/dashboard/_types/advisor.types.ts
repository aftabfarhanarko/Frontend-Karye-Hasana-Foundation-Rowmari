export interface AdminAdvisor {
  id: string;
  slug: string;
  fullName: string;
  designation: string;
  profileImageUrl: string;
  shortBiography: string;
  detailedBiography: string;
  contactInfo?: string;
  isActive: boolean;
  isPublished: boolean;
  isFeatured: boolean;
  displayOrder: number;
  updatedAt: string;
}
