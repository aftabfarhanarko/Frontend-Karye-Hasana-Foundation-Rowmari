export interface AdminNotice {
  id: string;
  title: string;
  summary: string;
  details: string;
  category: string;
  isPinned: boolean;
  isPublished: boolean;
  actionLabel: string | null;
  actionHref: string | null;
  publishedAt: string;
  updatedAt: string;
}

export interface AdminGalleryItem {
  id: string;
  title: string;
  caption: string | null;
  category: string;
  imageUrl: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminCommitteeMember {
  id: string;
  fullName: string;
  role: string;
  department: string;
  bio: string;
  imageUrl: string | null;
  tenure: string | null;
  displayOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminDonor {
  id: string;
  name: string;
  tier: string;
  contributionType: string;
  location: string;
  sinceYear: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminFinancialEntry {
  id: string;
  date: string;
  type: "income" | "expense";
  category: string;
  title: string;
  amount: string | number;
  fundName: string;
  reference: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminQardApplication {
  id: string;
  referenceCode: string;
  applicantName: string;
  mobileNumber: string;
  purposeCategory: string;
  requestedAmount: string | number;
  address: string;
  notes: string | null;
  status: "PENDING" | "APPROVED" | "REJECTED";
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}
