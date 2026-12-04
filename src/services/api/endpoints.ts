export const API_ENDPOINTS = {
  health: "/health",
  realtimeNamespace: "/realtime",

  public: {
    hero: "/public/hero",
    donationFunds: {
      list: "/public/donation-funds",
      featured: "/public/donation-funds/featured",
      bySlug: (slug: string) => `/public/donation-funds/${slug}`,
    },
    paymentMethods: {
      list: "/public/payment-methods",
      byId: (id: string) => `/public/payment-methods/${id}`,
    },
    uploads: {
      paymentProof: "/public/uploads/payment-proof",
    },
    donations: {
      create: "/public/donations",
    },
    beneficiaryStories: {
      list: "/public/beneficiary-stories",
      featured: "/public/beneficiary-stories/featured",
      bySlug: (slug: string) => `/public/beneficiary-stories/${slug}`,
    },
    activities: {
      list: "/public/activities",
      ongoing: "/public/activities/ongoing",
      bySlug: (slug: string) => `/public/activities/${slug}`,
    },
    advisors: {
      list: "/public/advisors",
      featured: "/public/advisors/featured",
      bySlug: (slug: string) => `/public/advisors/${slug}`,
    },
    notices: {
      list: "/public/notices",
    },
    gallery: {
      list: "/public/gallery",
    },
    committeeMembers: {
      list: "/public/committee-members",
    },
    donors: {
      list: "/public/donors",
    },
    financialReports: {
      list: "/public/financial-reports",
    },
    qardApplications: {
      create: "/public/qard-applications",
    },
  },

  admin: {
    auth: {
      login: "/admin/auth/login",
      refresh: "/admin/auth/refresh",
      logout: "/admin/auth/logout",
      me: "/admin/auth/me",
      sessions: "/admin/auth/sessions",
      revokeSession: (id: string) => `/admin/auth/sessions/${id}`,
    },
    dashboard: {
      summary: "/admin/dashboard/summary",
    },
    hero: {
      get: "/admin/hero",
      update: "/admin/hero",
    },
    donationFunds: {
      list: "/admin/donation-funds",
      create: "/admin/donation-funds",
      byId: (id: string) => `/admin/donation-funds/${id}`,
      update: (id: string) => `/admin/donation-funds/${id}`,
      remove: (id: string) => `/admin/donation-funds/${id}`,
      updateStatus: (id: string) => `/admin/donation-funds/${id}/status`,
    },
    paymentMethods: {
      list: "/admin/payment-methods",
      create: "/admin/payment-methods",
      byId: (id: string) => `/admin/payment-methods/${id}`,
      update: (id: string) => `/admin/payment-methods/${id}`,
      remove: (id: string) => `/admin/payment-methods/${id}`,
      updateStatus: (id: string) => `/admin/payment-methods/${id}/status`,
    },
    donations: {
      list: "/admin/donations",
      statistics: "/admin/donations/statistics",
      byId: (id: string) => `/admin/donations/${id}`,
      updateStatus: (id: string) => `/admin/donations/${id}/status`,
    },
    beneficiaryStories: {
      list: "/admin/beneficiary-stories",
      create: "/admin/beneficiary-stories",
      byId: (id: string) => `/admin/beneficiary-stories/${id}`,
      update: (id: string) => `/admin/beneficiary-stories/${id}`,
      remove: (id: string) => `/admin/beneficiary-stories/${id}`,
      updateStatus: (id: string) => `/admin/beneficiary-stories/${id}/status`,
    },
    activities: {
      list: "/admin/activities",
      create: "/admin/activities",
      byId: (id: string) => `/admin/activities/${id}`,
      update: (id: string) => `/admin/activities/${id}`,
      remove: (id: string) => `/admin/activities/${id}`,
      updateStatus: (id: string) => `/admin/activities/${id}/status`,
    },
    advisors: {
      list: "/admin/advisors",
      create: "/admin/advisors",
      byId: (id: string) => `/admin/advisors/${id}`,
      update: (id: string) => `/admin/advisors/${id}`,
      remove: (id: string) => `/admin/advisors/${id}`,
      updateStatus: (id: string) => `/admin/advisors/${id}/status`,
    },
    notices: {
      list: "/admin/notices",
      create: "/admin/notices",
      update: (id: string) => `/admin/notices/${id}`,
      remove: (id: string) => `/admin/notices/${id}`,
    },
    gallery: {
      list: "/admin/gallery",
      create: "/admin/gallery",
      update: (id: string) => `/admin/gallery/${id}`,
      remove: (id: string) => `/admin/gallery/${id}`,
    },
    committeeMembers: {
      list: "/admin/committee-members",
      create: "/admin/committee-members",
      update: (id: string) => `/admin/committee-members/${id}`,
      remove: (id: string) => `/admin/committee-members/${id}`,
    },
    donors: {
      list: "/admin/donors",
      create: "/admin/donors",
      update: (id: string) => `/admin/donors/${id}`,
      remove: (id: string) => `/admin/donors/${id}`,
    },
    financialReports: {
      list: "/admin/financial-reports",
      create: "/admin/financial-reports",
      update: (id: string) => `/admin/financial-reports/${id}`,
      remove: (id: string) => `/admin/financial-reports/${id}`,
    },
    qardApplications: {
      list: "/admin/qard-applications",
      updateStatus: (id: string) => `/admin/qard-applications/${id}/status`,
    },
    uploads: {
      image: "/admin/uploads/image",
    },
    auditLogs: {
      list: "/admin/audit-logs",
    },
  },
} as const;
