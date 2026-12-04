import { apiClient } from "@/lib/api/client";
import type { ApiSuccessEnvelope } from "@/lib/api/types";
import type {
  Activity,
  Advisor,
  BeneficiaryStory,
  CreateDonationPayload,
  DonationFund,
  DonationSubmissionResponse,
  HeroContent,
  PaymentMethod,
} from "@/types/api";

interface BackendPublicHero {
  id: string;
  headingBn: string;
  headingEn: string | null;
  subtitle: string | null;
  description: string | null;
  imageUrl: string | null;
  primaryButtonText: string | null;
  primaryButtonUrl: string | null;
  secondaryButtonText: string | null;
  secondaryButtonUrl: string | null;
  updatedAt: string;
}

interface BackendPublicFund {
  id: string;
  slug: string;
  title: string;
  titleEn: string | null;
  shortDescription: string | null;
  descriptionBn: string;
  imageUrl: string | null;
  targetAmount: string | number | null;
  verifiedRaisedAmount?: string | number | null;
  isActive: boolean;
  isPublished: boolean;
  isDonationEnabled: boolean;
  displayOrder: number;
}

interface BackendPublicPaymentMethod {
  id: string;
  type: string;
  name: string;
  accountNumber: string;
  accountHolderName: string;
  bankName: string | null;
  branchName: string | null;
  routingNumber: string | null;
  instructions: string | null;
  additionalNotes: string | null;
  logoUrl: string | null;
  displayOrder: number;
}

interface BackendPublicStory {
  id: string;
  slug: string;
  title: string;
  beneficiaryName: string | null;
  shortDescription: string;
  fullDescription: string;
  coverImageUrl: string | null;
  additionalImages: string[] | null;
  assistanceInfo: string | null;
  assistanceAmount: string | number | null;
  isFeatured: boolean;
  updatedAt: string;
}

interface BackendPublicActivity {
  id: string;
  slug: string;
  title: string;
  shortDescription: string | null;
  description: string;
  coverImageUrl: string | null;
  additionalImages: string[] | null;
  status: string;
  location: string | null;
  startDate: string | null;
}

interface BackendPublicAdvisor {
  id: string;
  slug: string;
  fullName: string;
  designation: string;
  profileImageUrl: string | null;
  shortBiography: string;
  detailedBiography: string | null;
  isFeatured: boolean;
}

interface BackendDonationReceipt {
  id: string;
  fundId: string;
  paymentMethodId: string;
  amount: string | number;
  status: string;
  createdAt: string;
}

function mapHero(dto: BackendPublicHero | null): HeroContent | null {
  if (!dto) return null;
  return {
    id: dto.id,
    headline: dto.headingBn,
    description: dto.description ?? "",
    imageUrl: dto.imageUrl,
    imageAlt: dto.headingBn,
    badgeText: dto.subtitle,
    primaryCta: dto.primaryButtonText
      ? { label: dto.primaryButtonText, href: dto.primaryButtonUrl || "/donate" }
      : null,
    secondaryCta: dto.secondaryButtonText
      ? { label: dto.secondaryButtonText, href: dto.secondaryButtonUrl || "/activities" }
      : null,
  };
}

function mapFund(dto: BackendPublicFund): DonationFund {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    shortDescription: dto.shortDescription,
    description: dto.descriptionBn,
    imageUrl: dto.imageUrl,
    targetAmount: dto.targetAmount !== null && dto.targetAmount !== undefined ? Number(dto.targetAmount) : null,
    raisedAmount: Number(dto.verifiedRaisedAmount ?? 0),
    isActive: dto.isActive,
    isPublished: dto.isPublished,
    isDonationEnabled: dto.isDonationEnabled,
    displayOrder: dto.displayOrder,
  };
}

function mapPaymentMethod(dto: BackendPublicPaymentMethod): PaymentMethod {
  return {
    id: dto.id,
    code: dto.type.toLowerCase(),
    name: dto.name,
    displayNameBn: dto.name,
    accountNumber: dto.accountNumber,
    accountHolder: dto.accountHolderName,
    bankName: dto.bankName,
    branchName: dto.branchName,
    routingNumber: dto.routingNumber,
    instructions: (dto.instructions ?? "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean),
    logoUrl: dto.logoUrl,
    isActive: true,
  };
}

function mapStory(dto: BackendPublicStory): BeneficiaryStory {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    shortDescription: dto.shortDescription,
    fullStory: dto.fullDescription,
    imageUrl: dto.coverImageUrl,
    beneficiaryName: dto.beneficiaryName,
    assistanceAmount:
      dto.assistanceAmount !== null && dto.assistanceAmount !== undefined
        ? Number(dto.assistanceAmount)
        : null,
    assistanceLabel: dto.assistanceInfo,
    isFeatured: dto.isFeatured,
  };
}

function mapActivity(dto: BackendPublicActivity): Activity {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    shortDescription: dto.shortDescription ?? "",
    description: dto.description,
    coverImageUrl: dto.coverImageUrl,
    galleryImages: dto.additionalImages ?? [],
    status: dto.status.toLowerCase(),
    location: dto.location,
    startDate: dto.startDate,
  };
}

function mapAdvisor(dto: BackendPublicAdvisor): Advisor {
  return {
    id: dto.id,
    slug: dto.slug,
    fullName: dto.fullName,
    designation: dto.designation,
    shortBio: dto.shortBiography,
    fullBio: dto.detailedBiography,
    profileImageUrl: dto.profileImageUrl,
    isFeatured: dto.isFeatured,
  };
}

export const publicApi = {
  async getHero(): Promise<HeroContent | null> {
    const res = await apiClient.get<ApiSuccessEnvelope<BackendPublicHero | null>>("/public/hero");
    return mapHero(res.data.data);
  },

  async getDonationFunds(donationEnabled?: boolean): Promise<DonationFund[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<BackendPublicFund[]>>(
      "/public/donation-funds",
      {
        params: {
          limit: 50,
          ...(donationEnabled !== undefined ? { donationEnabled } : {}),
        },
      },
    );
    return (res.data.data ?? []).map(mapFund);
  },

  async getFeaturedFunds(limit = 4): Promise<DonationFund[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<BackendPublicFund[]>>(
      "/public/donation-funds/featured",
      { params: { limit } },
    );
    return (res.data.data ?? []).map(mapFund);
  },

  async getFeaturedStories(limit = 4): Promise<BeneficiaryStory[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<BackendPublicStory[]>>(
      "/public/beneficiary-stories/featured",
      { params: { limit } },
    );
    return (res.data.data ?? []).map(mapStory);
  },

  async getOngoingActivities(limit = 12): Promise<Activity[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<BackendPublicActivity[]>>(
      "/public/activities/ongoing",
      { params: { limit } },
    );
    return (res.data.data ?? []).map(mapActivity);
  },

  async getFeaturedAdvisors(limit = 4): Promise<Advisor[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<BackendPublicAdvisor[]>>(
      "/public/advisors/featured",
      { params: { limit } },
    );
    return (res.data.data ?? []).map(mapAdvisor);
  },

  async getPaymentMethods(): Promise<PaymentMethod[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<BackendPublicPaymentMethod[]>>(
      "/public/payment-methods",
    );
    return (res.data.data ?? []).map(mapPaymentMethod);
  },

  async getPaymentMethodById(id: string): Promise<PaymentMethod> {
    const res = await apiClient.get<ApiSuccessEnvelope<BackendPublicPaymentMethod>>(
      `/public/payment-methods/${id}`,
    );
    return mapPaymentMethod(res.data.data);
  },

  async uploadPaymentProof(file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append("file", file);
    const res = await apiClient.post<ApiSuccessEnvelope<{ url: string }>>(
      "/public/uploads/payment-proof",
      formData,
    );
    return res.data.data;
  },

  async submitDonation(payload: CreateDonationPayload): Promise<DonationSubmissionResponse> {
    const res = await apiClient.post<ApiSuccessEnvelope<BackendDonationReceipt>>(
      "/public/donations",
      {
        fundId: payload.donationFundId,
        paymentMethodId: payload.paymentMethodId,
        donorName: payload.donorName || undefined,
        donorMobile: payload.mobileNumber,
        amount: Number(payload.amount).toFixed(2),
        senderAccountNumber: payload.senderNumber,
        transactionId: payload.transactionId,
        paymentScreenshotUrl: payload.screenshotUrl || undefined,
        donorNotes: payload.note || undefined,
      },
    );
    const d = res.data.data;
    return {
      id: d.id,
      referenceCode: `KJFR-${d.id.slice(0, 6).toUpperCase()}`,
      status: d.status,
      donationFundTitle: "সাধারণ অনুদান তহবিল",
      amount: Number(d.amount),
      paymentMethodName: payload.paymentMethodCode.toUpperCase(),
      submittedAt: d.createdAt,
      message:
        res.data.message ||
        "আপনার অনুদান তথ্য গ্রহণ করা হয়েছে। প্রশাসনিক যাচাই সম্পন্ন হওয়ার পর তা চূড়ান্তভাবে অনুমোদিত হবে।",
    };
  },
};
