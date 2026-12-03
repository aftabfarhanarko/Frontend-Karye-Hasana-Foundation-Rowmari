export type AdminRole = "SUPER_ADMIN";

export interface AdminHeroRecord {
  id: string;
  headlineBn: string;
  headlineEn: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  founderName: string;
  founderTitle: string;
  founderOrganization: string;
  primaryButtonText: string;
  primaryButtonUrl: string;
  secondaryButtonText: string;
  secondaryButtonUrl: string;
  isActive: boolean;
  updatedAt: string;
}

export interface DashboardSummaryStats {
  totalDonationsReceived: number;
  approvedDonationsCount: number;
  approvedDonationsAmount: number;
  pendingDonationsCount: number;
  rejectedDonationsCount: number;
  totalDonationFunds: number;
  totalActivities: number;
  totalAdvisors: number;
  totalBeneficiaryStories: number;
}

export interface MonthlyDonationTrendPoint {
  month: string;
  approvedAmount: number;
  pendingAmount: number;
  donationCount: number;
}

export interface DonationStatusDistributionPoint {
  name: string;
  status: "APPROVED" | "PENDING" | "REJECTED";
  count: number;
  amount: number;
  color: string;
}

export interface FundPerformancePoint {
  fundName: string;
  shortName: string;
  collectedAmount: number;
  targetAmount: number;
}

export interface AdminProfile {
  id: string;
  fullName: string;
  fullNameBn: string;
  email: string;
  phone: string;
  role: AdminRole;
  avatarUrl: string;
  lastLoginAt: string;
  lastLoginIp: string;
  accountStatus: "ACTIVE";
  organizationName: string;
}

export interface AdminSessionRecord {
  id: string;
  deviceName: string;
  deviceType: "desktop" | "mobile" | "tablet";
  browser: string;
  os: string;
  ipAddress: string;
  location: string;
  lastActiveAt: string;
  status: "CURRENT" | "ACTIVE";
  isCurrent: boolean;
}

export interface AdminNotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  href: string;
  type: "donation" | "fund" | "security" | "system";
  isRead: boolean;
}

export interface DashboardToast {
  id: string;
  title: string;
  description?: string;
  variant: "success" | "error" | "info";
}
