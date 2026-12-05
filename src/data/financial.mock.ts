/**
 * Demonstration financial metrics for UI display only (no backend connection).
 * Replace with verified audited statements when publishing official accounts.
 */

export interface FinancialMetricMock {
  id: "permanent-balance" | "qard-capital" | "humanitarian-disbursed" | "disaster-relief";
  group: FinancialGroup;
  numberBadge: string;
  label: string;
  amountBdt: number;
  prefix?: string;
  supportingText: string;
  tone: "primary" | "accent";
}

export type FinancialGroup = "held" | "given";

export const DEMO_FINANCIAL_GROUPS: Record<FinancialGroup, string> = {
  held: "তহবিলে আছে",
  given: "সহায়তায় ব্যয় হয়েছে",
};

export const DEMO_FINANCIAL_HEADER = {
  eyebrow: "FINANCIAL TRANSPARENCY",
  title: "আমাদের আর্থিক স্বচ্ছতা ও মানবিক কার্যক্রম",
  subtitle:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর তহবিলের বর্তমান স্থিতি, মানবিক সহায়তা, দুর্যোগকালীন সহযোগিতা ও সুদমুক্ত ঋণ কার্যক্রমের আর্থিক হিসাব। স্বচ্ছতা, জবাবদিহিতা ও আমানতদারিতার সঙ্গে প্রতিটি অর্থের সঠিক ব্যবস্থাপনায় আমরা অঙ্গীকারবদ্ধ।",
  ctaLabel: "পূর্ণ আর্থিক প্রতিবেদন",
  ctaHref: "/financial-reports",
} as const;

export const DEMO_FINANCIAL_METRICS: FinancialMetricMock[] = [
  {
    id: "permanent-balance",
    group: "held",
    numberBadge: "০১",
    label: "স্থায়ী তহবিলে অবশিষ্ট",
    amountBdt: 535000,
    prefix: "৳ ",
    supportingText: "এখন স্থায়ী তহবিলে আছে",
    tone: "primary",
  },
  {
    id: "qard-capital",
    group: "held",
    numberBadge: "০২",
    label: "কর্জে হাসানা তহবিলে জমা",
    amountBdt: 1245000,
    prefix: "৳ ",
    supportingText: "সুদমুক্ত ঋণের জন্য জমা মূলধন",
    tone: "accent",
  },
  {
    id: "humanitarian-disbursed",
    group: "given",
    numberBadge: "০৩",
    label: "মানবিক সহায়তায় বিতরণ",
    amountBdt: 865000,
    prefix: "৳ ",
    supportingText: "শিক্ষা, চিকিৎসা ও সাধারণ সহায়তায়",
    tone: "primary",
  },
  {
    id: "disaster-relief",
    group: "given",
    numberBadge: "০৪",
    label: "দুর্যোগ সহায়তায় বিতরণ",
    amountBdt: 420000,
    prefix: "৳ ",
    supportingText: "বন্যা, শীত ও জরুরি ত্রাণে",
    tone: "accent",
  },
];
