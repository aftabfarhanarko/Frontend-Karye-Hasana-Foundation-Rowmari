import {
  apiClient,
  API_ENDPOINTS,
  setCsrfToken,
  type ApiPaginationMeta,
  type ApiSuccessEnvelope,
} from "@/services/api";

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: "SUPER_ADMIN";
  avatarUrl?: string | null;
  photoUrl?: string | null;
  imageUrl?: string | null;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface AdminLoginData {
  admin: AdminUser;
  csrfToken: string;
  accessTokenExpiresIn: string;
}

export interface AdminSession {
  id: string;
  userAgent: string | null;
  ipAddress: string | null;
  createdAt: string;
  expiresAt: string;
  isCurrent: boolean;
}

export interface AdminAuditLog {
  id: string;
  adminUserId: string | null;
  action: string;
  resourceType: string | null;
  resourceId: string | null;
  status: string;
  ipAddress: string | null;
  userAgent: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface DashboardSummary {
  totalDonationsSubmitted: number;
  totalApprovedDonations: number;
  totalPendingDonations: number;
  totalRejectedDonations: number;
  totalVerifiedDonationAmount: string | number;
  totalDonationFunds: number;
  totalActivities: number;
  totalAdvisors: number;
  totalBeneficiaryStories: number;
}

export interface AdminHero {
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
  isActive: boolean;
  isPublished: boolean;
  updatedAt: string;
}

export interface AdminDonationFund {
  id: string;
  slug: string;
  title: string;
  titleEn: string | null;
  shortDescription: string | null;
  descriptionBn: string;
  imageUrl: string | null;
  targetAmount: string | number | null;
  verifiedRaisedAmount?: string | number | null;
  displayOrder: number;
  isActive: boolean;
  isPublished: boolean;
  isDonationEnabled: boolean;
  isFeatured: boolean;
  updatedAt: string;
}

export type BackendPaymentMethodType = "BKASH" | "NAGAD" | "ROCKET" | "BANK_TRANSFER";

export interface AdminPaymentMethod {
  id: string;
  type: BackendPaymentMethodType;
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
  isActive: boolean;
  updatedAt: string;
}

export type DonationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface AdminDonation {
  id: string;
  fundId: string;
  fundTitle: string | null;
  paymentMethodId: string;
  paymentMethodName: string | null;
  paymentMethodType?: string | null;
  donorName: string | null;
  donorMobile: string;
  amount: string | number;
  senderAccountNumber: string;
  transactionId: string;
  paymentScreenshotUrl: string | null;
  donorNotes: string | null;
  status: DonationStatus;
  adminNotes: string | null;
  reviewedAt: string | null;
  createdAt: string;
}

export interface AdminBeneficiaryStory {
  id: string;
  slug: string;
  title: string;
  beneficiaryName: string | null;
  hasConsent: boolean;
  shortDescription: string;
  fullDescription: string;
  coverImageUrl: string | null;
  additionalImages: string[] | null;
  assistanceInfo: string | null;
  assistanceAmount: string | number | null;
  isActive: boolean;
  isPublished: boolean;
  isFeatured: boolean;
  displayOrder: number;
  updatedAt: string;
}

export type ActivityStatus = "ONGOING" | "COMPLETED" | "UPCOMING" | "ARCHIVED";

export interface AdminActivity {
  id: string;
  slug: string;
  title: string;
  shortDescription: string | null;
  description: string;
  coverImageUrl: string | null;
  additionalImages: string[] | null;
  location: string | null;
  startDate: string | null;
  endDate: string | null;
  status: ActivityStatus;
  isPublished: boolean;
  displayOrder: number;
  updatedAt: string;
}

export interface AdminAdvisor {
  id: string;
  slug: string;
  fullName: string;
  designation: string;
  profileImageUrl: string | null;
  shortBiography: string;
  detailedBiography: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  displayOrder: number;
  isActive: boolean;
  isFeatured: boolean;
  isPublished: boolean;
  updatedAt: string;
}

export type UploadFolder =
  | "hero"
  | "donation-funds"
  | "beneficiary-stories"
  | "activities"
  | "advisors"
  | "payment-methods"
  | "donation-proofs"
  | "general";

export interface UploadResult {
  key: string;
  url: string;
  mimeType: string;
  size: number;
}

export const adminAuthApi = {
  async login(email: string, password: string): Promise<AdminUser> {
    const res = await apiClient.post<ApiSuccessEnvelope<AdminLoginData>>(
      API_ENDPOINTS.admin.auth.login,
      { email, password },
    );
    setCsrfToken(res.data.data.csrfToken);
    return res.data.data.admin;
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post(API_ENDPOINTS.admin.auth.logout, {});
    } finally {
      setCsrfToken(null);
    }
  },

  async getMe(): Promise<AdminUser> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminUser>>(API_ENDPOINTS.admin.auth.me);
    return res.data.data;
  },

  async listSessions(): Promise<AdminSession[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminSession[]>>(
      API_ENDPOINTS.admin.auth.sessions,
    );
    return res.data.data ?? [];
  },

  async revokeSession(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.admin.auth.revokeSession(id));
  },
};

export const adminDashboardApi = {
  async getSummary(): Promise<DashboardSummary> {
    const res = await apiClient.get<ApiSuccessEnvelope<DashboardSummary>>(
      API_ENDPOINTS.admin.dashboard.summary,
    );
    return res.data.data;
  },
};

export const adminHeroApi = {
  async get(): Promise<AdminHero | null> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminHero | null>>(
      API_ENDPOINTS.admin.hero.get,
    );
    return res.data.data;
  },

  async update(payload: Partial<AdminHero>): Promise<AdminHero> {
    const res = await apiClient.patch<ApiSuccessEnvelope<AdminHero>>(
      API_ENDPOINTS.admin.hero.update,
      payload,
    );
    return res.data.data;
  },
};

export const adminFundsApi = {
  async list(params?: Record<string, unknown>): Promise<AdminDonationFund[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminDonationFund[]>>(
      API_ENDPOINTS.admin.donationFunds.list,
      { params: { limit: 100, sortBy: "displayOrder", sortOrder: "ASC", ...params } },
    );
    return res.data.data ?? [];
  },

  async create(payload: Record<string, unknown>): Promise<AdminDonationFund> {
    const res = await apiClient.post<ApiSuccessEnvelope<AdminDonationFund>>(
      API_ENDPOINTS.admin.donationFunds.create,
      payload,
    );
    return res.data.data;
  },

  async update(id: string, payload: Record<string, unknown>): Promise<AdminDonationFund> {
    const res = await apiClient.patch<ApiSuccessEnvelope<AdminDonationFund>>(
      API_ENDPOINTS.admin.donationFunds.update(id),
      payload,
    );
    return res.data.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.admin.donationFunds.remove(id));
  },
};

export const adminPaymentMethodsApi = {
  async list(): Promise<AdminPaymentMethod[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminPaymentMethod[]>>(
      API_ENDPOINTS.admin.paymentMethods.list,
      { params: { limit: 100 } },
    );
    return res.data.data ?? [];
  },

  async create(payload: Record<string, unknown>): Promise<AdminPaymentMethod> {
    const res = await apiClient.post<ApiSuccessEnvelope<AdminPaymentMethod>>(
      API_ENDPOINTS.admin.paymentMethods.create,
      payload,
    );
    return res.data.data;
  },

  async update(id: string, payload: Record<string, unknown>): Promise<AdminPaymentMethod> {
    const res = await apiClient.patch<ApiSuccessEnvelope<AdminPaymentMethod>>(
      API_ENDPOINTS.admin.paymentMethods.update(id),
      payload,
    );
    return res.data.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.admin.paymentMethods.remove(id));
  },
};

export const adminDonationsApi = {
  async list(params?: Record<string, unknown>): Promise<AdminDonation[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminDonation[]>>(
      API_ENDPOINTS.admin.donations.list,
      { params: { limit: 100, ...params } },
    );
    return res.data.data ?? [];
  },

  async updateStatus(
    id: string,
    payload: { status: "APPROVED" | "REJECTED"; adminNotes?: string },
  ): Promise<void> {
    await apiClient.patch(API_ENDPOINTS.admin.donations.updateStatus(id), payload);
  },
};

export const adminStoriesApi = {
  async list(): Promise<AdminBeneficiaryStory[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminBeneficiaryStory[]>>(
      API_ENDPOINTS.admin.beneficiaryStories.list,
      { params: { limit: 100 } },
    );
    return res.data.data ?? [];
  },

  async create(payload: Record<string, unknown>): Promise<AdminBeneficiaryStory> {
    const res = await apiClient.post<ApiSuccessEnvelope<AdminBeneficiaryStory>>(
      API_ENDPOINTS.admin.beneficiaryStories.create,
      payload,
    );
    return res.data.data;
  },

  async update(id: string, payload: Record<string, unknown>): Promise<AdminBeneficiaryStory> {
    const res = await apiClient.patch<ApiSuccessEnvelope<AdminBeneficiaryStory>>(
      API_ENDPOINTS.admin.beneficiaryStories.update(id),
      payload,
    );
    return res.data.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.admin.beneficiaryStories.remove(id));
  },
};

export const adminActivitiesApi = {
  async list(): Promise<AdminActivity[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminActivity[]>>(
      API_ENDPOINTS.admin.activities.list,
      { params: { limit: 100 } },
    );
    return res.data.data ?? [];
  },

  async create(payload: Record<string, unknown>): Promise<AdminActivity> {
    const res = await apiClient.post<ApiSuccessEnvelope<AdminActivity>>(
      API_ENDPOINTS.admin.activities.create,
      payload,
    );
    return res.data.data;
  },

  async update(id: string, payload: Record<string, unknown>): Promise<AdminActivity> {
    const res = await apiClient.patch<ApiSuccessEnvelope<AdminActivity>>(
      API_ENDPOINTS.admin.activities.update(id),
      payload,
    );
    return res.data.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.admin.activities.remove(id));
  },
};

export const adminAdvisorsApi = {
  async list(): Promise<AdminAdvisor[]> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminAdvisor[]>>(
      API_ENDPOINTS.admin.advisors.list,
      { params: { limit: 100 } },
    );
    return res.data.data ?? [];
  },

  async create(payload: Record<string, unknown>): Promise<AdminAdvisor> {
    const res = await apiClient.post<ApiSuccessEnvelope<AdminAdvisor>>(
      API_ENDPOINTS.admin.advisors.create,
      payload,
    );
    return res.data.data;
  },

  async update(id: string, payload: Record<string, unknown>): Promise<AdminAdvisor> {
    const res = await apiClient.patch<ApiSuccessEnvelope<AdminAdvisor>>(
      API_ENDPOINTS.admin.advisors.update(id),
      payload,
    );
    return res.data.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.admin.advisors.remove(id));
  },
};

export const adminUploadsApi = {
  async uploadImage(file: File, folder: UploadFolder = "general"): Promise<UploadResult> {
    const formData = new FormData();
    formData.append("file", file);
    const res = await apiClient.post<ApiSuccessEnvelope<UploadResult>>(
      API_ENDPOINTS.admin.uploads.image,
      formData,
      { params: { folder } },
    );
    return res.data.data;
  },
};

export const adminAuditLogsApi = {
  async list(params?: Record<string, unknown>): Promise<{
    items: AdminAuditLog[];
    meta: ApiPaginationMeta | null;
  }> {
    const res = await apiClient.get<ApiSuccessEnvelope<AdminAuditLog[]>>(
      API_ENDPOINTS.admin.auditLogs.list,
      { params: { limit: 50, ...params } },
    );
    return {
      items: res.data.data ?? [],
      meta: res.data.meta ?? null,
    };
  },
};
