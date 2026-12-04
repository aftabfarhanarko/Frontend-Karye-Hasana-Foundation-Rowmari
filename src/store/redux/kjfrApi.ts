import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  AdminActivity,
  AdminAdvisor,
  AdminAuditLog,
  AdminBeneficiaryStory,
  AdminDonation,
  AdminDonationFund,
  AdminHero,
  AdminLoginData,
  AdminPaymentMethod,
  AdminSession,
  AdminUser,
  DashboardSummary,
} from "@/lib/api/admin";
import type {
  AdminCommitteeMember,
  AdminDonor,
  AdminFinancialEntry,
  AdminGalleryItem,
  AdminNotice,
  AdminQardApplication,
} from "@/lib/api/foundation-types";
import { API_ENDPOINTS, setCsrfToken, type ApiPaginationMeta, type ApiSuccessEnvelope } from "@/services/api";
import { API_TAG_TYPES, axiosBaseQuery } from "./baseApi";

export const kjfrApi = createApi({
  reducerPath: "kjfrApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: API_TAG_TYPES,
  keepUnusedDataFor: 120,
  refetchOnReconnect: true,
  endpoints: (builder) => ({
    // Auth & Profile
    getAdminMe: builder.query<AdminUser, void>({
      query: () => ({ url: API_ENDPOINTS.admin.auth.me }),
      transformResponse: (res: ApiSuccessEnvelope<AdminUser>) => res.data,
      providesTags: ["AdminMe"],
    }),

    loginAdmin: builder.mutation<AdminUser, { email: string; password: string }>({
      query: (body) => ({
        url: API_ENDPOINTS.admin.auth.login,
        method: "POST",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminLoginData>) => {
        setCsrfToken(res.data.csrfToken);
        return res.data.admin;
      },
      invalidatesTags: ["AdminMe", "Sessions"],
    }),

    logoutAdmin: builder.mutation<void, void>({
      query: () => ({
        url: API_ENDPOINTS.admin.auth.logout,
        method: "POST",
        data: {},
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
        } finally {
          setCsrfToken(null);
          dispatch(kjfrApi.util.resetApiState());
        }
      },
    }),

    // Dashboard Summary
    getDashboardSummary: builder.query<DashboardSummary, void>({
      query: () => ({ url: API_ENDPOINTS.admin.dashboard.summary }),
      transformResponse: (res: ApiSuccessEnvelope<DashboardSummary>) => res.data,
      providesTags: ["Summary"],
    }),

    // Hero
    getAdminHero: builder.query<AdminHero | null, void>({
      query: () => ({ url: API_ENDPOINTS.admin.hero.get }),
      transformResponse: (res: ApiSuccessEnvelope<AdminHero | null>) => res.data,
      providesTags: ["Hero"],
    }),

    updateAdminHero: builder.mutation<AdminHero, Partial<AdminHero>>({
      query: (body) => ({
        url: API_ENDPOINTS.admin.hero.update,
        method: "PATCH",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminHero>) => res.data,
      invalidatesTags: ["Hero"],
    }),

    // Donation Funds
    getAdminFunds: builder.query<AdminDonationFund[], void>({
      query: () => ({
        url: API_ENDPOINTS.admin.donationFunds.list,
        params: { limit: 100, sortBy: "displayOrder", sortOrder: "ASC" },
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminDonationFund[]>) => res.data ?? [],
      providesTags: ["Funds"],
    }),

    createAdminFund: builder.mutation<AdminDonationFund, Record<string, unknown>>({
      query: (body) => ({
        url: API_ENDPOINTS.admin.donationFunds.create,
        method: "POST",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminDonationFund>) => res.data,
      invalidatesTags: ["Funds", "Summary"],
    }),

    updateAdminFund: builder.mutation<
      AdminDonationFund,
      { id: string; body: Record<string, unknown> }
    >({
      query: ({ id, body }) => ({
        url: API_ENDPOINTS.admin.donationFunds.update(id),
        method: "PATCH",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminDonationFund>) => res.data,
      invalidatesTags: ["Funds", "Summary"],
    }),

    deleteAdminFund: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.admin.donationFunds.remove(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Funds", "Summary"],
    }),

    // Payment Methods
    getAdminPaymentMethods: builder.query<AdminPaymentMethod[], void>({
      query: () => ({
        url: API_ENDPOINTS.admin.paymentMethods.list,
        params: { limit: 100 },
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminPaymentMethod[]>) => res.data ?? [],
      providesTags: ["PaymentMethods"],
    }),

    createAdminPaymentMethod: builder.mutation<AdminPaymentMethod, Record<string, unknown>>({
      query: (body) => ({
        url: API_ENDPOINTS.admin.paymentMethods.create,
        method: "POST",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminPaymentMethod>) => res.data,
      invalidatesTags: ["PaymentMethods"],
    }),

    updateAdminPaymentMethod: builder.mutation<
      AdminPaymentMethod,
      { id: string; body: Record<string, unknown> }
    >({
      query: ({ id, body }) => ({
        url: API_ENDPOINTS.admin.paymentMethods.update(id),
        method: "PATCH",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminPaymentMethod>) => res.data,
      invalidatesTags: ["PaymentMethods"],
    }),

    deleteAdminPaymentMethod: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.admin.paymentMethods.remove(id),
        method: "DELETE",
      }),
      invalidatesTags: ["PaymentMethods"],
    }),

    // Donations
    getAdminDonations: builder.query<AdminDonation[], Record<string, unknown> | void>({
      query: (params) => ({
        url: API_ENDPOINTS.admin.donations.list,
        params: { limit: 100, ...(params ?? {}) },
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminDonation[]>) => res.data ?? [],
      providesTags: ["Donations"],
    }),

    updateAdminDonationStatus: builder.mutation<
      void,
      { id: string; status: "APPROVED" | "REJECTED"; adminNotes?: string }
    >({
      query: ({ id, status, adminNotes }) => ({
        url: API_ENDPOINTS.admin.donations.updateStatus(id),
        method: "PATCH",
        data: { status, ...(adminNotes !== undefined ? { adminNotes } : {}) },
      }),
      invalidatesTags: ["Donations", "Summary", "Funds"],
    }),

    // Beneficiary Stories
    getAdminStories: builder.query<AdminBeneficiaryStory[], void>({
      query: () => ({
        url: API_ENDPOINTS.admin.beneficiaryStories.list,
        params: { limit: 100 },
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminBeneficiaryStory[]>) => res.data ?? [],
      providesTags: ["Stories"],
    }),

    createAdminStory: builder.mutation<AdminBeneficiaryStory, Record<string, unknown>>({
      query: (body) => ({
        url: API_ENDPOINTS.admin.beneficiaryStories.create,
        method: "POST",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminBeneficiaryStory>) => res.data,
      invalidatesTags: ["Stories", "Summary"],
    }),

    updateAdminStory: builder.mutation<
      AdminBeneficiaryStory,
      { id: string; body: Record<string, unknown> }
    >({
      query: ({ id, body }) => ({
        url: API_ENDPOINTS.admin.beneficiaryStories.update(id),
        method: "PATCH",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminBeneficiaryStory>) => res.data,
      invalidatesTags: ["Stories", "Summary"],
    }),

    deleteAdminStory: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.admin.beneficiaryStories.remove(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Stories", "Summary"],
    }),

    // Activities
    getAdminActivities: builder.query<AdminActivity[], void>({
      query: () => ({
        url: API_ENDPOINTS.admin.activities.list,
        params: { limit: 100 },
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminActivity[]>) => res.data ?? [],
      providesTags: ["Activities"],
    }),

    createAdminActivity: builder.mutation<AdminActivity, Record<string, unknown>>({
      query: (body) => ({
        url: API_ENDPOINTS.admin.activities.create,
        method: "POST",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminActivity>) => res.data,
      invalidatesTags: ["Activities", "Summary"],
    }),

    updateAdminActivity: builder.mutation<
      AdminActivity,
      { id: string; body: Record<string, unknown> }
    >({
      query: ({ id, body }) => ({
        url: API_ENDPOINTS.admin.activities.update(id),
        method: "PATCH",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminActivity>) => res.data,
      invalidatesTags: ["Activities", "Summary"],
    }),

    deleteAdminActivity: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.admin.activities.remove(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Activities", "Summary"],
    }),

    // Advisors
    getAdminAdvisors: builder.query<AdminAdvisor[], void>({
      query: () => ({
        url: API_ENDPOINTS.admin.advisors.list,
        params: { limit: 100 },
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminAdvisor[]>) => res.data ?? [],
      providesTags: ["Advisors"],
    }),

    createAdminAdvisor: builder.mutation<AdminAdvisor, Record<string, unknown>>({
      query: (body) => ({
        url: API_ENDPOINTS.admin.advisors.create,
        method: "POST",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminAdvisor>) => res.data,
      invalidatesTags: ["Advisors", "Summary"],
    }),

    updateAdminAdvisor: builder.mutation<
      AdminAdvisor,
      { id: string; body: Record<string, unknown> }
    >({
      query: ({ id, body }) => ({
        url: API_ENDPOINTS.admin.advisors.update(id),
        method: "PATCH",
        data: body,
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminAdvisor>) => res.data,
      invalidatesTags: ["Advisors", "Summary"],
    }),

    deleteAdminAdvisor: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.admin.advisors.remove(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Advisors", "Summary"],
    }),

    // Sessions & Audit Logs
    getAdminSessions: builder.query<AdminSession[], void>({
      query: () => ({ url: API_ENDPOINTS.admin.auth.sessions }),
      transformResponse: (res: ApiSuccessEnvelope<AdminSession[]>) => res.data ?? [],
      providesTags: ["Sessions"],
    }),

    revokeAdminSession: builder.mutation<void, string>({
      query: (id) => ({
        url: API_ENDPOINTS.admin.auth.revokeSession(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Sessions"],
    }),

    getAdminAuditLogs: builder.query<
      { items: AdminAuditLog[]; meta: ApiPaginationMeta | null },
      Record<string, unknown> | void
    >({
      query: (params) => ({
        url: API_ENDPOINTS.admin.auditLogs.list,
        params: { limit: 50, ...(params ?? {}) },
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminAuditLog[]>) => ({
        items: res.data ?? [],
        meta: res.meta ?? null,
      }),
      providesTags: ["AuditLogs"],
    }),

    // Notices
    getAdminNotices: builder.query<AdminNotice[], void>({
      query: () => ({ url: API_ENDPOINTS.admin.notices.list }),
      transformResponse: (res: ApiSuccessEnvelope<AdminNotice[]>) => res.data ?? [],
      providesTags: ["Notices"],
    }),
    createAdminNotice: builder.mutation<AdminNotice, Record<string, unknown>>({
      query: (body) => ({ url: API_ENDPOINTS.admin.notices.create, method: "POST", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminNotice>) => res.data,
      invalidatesTags: ["Notices"],
    }),
    updateAdminNotice: builder.mutation<AdminNotice, { id: string; body: Record<string, unknown> }>({
      query: ({ id, body }) => ({ url: API_ENDPOINTS.admin.notices.update(id), method: "PATCH", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminNotice>) => res.data,
      invalidatesTags: ["Notices"],
    }),
    deleteAdminNotice: builder.mutation<void, string>({
      query: (id) => ({ url: API_ENDPOINTS.admin.notices.remove(id), method: "DELETE" }),
      invalidatesTags: ["Notices"],
    }),

    // Gallery
    getAdminGallery: builder.query<AdminGalleryItem[], void>({
      query: () => ({ url: API_ENDPOINTS.admin.gallery.list }),
      transformResponse: (res: ApiSuccessEnvelope<AdminGalleryItem[]>) => res.data ?? [],
      providesTags: ["Gallery"],
    }),
    createAdminGallery: builder.mutation<AdminGalleryItem, Record<string, unknown>>({
      query: (body) => ({ url: API_ENDPOINTS.admin.gallery.create, method: "POST", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminGalleryItem>) => res.data,
      invalidatesTags: ["Gallery"],
    }),
    updateAdminGallery: builder.mutation<AdminGalleryItem, { id: string; body: Record<string, unknown> }>({
      query: ({ id, body }) => ({ url: API_ENDPOINTS.admin.gallery.update(id), method: "PATCH", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminGalleryItem>) => res.data,
      invalidatesTags: ["Gallery"],
    }),
    deleteAdminGallery: builder.mutation<void, string>({
      query: (id) => ({ url: API_ENDPOINTS.admin.gallery.remove(id), method: "DELETE" }),
      invalidatesTags: ["Gallery"],
    }),

    // Committee Members
    getAdminCommittee: builder.query<AdminCommitteeMember[], void>({
      query: () => ({ url: API_ENDPOINTS.admin.committeeMembers.list }),
      transformResponse: (res: ApiSuccessEnvelope<AdminCommitteeMember[]>) => res.data ?? [],
      providesTags: ["Committee"],
    }),
    createAdminCommittee: builder.mutation<AdminCommitteeMember, Record<string, unknown>>({
      query: (body) => ({ url: API_ENDPOINTS.admin.committeeMembers.create, method: "POST", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminCommitteeMember>) => res.data,
      invalidatesTags: ["Committee"],
    }),
    updateAdminCommittee: builder.mutation<AdminCommitteeMember, { id: string; body: Record<string, unknown> }>({
      query: ({ id, body }) => ({ url: API_ENDPOINTS.admin.committeeMembers.update(id), method: "PATCH", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminCommitteeMember>) => res.data,
      invalidatesTags: ["Committee"],
    }),
    deleteAdminCommittee: builder.mutation<void, string>({
      query: (id) => ({ url: API_ENDPOINTS.admin.committeeMembers.remove(id), method: "DELETE" }),
      invalidatesTags: ["Committee"],
    }),

    // Donors
    getAdminDonors: builder.query<AdminDonor[], void>({
      query: () => ({ url: API_ENDPOINTS.admin.donors.list }),
      transformResponse: (res: ApiSuccessEnvelope<AdminDonor[]>) => res.data ?? [],
      providesTags: ["Donors"],
    }),
    createAdminDonor: builder.mutation<AdminDonor, Record<string, unknown>>({
      query: (body) => ({ url: API_ENDPOINTS.admin.donors.create, method: "POST", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminDonor>) => res.data,
      invalidatesTags: ["Donors"],
    }),
    updateAdminDonor: builder.mutation<AdminDonor, { id: string; body: Record<string, unknown> }>({
      query: ({ id, body }) => ({ url: API_ENDPOINTS.admin.donors.update(id), method: "PATCH", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminDonor>) => res.data,
      invalidatesTags: ["Donors"],
    }),
    deleteAdminDonor: builder.mutation<void, string>({
      query: (id) => ({ url: API_ENDPOINTS.admin.donors.remove(id), method: "DELETE" }),
      invalidatesTags: ["Donors"],
    }),

    // Financial Reports
    getAdminFinancialReports: builder.query<AdminFinancialEntry[], void>({
      query: () => ({ url: API_ENDPOINTS.admin.financialReports.list }),
      transformResponse: (res: ApiSuccessEnvelope<AdminFinancialEntry[]>) => res.data ?? [],
      providesTags: ["Financial"],
    }),
    createAdminFinancialEntry: builder.mutation<AdminFinancialEntry, Record<string, unknown>>({
      query: (body) => ({ url: API_ENDPOINTS.admin.financialReports.create, method: "POST", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminFinancialEntry>) => res.data,
      invalidatesTags: ["Financial"],
    }),
    updateAdminFinancialEntry: builder.mutation<AdminFinancialEntry, { id: string; body: Record<string, unknown> }>({
      query: ({ id, body }) => ({ url: API_ENDPOINTS.admin.financialReports.update(id), method: "PATCH", data: body }),
      transformResponse: (res: ApiSuccessEnvelope<AdminFinancialEntry>) => res.data,
      invalidatesTags: ["Financial"],
    }),
    deleteAdminFinancialEntry: builder.mutation<void, string>({
      query: (id) => ({ url: API_ENDPOINTS.admin.financialReports.remove(id), method: "DELETE" }),
      invalidatesTags: ["Financial"],
    }),

    // Qard Applications
    getAdminQardApplications: builder.query<AdminQardApplication[], void>({
      query: () => ({ url: API_ENDPOINTS.admin.qardApplications.list }),
      transformResponse: (res: ApiSuccessEnvelope<AdminQardApplication[]>) => res.data ?? [],
      providesTags: ["Qard"],
    }),
    updateAdminQardStatus: builder.mutation<
      AdminQardApplication,
      { id: string; status: "PENDING" | "APPROVED" | "REJECTED"; adminNotes?: string }
    >({
      query: ({ id, status, adminNotes }) => ({
        url: API_ENDPOINTS.admin.qardApplications.updateStatus(id),
        method: "PATCH",
        data: { status, ...(adminNotes !== undefined ? { adminNotes } : {}) },
      }),
      transformResponse: (res: ApiSuccessEnvelope<AdminQardApplication>) => res.data,
      invalidatesTags: ["Qard"],
    }),
  }),
});

export const {
  useGetAdminMeQuery,
  useLoginAdminMutation,
  useLogoutAdminMutation,
  useGetDashboardSummaryQuery,
  useGetAdminHeroQuery,
  useUpdateAdminHeroMutation,
  useGetAdminFundsQuery,
  useCreateAdminFundMutation,
  useUpdateAdminFundMutation,
  useDeleteAdminFundMutation,
  useGetAdminPaymentMethodsQuery,
  useCreateAdminPaymentMethodMutation,
  useUpdateAdminPaymentMethodMutation,
  useDeleteAdminPaymentMethodMutation,
  useGetAdminDonationsQuery,
  useUpdateAdminDonationStatusMutation,
  useGetAdminStoriesQuery,
  useCreateAdminStoryMutation,
  useUpdateAdminStoryMutation,
  useDeleteAdminStoryMutation,
  useGetAdminActivitiesQuery,
  useCreateAdminActivityMutation,
  useUpdateAdminActivityMutation,
  useDeleteAdminActivityMutation,
  useGetAdminAdvisorsQuery,
  useCreateAdminAdvisorMutation,
  useUpdateAdminAdvisorMutation,
  useDeleteAdminAdvisorMutation,
  useGetAdminSessionsQuery,
  useRevokeAdminSessionMutation,
  useGetAdminAuditLogsQuery,
  useGetAdminNoticesQuery,
  useCreateAdminNoticeMutation,
  useUpdateAdminNoticeMutation,
  useDeleteAdminNoticeMutation,
  useGetAdminGalleryQuery,
  useCreateAdminGalleryMutation,
  useUpdateAdminGalleryMutation,
  useDeleteAdminGalleryMutation,
  useGetAdminCommitteeQuery,
  useCreateAdminCommitteeMutation,
  useUpdateAdminCommitteeMutation,
  useDeleteAdminCommitteeMutation,
  useGetAdminDonorsQuery,
  useCreateAdminDonorMutation,
  useUpdateAdminDonorMutation,
  useDeleteAdminDonorMutation,
  useGetAdminFinancialReportsQuery,
  useCreateAdminFinancialEntryMutation,
  useUpdateAdminFinancialEntryMutation,
  useDeleteAdminFinancialEntryMutation,
  useGetAdminQardApplicationsQuery,
  useUpdateAdminQardStatusMutation,
} = kjfrApi;
