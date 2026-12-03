export type ApiStatus = "idle" | "loading" | "success" | "empty" | "error" | "unconfigured";

export interface HeroCTA {
  label: string;
  href: string;
}

export interface HeroContent {
  id?: string;
  headline: string;
  description: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  primaryCta?: HeroCTA | null;
  secondaryCta?: HeroCTA | null;
  badgeText?: string | null;
  founderName?: string | null;
  founderTitle?: string | null;
  founderOrganization?: string | null;
}

export interface DonationFund {
  id: string;
  slug: string;
  title: string;
  shortDescription?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  targetAmount?: number | null;
  raisedAmount?: number | null;
  minAmount?: number | null;
  suggestedAmounts?: number[] | null;
  isActive: boolean;
  isPublished: boolean;
  isDonationEnabled: boolean;
  displayOrder?: number;
}

export interface FundraisingCampaign {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  imageUrl: string;
  targetAmount: number;
  raisedAmount: number;
  supporterCount: number;
  fundId: string;
  deadlineLabel?: string;
}

export interface ActivityGalleryItem {
  id: string;
  title: string;
  caption: string;
  location: string;
  imageUrl: string;
  category: string;
}

export interface ImpactStatistic {
  id: string;
  label: string;
  value: string | number;
  suffix?: string | null;
  icon?: string | null;
  description?: string | null;
}

export interface ImpactStatisticsResponse {
  title?: string | null;
  subtitle?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  items: ImpactStatistic[];
}

export interface BeneficiaryStory {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullStory?: string | null;
  imageUrl?: string | null;
  beneficiaryName?: string | null;
  beneficiaryAvatarUrl?: string | null;
  assistanceAmount?: number | null;
  assistanceLabel?: string | null;
  category?: string | null;
  location?: string | null;
  completedAt?: string | null;
  isFeatured?: boolean;
  fundTitle?: string | null;
}

export type ActivityStatus = "ongoing" | "upcoming" | "completed" | string;

export interface Activity {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description?: string | null;
  coverImageUrl?: string | null;
  galleryImages?: string[] | null;
  status: ActivityStatus;
  category?: string | null;
  location?: string | null;
  startDate?: string | null;
  beneficiaryCount?: number | null;
  fundId?: string | null;
}

export interface Advisor {
  id: string;
  slug: string;
  fullName: string;
  designation: string;
  shortBio: string;
  fullBio?: string | null;
  profileImageUrl?: string | null;
  organization?: string | null;
  expertise?: string[] | null;
  isFeatured?: boolean;
}

export interface CommitteeMember {
  id: string;
  fullName: string;
  role: string;
  department: string;
  bio: string;
  imageUrl?: string | null;
  tenure?: string;
}

export interface DonorContributor {
  id: string;
  name: string;
  tier: string;
  contributionType: string;
  location: string;
  sinceYear: string;
}

export interface CommunityTestimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  location: string;
}

export interface NewsUpdateItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  href: string;
}

export interface PartnerOrganization {
  id: string;
  name: string;
  logoUrl?: string | null;
  websiteUrl?: string | null;
  description?: string | null;
}

export type PaymentMethodType = "bkash" | "nagad" | "rocket" | "bank_transfer" | string;

export interface PaymentMethod {
  id: string;
  code: PaymentMethodType;
  name: string;
  displayNameBn?: string | null;
  accountNumber: string;
  accountHolder: string;
  accountType?: string | null;
  bankName?: string | null;
  branchName?: string | null;
  routingNumber?: string | null;
  instructions: string[];
  logoUrl?: string | null;
  isActive: boolean;
}

export interface CreateDonationPayload {
  donationFundId: string;
  donorName?: string;
  mobileNumber: string;
  amount: number;
  paymentMethodId: string;
  paymentMethodCode: PaymentMethodType;
  senderNumber: string;
  transactionId: string;
  note?: string;
  screenshotUrl?: string;
}

export interface DonationSubmissionResponse {
  id: string;
  referenceCode?: string | null;
  status: "PENDING" | "PENDING_VERIFICATION" | string;
  donationFundTitle?: string | null;
  amount: number;
  paymentMethodName?: string | null;
  submittedAt: string;
  message?: string | null;
}

export interface ContactInquiryPayload {
  name: string;
  mobileOrEmail: string;
  subject: string;
  message: string;
}

export interface ContactInquiryResponse {
  id?: string;
  message: string;
}

export interface FinancialLedgerItem {
  id: string;
  date: string;
  type: "income" | "expense";
  category: string;
  title: string;
  amount: number;
  fundName: string;
  reference: string;
}

export interface FinancialAuditSummary {
  period: string;
  totalIncome: number;
  totalDisbursed: number;
  qardRecoveryRate: string;
  adminExpenseRatio: string;
  closingBalance: number;
  auditorNote: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  category: "জরুরি বিজ্ঞপ্তি" | "কার্যনির্বাহী সভা" | "বৃত্তি ও ত্রাণ" | "আর্থিক স্বচ্ছতা" | string;
  publishedAt: string;
  isPinned?: boolean;
  actionLabel?: string;
  actionHref?: string;
}

export interface QardApplicationRecord {
  referenceCode: string;
  applicantName: string;
  mobileNumber: string;
  purposeCategory: string;
  requestedAmount: number;
  address: string;
  status: "যাচাইয়ের অপেক্ষায়" | "অনুমোদিত" | string;
  submittedAt: string;
}
