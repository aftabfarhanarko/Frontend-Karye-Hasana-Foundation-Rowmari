export interface AdminBeneficiaryStory {
  id: string;
  slug: string;
  titleBn: string;
  titleEn?: string;
  beneficiaryName?: string;
  shortDescription: string;
  fullDescription: string;
  coverImageUrl: string;
  additionalImages: string[];
  assistanceInfo: string;
  isPublished: boolean;
  isFeatured: boolean;
  displayOrder: number;
  consentConfirmed: boolean;
  updatedAt: string;
}
